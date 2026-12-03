# Changed — Bundle Modifications Report (Part 039 / 087)

- **Updated at**: `2026-12-04T01:13 JST`
- **Part**: `39 / 87` (**398** changed item(s) on this page)
- **Navigation**: [Index (`changes/changed.md`)](../changed.md) · [← Part 038](part-038.md) · [Part 040 →](part-040.md)

## `bloxd.io` · `bundles/bloxd.io/chunks/js/98.js` (rnibpp.06cc369f → gn1nl.b9ab5dee · continued)

- **File**: `bundles/bloxd.io/chunks/js/98.js` (511 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1)

#### 400. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L13315-L13320` → after: `L40838-L40839`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R40838) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L40838-L40839)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/98.js#L40838-L40839) · [Before (L13315-L13320)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/98.js#L13315-L13320)

```diff
-       addLanding(UU, oU) {
-         var yU;
-         const qU = null !== (yU = this.landings.get(UU)) && void 0 !== yU ? yU : [];
-         return this.landings.set(UU, [...qU, oU]), this.notify(), () => {
-           this.landings.set(UU, this.landings.get(UU).filter((UU => UU !== oU))), this.notify()
-         }
+       hitWhilstAirborne(UU) {
+         return UU === aU.l.GLIDING ? this.hitWhilstGliding : this.hitWhilstFloating
```

#### 401. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L13322-L13323` → after: `L40841-L40842`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R40841) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L40841-L40842)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/98.js#L40841-L40842) · [Before (L13322-L13323)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/98.js#L13322-L13323)

```diff
-       notify() {
-         for (const UU of this.listeners) UU()
+       setHitWhilstAirborne(UU, uU) {
+         UU === aU.l.GLIDING ? this.hitWhilstGliding = uU : this.hitWhilstFloating = uU
```

#### 402. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L13325` → after: `L40844-L40845`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R40844) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L40844-L40845)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/98.js#L40844-L40845) · [Before (L13325)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/98.js#L13325)

```diff
-     };
+     }
+     let nU, NU;
```

#### 403. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L13327-L13334` → after: `L40847-L40849`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R40847) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L40847-L40849)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/98.js#L40847-L40849) · [Before (L13327-L13334)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/98.js#L13327-L13334)

```diff
-     function DU(UU, oU) {
-       const [yU, DU] = (0, qU.useState)((() => RU.getInFlight(UU)));
-       return (0, qU.useLayoutEffect)((() => {
-         const oU = () => {
-           DU(RU.getInFlight(UU))
-         };
-         return oU(), RU.subscribe(oU)
-       }), [UU]), Math.max(0, oU - yU)
+     function dU(UU) {
+       const uU = UU.Gy.mtU(UU.pY);
+       return nU && NU && (uU.isInCobweb !== nU || uU.isInFluid !== NU)
```

#### 404. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L13337-L13341` → after: `L40852-L40898`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R40852) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L40852-L40898)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/98.js#L40852-L40898) · [Before (L13337-L13341)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/98.js#L13337-L13341)

```diff
-     function VU(UU, oU) {
-       let yU = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2];
-       (0, qU.useLayoutEffect)((() => {
-         if (yU) return RU.addLanding(UU, oU.current)
-       }), [UU, oU, yU])
+     function AU(UU) {
+       return {
+         name: "movement",
+         order: 30,
+         stateConstructor: pU,
+         vy: (uU, FU) => {
+           FU.XW = UU, nU = FU.isInCobweb, NU = FU.isInFluid
+         },
+         qT: null,
+         system: function(UU, uU) {}
+       }
+     }
+   },
+   40499: (UU, uU, FU) => {
+     FU.d(uU, {
+       e: () => tU
+ ... (31 more added lines; see GitHub link above)
```

#### 405. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L13344` → after: `L40901`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R40901) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L40901)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/98.js#L40901) · [Before (L13344)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/98.js#L13344)

```diff
-   36401: (UU, oU, yU) => {
+   41130: (UU, uU, FU) => {
```

#### 406. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L13349-L13350` → after: `L40905-L40911`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R40905) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L40905-L40911)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/98.js#L40905-L40911) · [Before (L13349-L13350)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/98.js#L13349-L13350)

```diff
-       j: () => ZU,
-       k: () => kU
+       i: () => KU,
+       k: () => oU,
+       l: () => AU,
+       n: () => NU,
+       q: () => WU,
+       s: () => LU,
+       t: () => xU
```

#### 407. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L13352-L13355` → after: `L40913-L40915`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R40913) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L40913-L40915)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/98.js#L40913-L40915) · [Before (L13352-L13355)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/98.js#L13352-L13355)

```diff
-     var qU = yU(99),
-       RU = yU(2111);
-     const DU = ".bloxdreplay",
-       VU = "application/octet-stream";
+     var tU = FU(221),
+       aU = FU(11314),
+       gU = FU(41137);
```

#### 408. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L13357-L13358` → after: `L40917-L40918`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R40917) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L40917-L40918)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/98.js#L40917-L40918) · [Before (L13357-L13358)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/98.js#L13357-L13358)

```diff
-     function kU() {
-       return `game-recording-${(arguments.length>0&&void 0!==arguments[0]?arguments[0]:new Date).toISOString()}${DU}`
+     function pU(UU, uU) {
+       return null !== uU && void 0 !== uU ? uU : UU ? 0 : tU.e.ezBridgeGrowMs
```

#### 409. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L13361-L13362` → after: `L40927-L40936`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R40927) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L40927-L40936)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/98.js#L40927-L40936) · [Before (L13361-L13362)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/98.js#L13361-L13362)

```diff
-     function MU() {
-       return !(0, qU.isMobileApp)()
+     function NU(UU, uU, FU, tU, aU) {
+       for (const [gU, pU, NU] of nU) {
+         if (aU) {
+           const UU = uU + .5 + .5 * gU,
+             FU = tU + .5 + .5 * NU;
+           if (gU * (aU[0] - UU) + NU * (aU[2] - FU) <= 0) continue
+         }
+         if (UU(uU + gU, FU + pU, tU + NU)) return !0
+       }
+       return !1
```

#### 410. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L13366-L13369` → after: `L40943-L40944`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R40943) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L40943-L40944)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/98.js#L40943-L40944) · [Before (L13366-L13369)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/98.js#L13366-L13369)

```diff
-       let oU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : kU();
-       return (0, RU.d)(new Blob([UU], {
-         type: VU
-       }), oU), oU
+       const uU = aU.j[UU];
+       return !!uU && (!(UU in gU.f) && (uU.model ? "Slab" === uU.model : !uU.twoDBlockItem))
```

#### 411. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L13388-L13389` → after: `L40947-L40951`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R40947) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L40947-L40951)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/98.js#L40947-L40951) · [Before (L13388-L13389)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/98.js#L13388-L13389)

```diff
-     function DU(UU) {
-       RU = UU
+     function KU(UU, uU, FU) {
+       const tU = uU - UU;
+       if (tU <= 0) return AU;
+       const aU = Math.min(1, Math.max(0, (FU - UU) / tU));
+       return dU + (AU - dU) * aU
```

#### 412. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L13392` → after: `L40954-L40965`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R40954) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L40954-L40965)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/98.js#L40954-L40965) · [Before (L13392)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/98.js#L13392)

```diff
-     function VU() {
+     function xU(UU, uU, FU) {
+       const tU = KU(UU.startedAtMs, UU.endsAtMs, FU);
+       return KU(uU.startedAtMs, uU.endsAtMs, FU) >= tU ? uU : UU
+     }
+ 
+     function LU(UU, uU, FU) {
+       let tU = 1 / 0;
+       for (let aU = 0; aU < 3; aU++) {
+         if (0 === uU[aU]) continue;
+         const gU = uU[aU] > 0 ? FU[aU] + 1 : FU[aU];
+         tU = Math.min(tU, (gU - UU[aU]) / uU[aU])
+       }
```

#### 413. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L13396` → after: `L40970`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R40970) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L40970)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/98.js#L40970) · [Before (L13396)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/98.js#L13396)

```diff
-   10724: (UU, oU, yU) => {
+   41100: (UU, uU, FU) => {
```

#### 414. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L13399-L13401` → after: `L40973-L40980`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R40973) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L40973-L40980)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/98.js#L40973-L40980) · [Before (L13399-L13401)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/98.js#L13399-L13401)

```diff
-       f: () => ZU,
-       j: () => nU,
-       l: () => MU
+       e: () => LU,
+       g: () => CU,
+       i: () => KU,
+       k: () => oU,
+       l: () => nU,
+       o: () => bU,
+       p: () => NU,
+       r: () => WU
```

#### 415. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L13403-L13523` → after: `L40982-L41015`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R40982) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L40982-L41015)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/98.js#L40982-L41015) · [Before (L13403-L13523)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/98.js#L13403-L13523)

```diff
-     var qU = yU(28);
-     const RU = 1500,
-       DU = 1e3,
-       VU = {
-         recordingStarted: {
-           text: "Started recording",
-           type: "Success"
-         },
-         recordingStopped: {
-           text: "Stopped recording",
-           type: "Success"
-         },
-         recordingSaved: {
-           text: "Recording saved",
-           type: "Success"
-         },
- ... (105 more removed lines; see GitHub link above)
+     var tU = FU(11412),
+       aU = FU(11314);
+     const gU = tU.k.map((UU => {
+         const uU = (0, tU.j)(UU.source, UU.reach).map((UU => aU.j[UU].id)),
+           FU = "water" === UU.family;
+         return Object.freeze({
+           name: UU.kind,
+           family: UU.family,
+           reach: UU.reach,
+           stepTicks: FU ? 5 : 10,
+           slopeDistance: FU ? 4 : 2,
+           sourceId: aU.j[UU.source].id,
+           fallingId: aU.j[(0, tU.f)(UU.source)].id,
+           flowingIds: Object.freeze(uU),
+           makesSources: FU,
+           stillId: aU.j[UU.still].id
+ ... (18 more added lines; see GitHub link above)
```

#### 416. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L13526-L13532` → after: `L41018`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R41018) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L41018)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/98.js#L41018) · [Before (L13526-L13532)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/98.js#L13526-L13532)

```diff
-       var oU;
-       const yU = null !== (oU = UU.timeoutMs) && void 0 !== oU ? oU : "Error" === UU.type ? RU : DU;
-       qU.m.MT("showBottomMessage", {
-         message: UU.text,
-         timeoutLength: yU,
-         type: UU.type
-       })
+       return gU.find((uU => uU.name === UU))
```

#### 417. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L13542-L13543` → after: `L41021-L41022`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R41021) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L41021-L41022)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/98.js#L41021-L41022) · [Before (L13542-L13543)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/98.js#L13542-L13543)

```diff
-     function RU(UU, oU) {
-       return UU && !oU
+     function NU(UU) {
+       return null === UU ? void 0 : pU.get(UU)
```

#### 418. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L13546-L13547` → after: `L41029-L41031`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R41029) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L41029-L41031)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/98.js#L41029-L41031) · [Before (L13546-L13547)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/98.js#L13546-L13547)

```diff
-     function DU() {
-       return RU(qU.e.get("isTouchScreen"), qU.e.get("clientEscMenuOptions").touchActionButtons)
+     function oU(UU) {
+       var uU, FU;
+       return null !== (uU = null === (FU = NU(UU)) || void 0 === FU ? void 0 : FU.kind.family) && void 0 !== uU ? uU : WU(UU)
```

#### 419. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L13559` → after: `L41035-L41041`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R41035) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L41035-L41041)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/98.js#L41035-L41041) · [Before (L13559)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/98.js#L13559)

```diff
-       qU = UU
+       var uU;
+       return null === UU ? null : null !== (uU = AU.get(UU)) && void 0 !== uU ? uU : null
+     }
+     aU.j.Obsidian.id, aU.j["Messy Stone"].id;
+ 
+     function KU(UU) {
+       return gU.filter((uU => uU.family === UU)).flatMap((UU => [UU.stillId, UU.sourceId, UU.fallingId, ...UU.flowingIds]))
```

#### 420. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L13566-L13567` → after: `L41064-L41065`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R41064) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L41064-L41065)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/98.js#L41064-L41065) · [Before (L13566-L13567)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/98.js#L13566-L13567)

```diff
-     function VU(UU) {
-       return "bloxd" === UU.site && !UU.isMobileApp && !UU.isTouchScreen
+     function CU() {
+       return qU ??= bU(), qU
```

#### 421. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L13570` → after: `L41068-L41071`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R41068) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L41068-L41071)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/98.js#L41068-L41071) · [Before (L13570)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/98.js#L13570)

```diff
-   36487: (UU, oU, yU) => {
+   41048: (UU, uU, FU) => {
+     function tU(UU) {
+       return "string" !== typeof UU || 2 !== UU.length && ":" !== UU[2] ? null : UU[0] + UU[1]
+     }
```

#### 422. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L13573-L13576` → after: `L41074-L41078`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R41074) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L41074-L41078)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/98.js#L41074-L41078) · [Before (L13573-L13576)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/98.js#L13573-L13576)

```diff
-       E: () => MU,
-       G: () => nU,
-       K: () => wU,
-       e: () => DU,
+       B: () => CU,
+       C: () => bU,
+       c: () => qU,
+       g: () => yU,
+       h: () => hU,
```

#### 423. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L13579-L13581` → after: `L41081-L41082`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R41081) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L41081-L41082)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/98.js#L41081-L41082) · [Before (L13579-L13581)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/98.js#L13579-L13581)

```diff
-       p: () => TU,
-       s: () => ZU,
-       t: () => VU,
+       m: () => pU,
+       q: () => gU,
```

#### 424. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L13583-L13584` → after: `L41084`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R41084) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L41084)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/98.js#L41084) · [Before (L13583-L13584)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/98.js#L13583-L13584)

```diff
-       v: () => mU,
-       z: () => KU
+       y: () => EU
```

#### 425. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L13586-L13588` → after: `L41086`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R41086) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L41086)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/98.js#L41086) · [Before (L13586-L13588)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/98.js#L13586-L13588)

```diff
-     var qU = yU(411);
-     const RU = "bedwarsHud:",
-       DU = ["Coal", "Iron Bar", "Diamond", "Moonstone"];
+     const aU = ["op:ytInitialPlayerResponse.adPlacements", "op:ytInitialPlayerResponse.playerAds", "op:ytInitialPlayerResponse.adSlots", "op:playerResponse.adPlacements", "op:playerResponse.playerAds", "op:playerResponse.adSlots"];
```

#### 426. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L13591-L13594` → after: `L41089-L41095`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R41089) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L41089-L41095)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/98.js#L41089-L41095) · [Before (L13591-L13594)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/98.js#L13591-L13594)

```diff
-       if ("" !== UU) return {
-         "--team": (0, qU.lb)(UU),
-         "--teamText": (0, qU.pb)(UU)
-       }
+       if (function(UU) {
+           for (let uU = 0; uU < aU.length; uU++)
+             if (UU === aU[uU]) return !0;
+           return !1
+         }(UU)) return !1;
+       const uU = tU(UU);
+       return "op" === uU || "ep" === uU || "wi" === uU || "pp" === uU || "fp:call" === UU || "fp:t" === UU
```

#### 427. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L13598` → after: `L41099`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R41099) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L41099)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/98.js#L41099) · [Before (L13598)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/98.js#L13598)

```diff
-       return `${(0,qU.kb)(UU)} Bed`
+       return "fp" === tU(UU) && !gU(UU)
```

#### 428. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L13602-L13603` → after: `L41103-L41104`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R41103) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L41103-L41104)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/98.js#L41103-L41104) · [Before (L13602-L13603)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/98.js#L13602-L13603)

```diff
-       const oU = /^_?(\w+) Bed$/.exec(UU);
-       return oU ? (0, qU.Z)(oU[1]) : null
+       if ("string" !== typeof UU) return !1;
+       return "o" === UU[0] && "p" === UU[1] && (2 === UU.length || ":" === UU[2]) || "fp:call" === UU || "2" === UU || "t" === UU || "a" === UU
```

#### 429. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L13607` → after: `L41108-L41124`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R41108) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L41108-L41124)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/98.js#L41108-L41124) · [Before (L13607)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/98.js#L13607)

```diff
-       return UU(`${RU}team_${oU}`)
+       return `~${function(UU){return UU.length<2?UU:":"===UU[1]?UU[0]:UU[0]+UU[1]}(uU)}~${UU}`
+     }
+     const dU = 200;
+ 
+     function AU(UU) {
+       let uU = UU.length - 1;
+       for (let FU = 0; FU < 2; FU++) {
+         const FU = uU;
+         for (; uU >= 0 && UU[uU] >= "0" && UU[uU] <= "9";) uU--;
+         if (uU < 0 || uU === FU || ":" !== UU[uU]) return -1;
+         uU--
+       }
+       return uU + 1
+     }
+ 
+     function oU(UU) {
+ ... (1 more added lines; see GitHub link above)
```

#### 430. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L13611-L13617` → after: `L41128-L41143`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R41128) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L41128-L41143)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/98.js#L41128-L41143) · [Before (L13611-L13617)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/98.js#L13611-L13617)

```diff
-       return [...UU.filter((UU => {
-         let [yU] = UU;
-         return yU === oU
-       })), ...UU.filter((UU => {
-         let [yU] = UU;
-         return yU !== oU
-       }))]
+       return UU[uU] >= "\ud800" && UU[uU] <= "\udbff" && uU + 1 < UU.length && UU[uU + 1] >= "\udc00" && UU[uU + 1] <= "\udfff" ? 2 : 1
+     }
+ 
+     function KU(UU, uU, FU) {
+       return 2 === FU ? 4 : UU[uU] <= "\x7f" ? 1 : UU[uU] <= "\u07ff" ? 2 : 3
+     }
+ 
+     function xU(UU, uU, FU) {
+       let tU = 0;
+       for (; tU < uU;) {
+         const uU = WU(UU, tU),
+           aU = KU(UU, tU, uU);
+         if (aU > FU) break;
+         FU -= aU, tU += uU
+       }
+       return tU
```

#### 431. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L13621` → after: `L41147-L41152`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R41147) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L41147-L41152)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/98.js#L41147-L41152) · [Before (L13621)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/98.js#L13621)

```diff
-       return UU(`${RU}phase_${oU}`)
+       let FU = uU + 8;
+       if (uU < UU.length && "-" === UU[uU]) FU = uU + 1;
+       else
+         for (let tU = uU; tU < FU; tU++)
+           if (tU >= UU.length || !(UU[tU] >= "0" && UU[tU] <= "9" || UU[tU] >= "a" && UU[tU] <= "f")) return -1;
+       return FU < UU.length && " " === UU[FU] ? FU + 1 : -1
```

#### 432. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L13624-L13635` → after: `L41155-L41160`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R41155) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L41155-L41160)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/98.js#L41155-L41160) · [Before (L13624-L13635)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/98.js#L13624-L13635)

```diff
-     function hU(UU) {
-       switch (UU) {
-         case "moonstone2":
-         case "moonstone3":
-           return "Moonstone";
-         case "diamond2":
-         case "diamond3":
-           return "Diamond";
-         case "bedsGone":
-           return "Red Bed";
-         case "unfortifyBeds":
-           return null
+     function eU(UU, uU) {
+       const FU = LU(UU, uU),
+         tU = FU < 0 ? -1 : LU(UU, FU);
+       return tU < 0 ? null : {
+         script: FU,
+         where: tU
```

#### 433. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L13640-L13643` → after: `L41164-L41185`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R41164) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L41164-L41185)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/98.js#L41164-L41185) · [Before (L13640-L13643)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/98.js#L13640-L13643)

```diff
-     function pU(UU, oU, yU) {
-       return PU.has(oU) ? UU(`${RU}upgrade_${oU}`, {
-         level: (0, qU.ab)(yU)
-       }) : UU("alarm" === oU && yU >= 2 ? `${RU}upgrade_recallAlarm` : `${RU}upgrade_${oU}`)
+     function bU(UU) {
+       let uU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1 / 0;
+       if ("string" !== typeof UU) return "t";
+       const FU = eU(UU, 0);
+       if (null === FU || UU.length - FU.where > dU) return "t";
+       let tU = "";
+       for (let dU = FU.where; dU < UU.length; dU++) tU += UU[dU];
+       if (!oU(tU)) return "t";
+       let aU = 2;
+       for (let dU = 0; dU < UU.length;) {
+         const uU = WU(UU, dU);
+         aU += KU(UU, dU, uU), dU += uU
+       }
+       if (aU <= uU) return `t ${UU}`;
+       const gU = AU(UU),
+         pU = uU - 2 - (UU.length - gU);
+ ... (6 more added lines; see GitHub link above)
```

#### 434. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L13647-L13654` → after: `L41190-L41193`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R41190) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L41190-L41193)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/98.js#L41190-L41193) · [Before (L13647-L13654)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/98.js#L13647-L13654)

```diff
-       return UU.chest ? null : DU.map((oU => {
-         let yU = 0;
-         for (const RU of UU.player) {
-           var qU;
-           if ((null === RU || void 0 === RU ? void 0 : RU.name) === oU) yU += null !== (qU = RU.amount) && void 0 !== qU ? qU : 1
-         }
-         return yU
-       })).join(",")
+       let uU = "so:";
+       const FU = xU(UU, UU.length, qU - uU.length);
+       for (let tU = 0; tU < FU; tU++) uU += UU[tU];
+       return uU
```

#### 435. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L13658` → after: `L41202`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R41202) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L41202)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/98.js#L41202) · [Before (L13658)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/98.js#L13658)

```diff
-       return UU.split(",").map(Number)
+       return CU(vU + UU)
```

#### 436. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L13661-L13669` → after: `L41205-L41206`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R41205) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L41205-L41206)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/98.js#L41205-L41206) · [Before (L13661-L13669)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/98.js#L13661-L13669)

```diff
-     function wU(UU, oU) {
-       const yU = null === oU ? void 0 : CU(oU);
-       return Object.fromEntries(DU.map(((oU, qU) => {
-         var RU;
-         const DU = UU[oU],
-           VU = null !== (RU = null === DU || void 0 === DU ? void 0 : DU.amount) && void 0 !== RU ? RU : 0,
-           kU = null === DU || void 0 === DU ? void 0 : DU.inventoryAmount;
-         return [oU, yU && void 0 !== kU ? Math.max(0, VU + yU[qU] - kU) : VU]
-       })))
+     function EU(UU) {
+       return CU(GU + UU)
```

#### 437. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L13673-L13677` → after: `L41210`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R41210) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L41210)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/98.js#L41210) · [Before (L13673-L13677)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/98.js#L13673-L13677)

```diff
-       const yU = CU(oU);
-       return DU.every(((oU, qU) => {
-         var RU;
-         return (null === (RU = UU[oU]) || void 0 === RU ? void 0 : RU.inventoryAmount) === yU[qU]
-       }))
+       return CU(sU + UU + " " + uU)
```

#### 438. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L13679-L13680` → after: `L41212`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R41212) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L41212)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/98.js#L41212) · [Before (L13679-L13680)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/98.js#L13679-L13680)

```diff
-   },
-   36350: (UU, oU, yU) => {
+ 
```

#### 439. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L13682` → after: `L41214`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R41214) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L41214)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/98.js#L41214) · [Before (L13682)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/98.js#L13682)

```diff
-       return UU && !oU
+       return CU(PU + UU + " " + uU)
```

#### 440. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L13694-L13733` → after: `L41217-L41218`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R41217) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L41217-L41218)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/98.js#L41217-L41218) · [Before (L13694-L13733)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/98.js#L13694-L13733)

```diff
-     function RU() {
-       var UU, oU;
-       return null !== (UU = null === (oU = screen.orientation) || void 0 === oU ? void 0 : oU.type) && void 0 !== UU ? UU : innerWidth > innerHeight ? "landscape" : "portrait"
-     }
-     const DU = new class {
-       constructor() {
-         this.holding = !1, this.heldOrientation = "", this.releaseTimer = void 0, this.longHoldTimer = void 0, this.resizers = new Set, this.releaseWhenShown = () => {
-           document.hidden || (document.removeEventListener("visibilitychange", this.releaseWhenShown), this.release())
-         }
-       }
-       isHeld() {
-         return this.holding && RU() !== this.heldOrientation && (this.holding = !1), this.holding
-       }
-       hold() {
-         this.heldOrientation = RU(), this.holding = !0, clearTimeout(this.releaseTimer), document.removeEventListener("visibilitychange", this.releaseWhenShown), clearTimeout(this.longHoldTimer), this.longHoldTimer = setTimeout((() => {
-           this.holding && (0, qU.jm)(new Error("Game view size held for 60 s"))
- ... (24 more removed lines; see GitHub link above)
+     function zU(UU) {
+       return CU(iU + UU)
```

#### 441. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L13736` → after: `L41221`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R41221) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L41221)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/98.js#L41221) · [Before (L13736)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/98.js#L13736)

```diff
-   36316: (UU, oU, yU) => {
+   41523: (UU, uU, FU) => {
```

#### 442. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L13739-L13741` → after: `L41224-L41225`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R41224) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L41224-L41225)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/98.js#L41224-L41225) · [Before (L13739-L13741)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/98.js#L13739-L13741)

```diff
-       e: () => ZU,
-       g: () => mU,
-       k: () => pU
+       c: () => nU,
+       e: () => dU
```

#### 443. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L13743-L13753` → after: `L41227-L41229`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R41227) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L41227-L41229)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/98.js#L41227-L41229) · [Before (L13743-L13753)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/98.js#L13743-L13753)

```diff
-     var qU = yU(183),
-       RU = yU(1521),
-       DU = yU(1449),
-       VU = yU(1377),
-       kU = yU(2098);
-     const MU = {
-       offline: "homePage:onboardingNameNoAccount",
-       outdated: "general:updatedReloading",
-       busy: "homePage:changeNameTooFast",
-       server: "homePage:changeNameFailed"
-     };
+     var tU = FU(8141),
+       aU = FU(384),
+       gU = FU(721);
```

#### 444. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L13756` → after: `L41232-L41233`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R41232) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L41232-L41233)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/98.js#L41232-L41233) · [Before (L13756)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/98.js#L13756)

```diff
-       return MU[UU]
+       var uU;
+       return !0 === (null === UU || void 0 === UU || null === (uU = UU.name) || void 0 === uU ? void 0 : uU.includes("Firecracker"))
```

#### 445. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L13760-L13769` → after: `L41237-L41239`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R41237) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L41237-L41239)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/98.js#L41237-L41239) · [Before (L13760-L13769)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/98.js#L13760-L13769)

```diff
-       return (0, kU.e)(UU) ? "outdated" : UU instanceof qU.b ? 429 === UU.httpCode ? "busy" : "server" : "offline"
-     }
- 
-     function TU(UU, oU, yU) {
-       return (0, VU.postJsonWithMetricsCookiesAndJsonResponse)(`${DU.clientSideServerUrls.indexUrl}${oU}`, yU, {
-         retries: 3
-       }, UU.getMetricsCookies()).catch((UU => (console.error("Bad response from the server when trying to change name:", oU, UU), {
-         outcome: "failed",
-         failure: nU(UU)
-       })))
+       for (let uU = 0; uU < gU.p; uU++)
+         if (pU(UU.getItemAtIdx(uU))) return uU;
+       return null
```

#### 446. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L13773` → after: `L41243-L41249`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R41243) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L41243-L41249)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/98.js#L41243-L41249) · [Before (L13773)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/98.js#L13773)

```diff
-       return "outcome" in UU && "failed" === UU.outcome
+       let uU = 0;
+       for (let tU = 0; tU < gU.p; tU++) {
+         const aU = UU.getItemAtIdx(tU);
+         var FU;
+         if (pU(aU)) uU += null !== (FU = aU.amount) && void 0 !== FU ? FU : 1
+       }
+       return uU
```

#### 447. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L13776-L13779` → after: `L41252-L41258`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R41252) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L41252-L41258)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/98.js#L41252-L41258) · [Before (L13776-L13779)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/98.js#L13776-L13779)

```diff
-     function PU(UU) {
-       return console.error("Error when trying to get with new name from DB", UU), {
-         outcome: "refused",
-         message: UU
+     function dU(UU, uU, FU, gU) {
+       if (FU !== tU.l.GLIDING && gU !== tU.l.GLIDING) return;
+       const pU = UU.Gy.mtU(uU);
+       if (pU.gliderFuelCooldownEnd = 0, FU === tU.l.GLIDING) {
+         var NU;
+         const FU = null === (NU = UU.Gy.eaU(uU)) || void 0 === NU ? void 0 : NU.inventory;
+         FU && null !== nU(FU) && UU.bloxd.startGliderFuelCooldown(uU, pU, aU.f.getFirecrackerCooldownMultiplier(FU.getItemAtSelectedSlot()))
```

#### 448. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L13782-L13800` → after: `L41261-L41262`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R41261) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L41261-L41262)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/98.js#L41261-L41262) · [Before (L13782-L13800)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/98.js#L13782-L13800)

```diff
-     async function pU(UU) {
-       const oU = await TU(UU, "/index/name/random", {});
-       return hU(oU) ? oU : "err" in oU ? PU(oU.err) : (UU.setPlayerName(oU.name), {
-         outcome: "changed",
-         name: oU.name
-       })
-     }
-     async function mU(UU, oU) {
-       const yU = await TU(UU, "/index/name/update", {
-         name: oU
-       });
-       return hU(yU) ? yU : "err" in yU ? PU(yU.err) : yU.nameExists ? {
-         outcome: "taken"
-       } : (UU.setPlayerName(oU), {
-         outcome: "changed",
-         name: oU
- ... (3 more removed lines; see GitHub link above)
+   },
+   40125: (UU, uU, FU) => {
```

#### 449. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L13802-L13818` → after: `L41264-L41265`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R41264) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L41264-L41265)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/98.js#L41264-L41265) · [Before (L13802-L13818)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/98.js#L13802-L13818)

```diff
-       let yU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Math.random;
-       const qU = 1 === oU ? 1 : 10 ** (oU - 1),
-         DU = String(qU + Math.floor(yU() * (10 ** oU - qU)));
-       return `${UU.slice(0,RU.k-oU)}${DU}`
-     }
-     const wU = [1, 2, 3, 4];
-     async function KU(UU, oU) {
-       const yU = await mU(UU, oU);
-       if ("taken" !== yU.outcome) return yU;
-       for (const qU of wU) {
-         const yU = CU(oU, qU),
-           RU = await mU(UU, yU);
-         if ("taken" !== RU.outcome) return RU
-       }
-       return {
-         outcome: "taken"
- ... (1 more removed lines; see GitHub link above)
+       var FU, tU, aU, gU, pU, nU, NU, dU;
+       return UU.name === uU.name && ((null === (FU = UU.attributes) || void 0 === FU || null === (tU = FU.customAttributes) || void 0 === tU ? void 0 : tU.stackKey) === (null === (aU = uU.attributes) || void 0 === aU || null === (gU = aU.customAttributes) || void 0 === gU ? void  … [truncated]
```

#### 450. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L13821` → after: `L41271`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R41271) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L41271)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/98.js#L41271) · [Before (L13821)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/98.js#L13821)

```diff
-   36365: (UU, oU, yU) => {
+   41351: (UU, uU, FU) => {
```

#### 451. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L13824` → after: `L41275-L41279`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R41275) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L41275-L41279)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/98.js#L41275-L41279) · [Before (L13824)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/98.js#L13824)

```diff
-       g: () => MU
+       e: () => pU,
+       h: () => dU,
+       j: () => oU,
+       k: () => AU,
+       l: () => aU
```

#### 452. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L13826-L13829` → after: `L41281`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R41281) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L41281)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/98.js#L41281) · [Before (L13826-L13829)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/98.js#L13826-L13829)

```diff
-     var qU = yU(21);
-     const RU = 24,
-       DU = "farNametags",
-       VU = 1e5;
+     var tU = FU(3443);
```

#### 453. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L13831-L13833` → after: `L41283-L41285`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R41283) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L41283-L41285)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/98.js#L41283-L41285) · [Before (L13831-L13833)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/98.js#L13831-L13833)

```diff
-     function kU() {
-       var UU;
-       return null === (UU = qU.e.get("showDistantNametags")) || void 0 === UU || UU
+     function aU(UU) {
+       const uU = new tU.l(`blockBreakDrop|${UU}`);
+       return () => uU.next()
```

#### 454. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L13836-L13842` → after: `L41288-L41289`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R41288) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L41288-L41289)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/98.js#L41288-L41289) · [Before (L13836-L13842)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/98.js#L13836-L13842)

```diff
-     function MU() {
-       var UU;
-       return null !== (UU = function() {
-         const UU = new URLSearchParams(window.location.search).get(DU),
-           oU = null === UU || "" === UU ? NaN : Number(UU);
-         return Number.isFinite(oU) && oU >= 0 ? Math.min(oU, VU) : null
-       }()) && void 0 !== UU ? UU : kU() ? 0 : RU
+     function gU(UU) {
+       UU.gravityMultiplier = 2, UU.friction = 4, UU.YA = .02, UU.uK = 0, UU.fluidDrag = .2
```

#### 455. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L13858-L13865` → after: `L41292-L41303`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R41292) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L41292-L41303)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/98.js#L41292-L41303) · [Before (L13858-L13865)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/98.js#L13858-L13865)

```diff
-     function ZU() {
-       if (kU.g) return;
-       const UU = (0, RU.pageOperatingSystem)();
-       if ("android" !== UU && "windows" !== UU || (0, kU.d)("webgl_default")) return;
-       if ("windows" === UU) return UU => "qualcomm" === (0, RU.normaliseGpuVendor)((0, VU.c)(UU).vendor);
-       const oU = (0, DU.k)(),
-         yU = null === oU ? (0, qU.t)() : (0, qU.i)(oU.vendor, oU.renderer);
-       return null !== yU && MU.has(yU) ? UU => (0, qU.p)((0, VU.c)(UU).vendor, yU) : void 0
+     function pU(UU, uU) {
+       return [UU[0] + .2 * uU() + .4, UU[1] + .5, UU[2] + .2 * uU() + .4]
+     }
+     const nU = .01;
+ 
+     function NU(UU) {
+       return [nU - UU() * nU * 2, .05, nU - UU() * nU * 2]
+     }
+ 
+     function dU(UU) {
+       const uU = Math.hypot(UU[0], UU[1], UU[2]);
+       return uU > 0 && Number.isFinite(uU) ? [UU[0] / uU, UU[1] / uU, UU[2] / uU] : null
```

#### 456. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L13869` → after: `L41307`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R41307) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L41307)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/98.js#L41307) · [Before (L13869)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/98.js#L13869)

```diff
-       return UU ? () => !0 : oU()
+       return [UU[0] + .5 * uU[0], UU[1] + .5 * uU[1], UU[2] + .5 * uU[2]]
```

#### 457. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L13871-L13883` → after: `L41309-L41311`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R41309) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L41309-L41311)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/98.js#L41309-L41311) · [Before (L13871-L13883)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/98.js#L13871-L13883)

```diff
-     async function TU(UU) {
-       try {
-         const oU = nU(UU, ZU),
-           yU = navigator.gpu;
-         if (void 0 === oU || void 0 === yU) return !1;
-         const qU = await (0, VU.k)(yU, {
-           seed: !1,
-           compatibility: oU
-         });
-         return "string" !== typeof qU && qU.compatibility && !(0, VU.g)(qU.adapter)
-       } catch (oU) {
-         return console.error("WebGPU compatibility-mode adapter request failed.", oU), !1
-       }
+ 
+     function oU(UU) {
+       return [3.5 / 30 * UU[0], 7 / 30 * UU[1], 3.5 / 30 * UU[2]]
```

#### 458. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L13886` → after: `L41314`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R41314) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L41314)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/98.js#L41314) · [Before (L13886)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/98.js#L13886)

```diff
-   36495: (UU, oU, yU) => {
+   41515: (UU, uU, FU) => {
```

#### 459. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L13888-L14071` → after: `L41316-L41338`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R41316) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L41316-L41338)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/98.js#L41316-L41338) · [Before (L13888-L14071)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/98.js#L13888-L14071)

```diff
-       c: () => RU,
-       g: () => VU
-     });
-     const qU = [{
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
-       suffix: "SQig"
-     }, {
- ... (168 more removed lines; see GitHub link above)
+       d: () => tU,
+       g: () => gU
+     });
+     const tU = ["Chest", "Loot Chest", "Moonstone Chest"],
+       aU = [{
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
+ ... (7 more added lines; see GitHub link above)
```

#### 460. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L14074-L14100` → after: `L41341`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R41341) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L41341)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/98.js#L41341) · [Before (L14074-L14100)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/98.js#L14074-L14100)

```diff
-       let oU, yU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 3;
-       if ("number" === typeof UU) {
-         if (!Number.isFinite(UU)) return "0";
-         if (Math.abs(UU) < 100) {
-           const oU = UU < 0 ? "-" : "",
-             yU = Math.abs(UU);
-           return yU >= 10 ? `${oU}${yU.toFixed(1).replace(/\.0$/,"")}` : `${oU}${yU.toFixed(2).replace(/\.?0+$/,"")}`
-         }
-         oU = BigInt(Math.floor(UU))
-       } else oU = UU;
-       const RU = oU < 0n ? -oU : oU,
-         DU = oU < 0n ? "-" : "",
-         VU = RU.toString();
-       if (VU.length <= yU) return `${DU}${VU}`;
-       const kU = 3 * Math.floor((VU.length - 1) / 3);
-       if (kU < 3) return `${DU}${VU}`;
- ... (11 more removed lines; see GitHub link above)
+       return aU.find((uU => uU.exactMatch ? UU === uU.name : UU.includes(uU.name)))
```

#### 461. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L14102-L14106` → after: `L41343-L41410`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R41343) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L41343-L41410)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/98.js#L41343-L41410) · [Before (L14102-L14106)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/98.js#L14102-L14106)

```diff
-     const DU = qU.map((UU => {
-       let {
-         threshold: oU,
-         suffix: yU
-       } = UU;
+   },
+   40242: (UU, uU, FU) => {
+     function tU(UU) {
+       return UU.includes("Leaf Bed")
+     }
+ 
+     function aU(UU) {
+       return / Bed(?: Head)?(?:\||$)/.test(UU) && !tU(UU)
+     }
+ 
+     function gU(UU) {
+       return UU.includes(" Strongbed")
+     }
+ 
+     function pU(UU) {
+       return tU(UU) || aU(UU) || gU(UU)
+ ... (52 more added lines; see GitHub link above)
```

#### 462. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L14108-L14109` → after: `L41412-L41416`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R41412) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L41412-L41416)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/98.js#L41412-L41416) · [Before (L14108-L14109)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/98.js#L14108-L14109)

```diff
-         threshold: Number(oU),
-         suffix: yU
+         physicsBodyWidth: LU,
+         physicsBodyHeight: eU,
+         collideEntitiesWidthExpand: Math.max(0, bU - LU),
+         collideEntitiesHeightExpand: Math.max(0, qU - eU),
+         shadowSize: gU * UU * (null !== (FU = AU.modelScale) && void 0 !== FU ? FU : 1)
```

#### 463. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L14111-L14116` → after: `L41418-L41432`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R41418) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L41418-L41432)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/98.js#L41418-L41432) · [Before (L14111-L14116)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/98.js#L14111-L14116)

```diff
-     })).filter((UU => {
-       let {
-         threshold: oU
-       } = UU;
-       return Number.isFinite(oU)
-     }));
+     }
+   },
+   41039: (UU, uU, FU) => {
+     FU.d(uU, {
+       e: () => pU,
+       h: () => dU,
+       l: () => nU
+     });
+     var tU = FU(41041),
+       aU = FU(4686),
+       gU = FU.n(aU);
+ 
+     function pU(UU, uU, FU) {
+       return `${UU}|${uU}|${FU}`
+     }
```

#### 464. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L14119-L14131` → after: `L41435-L41441`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R41435) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L41435-L41441)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/98.js#L41435-L41441) · [Before (L14119-L14131)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/98.js#L14119-L14131)

```diff
-       const oU = Math.abs(UU),
-         yU = UU < 0 ? "-" : "";
-       for (const {
-           threshold: qU,
-           suffix: RU
-         }
-         of DU)
-         if (oU >= qU) {
-           const UU = oU / qU;
-           if (UU >= 1e3) return `${yU}${oU.toExponential(2).replace("e+","e")}`;
-           let DU;
-           return DU = UU >= 100 ? Math.floor(UU).toString() : UU >= 10 ? UU.toFixed(1).replace(/\.0$/, "") : UU.toFixed(2).replace(/\.?0+$/, ""), `${yU}${DU}${RU}`
-         } return `${yU}${oU}`
+       const [uU, FU, tU] = UU.split("|");
+       return [Number(uU), Number(FU), Number(tU)]
+     }
+     const NU = FU(221).e.Eo;
+ 
+     function dU(UU) {
+       return gU()(UU, [NU, NU, NU])
```

#### 465. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L14134` → after: `L41446`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R41446) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L41446)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/98.js#L41446) · [Before (L14134)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/98.js#L14134)

```diff
-   36434: (UU, oU, yU) => {
+   40995: (UU, uU, FU) => {
```

#### 466. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L14136-L14141` → after: `L41448`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R41448) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L41448)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/98.js#L41448) · [Before (L14136-L14141)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/98.js#L14136-L14141)

```diff
-       e: () => nU,
-       i: () => hU,
-       l: () => TU,
-       m: () => VU,
-       q: () => ZU,
-       s: () => MU
+       c: () => pU
```

#### 467. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L14143-L14147` → after: `L41450-L41454`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R41450) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L41450-L41454)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/98.js#L41450-L41454) · [Before (L14143-L14147)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/98.js#L14143-L14147)

```diff
-     var qU = yU(411);
-     const RU = ["Wood Enchanting Table", "Stone Enchanting Table", "Iron Enchanting Table", "Gold Enchanting Table", "Diamond Enchanting Table"],
-       DU = {
-         Damage: {
-           translationKey: "enchantments:damageDescription"
+     var tU = FU(11314),
+       aU = FU(384);
+     const gU = {
+         Vines: {
+           upForceScalar: 1.05
```

#### 468. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L14149-L14150` → after: `L41456-L41457`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R41456) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L41456-L41457)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/98.js#L41456-L41457) · [Before (L14149-L14150)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/98.js#L14149-L14150)

```diff
-         "Attack Speed": {
-           translationKey: "enchantments:attackSpeedDescription"
+         "Maple Ladder": {
+           upForceScalar: 1.05
```

#### 469. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L14152-L14153` → after: `L41459-L41460`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R41459) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L41459-L41460)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/98.js#L41459-L41460) · [Before (L14152-L14153)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/98.js#L14152-L14153)

```diff
-         "Critical Damage": {
-           translationKey: "enchantments:criticalDamageDescription"
+         "Pine Ladder": {
+           upForceScalar: 1.05
```

#### 470. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L14155-L14156` → after: `L41462-L41463`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R41462) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L41462-L41463)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/98.js#L41462-L41463) · [Before (L14155-L14156)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/98.js#L14155-L14156)

```diff
-         Protection: {
-           translationKey: "enchantments:protectionDescription"
+         "Plum Ladder": {
+           upForceScalar: 1.05
```

#### 471. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L14158-L14159` → after: `L41465-L41466`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R41465) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L41465-L41466)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/98.js#L41465-L41466) · [Before (L14158-L14159)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/98.js#L14158-L14159)

```diff
-         Health: {
-           translationKey: "enchantments:healthDescription"
+         "Cedar Ladder": {
+           upForceScalar: 1.25
```

#### 472. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L14161-L14162` → after: `L41468-L41469`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R41468) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L41468-L41469)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/98.js#L41468-L41469) · [Before (L14161-L14162)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/98.js#L14161-L14162)

```diff
-         "Health Regen": {
-           translationKey: "enchantments:healthRegenDescription"
+         "Aspen Ladder": {
+           upForceScalar: 1.05
```

#### 473. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L14164-L14165` → after: `L41471-L41472`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R41471) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L41471-L41472)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/98.js#L41471-L41472) · [Before (L14164-L14165)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/98.js#L14164-L14165)

```diff
-         "Stomp Damage": {
-           translationKey: "enchantments:stompDamageDescription"
+         "Jungle Ladder": {
+           upForceScalar: 1.25
```

#### 474. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L14167-L14168` → after: `L41474-L41475`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R41474) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L41474-L41475)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/98.js#L41474-L41475) · [Before (L14167-L14168)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/98.js#L14167-L14168)

```diff
-         "Knockback Resist": {
-           translationKey: "enchantments:knockbackResistDescription"
+         "Palm Ladder": {
+           upForceScalar: 1.25
```

#### 475. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L14170-L14171` → after: `L41477-L41478`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R41477) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L41477-L41478)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/98.js#L41477-L41478) · [Before (L14170-L14171)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/98.js#L14170-L14171)

```diff
-         "Arrow Speed": {
-           translationKey: "enchantments:arrowSpeedDescription"
+         "Pear Ladder": {
+           upForceScalar: 1.05
```

#### 476. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L14173-L14174` → after: `L41480-L41481`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R41480) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L41480-L41481)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/98.js#L41480-L41481) · [Before (L14173-L14174)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/98.js#L14173-L14174)

```diff
-         "Arrow Damage": {
-           translationKey: "enchantments:arrowDamageDescription"
+         "Cherry Ladder": {
+           upForceScalar: 1.05
```

#### 477. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L14176-L14177` → after: `L41483-L41484`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R41483) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L41483-L41484)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/98.js#L41483-L41484) · [Before (L14176-L14177)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/98.js#L14176-L14177)

```diff
-         "Quick Charge": {
-           translationKey: "enchantments:quickChargeDescription"
+         "Spectral Ladder": {
+           upForceScalar: 1.05
```

#### 478. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L14179-L14180` → after: `L41486-L41487`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R41486) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L41486-L41487)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/98.js#L41486-L41487) · [Before (L14179-L14180)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/98.js#L14179-L14180)

```diff
-         "Break Speed": {
-           translationKey: "enchantments:breakSpeedDescription"
+         "Mango Ladder": {
+           upForceScalar: 1.05
```

#### 479. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L14182-L14183` → after: `L41489-L41490`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R41489) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L41489-L41490)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/98.js#L41489-L41490) · [Before (L14182-L14183)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/98.js#L14182-L14183)

```diff
-         Momentum: {
-           translationKey: "enchantments:momentumDescription"
+         "Iron Ladder": {
+           upForceScalar: 1.4
```

#### 480. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L14185-L14186` → after: `L41492-L41493`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R41492) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L41492-L41493)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/98.js#L41492-L41493) · [Before (L14185-L14186)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/98.js#L14185-L14186)

```diff
-         "Mining Yield": {
-           translationKey: "enchantments:miningYieldDescription"
+         "Maple Trapdoor": {
+           upForceScalar: .95
```

#### 481. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L14188-L14189` → after: `L41495-L41496`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R41495) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L41495-L41496)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/98.js#L41495-L41496) · [Before (L14188-L14189)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/98.js#L14188-L14189)

```diff
-         "Farming Yield": {
-           translationKey: "enchantments:farmingYieldDescription"
+         "Pine Trapdoor": {
+           upForceScalar: .95
```

#### 482. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L14191-L14192` → after: `L41498-L41499`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R41498) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L41498-L41499)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/98.js#L41498-L41499) · [Before (L14191-L14192)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/98.js#L14191-L14192)

```diff
-         "Mining Aura": {
-           translationKey: "enchantments:miningAuraDescription"
+         "Plum Trapdoor": {
+           upForceScalar: .95
```

#### 483. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L14194-L14195` → after: `L41501-L41502`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R41501) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L41501-L41502)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/98.js#L41501-L41502) · [Before (L14194-L14195)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/98.js#L14194-L14195)

```diff
-         "Digging Aura": {
-           translationKey: "enchantments:diggingAuraDescription"
+         "Cedar Trapdoor": {
+           upForceScalar: .95
```

#### 484. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L14197-L14198` → after: `L41504-L41505`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R41504) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L41504-L41505)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/98.js#L41504-L41505) · [Before (L14197-L14198)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/98.js#L14197-L14198)

```diff
-         "Lumber Aura": {
-           translationKey: "enchantments:lumberAuraDescription"
+         "Aspen Trapdoor": {
+           upForceScalar: .95
```

#### 485. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L14200-L14201` → after: `L41507-L41508`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R41507) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L41507-L41508)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/98.js#L41507-L41508) · [Before (L14200-L14201)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/98.js#L14200-L14201)

```diff
-         "Farming Aura": {
-           translationKey: "enchantments:farmingAuraDescription"
+         "Jungle Trapdoor": {
+           upForceScalar: .95
```

#### 486. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L14203-L14204` → after: `L41510-L41511`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R41510) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L41510-L41511)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/98.js#L41510-L41511) · [Before (L14203-L14204)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/98.js#L14203-L14204)

```diff
-         "Horizontal Knockback": {
-           translationKey: "enchantments:horizontalKnockbackDescription"
+         "Palm Trapdoor": {
+           upForceScalar: .95
```

#### 487. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L14206-L14207` → after: `L41513-L41514`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R41513) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L41513-L41514)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/98.js#L41513-L41514) · [Before (L14206-L14207)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/98.js#L14206-L14207)

```diff
-         "Vertical Knockback": {
-           translationKey: "enchantments:verticalKnockbackDescription"
+         "Pear Trapdoor": {
+           upForceScalar: .95
```

#### 488. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L14209-L14210` → after: `L41516-L41517`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R41516) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L41516-L41517)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/98.js#L41516-L41517) · [Before (L14209-L14210)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/98.js#L14209-L14210)

```diff
-         "Firecracker Cooldown": {
-           translationKey: "enchantments:firecrackerCooldownDescription"
+         "Cherry Trapdoor": {
+           upForceScalar: .95
```

#### 489. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L14212-L14213` → after: `L41519-L41520`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R41519) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L41519-L41520)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/98.js#L41519-L41520) · [Before (L14212-L14213)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/98.js#L14212-L14213)

```diff
-         "Firecracker Boost": {
-           translationKey: "enchantments:firecrackerBoostDescription"
+         "Spectral Trapdoor": {
+           upForceScalar: .95
```

#### 490. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L14215-L14216` → after: `L41522-L41523`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R41522) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L41522-L41523)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/98.js#L41522-L41523) · [Before (L14215-L14216)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/98.js#L14215-L14216)

```diff
-         "Gliding Speed": {
-           translationKey: "enchantments:glidingSpeedDescription"
+         "Mango Trapdoor": {
+           upForceScalar: .95
```

#### 491. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L14218-L14224` → after: `L41525-L41534`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R41525) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L41525-L41534)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/98.js#L41525-L41534) · [Before (L14218-L14224)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/98.js#L14218-L14224)

```diff
-       };
- 
-     function VU(UU) {
-       var oU;
-       return null !== (oU = DU[UU]) && void 0 !== oU ? oU : {
-         translationKey: ""
-       }
+       },
+       pU = (0, aU.$)(tU.o, (UU => {
+         var uU, FU, aU, pU, nU;
+         const NU = (0, tU.h)(UU);
+         return null !== (uU = null !== (FU = null === (aU = gU[NU]) || void 0 === aU ? void 0 : aU.upForceScalar) && void 0 !== FU ? FU : null === (pU = tU.o[UU]) || void 0 === pU || null === (nU = pU.climbableInside) || void 0 === nU ? void 0 : nU.upForceScalar) && void 0 !== uU … [truncated]
+       }), Float64Array)
+   },
+   41105: (UU, uU, FU) => {
+     function tU(UU, uU, FU, tU) {
+       return UU || uU && (FU > 0 || tU)
```

#### 492. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L14227-L14276` → after: `L41544-L41545`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R41544) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L41544-L41545)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/98.js#L41544-L41545) · [Before (L14227-L14276)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/98.js#L14227-L14276)

```diff
-       "Wood Enchanting Table": [{
-         min: 1,
-         max: 2
-       }, {
-         min: 3,
-         max: 4
-       }, {
-         min: 5,
-         max: 6
-       }],
-       "Stone Enchanting Table": [{
-         min: 2,
-         max: 4
-       }, {
-         min: 5,
-         max: 10
- ... (34 more removed lines; see GitHub link above)
+       ZH: 0,
+       released: !1
```

#### 493. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L14279-L14280` → after: `L41548-L41555`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R41548) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L41548-L41555)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/98.js#L41548-L41555) · [Before (L14279-L14280)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/98.js#L14279-L14280)

```diff
-     function MU(UU) {
-       return RU.includes(UU)
+     function gU(UU, uU, FU, tU, gU, pU, nU) {
+       if (!uU || !FU || !tU) return aU;
+       if (UU.released) return UU;
+       const NU = gU ? UU.ZH + pU : 0;
+       return {
+         ZH: NU,
+         released: NU >= nU
+       }
```

#### 494. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L14283-L14285` → after: `L41558-L41559`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R41558) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L41558-L41559)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/98.js#L41558-L41559) · [Before (L14283-L14285)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/98.js#L14283-L14285)

```diff
-     function ZU(UU) {
-       var oU;
-       return !0 === (null === UU || void 0 === UU || null === (oU = UU.customAttributes) || void 0 === oU ? void 0 : oU.cannotEnchant)
+     function pU(UU, uU, FU) {
+       return !UU.released && (FU || !uU)
```

#### 495. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L14288-L14292` → after: `L41562-L41563`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R41562) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L41562-L41563)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/98.js#L41562-L41563) · [Before (L14288-L14292)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/98.js#L14288-L14292)

```diff
-     function nU(UU, oU) {
-       const {
-         max: yU
-       } = kU[UU].at(-1);
-       return oU <= yU
+     function nU(UU, uU, FU, tU, aU) {
+       return UU && uU && (0 !== FU[0] && !tU || 0 !== FU[2] && !aU)
```

#### 496. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L14295-L14321` → after: `L41574-L41588`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R41574) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L41574-L41588)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/98.js#L41574-L41588) · [Before (L14295-L14321)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/98.js#L14295-L14321)

```diff
-     function TU(UU) {
-       const oU = Math.sin(UU / 80),
-         yU = UU => {
-           if (UU <= 0) return 0;
-           if (UU > 1) return 1;
-           let oU = 0;
-           const yU = [1, 7, 21, 35, 35, 21, 7, 1];
-           for (let qU = 0; qU < yU.length; qU++) {
-             oU += (qU % 2 === 0 ? 1 : -1) * yU[qU] * Math.pow(UU, 2 + qU) / (2 + qU)
-           }
-           return 72 * oU
-         },
-         qU = .3 - .78 * oU,
-         RU = .5 - .78 * oU,
-         DU = .6 - .7 * oU,
-         VU = .8 - .6 * oU;
- ... (11 more removed lines; see GitHub link above)
+     function aU(UU, uU) {
+       return UU && uU === tU.o.DEFAULT
+     }
+     const gU = 150,
+       pU = 1.6,
+       nU = 65,
+       NU = 500,
+       dU = .6,
+       AU = .5;
+     class oU {
+       constructor() {
+         this.ft = 0, this.lt = 0, this.yVelocity = 0
+       }
+       reset() {
+         this.ft = 0, this.lt = 0, this.yVelocity = 0
```

#### 497. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L14325-L14333` → after: `L41592-L41597`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R41592) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L41592-L41597)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/98.js#L41592-L41597) · [Before (L14325-L14333)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/98.js#L14325-L14333)

```diff
-     function hU(UU, oU) {
-       const {
-         min: yU,
-         max: RU
-       } = kU[UU][oU], DU = qU.d.sampleUniformIntDistribution(yU, RU, "includeMax");
-       return {
-         ...TU(DU),
-         level: DU
-       }
+     function WU(UU, uU, FU, tU) {
+       let aU = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 1;
+       UU.ft = uU ? Math.min(UU.ft + pU / gU * aU, pU) : 0, 0 === FU ? UU.lt = 0 : tU ? UU.lt = aU : UU.lt += aU;
+       const oU = Math.min(UU.lt, gU) / gU,
+         WU = (nU + oU * NU) * FU;
+       return UU.yVelocity *= Math.pow(dU, aU), Math.abs(UU.yVelocity) < AU && (UU.yVelocity = 0), WU
```

#### 498. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L14336` → after: `L41600`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R41600) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L41600)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/98.js#L41600) · [Before (L14336)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/98.js#L14336)

```diff
-   36526: (UU, oU, yU) => {
+   41795: (UU, uU, FU) => {
```

#### 499. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L14338` → after: `L41602-L41603`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R41602) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L41602-L41603)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/98.js#L41602-L41603) · [Before (L14338)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/98.js#L14338)

```diff
-       d: () => qU
+       c: () => aU,
+       e: () => tU
```

#### 500. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L14340` → after: `L41605-L41607`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R41605) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L41605-L41607)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/98.js#L41605-L41607) · [Before (L14340)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/98.js#L14340)

```diff
-     const qU = 10
+     const tU = 25,
+       aU = 90;
+     Math.min(tU, aU)
```

#### 501. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L14342` → after: `L41609`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R41609) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L41609)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/98.js#L41609) · [Before (L14342)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/98.js#L14342)

```diff
-   36410: (UU, oU, yU) => {
+   40955: (UU, uU, FU) => {
```

#### 502. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L14345-L14348` → after: `L41612-L41613`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R41612) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L41612-L41613)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/98.js#L41612-L41613) · [Before (L14345-L14348)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/98.js#L14345-L14348)

```diff
-       f: () => RU,
-       g: () => kU,
-       k: () => DU,
-       n: () => VU
+       e: () => pU,
+       g: () => nU
```

#### 503. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L14350-L14354` → after: `L41615-L41850`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R41615) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L41615-L41850)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/98.js#L41615-L41850) · [Before (L14350-L14354)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/98.js#L14350-L14354)

```diff
-     const qU = 4194304,
-       RU = 16777216,
-       DU = 25,
-       VU = 4096,
-       kU = 8192
+     var tU = FU(402),
+       aU = FU.n(tU),
+       gU = FU(384);
+     let pU, nU, NU;
+     var dU, AU, oU, WU, KU, xU, LU, eU, bU;
+     const qU = [140, 0, 1, 33, 117, "a", "i", "g", 5, "f", "d", 8, 255, "length", 2, 146, 40, "undefined", void 0, "c", 4, 203, 229, 63, 6, "fromCodePoint", 7, 12, "push", 71, "b", 3, !0, 256, 65537, 100, 30, 119, 84, 9, 246, 91, 8191, 88, 13, 14, 96, "h", 249, 241, 188, 45, 62,  … [truncated]
+ 
+     function CU(...UU) {
+       return UU[qU[13]] = qU[2], typeof dU[UU[qU[1]]] === qU[17] ? dU[UU[qU[1]]] = function(...UU) {
+         for (EU(UU[qU[13]] = qU[2], UU[qU[5]] = '6tDLHnflOJXCjWKSoNmMQ,@z(xk{!)5.U[3iAY*P`EI71<eG0r~h%;Vu|w#ds4a/v2B^&}]yFc?8pb+T9"Rq=_$:Zg>', UU[-qU[0]] = "" + (UU[qU[1]] || ""), UU[-qU[4]] = UU[-qU[0]].length, UU[qU[10]] = [], UU[qU[8]] = qU[1], UU[qU[9]] = qU[1], UU[qU[7]] = - … [truncated]
+           if (UU[qU[6]] = UU[qU[5]].indexOf(UU[-qU[0]][UU[-qU[3]]]), UU[qU[6]] !== -qU[2])
+             if (UU[qU[7]] < qU[1]) UU[qU[7]] = UU[qU[6]];
+             else {
+               EU(UU[qU[7]] += UU[qU[6]] * qU[41], UU[qU[8]] |= UU[qU[7]] << UU[qU[9]], UU[qU[9]] += (UU[qU[7]] & qU[42]) > qU[43] ? qU[44] : qU[45]);
+               do {
+                 EU(UU[qU[10]].push(UU[qU[8]] & qU[12]), UU[qU[8]] >>= qU[11], UU[qU[9]] -= qU[11])
+ ... (220 more added lines; see GitHub link above)
```

#### 504. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L14356` → after: `L41852`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R41852) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L41852)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/98.js#L41852) · [Before (L14356)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/98.js#L14356)

```diff
-   36405: (UU, oU, yU) => {
+   41715: (UU, uU, FU) => {
```

#### 505. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L14359-L14365` → after: `L41855`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R41855) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L41855)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/98.js#L41855) · [Before (L14359-L14365)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/98.js#L14359-L14365)

```diff
-       e: () => MU,
-       i: () => RU,
-       m: () => kU,
-       q: () => VU,
-       t: () => nU,
-       v: () => ZU,
-       x: () => TU
+       f: () => AU
```

#### 506. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L14367-L14374` → after: `L41857-L41886`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R41857) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L41857-L41886)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/98.js#L41857-L41886) · [Before (L14367-L14374)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/98.js#L14367-L14374)

```diff
-     var qU = yU(36410);
-     const RU = "/v1/part",
-       DU = "/v1/finish",
-       VU = "/v1/release",
-       kU = "/v1/relay",
-       MU = qU.d,
-       ZU = 6e4,
-       nU = 15e3;
+     const tU = .001,
+       aU = .001,
+       gU = [0, 0, 0, 1, 1, 1];
+ 
+     function pU(UU, uU, FU) {
+       const tU = Math.floor(uU.base[0] + aU),
+         pU = Math.floor(uU.max[0] - aU),
+         nU = Math.floor(uU.base[2] + aU),
+         NU = Math.floor(uU.max[2] - aU);
+       let dU = -1 / 0;
+       for (let AU = tU; AU <= pU; AU++)
+         for (let tU = nU; tU <= NU; tU++) {
+           const pU = UU(AU, FU, tU);
+           if (!pU) continue;
+           const nU = Array.isArray(pU) ? pU : gU;
+           for (let UU = 0; UU < nU.length; UU += 6) uU.base[0] < AU + nU[UU + 3] - aU && uU.max[0] > AU + nU[UU] + aU && uU.base[1] < FU + nU[UU + 4] - aU && uU.max[1] > FU + nU[UU + 1] + aU && uU.base[2] < tU + nU[UU + 5] - aU && uU.max[2] > tU + nU[UU + 2] + aU && FU + nU[UU +  … [truncated]
+ ... (14 more added lines; see GitHub link above)
```

#### 507. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L14377` → after: `L41889-L41957`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R41889) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L41889-L41957)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/98.js#L41889-L41957) · [Before (L14377)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/98.js#L14377)

```diff
-       return Math.ceil(UU / 16384 * 1e3)
+       return UU.B_ && UU.YA > 0 && UU.depenetrate && null === UU.M_
+     }
+     const dU = {
+       base: [0, 0, 0],
+       max: [0, 0, 0]
+     };
+ 
+     function AU(UU, uU, FU) {
+       const gU = FU.base[1],
+         NU = Math.floor(gU),
+         AU = pU(UU, FU, NU),
+         oU = AU - gU;
+       if (!(oU >= tU)) return 0;
+       if (nU(uU, FU, NU)) return 0;
+       const WU = dU;
+       for (let tU = 0; tU < 3; tU++) WU.base[tU] = FU.base[tU], WU.max[tU] = FU.max[tU];
+ ... (53 more added lines; see GitHub link above)
```

#### 508. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L14380-L14383` → after: `L42003-L42004`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R42003) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L42003-L42004)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/98.js#L42003-L42004) · [Before (L14380-L14383)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/98.js#L14380-L14383)

```diff
-   36387: () => {},
-   36518: () => {},
-   14764: UU => {
-     UU.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAgAAAAICAYAAADED76LAAAAaUlEQVR4AWyOQQ6AIAwECwGNr/HkYzz4Hy9+WEkq01BDDCRDy3ZbGo9rU2c/V+1Bj9JOeW7RokaTBO0zpDxJXmYJKXjdohlwOqbWi4YaJFIgcYEIaGAT+JvHCDNQ8El9ziQz/BdzE00vAAAA//+cTXaSAAAABklEQVQDAHI9N5g1NM74AAAAAElFTkSuQmCC … [truncated]
+   41319: UU => {
+     UU.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAgAAAAICAYAAADED76LAAAAKUlEQVQYGWM8CwQMeAATHjmw1JBQwAh06v8DBw4wCAoKMvz58+ccuq8A8vQKd2AxC9MAAAAASUVORK5CYII="
```

#### 509. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L14385-L14386` → after: `L42006-L42007`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R42006) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L42006-L42007)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/98.js#L42006-L42007) · [Before (L14385-L14386)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/98.js#L14385-L14386)

```diff
-   15926: UU => {
-     UU.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAgAAAAICAIAAABLbSncAAAAAXNSR0IArs4c6QAAAGBJREFUGJVNjjEOxEAIA+dW22Rpk2+nSndPZFtMewU6FBdIjJHx536+ABARUl7XCbjvyV9mJqX7BtY6RkS0t9bRc0op5ZuaGTAqtPZCpfG+AqSs8FFlulh7s6j7rh9d9wclFjd0V4Z2HAAAAABJRU5ErkJggg=="
+   41291: UU => {
+     UU.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAgAAAAICAYAAADED76LAAAANUlEQVQYGWM8CwQMeAATHjmw1JBQAHLp/wMHDvy/ePHi/4CAgP937tz5Ly6u+5/P3uw/KAgAgjwWhHm22JoAAAAASUVORK5CYII="
```

#### 510. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L14388-L14389` → after: `L42009-L42010`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R42009) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L42009-L42010)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/98.js#L42009-L42010) · [Before (L14388-L14389)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/98.js#L14388-L14389)

```diff
-   17426: UU => {
-     UU.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAgAAAAICAIAAABLbSncAAAAbUlEQVR4nESOSwqAMAxEow0pive/gIcTBBdSsZh+NG20DlnkM8MLhnXuzHSnAwBaI8LIV2RXOiIkaGfMKfXGyByZparbyQZpGNUV/KaHGrWowZKVgSx8Qr8vzdXgAkYFCIn9mZP7E8pQ1Q9fzAMAAP//PTNTFgAAAAZJREFUAwAk1D9dXrbJngAAAABJRU5E … [truncated]
+   41306: UU => {
+     UU.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAgAAAAICAYAAADED76LAAAAKUlEQVQYGWM8CwQMeAATHjmw1JBQwAh06v8DBw4wCAoKMvz58+ccuq8A8vQKd2AxC9MAAAAASUVORK5CYII="
```

#### 511. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L14391-L14392` → after: `L42012-L42066`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R42012) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L42012-L42066)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/98.js#L42012-L42066) · [Before (L14391-L14392)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/98.js#L14391-L14392)

```diff
-   17948: UU => {
-     UU.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAgAAAAICAIAAABLbSncAAAAAXNSR0IArs4c6QAAAE1JREFUGJVNjsEOwDAIQp/GZv3/j+xx5zVbsh0wZFxEImCsc88RRwHsB5OaI8SA636hjwosNXSUWuRTphxp5iahHX+pozQs+Yt0rU1SPg0CIfgDMgomAAAAAElFTkSuQmCC"
+   41289: (UU, uU, FU) => {
+     FU.d(uU, {
+       e: () => tU,
+       h: () => gU,
+       l: () => aU,
+       o: () => nU,
+       p: () => pU
+     });
+     const tU = {
+         opaque: 1,
+         emissive: 2,
+         vegetation: 4,
+         dirt: 8,
+         sand: 16,
+         rock: 32,
+         slab: 64,
+ ... (39 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/99.js` (rnibpp.06cc369f → gn1nl.b9ab5dee)

- **File**: `bundles/bloxd.io/chunks/js/99.js` (7 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053ae)

#### 1. `bundles/bloxd.io/chunks/js/99.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053aeR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053ae) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/99.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/99.js#L4)

```diff
-   6202: (UU, oU, yU) => {
+   6279: (UU, uU, FU) => {
```

#### 2. `bundles/bloxd.io/chunks/js/99.js` (Changed code · before: `L8-L9` → after: `L7-L8`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053aeR7) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053ae) · [After (L7-L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/99.js#L7-L8) · [Before (L8-L9)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/99.js#L8-L9)

```diff
-       g: () => hU,
-       h: () => VU,
+       f: () => oF,
+       j: () => Yu,
```

#### 3. `bundles/bloxd.io/chunks/js/99.js` (Changed code · before: `L11` → after: `L10-L18`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053aeR10) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053ae) · [After (L10-L18)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/99.js#L10-L18) · [Before (L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/99.js#L11)

```diff
-       n: () => pU
+       n: () => Hu,
+       p: () => Vu,
+       q: () => Iu,
+       r: () => lu,
+       v: () => cu,
+       x: () => AF,
+       A: () => dF,
+       E: () => Ou,
+       F: () => ru
```

#### 4. `bundles/bloxd.io/chunks/js/99.js` (Changed code · before: `L13-L31` → after: `L20-L402`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053aeR20) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053ae) · [After (L20-L402)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/99.js#L20-L402) · [Before (L13-L31)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/99.js#L13-L31)

```diff
-     var qU = yU(1667),
-       RU = yU(6205);
-     const DU = "skyblock_hub";
- 
-     function VU() {
-       var UU;
-       const oU = (0, qU.d)();
-       return oU.gameNameWithVariation !== DU || null === oU.websocketUrl ? null : `${oU.websocketUrl} ${null!==(UU=oU.lobbyName)&&void 0!==UU?UU:""}`
-     }
-     const kU = new Map([
-         ["richest", "rich"],
-         ["skill_level_v2_foraging", "forag"],
-         ["skill_level_v2_combat", "combat"],
-         ["skill_level_v2_mining", "mining"],
-         ["skill_level_v2_farming", "farm"],
-         ["skill_level_v2_fishing", "fish"]
- ... (3 more removed lines; see GitHub link above)
+     var tU = FU(2863);
+     const aU = Function.prototype.toString,
+       gU = RegExp.prototype.exec,
+       pU = Reflect.apply,
+       nU = Function.prototype.call,
+       NU = Function.prototype.apply,
+       dU = Function.prototype.bind,
+       AU = Object.defineProperty,
+       oU = Uint8Array;
+     let WU, KU;
+     try {
+       WU = globalThis.crypto, KU = void 0 === WU || null === WU ? void 0 : WU.getRandomValues
+     } catch {}
+     const xU = "bloxdBindApply";
+     let LU;
+     try {
+ ... (367 more added lines; see GitHub link above)
```

#### 5. `bundles/bloxd.io/chunks/js/99.js` (Changed code · before: `L33-L122` → after: `L404-L430`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053aeR404) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053ae) · [After (L404-L430)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/99.js#L404-L430) · [Before (L33-L122)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/99.js#L33-L122)

```diff
-       TU = new Map;
- 
-     function hU() {
-       ZU.clear(), nU = null
-     }
- 
-     function PU(UU, oU, yU, qU) {
-       var DU, hU;
-       const PU = VU();
-       if (null === PU) return;
-       PU !== nU && (ZU.clear(), nU = PU);
-       const pU = (0, RU.n)(UU, {}),
-         mU = "string" === typeof pU.opts ? pU.opts : null,
-         CU = "string" === typeof pU.top ? pU.top : null,
-         wU = JSON.stringify(null !== (DU = pU.around) && void 0 !== DU ? DU : null),
-         KU = function(UU) {
- ... (74 more removed lines; see GitHub link above)
+       tF = !1;
+ 
+     function aF() {
+       try {
+         return globalThis.WebAssembly === ou
+       } catch {
+         return !1
+       }
+     }
+ 
+     function gF(UU) {
+       try {
+         return function(UU) {
+           const {
+             holder: uU,
+             key: FU,
+ ... (11 more added lines; see GitHub link above)
```

#### 6. `bundles/bloxd.io/chunks/js/99.js` (Changed code · before: `L145-L186` → after: `L433-L488`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053aeR433) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053ae) · [After (L433-L488)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/99.js#L433-L488) · [Before (L145-L186)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/99.js#L145-L186)

```diff
-           let RU = MU.d.VERTICAL_PADDING / 2;
-           for (const DU of qU) {
-             if (0 === DU.items.length) continue;
-             const {
-               width: UU,
-               height: qU,
-               sizes: VU
-             } = (0, MU.g)(DU.items.map((UU => UU.content)), oU, yU);
-             DU.items.forEach(((UU, oU) => {
-               UU.size = VU[oU]
-             })), DU.width = UU, DU.height = qU, DU.y = RU, RU += qU + MU.d.LINE_SPACING
-           }
-           return qU
-         }(qU.content, oU, yU);
-       let DU = 0,
-         VU = MU.d.VERTICAL_PADDING,
- ... (26 more removed lines; see GitHub link above)
+           return !0
+         }(UU)
+       } catch {
+         return !1
+       }
+     }
+ 
+     function pF(UU) {
+       const uU = `wh:${UU.code}`;
+       if ("punished" === UU.tier) return uU;
+       try {
+         return `${uU}${DU(nF(UU))}`
+       } catch {
+         return `${uU}${DU(void 0)}`
+       }
+     }
+ ... (40 more added lines; see GitHub link above)
```

#### 7. `bundles/bloxd.io/chunks/js/99.js` (Changed code · before: `L188-L415` → after: `L490-L504`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053aeR490) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053ae) · [After (L490-L504)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/99.js#L490-L504) · [Before (L188-L415)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/99.js#L188-L415)

```diff
-       }
-     }
-     var nU = yU(38696),
-       TU = yU(38752);
-     const hU = 256,
-       PU = 1024,
-       pU = {
-         width: 1,
-         height: 7 / 8
-       };
-     var mU = yU(6205);
-     const CU = {
-       leaderboard: ""
-     };
-     var wU = yU(38765),
-       KU = yU(38666);
- ... (212 more removed lines; see GitHub link above)
+       } finally {
+         rU(UU)
+       }
+     }
+ 
+     function AF() {
+       tF = !0
+     }
+ 
+     function oF() {
+       if (tF) return "wb";
+       if ((!(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0]) && dF(), null !== FF) return FF;
+       if (void 0 === ou) return "wn:unsupported";
+       const UU = (0, tU.q)();
+       return null === UU ? null : `wn:${UU}`
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/babylon-backend.js` (rnibpp.06cc369f → gn1nl.b9ab5dee)

- **File**: `bundles/bloxd.io/chunks/js/babylon-backend.js` (230 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115d)

#### 1. `bundles/bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115dR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115d) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/babylon-backend.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/babylon-backend.js#L4)

```diff
-   44484: (UU, oU, yU) => {
+   44887: (UU, uU, FU) => {
```

#### 2. `bundles/bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L11-L21` → after: `L11-L21`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115dR11) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115d) · [After (L11-L21)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/babylon-backend.js#L11-L21) · [Before (L11-L21)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/babylon-backend.js#L11-L21)

```diff
-     var qU = yU(44490),
-       RU = yU(40955);
-     class DU extends((0, qU.i)(RU.e)) {}(0, qU.k)(RU.e, DU);
-     var VU = yU(40214);
-     class kU extends((0, qU.i)(VU.h)) {}(0, qU.k)(VU.h, kU);
-     var MU = yU(40764);
-     class ZU extends((0, qU.i)(MU.e)) {}(0, qU.k)(MU.e, ZU);
-     var nU = yU(40229),
-       TU = yU(43636),
-       hU = yU(40227);
-     class PU extends((0, qU.i)(hU.i)) {
+     var tU = FU(44891),
+       aU = FU(41355);
+     class gU extends((0, tU.e)(aU.e)) {}(0, tU.g)(aU.e, gU);
+     var pU = FU(40637);
+     class nU extends((0, tU.e)(pU.g)) {}(0, tU.g)(pU.g, nU);
+     var NU = FU(41168);
+     class dU extends((0, tU.e)(NU.d)) {}(0, tU.g)(NU.d, dU);
+     var AU = FU(40655),
+       oU = FU(44034),
+       WU = FU(40652);
+     class KU extends((0, tU.e)(WU.g)) {
```

#### 3. `bundles/bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L23` → after: `L23`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115dR23) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115d) · [After (L23)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/babylon-backend.js#L23) · [Before (L23)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/babylon-backend.js#L23)

```diff
-         super(UU, oU, yU), (0, nU.i)(UU)
+         super(UU, uU, FU), (0, AU.f)(UU)
```

#### 4. `bundles/bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L26` → after: `L26`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115dR26) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115d) · [After (L26)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/babylon-backend.js#L26) · [Before (L26)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/babylon-backend.js#L26)

```diff
-         (0, nU.k)(this._material), super.dispose(UU)
+         (0, AU.i)(this._material), super.dispose(UU)
```

#### 5. `bundles/bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L28-L29` → after: `L28-L29`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115dR28) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115d) · [After (L28-L29)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/babylon-backend.js#L28-L29) · [Before (L28-L29)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/babylon-backend.js#L28-L29)

```diff
-     }(0, qU.k)(hU.i, PU), (0, hU.l)({
-       disableUnusedSpecularTerm: qU.e,
+     }(0, tU.g)(WU.g, KU), (0, WU.k)({
+       disableUnusedSpecularTerm: tU.d,
```

#### 6. `bundles/bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L32-L41` → after: `L32-L41`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115dR32) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115d) · [After (L32-L41)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/babylon-backend.js#L32-L41) · [Before (L32-L41)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/babylon-backend.js#L32-L41)

```diff
-     var pU = yU(41689);
-     class mU extends((0, qU.i)(pU.h)) {}(0, qU.k)(pU.h, mU);
-     var CU = yU(41806),
-       wU = yU(40093),
-       KU = yU(41080),
-       FU = yU(40225);
-     class eU extends((0, qU.i)(CU.c)) {}(0, qU.k)(CU.c, eU);
-     class lU extends((0, qU.i)(wU.d)) {}(0, qU.k)(wU.d, lU);
-     class sU extends((0, qU.i)(KU.l)) {}(0, qU.k)(KU.l, sU);
-     class rU extends((0, qU.i)(FU.c)) {}(0, qU.k)(FU.c, rU)
+     var xU = FU(42059);
+     class LU extends((0, tU.e)(xU.i)) {}(0, tU.g)(xU.i, LU);
+     var eU = FU(42171),
+       bU = FU(40520),
+       qU = FU(41471),
+       CU = FU(40646);
+     class vU extends((0, tU.e)(eU.e)) {}(0, tU.g)(eU.e, vU);
+     class iU extends((0, tU.e)(bU.c)) {}(0, tU.g)(bU.c, iU);
+     class sU extends((0, tU.e)(qU.i)) {}(0, tU.g)(qU.i, sU);
+     class GU extends((0, tU.e)(CU.b)) {}(0, tU.g)(CU.b, GU)
```

#### 7. `bundles/bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L43` → after: `L43`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115dR43) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115d) · [After (L43)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/babylon-backend.js#L43) · [Before (L43)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/babylon-backend.js#L43)

```diff
-   55991: (UU, oU, yU) => {
+   56642: (UU, uU, FU) => {
```

#### 8. `bundles/bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L49-L61` → after: `L49-L61`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115dR49) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115d) · [After (L49-L61)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/babylon-backend.js#L49-L61) · [Before (L49-L61)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/babylon-backend.js#L49-L61)

```diff
-     var qU = yU(55996),
-       RU = (yU(43362), yU(44479), yU(43862), yU(56005)),
-       DU = yU(40080),
-       VU = yU(39972),
-       kU = yU(56015),
-       MU = yU(56024),
-       ZU = yU(40151),
-       nU = (yU(44490), yU(56038)),
-       TU = yU(56029),
-       hU = yU(41719),
-       PU = yU(56046),
-       pU = yU(43243),
-       mU = yU(41707);
+     var tU = FU(56645),
+       aU = (FU(43746), FU(44883), FU(44266), FU(56659)),
+       gU = FU(40512),
+       pU = FU(40392),
+       nU = FU(56664),
+       NU = FU(56673),
+       dU = FU(40577),
+       AU = (FU(44891), FU(56683)),
+       oU = FU(56678),
+       WU = FU(42094),
+       KU = FU(56686),
+       xU = FU(43635),
+       LU = FU(42078);
```

#### 9. `bundles/bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L64` → after: `L64`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115dR64) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115d) · [After (L64)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/babylon-backend.js#L64) · [Before (L64)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/babylon-backend.js#L64)

```diff
-       KU = mU.t,
+       qU = LU.w,
```

#### 10. `bundles/bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L68-L71` → after: `L68-L71`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115dR68) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115d) · [After (L68-L71)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/babylon-backend.js#L68-L71) · [Before (L68-L71)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/babylon-backend.js#L68-L71)

```diff
-       }, ((RU, DU) => `(${((UU,oU,yU)=>0===oU?`${UU} < 1`:oU===yU-1?`${UU} >= ${oU}`:`${UU} == ${oU}`)(UU,DU,oU)} ? ${yU(DU)} : ${qU})`)).join("\n\t\t+ "),
-       lU = (UU, oU, yU) => `vec4 ${UU}(int i) {\n\treturn ${eU("i",yU,(UU=>`gpuParticleSystem[${oU+UU}]`),"vec4(0.0)")};\n}\n`,
-       sU = `\n${lU("colorPositionsAt",FU(KU.colorPositions),mU.c/4)}\n${lU("color1At",FU(KU.color1),mU.c)}\n${lU("color2At",FU(KU.color2),mU.c)}\n${lU("velocityAt",FU(KU.HC),mU.c)}\n${lU("remapStopAt",FU(KU.remap),mU.c)}\nfloat componentAt(vec4 v, int j) {\n\treturn ${eU("j",4,(U … [truncated]
-       rU = (UU, oU, yU, qU) => UU ? `${yU}(${qU})` : `gpuParticleSystem[${oU} + ${qU}]`,
+       }, ((aU, gU) => `(${((UU,uU,FU)=>0===uU?`${UU} < 1`:uU===FU-1?`${UU} >= ${uU}`:`${UU} == ${uU}`)(UU,gU,uU)} ? ${FU(gU)} : ${tU})`)).join("\n\t\t+ "),
+       iU = (UU, uU, FU) => `vec4 ${UU}(int i) {\n\treturn ${vU("i",FU,(UU=>`gpuParticleSystem[${uU+UU}]`),"vec4(0.0)")};\n}\n`,
+       sU = `\n${iU("colorPositionsAt",CU(qU.colorPositions),LU.e/4)}\n${iU("color1At",CU(qU.color1),LU.e)}\n${iU("color2At",CU(qU.color2),LU.e)}\n${iU("velocityAt",CU(qU.Re),LU.e)}\n${iU("remapStopAt",CU(qU.remap),LU.e)}\nfloat componentAt(vec4 v, int j) {\n\treturn ${vU("j",4,(U … [truncated]
+       GU = (UU, uU, FU, tU) => UU ? `${FU}(${tU})` : `gpuParticleSystem[${uU} + ${tU}]`,
```

#### 11. `bundles/bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L73` → after: `L73`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115dR73) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115d) · [After (L73)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/babylon-backend.js#L73) · [Before (L73)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/babylon-backend.js#L73)

```diff
-       OU = UU => `\nprecision highp float;\nprecision highp int;\nprecision highp usampler2D;\n\n#define MAX_STOPS ${mU.c}\n#define COLOR_POSITIONS ${FU(KU.colorPositions)}\n#define COLOR1 ${FU(KU.color1)}\n#define COLOR2 ${FU(KU.color2)}\n#define VELOCITY ${FU(KU.HC)}\n#define R … [truncated]
+       hU = UU => `\nprecision highp float;\nprecision highp int;\nprecision highp usampler2D;\n\n#define MAX_STOPS ${LU.e}\n#define COLOR_POSITIONS ${CU(qU.colorPositions)}\n#define COLOR1 ${CU(qU.color1)}\n#define COLOR2 ${CU(qU.color2)}\n#define VELOCITY ${CU(qU.Re)}\n#define R … [truncated]
```

#### 12. `bundles/bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L75` → after: `L75`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115dR75) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115d) · [After (L75)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/babylon-backend.js#L75) · [Before (L75)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/babylon-backend.js#L75)

```diff
-     pU.c.ShadersStore[`${CU}VertexShader`] = OU(!1), pU.c.ShadersStore[`${CU}PixelShader`] = JU, pU.c.ShadersStore[`${wU}VertexShader`] = OU(!0), pU.c.ShadersStore[`${wU}PixelShader`] = JU;
+     xU.b.ShadersStore[`${eU}VertexShader`] = hU(!1), xU.b.ShadersStore[`${eU}PixelShader`] = EU, xU.b.ShadersStore[`${bU}VertexShader`] = hU(!0), xU.b.ShadersStore[`${bU}PixelShader`] = EU;
```

#### 13. `bundles/bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L78-L79` → after: `L78-L79`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115dR78) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115d) · [After (L78-L79)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/babylon-backend.js#L78-L79) · [Before (L78-L79)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/babylon-backend.js#L78-L79)

```diff
-     var QU = yU(41701),
-       AU = yU(56051);
+     var zU = FU(42070),
+       JU = FU(56688);
```

#### 14. `bundles/bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L82` → after: `L82`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115dR82) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115d) · [After (L82)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/babylon-backend.js#L82) · [Before (L82)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/babylon-backend.js#L82)

```diff
-         super(UU, oU, yU), this.renderer = yU, this.kC = qU, this.id = void 0, this.renderingGroupId = 0, this.layerMask = 268435455, this.records = void 0, this.uniforms = new Float32Array(mU.r), this.uniformBits = new Uint32Array(this.uniforms.buffer), this.ramp = null, this.ra … [truncated]
+         super(UU, uU, FU), this.renderer = FU, this.de = tU, this.id = void 0, this.renderingGroupId = 0, this.layerMask = 268435455, this.records = void 0, this.uniforms = new Float32Array(LU.o), this.uniformBits = new Uint32Array(this.uniforms.buffer), this.ramp = null, this.ra … [truncated]
```

#### 15. `bundles/bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L89-L91` → after: `L89-L91`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115dR89) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115d) · [After (L89-L91)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/babylon-backend.js#L89-L91) · [Before (L89-L91)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/babylon-backend.js#L89-L91)

```diff
-             const UU = Math.floor(DU / mU.o),
-               yU = Math.min(oU, (UU + 1) * mU.o);
-             qU.texSubImage2D(qU.TEXTURE_2D, 0, DU % mU.o * 4, UU, 4 * (yU - DU), 1, qU.RGBA_INTEGER, qU.UNSIGNED_INT, RU, DU * mU.g), DU = yU
+             const UU = Math.floor(gU / LU.l),
+               FU = Math.min(uU, (UU + 1) * LU.l);
+             tU.texSubImage2D(tU.TEXTURE_2D, 0, gU % LU.l * 4, UU, 4 * (FU - gU), 1, tU.RGBA_INTEGER, tU.UNSIGNED_INT, aU, gU * LU.i), gU = FU
```

#### 16. `bundles/bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L95` → after: `L95`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115dR95) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115d) · [After (L95)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/babylon-backend.js#L95) · [Before (L95)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/babylon-backend.js#L95)

```diff
-         const RU = qU.Ep();
+         const aU = tU.uL();
```

#### 17. `bundles/bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L98-L99` → after: `L98-L99`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115dR98) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115d) · [After (L98-L99)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/babylon-backend.js#L98-L99) · [Before (L98-L99)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/babylon-backend.js#L98-L99)

```diff
-           VU = Math.min(DU, mU.o);
-         this.records = RU.createRawTexture(null, 4 * VU, Math.ceil(DU / VU), nU.d.TEXTUREFORMAT_RGBA_INTEGER, !1, !1, nU.d.TEXTURE_NEAREST_SAMPLINGMODE, null, nU.d.TEXTURETYPE_UNSIGNED_INTEGER)
+           pU = Math.min(gU, LU.l);
+         this.records = aU.createRawTexture(null, 4 * pU, Math.ceil(gU / pU), AU.e.TEXTUREFORMAT_RGBA_INTEGER, !1, !1, AU.e.TEXTURE_NEAREST_SAMPLINGMODE, null, AU.e.TEXTURETYPE_UNSIGNED_INTEGER)
```

#### 18. `bundles/bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L102-L103` → after: `L102-L103`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115dR102) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115d) · [After (L102-L103)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/babylon-backend.js#L102-L103) · [Before (L102-L103)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/babylon-backend.js#L102-L103)

```diff
-         let UU = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : this.kC.getAnimationRatio() || 1;
-         const oU = this.kC.getFrameId();
+         let UU = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : this.de.getAnimationRatio() || 1;
+         const uU = this.de.getFrameId();
```

#### 19. `bundles/bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L116` → after: `L116`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115dR116) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115d) · [After (L116)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/babylon-backend.js#L116) · [Before (L116)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/babylon-backend.js#L116)

```diff
-         (0, AU.g)(this, this.uniforms, this.uniformBits, UU);
+         (0, JU.j)(this, this.uniforms, this.uniformBits, UU);
```

#### 20. `bundles/bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L119` → after: `L119`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115dR119) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115d) · [After (L119)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/babylon-backend.js#L119) · [Before (L119)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/babylon-backend.js#L119)

```diff
-         (0, AU.i)(this, this.rampTexels) && (0 === this.rampTexels.key.length ? (null === (oU = this.ramp) || void 0 === oU || oU.dispose(), this.ramp = null) : this.ramp ? this.ramp.update(this.rampTexels.texels) : this.ramp = TU.b.CreateRGBATexture(this.rampTexels.texels, mU.l, … [truncated]
+         (0, JU.k)(this, this.rampTexels) && (0 === this.rampTexels.key.length ? (null === (uU = this.ramp) || void 0 === uU || uU.dispose(), this.ramp = null) : this.ramp ? this.ramp.update(this.rampTexels.texels) : this.ramp = oU.e.CreateRGBATexture(this.rampTexels.texels, LU.k, … [truncated]
```

#### 21. `bundles/bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L129` → after: `L129`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115dR129) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115d) · [After (L129)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/babylon-backend.js#L129) · [Before (L129)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/babylon-backend.js#L129)

```diff
-         this.kC = UU, this.reportFailure = oU, this.failed = !1, this.engine = void 0, this.effect = void 0, this.multiplyEffect = void 0, this.linkingPair = !1, this.pairFailure = null, this.shader = CU, this.whiteRamp = void 0, this.vertexBuffers = {}, this.frame = new Float32A … [truncated]
+         this.de = UU, this.reportFailure = uU, this.failed = !1, this.engine = void 0, this.effect = void 0, this.multiplyEffect = void 0, this.linkingPair = !1, this.pairFailure = null, this.shader = eU, this.whiteRamp = void 0, this.vertexBuffers = {}, this.frame = new Float32A … [truncated]
```

#### 22. `bundles/bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L132` → after: `L132`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115dR132) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115d) · [After (L132)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/babylon-backend.js#L132) · [Before (L132)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/babylon-backend.js#L132)

```diff
-         null === qU && null !== yU ? (console.warn(`GPU particles link their fallback here: ${yU}`), this.reportFailure(yU, !0)) : null !== qU && this.fail(qU === bU ? bU : null !== yU && void 0 !== yU ? yU : qU)
+         null === tU && null !== FU ? (console.warn(`GPU particles link their fallback here: ${FU}`), this.reportFailure(FU, !0)) : null !== tU && this.fail(tU === ZU ? ZU : null !== FU && void 0 !== FU ? FU : tU)
```

#### 23. `bundles/bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L135-L138` → after: `L135-L138`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115dR135) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115d) · [After (L135-L138)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/babylon-backend.js#L135-L138) · [Before (L135-L138)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/babylon-backend.js#L135-L138)

```diff
-         const yU = mU.o * this.engine.getCaps().maxTextureSize;
-         oU > yU && this.warnOnce(`capacity:${UU}`, `particle system ${UU} holds ${yU} particles, not ${oU}: its records texture's limit`);
-         const qU = new HU(UU, Math.min(oU, yU), this, this.kC);
-         return this.kC.addParticleSystem(qU), qU
+         const FU = LU.l * this.engine.getCaps().maxTextureSize;
+         uU > FU && this.warnOnce(`capacity:${UU}`, `particle system ${UU} holds ${FU} particles, not ${uU}: its records texture's limit`);
+         const tU = new SU(UU, Math.min(uU, FU), this, this.de);
+         return this.de.addParticleSystem(tU), tU
```

#### 24. `bundles/bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L143` → after: `L143`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115dR143) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115d) · [After (L143)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/babylon-backend.js#L143) · [Before (L143)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/babylon-backend.js#L143)

```diff
-         for (const qU of (0, hU.j)(UU.blendMode))
+         for (const tU of (0, WU.h)(UU.blendMode))
```

#### 25. `bundles/bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L148` → after: `L148`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115dR148) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115d) · [After (L148)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/babylon-backend.js#L148) · [Before (L148)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/babylon-backend.js#L148)

```diff
-         this.kC._toBeDisposed.push(UU)
+         this.de._toBeDisposed.push(UU)
```

#### 26. `bundles/bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L151` → after: `L151`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115dR151) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115d) · [After (L151)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/babylon-backend.js#L151) · [Before (L151)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/babylon-backend.js#L151)

```diff
-         this.kC.removeParticleSystem(UU), UU.releaseGl()
+         this.de.removeParticleSystem(UU), UU.releaseGl()
```

#### 27. `bundles/bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L158` → after: `L158`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115dR158) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115d) · [After (L158)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/babylon-backend.js#L158) · [Before (L158)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/babylon-backend.js#L158)

```diff
-           kC: qU,
+           de: tU,
```

#### 28. `bundles/bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L164` → after: `L164`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115dR164) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115d) · [After (L164)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/babylon-backend.js#L164) · [Before (L164)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/babylon-backend.js#L164)

```diff
-           kU = null !== (oU = UU.ramp) && void 0 !== oU ? oU : this.whiteRamp;
+           nU = null !== (uU = UU.ramp) && void 0 !== uU ? uU : this.whiteRamp;
```

#### 29. `bundles/bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L166` → after: `L166`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115dR166) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115d) · [After (L166)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/babylon-backend.js#L166) · [Before (L166)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/babylon-backend.js#L166)

```diff
-         for (const MU of (0, hU.j)(UU.blendMode)) {
+         for (const NU of (0, WU.h)(UU.blendMode)) {
```

#### 30. `bundles/bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L168` → after: `L168`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115dR168) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115d) · [After (L168)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/babylon-backend.js#L168) · [Before (L168)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/babylon-backend.js#L168)

```diff
-           yU.enableEffect(oU), oU.setTexture("gpuParticleTexture", UU.texture.mirror), oU.setTexture("gpuParticleRampTexture", kU), oU._bindTexture("gpuParticleRecords", UU.records), oU.setMatrix("gpuParticleView", qU.getViewMatrix()), oU.setMatrix("gpuParticleProjection", qU.get … [truncated]
+           FU.enableEffect(uU), uU.setTexture("gpuParticleTexture", UU.texture.mirror), uU.setTexture("gpuParticleRampTexture", nU), uU._bindTexture("gpuParticleRecords", UU.records), uU.setMatrix("gpuParticleView", tU.getViewMatrix()), uU.setMatrix("gpuParticleProjection", tU.get … [truncated]
```

#### 31. `bundles/bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L170` → after: `L170`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115dR170) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115d) · [After (L170)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/babylon-backend.js#L170) · [Before (L170)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/babylon-backend.js#L170)

```diff
-         return yU.setAlphaMode(nU.d.ALPHA_DISABLE), VU
+         return FU.setAlphaMode(AU.e.ALPHA_DISABLE), pU
```

#### 32. `bundles/bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L190` → after: `L190`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115dR190) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115d) · [After (L190)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/babylon-backend.js#L190) · [Before (L190)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/babylon-backend.js#L190)

```diff
-             if (oU) return `${qU} ${oU}`
+             if (uU) return `${tU} ${uU}`
```

#### 33. `bundles/bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L199` → after: `L199`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115dR199) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115d) · [After (L199)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/babylon-backend.js#L199) · [Before (L199)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/babylon-backend.js#L199)

```diff
-         return UU === hU.d ? this.multiplyEffect : this.effect
+         return UU === WU.c ? this.multiplyEffect : this.effect
```

#### 34. `bundles/bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L204` → after: `L204`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115dR204) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115d) · [After (L204)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/babylon-backend.js#L204) · [Before (L204)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/babylon-backend.js#L204)

```diff
-           UU === this.shader && this.programFailed(null !== (qU = this.gl()) && void 0 !== qU && qU.isContextLost() ? bU : function(UU) {
+           UU === this.shader && this.programFailed(null !== (tU = this.gl()) && void 0 !== tU && tU.isContextLost() ? ZU : function(UU) {
```

#### 35. `bundles/bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L216` → after: `L216`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115dR216) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115d) · [After (L216)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/babylon-backend.js#L216) · [Before (L216)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/babylon-backend.js#L216)

```diff
-           for (const UU of this.kC.TY.slice()) UU instanceof HU && UU.disposeOnStop && UU.dispose()
+           for (const UU of this.de.bJ.slice()) UU instanceof SU && UU.disposeOnStop && UU.dispose()
```

#### 36. `bundles/bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L220-L221` → after: `L220-L221`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115dR220) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115d) · [After (L220-L221)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/babylon-backend.js#L220-L221) · [Before (L220-L221)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/babylon-backend.js#L220-L221)

```diff
-     var NU = yU(43215);
-     class zU extends NU.b {
+     var QU = FU(43605);
+     class rU extends QU.d {
```

#### 37. `bundles/bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L234-L250` → after: `L234-L250`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115dR234) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115d) · [After (L234-L250)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/babylon-backend.js#L234-L250) · [Before (L234-L250)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/babylon-backend.js#L234-L250)

```diff
-     var gU = yU(43575),
-       LU = yU(44469),
-       IU = yU(43340),
-       BU = yU(43550),
-       jU = yU(43543),
-       SU = yU(43468),
-       dU = yU(44538),
-       uU = yU(40410),
-       XU = yU(56053),
-       EU = yU(56061),
-       WU = yU(56066),
-       cU = yU(43497),
-       iU = yU(4555),
-       fU = yU(40281),
-       Uo = yU(43682),
-       oo = yU(40367),
- ... (1 more removed lines; see GitHub link above)
+     var BU = FU(43964),
+       MU = FU(44877),
+       XU = FU(43721),
+       RU = FU(43922),
+       fU = FU(43918),
+       lU = FU(43845),
+       OU = FU(44923),
+       TU = FU(40837),
+       HU = FU(56697),
+       mU = FU(56706),
+       wU = FU(56708),
+       YU = FU(43867),
+       VU = FU(4703),
+       DU = FU(40713),
+       Uu = FU(44081),
+       uu = FU(40795),
+ ... (1 more added lines; see GitHub link above)
```

#### 38. `bundles/bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L253-L254` → after: `L253-L254`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115dR253) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115d) · [After (L253-L254)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/babylon-backend.js#L253-L254) · [Before (L253-L254)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/babylon-backend.js#L253-L254)

```diff
-       if (UU.visibility < 1 || !UU.isVisible || !UU.isEnabled() || UU.metadata[yo.e] || !UU.isReady()) return !0;
-       const oU = UU.ZY;
+       if (UU.visibility < 1 || !UU.isVisible || !UU.isEnabled() || UU.metadata[Fu.f] || !UU.isReady()) return !0;
+       const uU = UU.LJ;
```

#### 39. `bundles/bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L258` → after: `L258`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115dR258) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115d) · [After (L258)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/babylon-backend.js#L258) · [Before (L258)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/babylon-backend.js#L258)

```diff
-           RU = qU.om();
+           aU = tU.pL();
```

#### 40. `bundles/bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L265` → after: `L265`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115dR265) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115d) · [After (L265)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/babylon-backend.js#L265) · [Before (L265)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/babylon-backend.js#L265)

```diff
-         this.Lh = UU, this.culled = 0, this.armed = !1, this.vis = null, this.eye = [0, 0, 0], this.passable = new Set, this.meshes = [], this.cellSlots = new Int32Array(256), this.count = 0, oU.onBeforeActiveMeshesEvaluationObservable.add((() => {
+         this.XW = UU, this.culled = 0, this.armed = !1, this.vis = null, this.eye = [0, 0, 0], this.passable = new Set, this.meshes = [], this.cellSlots = new Int32Array(256), this.count = 0, uU.onBeforeActiveMeshesEvaluationObservable.add((() => {
```

#### 41. `bundles/bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L275-L278` → after: `L275-L278`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115dR275) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115d) · [After (L275-L278)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/babylon-backend.js#L275-L278) · [Before (L275-L278)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/babylon-backend.js#L275-L278)

```diff
-           Lh: qU
-         } = this, RU = null === (oU = qU.iG) || void 0 === oU ? void 0 : oU.visibility;
-         if (!RU || !UU || qU.bT.wm) return !1;
-         if (!(qU.gT.aZU[0] >= oo.e)) return !1;
+           XW: tU
+         } = this, aU = null === (uU = tU.dJ) || void 0 === uU ? void 0 : uU.visibility;
+         if (!aU || !UU || tU.Io.iL) return !1;
+         if (!(tU.fo.VNU[0] >= uu.f)) return !1;
```

#### 42. `bundles/bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L281` → after: `L281`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115dR281) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115d) · [After (L281)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/babylon-backend.js#L281) · [Before (L281)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/babylon-backend.js#L281)

```diff
-         const VU = qU.RP,
+         const pU = tU.aK,
```

#### 43. `bundles/bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L284` → after: `L284`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115dR284) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115d) · [After (L284)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/babylon-backend.js#L284) · [Before (L284)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/babylon-backend.js#L284)

```diff
-         return MU[0] = kU.x + VU[0], MU[1] = kU.y + VU[1], MU[2] = kU.z + VU[2], !!RU.eyeClear(MU[0], MU[1], MU[2], UU.minZ, DU, qU.gT) && (this.vis = RU, this.passable.clear(), this.count = 0, !0)
+         return NU[0] = nU.x + pU[0], NU[1] = nU.y + pU[1], NU[2] = nU.z + pU[2], !!aU.eyeClear(NU[0], NU[1], NU[2], UU.minZ, gU, tU.fo) && (this.vis = aU, this.passable.clear(), this.count = 0, !0)
```

#### 44. `bundles/bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L305-L306` → after: `L305-L306`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115dR305) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115d) · [After (L305-L306)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/babylon-backend.js#L305-L306) · [Before (L305-L306)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/babylon-backend.js#L305-L306)

```diff
-           gT: kU
-         } = this.Lh, [MU, ZU] = kU.aZU, nU = null !== yU && yU.update(qU[0], qU[1], qU[2], kU.aT, MU, ZU, this.passable);
+           fo: nU
+         } = this.XW, [NU, dU] = nU.VNU, AU = null !== FU && FU.update(tU[0], tU[1], tU[2], nU.yo, NU, dU, this.passable);
```

#### 45. `bundles/bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L317` → after: `L317`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115dR317) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115d) · [After (L317)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/babylon-backend.js#L317) · [Before (L317)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/babylon-backend.js#L317)

```diff
-           cU.f.prototype.push.call(UU, qU)
+           YU.g.prototype.push.call(UU, tU)
```

#### 46. `bundles/bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L322-L327` → after: `L322-L327`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115dR322) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115d) · [After (L322-L327)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/babylon-backend.js#L322-L327) · [Before (L322-L327)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/babylon-backend.js#L322-L327)

```diff
-     var Do = yU(40350),
-       Vo = yU(40301),
-       ko = yU(43664),
-       Mo = yU(56068),
-       Zo = yU(43668),
-       no = yU(43595);
+     var gu = FU(40775),
+       pu = FU(40729),
+       nu = FU(44063),
+       Nu = FU(56714),
+       du = FU(44068),
+       Au = FU(43979);
```

#### 47. `bundles/bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L341-L342` → after: `L341-L342`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115dR341) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115d) · [After (L341-L342)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/babylon-backend.js#L341-L342) · [Before (L341-L342)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/babylon-backend.js#L341-L342)

```diff
-       if (!oU || !0 !== oU[fU.q]) return;
-       const yU = oU[fU.t],
+       if (!uU || !0 !== uU[DU.p]) return;
+       const FU = uU[DU.w],
```

#### 48. `bundles/bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L350` → after: `L350`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115dR350) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115d) · [After (L350)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/babylon-backend.js#L350) · [Before (L350)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/babylon-backend.js#L350)

```diff
-       const oU = UU.ZY;
+       const uU = UU.LJ;
```

#### 49. `bundles/bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L352` → after: `L352`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115dR352) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115d) · [After (L352)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/babylon-backend.js#L352) · [Before (L352)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/babylon-backend.js#L352)

```diff
-         const UU = oU[yU].om();
+         const UU = uU[FU].pL();
```

#### 50. `bundles/bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L356` → after: `L356`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115dR356) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115d) · [After (L356)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/babylon-backend.js#L356) · [Before (L356)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/babylon-backend.js#L356)

```diff
-         const UU = oU[yU].om();
+         const UU = uU[FU].pL();
```

#### 51. `bundles/bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L366` → after: `L366`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115dR366) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115d) · [After (L366)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/babylon-backend.js#L366) · [Before (L366)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/babylon-backend.js#L366)

```diff
-       if ("function" !== typeof yU) throw new Error(`terrainDrawState: Babylon has no ${oU} to hook`);
+       if ("function" !== typeof FU) throw new Error(`terrainDrawState: Babylon has no ${uU} to hook`);
```

#### 52. `bundles/bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L371` → after: `L371`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115dR371) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115d) · [After (L371)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/babylon-backend.js#L371) · [Before (L371)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/babylon-backend.js#L371)

```diff
-       const DU = yU.gT.aT,
+       const gU = FU.fo.yo,
```

#### 53. `bundles/bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L375` → after: `L375`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115dR375) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115d) · [After (L375)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/babylon-backend.js#L375) · [Before (L375)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/babylon-backend.js#L375)

```diff
-         ZU = new Do.e(DU, UU.Ep());
+         dU = new gu.e(gU, UU.uL());
```

#### 54. `bundles/bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L377` → after: `L377`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115dR377) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115d) · [After (L377)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/babylon-backend.js#L377) · [Before (L377)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/babylon-backend.js#L377)

```diff
-         if (Ko.has(UU) || (Ko.add(UU), UU.onContextLostObservable.add(po), UU.Xp.add(po)), wo) return;
+         if (qu.has(UU) || (qu.add(UU), UU.onContextLostObservable.add(xu), UU.UL.add(xu)), bu) return;
```

#### 55. `bundles/bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L392-L393` → after: `L392-L393`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115dR392) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115d) · [After (L392-L393)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/babylon-backend.js#L392-L393) · [Before (L392-L393)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/babylon-backend.js#L392-L393)

```diff
-         const RU = Fo(Zo.d.prototype, "resetDrawCache");
-         Zo.d.prototype.resetDrawCache = function(UU, oU) {
+         const aU = Cu(du.e.prototype, "resetDrawCache");
+         du.e.prototype.resetDrawCache = function(UU, uU) {
```

#### 56. `bundles/bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L396` → after: `L396`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115dR396) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115d) · [After (L396)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/babylon-backend.js#L396) · [Before (L396)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/babylon-backend.js#L396)

```diff
-         const DU = ko.d.prototype,
+         const gU = nu.c.prototype,
```

#### 57. `bundles/bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L407` → after: `L407`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115dR407) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115d) · [After (L407)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/babylon-backend.js#L407) · [Before (L407)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/babylon-backend.js#L407)

```diff
-       }(UU.Ep());
+       }(UU.uL());
```

#### 58. `bundles/bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L422-L423` → after: `L422-L423`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115dR422) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115d) · [After (L422-L423)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/babylon-backend.js#L422-L423) · [Before (L422-L423)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/babylon-backend.js#L422-L423)

```diff
-             yU = UU.HZU[0],
-             qU = UU.HZU[1];
+             FU = UU.gdU[0],
+             tU = UU.gdU[1];
```

#### 59. `bundles/bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L439` → after: `L439`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115dR439) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115d) · [After (L439)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/babylon-backend.js#L439) · [Before (L439)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/babylon-backend.js#L439)

```diff
-             DU = MU.OT(UU.activeCamera),
+             gU = NU.co(UU.activeCamera),
```

#### 60. `bundles/bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L442` → after: `L442`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115dR442) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115d) · [After (L442)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/babylon-backend.js#L442) · [Before (L442)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/babylon-backend.js#L442)

```diff
-             const oU = UU.Ep().currentRenderPassId;
+             const uU = UU.uL().currentRenderPassId;
```

#### 61. `bundles/bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L459` → after: `L459`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115dR459) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115d) · [After (L459)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/babylon-backend.js#L459) · [Before (L459)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/babylon-backend.js#L459)

```diff
-             if (!Uo.e.IsInFrustum(oU.HZU, qU)) continue;
+             if (!Uu.b.IsInFrustum(uU.gdU, tU)) continue;
```

#### 62. `bundles/bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L469` → after: `L469`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115dR469) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115d) · [After (L469)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/babylon-backend.js#L469) · [Before (L469)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/babylon-backend.js#L469)

```diff
-                 if (VU && qU[oU] === ZU) PU && 1 === RU[oU] && qo(hU) && 0, MU.see(hU, 1 === RU[oU] ? TU : -1);
+                 if (pU && tU[uU] === dU) KU && 1 === aU[uU] && tu(WU) && 0, NU.see(WU, 1 === aU[uU] ? oU : -1);
```

#### 63. `bundles/bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L472` → after: `L472`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115dR472) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115d) · [After (L472)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/babylon-backend.js#L472) · [Before (L472)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/babylon-backend.js#L472)

```diff
-                   const UU = !0 === hU.metadata[Vo.l];
+                   const UU = !0 === WU.metadata[pu.f];
```

#### 64. `bundles/bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L476` → after: `L476`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115dR476) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115d) · [After (L476)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/babylon-backend.js#L476) · [Before (L476)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/babylon-backend.js#L476)

```diff
-                 } else DU ? eU(hU, TU, !0 === hU.metadata[Vo.l]) : cU.f.prototype.push.call(yU, hU)
+                 } else gU ? vU(WU, oU, !0 === WU.metadata[pu.f]) : YU.g.prototype.push.call(FU, WU)
```

#### 65. `bundles/bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L483` → after: `L483`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115dR483) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115d) · [After (L483)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/babylon-backend.js#L483) · [Before (L483)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/babylon-backend.js#L483)

```diff
-         const DU = oU.AZU;
+         const gU = uU.adU;
```

#### 66. `bundles/bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L486` → after: `L486`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115dR486) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115d) · [After (L486)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/babylon-backend.js#L486) · [Before (L486)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/babylon-backend.js#L486)

```diff
-           oU.isEnabled() && cU.f.prototype.push.call(qU, oU)
+           uU.isEnabled() && YU.g.prototype.push.call(tU, uU)
```

#### 67. `bundles/bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L490-L491` → after: `L490-L491`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115dR490) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115d) · [After (L490-L491)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/babylon-backend.js#L490-L491) · [Before (L490-L491)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/babylon-backend.js#L490-L491)

```diff
-         bZU: () => MU.culled,
-         vVU: (UU, oU) => {
+         pdU: () => NU.culled,
+         npU: (UU, uU) => {
```

#### 68. `bundles/bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L495` → after: `L495`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115dR495) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115d) · [After (L495)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/babylon-backend.js#L495) · [Before (L495)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/babylon-backend.js#L495)

```diff
-             ZU = `${RU}|${kU}|${MU}`;
+             dU = `${aU}|${nU}|${NU}`;
```

#### 69. `bundles/bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L499-L501` → after: `L499-L501`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115dR499) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115d) · [After (L499-L501)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/babylon-backend.js#L499-L501) · [Before (L499-L501)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/babylon-backend.js#L499-L501)

```diff
-             yU.xRU([RU * DU - 1, kU * DU - 1, MU * DU - 1], null, UU), nU = Object.assign(qU(UU, DU + 2), {
-               xZU: ZU,
-               NZU: 0,
+             FU.naU([aU * gU - 1, nU * gU - 1, NU * gU - 1], null, UU), AU = Object.assign(tU(UU, gU + 2), {
+               ndU: dU,
+               NdU: 0,
```

#### 70. `bundles/bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L505` → after: `L505`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115dR505) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115d) · [After (L505)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/babylon-backend.js#L505) · [Before (L505)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/babylon-backend.js#L505)

```diff
-             }), FU(nU), PU[nU._noaSlot] = (0, iU.g)(RU, kU, MU), pU[3 * nU._noaSlot] = RU, pU[3 * nU._noaSlot + 1] = kU, pU[3 * nU._noaSlot + 2] = MU, VU.set(ZU, nU)
+             }), CU(AU), KU[AU._noaSlot] = (0, VU.k)(aU, nU, NU), xU[3 * AU._noaSlot] = aU, xU[3 * AU._noaSlot + 1] = nU, xU[3 * AU._noaSlot + 2] = NU, pU.set(dU, AU)
```

#### 71. `bundles/bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L507` → after: `L507`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115dR507) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115d) · [After (L507)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/babylon-backend.js#L507) · [Before (L507)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/babylon-backend.js#L507)

```diff
-           nU.NZU++, UU.metadata[fU.x] = nU
+           AU.NdU++, UU.metadata[DU.x] = AU
```

#### 72. `bundles/bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L509` → after: `L509`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115dR509) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115d) · [After (L509)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/babylon-backend.js#L509) · [Before (L509)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/babylon-backend.js#L509)

```diff
-         B3: UU => {
+         VY: UU => {
```

#### 73. `bundles/bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L511` → after: `L511`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115dR511) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115d) · [After (L511)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/babylon-backend.js#L511) · [Before (L511)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/babylon-backend.js#L511)

```diff
-           oU && (oU.NZU--, oU.NZU <= 0 && (VU.delete(oU.xZU), CU.push(oU._noaSlot)), UU.metadata[fU.x] = null)
+           uU && (uU.NdU--, uU.NdU <= 0 && (pU.delete(uU.ndU), eU.push(uU._noaSlot)), UU.metadata[DU.x] = null)
```

#### 74. `bundles/bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L513` → after: `L513`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115dR513) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115d) · [After (L513)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/babylon-backend.js#L513) · [Before (L513)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/babylon-backend.js#L513)

```diff
-         QZU: (UU, oU) => {
+         tdU: (UU, uU) => {
```

#### 75. `bundles/bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L529` → after: `L529`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115dR529) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115d) · [After (L529)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/babylon-backend.js#L529) · [Before (L529)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/babylon-backend.js#L529)

```diff
-         wqU: UU => {
+         fFU: UU => {
```

#### 76. `bundles/bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L531-L532` → after: `L531-L532`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115dR531) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115d) · [After (L531-L532)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/babylon-backend.js#L531-L532) · [Before (L531-L532)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/babylon-backend.js#L531-L532)

```diff
-             oU.rZU.zZU(UU), oU.sZU.zZU(UU);
-             for (const yU of oU.HZU) yU.zZU(UU);
+             uU.YNU.ddU(UU), uU.wNU.ddU(UU);
+             for (const FU of uU.gdU) FU.ddU(UU);
```

#### 77. `bundles/bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L554` → after: `L554`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115dR554) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115d) · [After (L554)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/babylon-backend.js#L554) · [Before (L554)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/babylon-backend.js#L554)

```diff
-         if (!(UU * (UU >= 0 ? VU : qU) + oU * (oU >= 0 ? kU : RU) + nU * (nU >= 0 ? MU : DU) + yU[ZU + 3] >= 0)) return !1
+         if (!(UU * (UU >= 0 ? pU : tU) + uU * (uU >= 0 ? nU : aU) + AU * (AU >= 0 ? NU : gU) + FU[dU + 3] >= 0)) return !1
```

#### 78. `bundles/bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L558` → after: `L558`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115dR558) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115d) · [After (L558)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/babylon-backend.js#L558) · [Before (L558)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/babylon-backend.js#L558)

```diff
-     var ao = yU(40667);
+     var Gu = FU(41092);
```

#### 79. `bundles/bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L561-L564` → after: `L561-L564`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115dR561) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115d) · [After (L561-L564)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/babylon-backend.js#L561-L564) · [Before (L561-L564)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/babylon-backend.js#L561-L564)

```diff
-         var yU = UU.kC;
-         yU.KVU(new WU.b(yU));
-         var qU = new XU.d(MU);
-         yU.tZU = qU, qU.blocks = [];
+         var FU = UU.de;
+         FU.XgU(new wU.c(FU));
+         var tU = new HU.b(NU);
+         FU.odU = tU, tU.blocks = [];
```

#### 80. `bundles/bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L567-L569` → after: `L567-L569`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115dR567) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115d) · [After (L567-L569)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/babylon-backend.js#L567-L569) · [Before (L567-L569)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/babylon-backend.js#L567-L569)

```diff
-         this.textPlanes = kU, this.bZU = () => RU.bZU(), this.wqU = UU => {
-           nU(qU, UU), RU.wqU(UU)
-         }, this.vVU = (oU, yU, VU) => {
+         this.textPlanes = nU, this.pdU = () => aU.pdU(), this.fFU = UU => {
+           AU(tU, UU), aU.fFU(UU)
+         }, this.npU = (uU, FU, pU) => {
```

#### 81. `bundles/bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L571` → after: `L571`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115dR571) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115d) · [After (L571)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/babylon-backend.js#L571) · [Before (L571)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/babylon-backend.js#L571)

```diff
-           if (!oU.metadata[fU.t] && !oU.metadata[fU.n]) {
+           if (!uU.metadata[DU.w] && !uU.metadata[DU.m]) {
```

#### 82. `bundles/bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L573-L574` → after: `L573-L574`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115dR573) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115d) · [After (L573-L574)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/babylon-backend.js#L573-L574) · [Before (L573-L574)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/babylon-backend.js#L573-L574)

```diff
-               var MU = qU.AZU;
-               if (oU.metadata[fU.B] && !oU.parent) {
+               var NU = tU.adU;
+               if (uU.metadata[DU.C] && !uU.parent) {
```

#### 83. `bundles/bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L576-L577` → after: `L576-L577`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115dR576) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115d) · [After (L576-L577)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/babylon-backend.js#L576-L577) · [Before (L576-L577)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/babylon-backend.js#L576-L577)

```diff
-                 var nU = oU.n_().LZU;
-                 oU.metadata[fU.E] = nU.center.length() + nU.radius, oU.Wp = !0
+                 var AU = uU.nD().KdU;
+                 uU.metadata[DU.G] = AU.center.length() + AU.radius, uU.FL = !0
```

#### 84. `bundles/bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L579` → after: `L579`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115dR579) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115d) · [After (L579)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/babylon-backend.js#L579) · [Before (L579)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/babylon-backend.js#L579)

```diff
-               return MU.push(oU), oU.metadata[fU.i] = MU, void(oU.metadata[fU.n] = !0)
+               return NU.push(uU), uU.metadata[DU.j] = NU, void(uU.metadata[DU.m] = !0)
```

#### 85. `bundles/bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L589` → after: `L589`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115dR589) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115d) · [After (L589)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/babylon-backend.js#L589) · [Before (L589)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/babylon-backend.js#L589)

```diff
-               UU.Lh.xRU(wU, null, KU), CU = TU(KU, ZU), qU.blocks.push(CU), DU[mU] = CU, CU.xZU = mU
+               UU.XW.naU(bU, null, qU), eU = oU(qU, dU), tU.blocks.push(eU), gU[LU] = eU, eU.ndU = LU
```

#### 86. `bundles/bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L591` → after: `L591`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115dR591) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115d) · [After (L591)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/babylon-backend.js#L591) · [Before (L591)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/babylon-backend.js#L591)

```diff
-             RU.vVU(oU, VU), RU.QZU(CU, oU), CU.NZU = (CU.NZU || 0) + 1, oU.metadata[fU.t] = CU, oU.metadata[fU.q] = !0, oU.Wp = !0
+             aU.npU(uU, pU), aU.tdU(eU, uU), eU.NdU = (eU.NdU || 0) + 1, uU.metadata[DU.w] = eU, uU.metadata[DU.p] = !0, uU.FL = !0
```

#### 87. `bundles/bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L593` → after: `L593`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115dR593) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115d) · [After (L593)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/babylon-backend.js#L593) · [Before (L593)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/babylon-backend.js#L593)

```diff
-         }, this.B3 = UU => {
+         }, this.VY = UU => {
```

#### 88. `bundles/bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L595-L597` → after: `L595-L597`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115dR595) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115d) · [After (L595-L597)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/babylon-backend.js#L595-L597) · [Before (L595-L597)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/babylon-backend.js#L595-L597)

```diff
-             UU.metadata[fU.n] && ((0, iU.n)(UU.metadata[fU.i], UU), UU.metadata[fU.n] = !1), UU.metadata[fU.i] === kU && (UU.Wp = !1), UU.metadata[fU.i] = void 0, UU.metadata[fU.E] = void 0;
-             var oU = UU.metadata[fU.t];
-             oU && oU.entries && (UU.metadata[fU.q] && RU.removeEntry(oU, UU), oU.NZU--, oU.NZU <= 0 && (delete DU[oU.xZU], (0, iU.n)(qU.blocks, oU))), RU.B3(UU), UU.metadata[fU.t] = null, UU.metadata[fU.q] = !1
+             UU.metadata[DU.m] && ((0, VU.q)(UU.metadata[DU.j], UU), UU.metadata[DU.m] = !1), UU.metadata[DU.j] === nU && (UU.FL = !1), UU.metadata[DU.j] = void 0, UU.metadata[DU.G] = void 0;
+             var uU = UU.metadata[DU.w];
+             uU && uU.entries && (UU.metadata[DU.p] && aU.removeEntry(uU, UU), uU.NdU--, uU.NdU <= 0 && (delete gU[uU.ndU], (0, VU.q)(tU.blocks, uU))), aU.VY(UU), UU.metadata[DU.w] = null, UU.metadata[DU.p] = !1
```

#### 89. `bundles/bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L599` → after: `L599`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115dR599) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115d) · [After (L599)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/babylon-backend.js#L599) · [Before (L599)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/babylon-backend.js#L599)

```diff
-         }, this.fyU = function(UU) {
+         }, this.GFU = function(UU) {
```

#### 90. `bundles/bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L601-L604` → after: `L601-L604`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115dR601) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115d) · [After (L601-L604)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/babylon-backend.js#L601-L604) · [Before (L601-L604)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/babylon-backend.js#L601-L604)

```diff
-           if (UU.metadata[fU.t]) {
-             if (UU.metadata[fU.q] === oU) return;
-             var yU = UU.metadata[fU.t];
-             yU && yU.entries && (oU ? RU.QZU(yU, UU) : RU.removeEntry(yU, UU)), UU.metadata[fU.q] = oU
+           if (UU.metadata[DU.w]) {
+             if (UU.metadata[DU.p] === uU) return;
+             var FU = UU.metadata[DU.w];
+             FU && FU.entries && (uU ? aU.tdU(FU, UU) : aU.removeEntry(FU, UU)), UU.metadata[DU.p] = uU
```

#### 91. `bundles/bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L606-L608` → after: `L606-L608`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115dR606) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115d) · [After (L606-L608)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/babylon-backend.js#L606-L608) · [Before (L606-L608)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/babylon-backend.js#L606-L608)

```diff
-             if (UU.metadata[fU.n] === oU) return;
-             var DU = UU.metadata[fU.i] || qU.AZU;
-             oU ? DU.push(UU) : (0, iU.n)(DU, UU), UU.metadata[fU.n] = oU
+             if (UU.metadata[DU.m] === uU) return;
+             var gU = UU.metadata[DU.j] || tU.adU;
+             uU ? gU.push(UU) : (0, VU.q)(gU, UU), UU.metadata[DU.m] = uU
```

#### 92. `bundles/bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L612` → after: `L612`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115dR612) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115d) · [After (L612)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/babylon-backend.js#L612) · [Before (L612)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/babylon-backend.js#L612)

```diff
-           ZU = oU * UU.Lh.gT.aT,
+           dU = uU * UU.XW.fo.yo,
```

#### 93. `bundles/bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L615` → after: `L615`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115dR615) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115d) · [After (L615)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/babylon-backend.js#L615) · [Before (L615)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/babylon-backend.js#L615)

```diff
-               UU.rZU.zZU(oU), UU.sZU.zZU(oU), UU.HZU.forEach((UU => UU.zZU(oU))), UU.blocks && nU(UU, oU)
+               UU.YNU.ddU(uU), UU.wNU.ddU(uU), UU.gdU.forEach((UU => UU.ddU(uU))), UU.blocks && AU(UU, uU)
```

#### 94. `bundles/bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L619-L620` → after: `L619-L620`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115dR619) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115d) · [After (L619-L620)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/babylon-backend.js#L619-L620) · [Before (L619-L620)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/babylon-backend.js#L619-L620)

```diff
-             var yU = new VU.cp(UU[0], UU[1], UU[2]),
-               qU = new VU.cp(UU[0] + oU, UU[1] + oU, UU[2] + oU);
+             var FU = new pU.tL(UU[0], UU[1], UU[2]),
+               tU = new pU.tL(UU[0] + uU, UU[1] + uU, UU[2] + uU);
```

#### 95. `bundles/bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L623` → after: `L623`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115dR623) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115d) · [After (L623)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/babylon-backend.js#L623) · [Before (L623)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/babylon-backend.js#L623)

```diff
-         RU = eo(yU, qU, UU.Lh, TU, ((UU, oU) => {
+         aU = vu(FU, tU, UU.XW, oU, ((UU, uU) => {
```

#### 96. `bundles/bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L626` → after: `L626`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115dR626) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115d) · [After (L626)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/babylon-backend.js#L626) · [Before (L626)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/babylon-backend.js#L626)

```diff
-             qU.isEnabled(!1) && ((0, ao.d)(qU, oU) && cU.f.prototype.push.call(UU, qU))
+             tU.isEnabled(!1) && ((0, Gu.b)(tU, uU) && YU.g.prototype.push.call(UU, tU))
```

#### 97. `bundles/bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L636` → after: `L636`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115dR636) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115d) · [After (L636)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/babylon-backend.js#L636) · [Before (L636)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/babylon-backend.js#L636)

```diff
-         NoU: qU,
+         nuU: tU,
```

#### 98. `bundles/bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L640-L641` → after: `L640-L641`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115dR640) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115d) · [After (L640-L641)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/babylon-backend.js#L640-L641) · [Before (L640-L641)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/babylon-backend.js#L640-L641)

```diff
-       } = UU.model.xoU, kU = UU.XZU;
-       kU.position.KqU(oU[0], oU[1], oU[2]), kU.rotation.KqU(yU[0], yU[1], yU[2]);
+       } = UU.model.puU, nU = UU.idU;
+       nU.position.lFU(uU[0], uU[1], uU[2]), nU.rotation.lFU(FU[0], FU[1], FU[2]);
```

#### 99. `bundles/bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L643` → after: `L643`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115dR643) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115d) · [After (L643)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/babylon-backend.js#L643) · [Before (L643)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/babylon-backend.js#L643)

```diff
-       MU.position.KqU(qU[0], qU[1], qU[2]), MU.fov = RU, MU.minZ = DU, MU.maxZ = VU
+       NU.position.lFU(tU[0], tU[1], tU[2]), NU.fov = aU, NU.minZ = gU, NU.maxZ = pU
```

#### 100. `bundles/bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L647` → after: `L647`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115dR647) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115d) · [After (L647)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/babylon-backend.js#L647) · [Before (L647)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/babylon-backend.js#L647)

```diff
-       const oU = UU.Ep(),
+       const uU = UU.uL(),
```

#### 101. `bundles/bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L650` → after: `L650`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115dR650) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115d) · [After (L650)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/babylon-backend.js#L650) · [Before (L650)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/babylon-backend.js#L650)

```diff
-       if (!qU || yU.Om < 2 || oU.tVU || qU.getParameter(qU.DEPTH_BITS) < 24) return !1;
+       if (!tU || FU.zL < 2 || uU.NpU || tU.getParameter(tU.DEPTH_BITS) < 24) return !1;
```

#### 102. `bundles/bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L654` → after: `L654`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115dR654) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115d) · [After (L654)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/babylon-backend.js#L654) · [Before (L654)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/babylon-backend.js#L654)

```diff
-         kU = BU.b.prototype.render;
+         nU = RU.e.prototype.render;
```

#### 103. `bundles/bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L663` → after: `L663`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115dR663) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115d) · [After (L663)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/babylon-backend.js#L663) · [Before (L663)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/babylon-backend.js#L663)

```diff
-         UU ? kU.call(this, UU, yU, RU, VU, MU, ZU, TU, hU, PU) : (oU.setAlphaMode(nU.d.ALPHA_DISABLE), kU.call(this, null, !1, !1, VU, MU, ZU, TU, !1), DU._empty || (qU.depthRange(1, 1), kU.call(DU, null, yU, RU, VU, MU, ZU, TU, hU, PU), qU.depthRange(0, 1)), kU.call(this, null,  … [truncated]
+         UU ? nU.call(this, UU, FU, aU, pU, NU, dU, oU, WU, KU) : (uU.setAlphaMode(AU.e.ALPHA_DISABLE), nU.call(this, null, !1, !1, pU, NU, dU, oU, !1), gU._empty || (tU.depthRange(1, 1), nU.call(gU, null, FU, aU, pU, NU, dU, oU, WU, KU), tU.depthRange(0, 1)), nU.call(this, null,  … [truncated]
```

#### 104. `bundles/bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L668-L669` → after: `L668-L669`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115dR668) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115d) · [After (L668-L669)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/babylon-backend.js#L668-L669) · [Before (L668-L669)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/babylon-backend.js#L668-L669)

```diff
-       return [oU, uU.f].map(((oU, yU) => {
-         const qU = new RU.d("light", VU.cp.FromArray(oU), UU);
+       return [uU, TU.h].map(((uU, FU) => {
+         const tU = new aU.c("light", pU.tL.FromArray(uU), UU);
```

#### 105. `bundles/bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L682` → after: `L682`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115dR682) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115d) · [After (L682)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/babylon-backend.js#L682) · [Before (L682)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/babylon-backend.js#L682)

```diff
-         this.heldTexture = UU, this.particleTexture = null !== (oU = null === UU || void 0 === UU ? void 0 : UU.mirror) && void 0 !== oU ? oU : null
+         this.heldTexture = UU, this.particleTexture = null !== (uU = null === UU || void 0 === UU ? void 0 : UU.mirror) && void 0 !== uU ? uU : null
```

#### 106. `bundles/bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L691` → after: `L691`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115dR691) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115d) · [After (L691)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/babylon-backend.js#L691) · [Before (L691)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/babylon-backend.js#L691)

```diff
-         UU && (this.particleTexture = null, (0, ZU.y)(this.heldTexture), this.heldTexture = null), super.dispose(UU, oU, yU)
+         UU && (this.particleTexture = null, (0, dU.G)(this.heldTexture), this.heldTexture = null), super.dispose(UU, uU, FU)
```

#### 107. `bundles/bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L696` → after: `L696`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115dR696) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115d) · [After (L696)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/babylon-backend.js#L696) · [Before (L696)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/babylon-backend.js#L696)

```diff
-       return oU && !oU.failed ? oU.q_(yU, qU) : new Qo(yU, qU, UU)
+       return uU && !uU.failed ? uU.lV(FU, tU) : new cu(FU, tU, UU)
```

#### 108. `bundles/bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L702-L704` → after: `L702-L704`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115dR702) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115d) · [After (L702-L704)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/babylon-backend.js#L702-L704) · [Before (L702-L704)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/babylon-backend.js#L702-L704)

```diff
-       let RU = null !== (qU = Ho.get(UU)) && void 0 !== qU ? qU : null;
-       return !RU && UU.Ep().Om >= 2 && (RU = new xU(UU, (oU => {
-         console.error(`Particle programs failed in scene ${UU.uid}: ${oU}`)
+       let aU = null !== (tU = Ju.get(UU)) && void 0 !== tU ? tU : null;
+       return !aU && UU.uL().zL >= 2 && (aU = new jU(UU, (uU => {
+         console.error(`Particle programs failed in scene ${UU.uid}: ${uU}`)
```

#### 109. `bundles/bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L707` → after: `L707`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115dR707) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115d) · [After (L707)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/babylon-backend.js#L707) · [Before (L707)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/babylon-backend.js#L707)

```diff
-     const xo = qU.c.Zero();
+     const Zu = tU.d.Zero();
```

#### 110. `bundles/bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L709-L710` → after: `L709-L710`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115dR709) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115d) · [After (L709-L710)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/babylon-backend.js#L709-L710) · [Before (L709-L710)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/babylon-backend.js#L709-L710)

```diff
-       dDU: function(UU, oU) {
-         return new zU(UU, oU.OE, {
+       egU: function(UU, uU) {
+         return new rU(UU, uU.Qm, {
```

#### 111. `bundles/bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L717` → after: `L717`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115dR717) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115d) · [After (L717)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/babylon-backend.js#L717) · [Before (L717)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/babylon-backend.js#L717)

```diff
-       cZU: function(UU, oU) {
+       PdU: function(UU, uU) {
```

#### 112. `bundles/bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L720-L723` → after: `L720-L723`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115dR720) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115d) · [After (L720-L723)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/babylon-backend.js#L720-L723) · [Before (L720-L723)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/babylon-backend.js#L720-L723)

```diff
-           UU.kC = qU, qU.detachControl(), qU.autoClear = !1, jU.c.MIN_RENDERINGGROUPS = -1;
-           for (let DU = jU.c.MIN_RENDERINGGROUPS; DU <= 1; DU++) qU.setRenderingOrder(DU, BU.b.PainterSortCompare, BU.b.PainterSortCompare, BU.b.PainterSortCompare);
-           qU.setRenderingAutoClearDepthStencil(0, !1), IU.c.Enabled = !1, UU.SZU = new Oo(UU, Math.round(oU.dZU)), UU.XZU = new LU.d("camHolder", qU), UU.camera = new gU.c("camera", new VU.cp(0, 0, 0), qU), UU.camera.parent = UU.XZU, Jo(UU), (0, uU.i)(UU, ((UU, oU, yU) => (0, dU. … [truncated]
-           const RU = yU(qU, oU.WZU);
+           UU.de = tU, tU.detachControl(), tU.autoClear = !1, fU.c.MIN_RENDERINGGROUPS = -1;
+           for (let gU = fU.c.MIN_RENDERINGGROUPS; gU <= 1; gU++) tU.setRenderingOrder(gU, RU.e.PainterSortCompare, RU.e.PainterSortCompare, RU.e.PainterSortCompare);
+           tU.setRenderingAutoClearDepthStencil(0, !1), XU.d.Enabled = !1, UU.qdU = new Pu(UU, Math.round(uU.CdU)), UU.idU = new MU.c("camHolder", tU), UU.camera = new BU.b("camera", new pU.tL(0, 0, 0), tU), UU.camera.parent = UU.idU, hu(UU), (0, TU.j)(UU, ((UU, uU, FU) => (0, OU. … [truncated]
+           const aU = FU(tU, uU.GdU);
```

#### 113. `bundles/bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L727` → after: `L727`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115dR727) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115d) · [After (L727)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/babylon-backend.js#L727) · [Before (L727)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/babylon-backend.js#L727)

```diff
-         }(UU, oU, Yo), Go(UU.kC)
+         }(UU, uU, yu), Eu(UU.de)
```

#### 114. `bundles/bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L729` → after: `L729`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115dR729) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115d) · [After (L729)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/babylon-backend.js#L729) · [Before (L729)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/babylon-backend.js#L729)

```diff
-       uZU: Jo,
+       vdU: hu,
```

#### 115. `bundles/bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L731` → after: `L731`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115dR731) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115d) · [After (L731)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/babylon-backend.js#L731) · [Before (L731)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/babylon-backend.js#L731)

```diff
-         const RU = UU.kC;
+         const aU = UU.de;
```

#### 116. `bundles/bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L734-L735` → after: `L734-L735`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115dR734) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115d) · [After (L734-L735)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/babylon-backend.js#L734-L735) · [Before (L734-L735)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/babylon-backend.js#L734-L735)

```diff
-       fZU: function(UU, oU, yU) {
-         return UU.engine.Om >= 2 && !UU.UnU && (UU.UnU = new xU(UU.kC, UU.onU)), Ao(UU.kC, UU.UnU, oU, yU)
+       EdU: function(UU, uU, FU) {
+         return UU.engine.zL >= 2 && !UU.ydU && (UU.ydU = new jU(UU.de, UU.cdU)), zu(UU.de, UU.ydU, uU, FU)
```

#### 117. `bundles/bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L737-L739` → after: `L737-L739`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115dR737) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115d) · [After (L737-L739)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/babylon-backend.js#L737-L739) · [Before (L737-L739)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/babylon-backend.js#L737-L739)

```diff
-       qnU: function(UU, oU) {
-         UU.kC.TY.forEach((yU => {
-           if (yU instanceof HU) return void yU.wqU(oU, UU.Lh.RP);
+       SdU: function(UU, uU) {
+         UU.de.bJ.forEach((FU => {
+           if (FU instanceof SU) return void FU.fFU(uU, UU.XW.aK);
```

#### 118. `bundles/bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L745` → after: `L745`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115dR745) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115d) · [After (L745)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/babylon-backend.js#L745) · [Before (L745)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/babylon-backend.js#L745)

```diff
-             qU.worldOffset.x = -UU.Lh.RP[0], qU.worldOffset.y = -UU.Lh.RP[1], qU.worldOffset.z = -UU.Lh.RP[2]
+             tU.worldOffset.x = -UU.XW.aK[0], tU.worldOffset.y = -UU.XW.aK[1], tU.worldOffset.z = -UU.XW.aK[2]
```

#### 119. `bundles/bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L750-L751` → after: `L750-L751`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115dR750) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115d) · [After (L750-L751)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/babylon-backend.js#L750-L751) · [Before (L750-L751)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/babylon-backend.js#L750-L751)

```diff
-         const qU = new kU.b(oU, UU.kC, null, void 0, void 0, !1);
-         return (0, dU.e)(oU, yU, UU.kC, qU), qU
+         const tU = new nU.b(uU, UU.de, null, void 0, void 0, !1);
+         return (0, OU.f)(uU, FU, UU.de, tU), tU
```

#### 120. `bundles/bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L753-L755` → after: `L753-L755`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115dR753) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115d) · [After (L753-L755)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/babylon-backend.js#L753-L755) · [Before (L753-L755)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/babylon-backend.js#L753-L755)

```diff
-       MC: mo,
-       ynU: function(UU, oU) {
-         return xo.origin.Av(oU.origin), xo.direction.Av(oU.direction), xo.length = oU.length, xo.epsilon = oU.epsilon, xo.ynU(UU, !1, void 0, !1, void 0, !0).pickedPoint
+       Ae: Lu,
+       JdU: function(UU, uU) {
+         return Zu.origin.XM(uU.origin), Zu.direction.XM(uU.direction), Zu.length = uU.length, Zu.epsilon = uU.epsilon, Zu.JdU(UU, !1, void 0, !1, void 0, !0).pickedPoint
```

#### 121. `bundles/bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L759` → after: `L759`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115dR759) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115d) · [After (L759)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/babylon-backend.js#L759) · [Before (L759)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/babylon-backend.js#L759)

```diff
-   44490: (UU, oU, yU) => {
+   44891: (UU, uU, FU) => {
```

#### 122. `bundles/bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L762-L763` → after: `L763`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115dR763) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115d) · [After (L763)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/babylon-backend.js#L763) · [Before (L762-L763)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/babylon-backend.js#L762-L763)

```diff
-       i: () => FU,
-       k: () => WU
+       g: () => wU
```

#### 123. `bundles/bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L765-L779` → after: `L765-L779`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115dR765) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115d) · [After (L765-L779)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/babylon-backend.js#L765-L779) · [Before (L765-L779)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/babylon-backend.js#L765-L779)

```diff
-     var qU = yU(43636),
-       RU = yU(44494),
-       DU = yU(44540),
-       VU = yU(44497),
-       kU = yU(40736),
-       MU = yU(40745),
-       ZU = yU(40748),
-       nU = yU(40755),
-       TU = yU(40192),
-       hU = yU(40145),
-       PU = yU(40151),
-       pU = yU(44503),
-       mU = yU(40111),
-       CU = yU(40134),
-       wU = yU(40100);
+     var tU = FU(44034),
+       aU = FU(44893),
+       gU = FU(44929),
+       pU = FU(44895),
+       nU = FU(41143),
+       NU = FU(41146),
+       dU = FU(41151),
+       AU = FU(41154),
+       oU = FU(40618),
+       WU = FU(40574),
+       KU = FU(40577),
+       xU = FU(44897),
+       LU = FU(40546),
+       eU = FU(40563),
+       bU = FU(40530);
```

#### 124. `bundles/bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L785` → after: `L785`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115dR785) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115d) · [After (L785)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/babylon-backend.js#L785) · [Before (L785)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/babylon-backend.js#L785)

```diff
-         mT: UU
+         eo: UU
```

#### 125. `bundles/bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L792-L793` → after: `L792-L793`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115dR792) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115d) · [After (L792-L793)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/babylon-backend.js#L792-L793) · [Before (L792-L793)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/babylon-backend.js#L792-L793)

```diff
-             const qU = (0, CU.fb)(oU),
-               RU = qU && (0, CU.t)(qU, UU.name);
+             const tU = (0, eU.jb)(uU),
+               aU = tU && (0, eU.y)(tU, UU.name);
```

#### 126. `bundles/bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L795` → after: `L795`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115dR795) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115d) · [After (L795)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/babylon-backend.js#L795) · [Before (L795)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/babylon-backend.js#L795)

```diff
-             super(oU, UU.name, UU.priority, RU ? RU.defines : UU.defines(...VU), !1), this.featureState = void 0, this.featureState = yU, this._pluginManager._addPlugin(this), this._enable(!0), (0, CU.v)(this._material, UU, this.featureState, this._pluginDefineNames)
+             super(uU, UU.name, UU.priority, aU ? aU.defines : UU.defines(...pU), !1), this.featureState = void 0, this.featureState = FU, this._pluginManager._addPlugin(this), this._enable(!0), (0, eU.B)(this._material, UU, this.featureState, this._pluginDefineNames)
```

#### 127. `bundles/bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L804` → after: `L804`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115dR804) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115d) · [After (L804)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/babylon-backend.js#L804) · [Before (L804)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/babylon-backend.js#L804)

```diff
-         yU = (0, mU.g)(UU);
+         FU = (0, LU.f)(UU);
```

#### 128. `bundles/bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L818-L821` → after: `L818-L821`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115dR818) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115d) · [After (L818-L821)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/babylon-backend.js#L818-L821) · [Before (L818-L821)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/babylon-backend.js#L818-L821)

```diff
-     class eU extends(FU(kU.e)) {}
-     var lU = yU(43215),
-       sU = yU(44511),
-       rU = yU(44520);
+     class vU extends(CU(nU.c)) {}
+     var iU = FU(43605),
+       sU = FU(44903),
+       GU = FU(44905);
```

#### 129. `bundles/bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L824` → after: `L824`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115dR824) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115d) · [After (L824)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/babylon-backend.js#L824) · [Before (L824)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/babylon-backend.js#L824)

```diff
-       return (0, rU.g)(yU, oU.urls, (() => async function(UU, oU, yU) {
+       return (0, GU.d)(FU, uU.urls, (() => async function(UU, uU, FU) {
```

#### 130. `bundles/bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L832` → after: `L832`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115dR832) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115d) · [After (L832)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/babylon-backend.js#L832) · [Before (L832)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/babylon-backend.js#L832)

```diff
-             pixels: VU && VU.byteLength === qU * qU * DU * 4 ? VU : null !== (RU = OU.get(UU.getInternalTexture())) && void 0 !== RU ? RU : UU._readPixelsSync(),
+             pixels: pU && pU.byteLength === tU * tU * gU * 4 ? pU : null !== (aU = hU.get(UU.getInternalTexture())) && void 0 !== aU ? aU : UU._readPixelsSync(),
```

#### 131. `bundles/bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L835` → after: `L835`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115dR835) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115d) · [After (L835)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/babylon-backend.js#L835) · [Before (L835)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/babylon-backend.js#L835)

```diff
-         })), DU = Math.min(yU.Ep().getCaps().texture2DArrayMaxLayerCount, 256), kU = (0, rU.c)(RU, qU, DU).map((UU => {
+         })), gU = Math.min(FU.uL().getCaps().texture2DArrayMaxLayerCount, 256), nU = (0, GU.c)(aU, tU, gU).map((UU => {
```

#### 132. `bundles/bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L841` → after: `L841`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115dR841) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115d) · [After (L841)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/babylon-backend.js#L841) · [Before (L841)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/babylon-backend.js#L841)

```diff
-             atlas: new sU.d(oU, qU, qU, RU, lU.b.TEXTUREFORMAT_RGBA, yU, !0, !1, VU.c.NEAREST_NEAREST_MIPLINEAR),
+             atlas: new sU.b(uU, tU, tU, aU, iU.d.TEXTUREFORMAT_RGBA, FU, !0, !1, pU.b.NEAREST_NEAREST_MIPLINEAR),
```

#### 133. `bundles/bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L848` → after: `L848`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115dR848) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115d) · [After (L848)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/babylon-backend.js#L848) · [Before (L848)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/babylon-backend.js#L848)

```diff
-             const yU = oU.createRawTexture(new Uint8Array(4), 1, 1, lU.b.TEXTUREFORMAT_RGBA, !1, !1, VU.c.NEAREST_SAMPLINGMODE);
+             const FU = uU.createRawTexture(new Uint8Array(4), 1, 1, iU.d.TEXTUREFORMAT_RGBA, !1, !1, pU.b.NEAREST_SAMPLINGMODE);
```

#### 134. `bundles/bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L850` → after: `L850`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115dR850) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115d) · [After (L850)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/babylon-backend.js#L850) · [Before (L850)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/babylon-backend.js#L850)

```diff
-           }(qU, yU.Ep()), OU.set(qU, RU[oU].pixels))
+           }(tU, FU.uL()), hU.set(tU, aU[uU].pixels))
```

#### 135. `bundles/bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L855-L856` → after: `L855-L856`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115dR855) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115d) · [After (L855-L856)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/babylon-backend.js#L855-L856) · [Before (L855-L856)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/babylon-backend.js#L855-L856)

```diff
-     var JU = yU(40762);
-     class GU extends(FU(MU.i)) {
+     var EU = FU(41163);
+     class yU extends(CU(NU.j)) {
```

#### 136. `bundles/bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L861` → after: `L861`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115dR861) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115d) · [After (L861)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/babylon-backend.js#L861) · [Before (L861)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/babylon-backend.js#L861)

```diff
-               console.error(`Failed to build the texture arrays, at atlas ${oU}`, UU)
+               console.error(`Failed to build the texture arrays, at atlas ${uU}`, UU)
```

#### 137. `bundles/bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L864` → after: `L864`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115dR864) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115d) · [After (L864)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/babylon-backend.js#L864) · [Before (L864)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/babylon-backend.js#L864)

```diff
-         })), (0, JU.m)(oU, UU.shaderLanguage)
+         })), (0, EU.n)(uU, UU.shaderLanguage)
```

#### 138. `bundles/bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L873` → after: `L873`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115dR873) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115d) · [After (L873)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/babylon-backend.js#L873) · [Before (L873)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/babylon-backend.js#L873)

```diff
-         if (!yU.useWebGL2) return void(0, JU.f)(this._material, yU, oU, qU, Math.round(RU / qU), DU);
+         if (!FU.useWebGL2) return void(0, EU.i)(this._material, FU, uU, tU, Math.round(aU / tU), gU);
```

#### 139. `bundles/bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L875` → after: `L875`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115dR875) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115d) · [After (L875)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/babylon-backend.js#L875) · [Before (L875)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/babylon-backend.js#L875)

```diff
-         const VU = await aU(this.mirrors, yU.sources, this._material.iW());
+         const pU = await PU(this.mirrors, FU.sources, this._material.vY());
```

#### 140. `bundles/bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L879-L888` → after: `L879-L888`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115dR879) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115d) · [After (L879-L888)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/babylon-backend.js#L879-L888) · [Before (L879-L888)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/babylon-backend.js#L879-L888)

```diff
-     var YU = yU(44525),
-       QU = yU(43673),
-       AU = yU(39972),
-       HU = yU(44529),
-       bU = yU(43790),
-       xU = yU(43668),
-       NU = yU(44469),
-       zU = yU(40389),
-       vU = yU(44538);
-     class tU extends YU.b {
+     var cU = FU(44914),
+       zU = FU(44078),
+       JU = FU(40392),
+       SU = FU(44921),
+       ZU = FU(44188),
+       jU = FU(44068),
+       QU = FU(44877),
+       rU = FU(40824),
+       IU = FU(44923);
+     class kU extends cU.e {
```

#### 141. `bundles/bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L898-L903` → after: `L898-L903`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115dR898) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115d) · [After (L898-L903)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/babylon-backend.js#L898-L903) · [Before (L898-L903)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/babylon-backend.js#L898-L903)

```diff
-       Mesh: HU.d,
-       TransformNode: NU.d,
-       ZT: YU.b,
-       VertexBuffer: YU.d,
-       BoundingInfo: QU.b,
-       cp: AU.cp,
+       Mesh: SU.b,
+       TransformNode: QU.c,
+       po: cU.e,
+       VertexBuffer: cU.h,
+       BoundingInfo: zU.e,
+       tL: JU.tL,
```

#### 142. `bundles/bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L905` → after: `L905`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115dR905) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115d) · [After (L905)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/babylon-backend.js#L905) · [Before (L905)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/babylon-backend.js#L905)

```diff
-       SubMesh: xU.d,
+       SubMesh: jU.e,
```

#### 143. `bundles/bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L907-L909` → after: `L907-L909`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115dR907) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115d) · [After (L907-L909)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/babylon-backend.js#L907-L909) · [Before (L907-L909)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/babylon-backend.js#L907-L909)

```diff
-       MirroredGeometry: vU.d,
-       meshFromArrays: vU.e,
-       plainMeshFromArrays: vU.g
+       MirroredGeometry: IU.e,
+       meshFromArrays: IU.f,
+       plainMeshFromArrays: IU.i
```

#### 144. `bundles/bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L911-L913` → after: `L911-L913`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115dR911) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115d) · [After (L911-L913)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/babylon-backend.js#L911-L913) · [Before (L911-L913)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/babylon-backend.js#L911-L913)

```diff
-     (0, zU.g)(gU);
-     var LU = yU(40229);
-     class IU extends(FU(nU.h)) {
+     (0, rU.f)(BU);
+     var MU = FU(40655);
+     class XU extends(CU(AU.f)) {
```

#### 145. `bundles/bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L919-L921` → after: `L919-L921`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115dR919) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115d) · [After (L919-L921)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/babylon-backend.js#L919-L921) · [Before (L919-L921)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/babylon-backend.js#L919-L921)

```diff
-           const qU = (0, CU.fb)(UU);
-           qU && (qU.disableLighting = !0, (0, CU.eb)(qU))
-         }(0, LU.i)(UU)
+           const tU = (0, eU.jb)(UU);
+           tU && (tU.disableLighting = !0, (0, eU.hb)(tU))
+         }(0, MU.f)(UU)
```

#### 146. `bundles/bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L924` → after: `L924`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115dR924) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115d) · [After (L924)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/babylon-backend.js#L924) · [Before (L924)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/babylon-backend.js#L924)

```diff
-         (0, LU.k)(this._material), super.dispose(UU)
+         (0, MU.i)(this._material), super.dispose(UU)
```

#### 147. `bundles/bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L939-L942` → after: `L939-L942`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115dR939) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115d) · [After (L939-L942)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/babylon-backend.js#L939-L942) · [Before (L939-L942)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/babylon-backend.js#L939-L942)

```diff
-     var jU = yU(40157),
-       SU = yU(40400);
-     const dU = new RegExp(`^#define ${ZU.d}\\s*$`, "m");
-     class uU extends(FU(ZU.k)) {
+     var fU = FU(40584),
+       lU = FU(40830);
+     const OU = new RegExp(`^#define ${dU.c}\\s*$`, "m");
+     class TU extends(CU(dU.h)) {
```

#### 148. `bundles/bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L944` → after: `L944`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115dR944) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115d) · [After (L944)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/babylon-backend.js#L944) · [Before (L944)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/babylon-backend.js#L944)

```diff
-         super(UU, oU), this.Np = !1, oU.ditherOnlyWhileFading && (SU.e.add(UU), this.prewarmDitherTwins(UU))
+         super(UU, uU), this.Rx = !1, uU.ditherOnlyWhileFading && (lU.g.add(UU), this.prewarmDitherTwins(UU))
```

#### 149. `bundles/bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L956` → after: `L956`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115dR956) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115d) · [After (L956)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/babylon-backend.js#L956) · [Before (L956)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/babylon-backend.js#L956)

```diff
-           DU && !dU.test(qU.defines) && UU.iW().onAfterRenderObservable.addOnce((() => {
+           gU && !OU.test(tU.defines) && UU.vY().onAfterRenderObservable.addOnce((() => {
```

#### 150. `bundles/bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L962-L963` → after: `L962-L963`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115dR962) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115d) · [After (L962-L963)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/babylon-backend.js#L962-L963) · [Before (L962-L963)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/babylon-backend.js#L962-L963)

```diff
-         if (this.Np || UU.FQ()) return !1;
-         const oU = new xU.d(0, 0, 0, 0, 0, UU, void 0, !1, !1);
+         if (this.Rx || UU.uZ()) return !1;
+         const uU = new jU.e(0, 0, 0, 0, 0, UU, void 0, !1, !1);
```

#### 151. `bundles/bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L973` → after: `L973`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115dR973) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115d) · [After (L973)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/babylon-backend.js#L973) · [Before (L973)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/babylon-backend.js#L973)

```diff
-         this.Np = !0, super.dispose(UU)
+         this.Rx = !0, super.dispose(UU)
```

#### 152. `bundles/bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L982` → after: `L982`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115dR982) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115d) · [After (L982)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/babylon-backend.js#L982) · [Before (L982)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/babylon-backend.js#L982)

```diff
-     WU(kU.e, eU), WU(MU.i, GU), WU(ZU.k, uU), WU(nU.h, IU), WU(TU.c, XU), (0, hU.e)({
+     wU(nU.c, vU), wU(NU.j, yU), wU(dU.h, TU), wU(AU.f, XU), wU(oU.c, HU), (0, WU.b)({
```

#### 153. `bundles/bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L985` → after: `L985`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115dR985) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115d) · [After (L985)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/babylon-backend.js#L985) · [Before (L985)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/babylon-backend.js#L985)

```diff
-         return (0, jU.r)(UU, yU), yU.detailMap._pluginDefineNames
+         return (0, fU.n)(UU, FU), FU.detailMap._pluginDefineNames
```

#### 154. `bundles/bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L988` → after: `L988`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115dR988) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115d) · [After (L988)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/babylon-backend.js#L988) · [Before (L988)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/babylon-backend.js#L988)

```diff
-         (0, jU.X)(UU.mirror, oU, yU)
+         (0, fU.O)(UU.mirror, uU, FU)
```

#### 155. `bundles/bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L992` → after: `L992`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115dR992) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115d) · [After (L992)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/babylon-backend.js#L992) · [Before (L992)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/babylon-backend.js#L992)

```diff
-         if (!qU) throw new Error(`${oU.feature.name} has no plugin class (registerPluginClass)`);
+         if (!tU) throw new Error(`${uU.feature.name} has no plugin class (registerPluginClass)`);
```

#### 156. `bundles/bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L1005-L1006` → after: `L1005-L1006`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115dR1005) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115d) · [After (L1005-L1006)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/babylon-backend.js#L1005-L1006) · [Before (L1005-L1006)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/babylon-backend.js#L1005-L1006)

```diff
-           const yU = new VU.c(qU, oU, RU, DU, kU);
-           return Object.assign(yU, ZU), void(0, PU.I)(UU, yU)
+           const FU = new pU.b(tU, uU, aU, gU, nU);
+           return Object.assign(FU, dU), void(0, KU.N)(UU, FU)
```

#### 157. `bundles/bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L1011` → after: `L1011`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115dR1011) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115d) · [After (L1011)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/babylon-backend.js#L1011) · [Before (L1011)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/babylon-backend.js#L1011)

```diff
-               oU(new Error(`${MU.context}: ${(null===yU||void 0===yU?void 0:yU.message)||UU||"Failed to load texture"}`))
+               uU(new Error(`${NU.context}: ${(null===FU||void 0===FU?void 0:FU.message)||UU||"Failed to load texture"}`))
```

#### 158. `bundles/bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L1028-L1029` → after: `L1028-L1029`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115dR1028) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115d) · [After (L1028-L1029)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/babylon-backend.js#L1028-L1029) · [Before (L1028-L1029)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/babylon-backend.js#L1028-L1029)

```diff
-           wU = new VU.c(null, oU, CU);
-         jU.v.set(wU, TU), Object.assign(wU, ZU), wU.updateURL(qU, pU);
+           bU = new pU.b(null, uU, eU);
+         fU.o.set(bU, oU), Object.assign(bU, dU), bU.updateURL(tU, xU);
```

#### 159. `bundles/bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L1031` → after: `L1031`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115dR1031) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115d) · [After (L1031)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/babylon-backend.js#L1031) · [Before (L1031)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/babylon-backend.js#L1031)

```diff
-         KU && (KU.label = mU), UU.uvSet = wU.coordinatesIndex, UU.matrix.set((0, jU.Q)(wU)), (0, PU.I)(UU, wU)
+         qU && (qU.label = LU), UU.uvSet = bU.coordinatesIndex, UU.matrix.set((0, fU.L)(bU)), (0, KU.N)(UU, bU)
```

#### 160. `bundles/bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L1042-L1045` → after: `L1042-L1045`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115dR1042) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115d) · [After (L1042-L1045)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/babylon-backend.js#L1042-L1045) · [Before (L1042-L1045)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/babylon-backend.js#L1042-L1045)

```diff
-         } = UU.sampler, nU = ZU === (0, PU.x)(kU) ? null : () => {
-           (0, jU.N)(TU, ZU)
-         }, TU = new RU.e(qU, oU, null, kU, DU, nU, null, (0, PU.v)(MU));
-         TU.coordinatesMode = VU.c.SKYBOX_MODE, (0, PU.I)(UU, TU)
+         } = UU.sampler, AU = dU === (0, KU.D)(nU) ? null : () => {
+           (0, fU.I)(oU, dU)
+         }, oU = new aU.b(tU, uU, null, nU, gU, AU, null, (0, KU.B)(NU));
+         oU.coordinatesMode = pU.b.SKYBOX_MODE, (0, KU.N)(UU, oU)
```

#### 161. `bundles/bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L1054` → after: `L1054`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115dR1054) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115d) · [After (L1054)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/babylon-backend.js#L1054) · [Before (L1054)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/babylon-backend.js#L1054)

```diff
-           wrap: nU = VU.c.CLAMP_ADDRESSMODE
+           wrap: AU = pU.b.CLAMP_ADDRESSMODE
```

#### 162. `bundles/bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L1061-L1062` → after: `L1061-L1062`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115dR1061) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115d) · [After (L1061-L1062)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/babylon-backend.js#L1061-L1062) · [Before (L1061-L1062)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/babylon-backend.js#L1061-L1062)

```diff
-         const hU = (0, jU.D)(TU);
-         return (0, jU.F)(hU, TU), hU
+         const WU = (0, fU.v)(oU);
+         return (0, fU.z)(WU, oU), WU
```

#### 163. `bundles/bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L1066` → after: `L1066`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115dR1066) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115d) · [After (L1066)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/babylon-backend.js#L1066) · [Before (L1066)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/babylon-backend.js#L1066)

```diff
-   44538: (UU, oU, yU) => {
+   44923: (UU, uU, FU) => {
```

#### 164. `bundles/bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L1070` → after: `L1069-L1070`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115dR1069) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115d) · [After (L1069-L1070)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/babylon-backend.js#L1069-L1070) · [Before (L1070)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/babylon-backend.js#L1070)

```diff
-       g: () => hU
+       f: () => oU,
+       i: () => WU
```

#### 165. `bundles/bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L1072-L1079` → after: `L1072-L1079`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115dR1072) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115d) · [After (L1072-L1079)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/babylon-backend.js#L1072-L1079) · [Before (L1072-L1079)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/babylon-backend.js#L1072-L1079)

```diff
-     var qU = yU(44525),
-       RU = yU(43449),
-       DU = yU(43673),
-       VU = yU(43796),
-       kU = yU(44529),
-       MU = yU(43790),
-       ZU = yU(40270);
-     class nU extends VU.d {
+     var tU = FU(44914),
+       aU = FU(43825),
+       gU = FU(44078),
+       pU = FU(44194),
+       nU = FU(44921),
+       NU = FU(44188),
+       dU = FU(40704);
+     class AU extends pU.b {
```

#### 166. `bundles/bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L1114` → after: `L1114`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115dR1114) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115d) · [After (L1114)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/babylon-backend.js#L1114) · [Before (L1114)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/babylon-backend.js#L1114)

```diff
-         this.link(new ZU.d(UU, oU, this.getTotalVertices(), new Float64Array(yU.LVU()), new Float64Array(qU.LVU())))
+         this.link(new dU.f(UU, uU, this.getTotalVertices(), new Float64Array(FU.opU()), new Float64Array(tU.opU())))
```

#### 167. `bundles/bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L1118-L1119` → after: `L1118-L1119`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115dR1118) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115d) · [After (L1118-L1119)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/babylon-backend.js#L1118-L1119) · [Before (L1118-L1119)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/babylon-backend.js#L1118-L1119)

```diff
-         const oU = new nU(UU, this.iW()),
-           yU = this.IVU(void 0, !0);
+         const uU = new AU(UU, this.vY()),
+           FU = this.WpU(void 0, !0);
```

#### 168. `bundles/bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L1134-L1135` → after: `L1134-L1135`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115dR1134) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115d) · [After (L1134-L1135)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/babylon-backend.js#L1134-L1135) · [Before (L1134-L1135)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/babylon-backend.js#L1134-L1135)

```diff
-           const hU = UU.getIsInstanced() ? (yU instanceof Array ? 4 * yU.length : yU.byteLength) / nU : this.getTotalVertices(),
-             PU = (0, RU.p)(yU, kU, MU, ZU, nU, hU, !0),
+           const WU = UU.getIsInstanced() ? (FU instanceof Array ? 4 * FU.length : FU.byteLength) / AU : this.getTotalVertices(),
+             KU = (0, aU.x)(FU, nU, NU, dU, AU, WU, !0),
```

#### 169. `bundles/bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L1144` → after: `L1144`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115dR1144) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115d) · [After (L1144)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/babylon-backend.js#L1144) · [Before (L1144)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/babylon-backend.js#L1144)

```diff
-           oU.setVerticesBuffer(new qU.d(this.Ep(), PU, DU, pU), hU)
+           uU.setVerticesBuffer(new tU.h(this.uL(), KU, gU, xU), WU)
```

#### 170. `bundles/bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L1146` → after: `L1146`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115dR1146) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115d) · [After (L1146)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/babylon-backend.js#L1146) · [Before (L1146)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/babylon-backend.js#L1146)

```diff
-         return oU._updatable = VU, oU._boundingInfo = new DU.b(this.extend.minimum, this.extend.maximum), oU.relink(), oU
+         return uU._updatable = pU, uU._boundingInfo = new gU.e(this.extend.minimum, this.extend.maximum), uU.relink(), uU
```

#### 171. `bundles/bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L1149-L1151` → after: `L1149-L1151`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115dR1149) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115d) · [After (L1149-L1151)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/babylon-backend.js#L1149-L1151) · [Before (L1149-L1151)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/babylon-backend.js#L1149-L1151)

```diff
-         const MU = UU[0].iW(),
-           ZU = new kU.d(UU[0].name + "_merged", MU),
-           TU = new nU(VU.d.RandomId(), MU, void 0, !1, ZU);
+         const NU = UU[0].vY(),
+           dU = new nU.b(UU[0].name + "_merged", NU),
+           oU = new AU(pU.b.RandomId(), NU, void 0, !1, dU);
```

#### 172. `bundles/bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L1153` → after: `L1153`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115dR1153) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115d) · [After (L1153)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/babylon-backend.js#L1153) · [Before (L1153)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/babylon-backend.js#L1153)

```diff
-           if (!kU.d.MergeMeshes(UU, oU, yU, ZU, RU, DU)) return ZU.dispose(), null
+           if (!nU.b.MergeMeshes(UU, uU, FU, dU, aU, gU)) return dU.dispose(), null
```

#### 173. `bundles/bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L1170` → after: `L1170`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115dR1170) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115d) · [After (L1170)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/babylon-backend.js#L1170) · [Before (L1170)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/babylon-backend.js#L1170)

```diff
-         this.model && ((0, ZU.s)(this.model), this.model = null)
+         this.model && ((0, dU.v)(this.model), this.model = null)
```

#### 174. `bundles/bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L1175-L1176` → after: `L1175-L1176`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115dR1175) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115d) · [After (L1175-L1176)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/babylon-backend.js#L1175-L1176) · [Before (L1175-L1176)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/babylon-backend.js#L1175-L1176)

```diff
-       let qU = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : new kU.d(UU, yU);
-       const RU = (0, ZU.j)(oU),
+       let tU = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : new nU.b(UU, FU);
+       const aU = (0, dU.l)(uU),
```

#### 175. `bundles/bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L1185-L1186` → after: `L1185-L1186`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115dR1185) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115d) · [After (L1185-L1186)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/babylon-backend.js#L1185-L1186) · [Before (L1185-L1186)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/babylon-backend.js#L1185-L1186)

```diff
-       mU.positions = DU, mU.normals = null !== TU && void 0 !== TU ? TU : null, mU.uvs = null !== hU && void 0 !== hU ? hU : null, mU.indices = PU;
-       const CU = new nU(VU.d.RandomId(), yU, mU, !1, qU);
+       LU.positions = gU, LU.normals = null !== oU && void 0 !== oU ? oU : null, LU.uvs = null !== WU && void 0 !== WU ? WU : null, LU.indices = KU;
+       const eU = new AU(pU.b.RandomId(), FU, LU, !1, tU);
```

#### 176. `bundles/bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L1197` → after: `L1197`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115dR1197) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115d) · [After (L1197)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/babylon-backend.js#L1197) · [Before (L1197)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/babylon-backend.js#L1197)

```diff
-       const RU = new kU.d(UU, yU),
+       const aU = new nU.b(UU, FU),
```

#### 177. `bundles/bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L1212` → after: `L1212`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115dR1212) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115d) · [After (L1212)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/babylon-backend.js#L1212) · [Before (L1212)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/babylon-backend.js#L1212)

```diff
-   41707: (UU, oU, yU) => {
+   42078: (UU, uU, FU) => {
```

#### 178. `bundles/bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L1214-L1215` → after: `L1214-L1215`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115dR1214) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115d) · [After (L1214-L1215)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/babylon-backend.js#L1214-L1215) · [Before (L1214-L1215)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/babylon-backend.js#L1214-L1215)

```diff
-       c: () => qU,
-       g: () => VU,
+       e: () => tU,
+       i: () => pU,
```

#### 179. `bundles/bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L1221` → after: `L1221`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115dR1221) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115d) · [After (L1221)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/babylon-backend.js#L1221) · [Before (L1221)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/babylon-backend.js#L1221)

```diff
-       t: () => MU
+       w: () => NU
```

#### 180. `bundles/bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L1246` → after: `L1246`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115dR1246) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115d) · [After (L1246)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/babylon-backend.js#L1246) · [Before (L1246)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/babylon-backend.js#L1246)

```diff
-         HC: 12 + 9 * qU,
+         Re: 12 + 9 * tU,
```

#### 181. `bundles/bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L1252` → after: `L1252`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115dR1252) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115d) · [After (L1252)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/babylon-backend.js#L1252) · [Before (L1252)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/babylon-backend.js#L1252)

```diff
-   41701: (UU, oU, yU) => {
+   42070: (UU, uU, FU) => {
```

#### 182. `bundles/bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L1255` → after: `L1255`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115dR1255) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115d) · [After (L1255)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/babylon-backend.js#L1255) · [Before (L1255)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/babylon-backend.js#L1255)

```diff
-       g: () => FU
+       f: () => CU
```

#### 183. `bundles/bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L1257-L1260` → after: `L1257-L1260`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115dR1257) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115d) · [After (L1257-L1260)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/babylon-backend.js#L1257-L1260) · [Before (L1257-L1260)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/babylon-backend.js#L1257-L1260)

```diff
-     var qU = yU(40012),
-       RU = yU(39972),
-       DU = yU(40151),
-       VU = yU(41707);
+     var tU = FU(40429),
+       aU = FU(40392),
+       gU = FU(40577),
+       pU = FU(42078);
```

#### 184. `bundles/bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L1265` → after: `L1265`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115dR1265) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115d) · [After (L1265)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/babylon-backend.js#L1265) · [Before (L1265)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/babylon-backend.js#L1265)

```diff
-         this.records = new Float32Array(oU * VU.g), this.recordBits = new Uint32Array(this.records.buffer), this.deaths = new Float64Array(oU).fill(-1 / 0)
+         this.records = new Float32Array(uU * pU.i), this.recordBits = new Uint32Array(this.records.buffer), this.deaths = new Float64Array(uU).fill(-1 / 0)
```

#### 185. `bundles/bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L1286-L1287` → after: `L1286-L1287`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115dR1286) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115d) · [After (L1286-L1287)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/babylon-backend.js#L1286-L1287) · [Before (L1286-L1287)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/babylon-backend.js#L1286-L1287)

```diff
-           yU = this.highWater * VU.g;
-         for (let qU = VU.j.time; qU < yU; qU += VU.g) oU[qU] -= UU;
+           FU = this.highWater * pU.i;
+         for (let tU = pU.j.time; tU < FU; tU += pU.i) uU[tU] -= UU;
```

#### 186. `bundles/bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L1305-L1308` → after: `L1305-L1308`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115dR1305) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115d) · [After (L1305-L1308)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/babylon-backend.js#L1305-L1308) · [Before (L1305-L1308)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/babylon-backend.js#L1305-L1308)

```diff
-     var MU = yU(40080),
-       ZU = yU(41710),
-       nU = yU(41715),
-       TU = yU(41719);
+     var NU = FU(40512),
+       dU = FU(42080),
+       AU = FU(42088),
+       oU = FU(42094);
```

#### 187. `bundles/bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L1311` → after: `L1311`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115dR1311) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115d) · [After (L1311)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/babylon-backend.js#L1311) · [Before (L1311)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/babylon-backend.js#L1311)

```diff
-         this.particleEmitterType = new nU.d, this.texture = null, this.blendMode = TU.g, this.emitRate = 10, this.manualEmitCount = -1, this.minLifeTime = 1, this.maxLifeTime = 1, this.minEmitPower = 1, this.maxEmitPower = 1, this.minSize = 1, this.maxSize = 1, this.updateSpeed = … [truncated]
+         this.particleEmitterType = new AU.b, this.texture = null, this.blendMode = oU.d, this.emitRate = 10, this.manualEmitCount = -1, this.minLifeTime = 1, this.maxLifeTime = 1, this.minEmitPower = 1, this.maxEmitPower = 1, this.minSize = 1, this.maxSize = 1, this.updateSpeed = … [truncated]
```

#### 188. `bundles/bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L1315` → after: `L1315`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115dR1315) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115d) · [After (L1315)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/babylon-backend.js#L1315) · [Before (L1315)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/babylon-backend.js#L1315)

```diff
-         return null !== (UU = PU(this).direction1) && void 0 !== UU ? UU : RU.cp.Zero()
+         return null !== (UU = KU(this).direction1) && void 0 !== UU ? UU : aU.tL.Zero()
```

#### 189. `bundles/bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L1323` → after: `L1323`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115dR1323) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115d) · [After (L1323)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/babylon-backend.js#L1323) · [Before (L1323)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/babylon-backend.js#L1323)

```diff
-         return null !== (UU = PU(this).direction2) && void 0 !== UU ? UU : RU.cp.Zero()
+         return null !== (UU = KU(this).direction2) && void 0 !== UU ? UU : aU.tL.Zero()
```

#### 190. `bundles/bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L1331` → after: `L1331`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115dR1331) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115d) · [After (L1331)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/babylon-backend.js#L1331) · [Before (L1331)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/babylon-backend.js#L1331)

```diff
-         return null !== (UU = PU(this).minEmitBox) && void 0 !== UU ? UU : RU.cp.Zero()
+         return null !== (UU = KU(this).minEmitBox) && void 0 !== UU ? UU : aU.tL.Zero()
```

#### 191. `bundles/bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L1339` → after: `L1339`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115dR1339) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115d) · [After (L1339)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/babylon-backend.js#L1339) · [Before (L1339)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/babylon-backend.js#L1339)

```diff
-         return null !== (UU = PU(this).maxEmitBox) && void 0 !== UU ? UU : RU.cp.Zero()
+         return null !== (UU = KU(this).maxEmitBox) && void 0 !== UU ? UU : aU.tL.Zero()
```

#### 192. `bundles/bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L1346` → after: `L1346`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115dR1346) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115d) · [After (L1346)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/babylon-backend.js#L1346) · [Before (L1346)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/babylon-backend.js#L1346)

```diff
-         const RU = new nU.d;
+         const aU = new AU.b;
```

#### 193. `bundles/bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L1350` → after: `L1350`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115dR1350) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115d) · [After (L1350)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/babylon-backend.js#L1350) · [Before (L1350)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/babylon-backend.js#L1350)

```diff
-         return this.colorGradients ??= [], this.colorGradients.push(new ZU.b(UU, oU, yU)), this.colorGradients.sort(pU), this
+         return this.colorGradients ??= [], this.colorGradients.push(new dU.c(UU, uU, FU)), this.colorGradients.sort(xU), this
```

#### 194. `bundles/bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L1359` → after: `L1359`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115dR1359) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115d) · [After (L1359)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/babylon-backend.js#L1359) · [Before (L1359)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/babylon-backend.js#L1359)

```diff
-         return this.velocityGradients ??= [], this.velocityGradients.push(new ZU.h(UU, oU, yU)), this.velocityGradients.sort(pU), this
+         return this.velocityGradients ??= [], this.velocityGradients.push(new dU.k(UU, uU, FU)), this.velocityGradients.sort(xU), this
```

#### 195. `bundles/bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L1365` → after: `L1365`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115dR1365) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115d) · [After (L1365)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/babylon-backend.js#L1365) · [Before (L1365)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/babylon-backend.js#L1365)

```diff
-         return this.colorRemapGradients ??= [], this.colorRemapGradients.push(new ZU.h(UU, oU, yU)), this.colorRemapGradients.sort(pU), this
+         return this.colorRemapGradients ??= [], this.colorRemapGradients.push(new dU.k(UU, uU, FU)), this.colorRemapGradients.sort(xU), this
```

#### 196. `bundles/bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L1371` → after: `L1371`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115dR1371) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115d) · [After (L1371)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/babylon-backend.js#L1371) · [Before (L1371)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/babylon-backend.js#L1371)

```diff
-         return this.rampGradients ??= [], this.rampGradients.push(new ZU.e(UU, oU)), this.rampGradients.sort(pU), this
+         return this.rampGradients ??= [], this.rampGradients.push(new dU.g(UU, uU)), this.rampGradients.sort(xU), this
```

#### 197. `bundles/bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L1395-L1397` → after: `L1395-L1397`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115dR1395) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115d) · [After (L1395-L1397)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/babylon-backend.js#L1395-L1397) · [Before (L1395-L1397)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/babylon-backend.js#L1395-L1397)

```diff
-         super(), this.name = UU, this.host = yU, this.onDispose = wU, this.onAnimationEnd = null, this.ring = void 0, this.emitterValue = RU.cp.Zero(), this.emitterDisposed = null, this.time = 0, this.epoch = 0, this.anchor = [0, 0, 0], this.shift = [0, 0, 0], this.liveUntil = -1 … [truncated]
-           position: new RU.cp,
-           direction: new RU.cp
+         super(), this.name = UU, this.host = FU, this.onDispose = bU, this.onAnimationEnd = null, this.ring = void 0, this.emitterValue = aU.tL.Zero(), this.emitterDisposed = null, this.time = 0, this.epoch = 0, this.anchor = [0, 0, 0], this.shift = [0, 0, 0], this.liveUntil = -1 … [truncated]
+           position: new aU.tL,
+           direction: new aU.tL
```

#### 198. `bundles/bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L1405` → after: `L1405`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115dR1405) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115d) · [After (L1405)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/babylon-backend.js#L1405) · [Before (L1405)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/babylon-backend.js#L1405)

```diff
-         null === (oU = this.emitterDisposed) || void 0 === oU || oU.remove(), this.emitterDisposed = null, this.emitterValue = UU, UU && eU(UU) && (this.emitterDisposed = UU.fW.add((() => {
+         null === (uU = this.emitterDisposed) || void 0 === uU || uU.remove(), this.emitterDisposed = null, this.emitterValue = UU, UU && vU(UU) && (this.emitterDisposed = UU.EY.add((() => {
```

#### 199. `bundles/bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L1425` → after: `L1425`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115dR1425) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115d) · [After (L1425)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/babylon-backend.js#L1425) · [Before (L1425)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/babylon-backend.js#L1425)

```diff
-         return !this.Np && null !== this.emitterValue && this.host.canDraw(this)
+         return !this.Rx && null !== this.emitterValue && this.host.canDraw(this)
```

#### 200. `bundles/bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L1430` → after: `L1430`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115dR1430) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115d) · [After (L1430)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/babylon-backend.js#L1430) · [Before (L1430)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/babylon-backend.js#L1430)

```diff
-         this.Np || (this.Np = !0, null === (UU = this.emitterDisposed) || void 0 === UU || UU.remove(), this.emitterDisposed = null, oU && ((0, DU.y)(this.texture), this.texture = null), this.host.remove(this), this.onDispose())
+         this.Rx || (this.Rx = !0, null === (UU = this.emitterDisposed) || void 0 === UU || UU.remove(), this.emitterDisposed = null, uU && ((0, gU.G)(this.texture), this.texture = null), this.host.remove(this), this.onDispose())
```

#### 201. `bundles/bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L1450` → after: `L1450`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115dR1450) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115d) · [After (L1450)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/babylon-backend.js#L1450) · [Before (L1450)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/babylon-backend.js#L1450)

```diff
-         this.started && this.stopped && !this.Np && !this.hasLiveParticles() && (this.manualEmitCount > 0 && (this.manualEmitCount = 0), this.end())
+         this.started && this.stopped && !this.Rx && !this.hasLiveParticles() && (this.manualEmitCount > 0 && (this.manualEmitCount = 0), this.end())
```

#### 202. `bundles/bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L1454` → after: `L1454`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115dR1454) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115d) · [After (L1454)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/babylon-backend.js#L1454) · [Before (L1454)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/babylon-backend.js#L1454)

```diff
-         return this.started = !1, null === (UU = this.onAnimationEnd) || void 0 === UU || UU.call(this), !!this.Np || !!this.disposeOnStop && (this.host.disposeStopped(this), !0)
+         return this.started = !1, null === (UU = this.onAnimationEnd) || void 0 === UU || UU.call(this), !!this.Rx || !!this.disposeOnStop && (this.host.disposeStopped(this), !0)
```

#### 203. `bundles/bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L1465` → after: `L1465`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115dR1465) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115d) · [After (L1465)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/babylon-backend.js#L1465) · [Before (L1465)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/babylon-backend.js#L1465)

```diff
-       wqU(UU, oU) {
+       fFU(UU, uU) {
```

#### 204. `bundles/bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L1481` → after: `L1481`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115dR1481) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115d) · [After (L1481)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/babylon-backend.js#L1481) · [Before (L1481)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/babylon-backend.js#L1481)

```diff
-         } = TU, mU = VU.j, CU = null === (oU = this.getColorGradients()) || void 0 === oU ? void 0 : oU[0], wU = CU ? CU.color1 : this.color1, KU = CU ? null !== (yU = CU.color2) && void 0 !== yU ? yU : CU.color1 : this.color2;
+         } = oU, LU = pU.j, eU = null === (uU = this.getColorGradients()) || void 0 === uU ? void 0 : uU[0], bU = eU ? eU.color1 : this.color1, qU = eU ? null !== (FU = eU.color2) && void 0 !== FU ? FU : eU.color1 : this.color2;
```

#### 205. `bundles/bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L1490` → after: `L1490`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115dR1490) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115d) · [After (L1490)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/babylon-backend.js#L1490) · [Before (L1490)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/babylon-backend.js#L1490)

```diff
-           const CU = UU * VU.g;
+           const eU = UU * pU.i;
```

#### 206. `bundles/bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L1506-L1507` → after: `L1506-L1507`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115dR1506) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115d) · [After (L1506-L1507)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/babylon-backend.js#L1506-L1507) · [Before (L1506-L1507)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/babylon-backend.js#L1506-L1507)

```diff
-       for (const RU of UU) RU.isReady() || (qU++, yU.length < KU && yU.push(`${oU} particle system ${RU.name}`));
-       return qU > yU.length && yU.push(`${qU-yU.length} more ${oU} particle systems`), yU
+       for (const aU of UU) aU.isReady() || (tU++, FU.length < qU && FU.push(`${uU} particle system ${aU.name}`));
+       return tU > FU.length && FU.push(`${tU-FU.length} more ${uU} particle systems`), FU
```

#### 207. `bundles/bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L1514` → after: `L1514`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115dR1514) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115d) · [After (L1514)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/babylon-backend.js#L1514) · [Before (L1514)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/babylon-backend.js#L1514)

```diff
-   56051: (UU, oU, yU) => {
+   56688: (UU, uU, FU) => {
```

#### 208. `bundles/bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L1516` → after: `L1516`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115dR1516) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115d) · [After (L1516)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/babylon-backend.js#L1516) · [Before (L1516)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/babylon-backend.js#L1516)

```diff
-       e: () => CU,
+       d: () => eU,
```

#### 209. `bundles/bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L1518-L1519` → after: `L1518-L1519`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115dR1518) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115d) · [After (L1518-L1519)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/babylon-backend.js#L1518-L1519) · [Before (L1518-L1519)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/babylon-backend.js#L1518-L1519)

```diff
-       g: () => VU,
-       i: () => ZU
+       j: () => pU,
+       k: () => dU
```

#### 210. `bundles/bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L1521-L1523` → after: `L1521-L1523`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115dR1521) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115d) · [After (L1521-L1523)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/babylon-backend.js#L1521-L1523) · [Before (L1521-L1523)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/babylon-backend.js#L1521-L1523)

```diff
-     var qU = yU(40080),
-       RU = yU(41710),
-       DU = yU(41707);
+     var tU = FU(40512),
+       aU = FU(42080),
+       gU = FU(42078);
```

#### 211. `bundles/bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L1526` → after: `L1526`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115dR1526) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115d) · [After (L1526)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/babylon-backend.js#L1526) · [Before (L1526)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/babylon-backend.js#L1526)

```diff
-       const RU = DU.t;
+       const aU = gU.w;
```

#### 212. `bundles/bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L1534` → after: `L1534`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115dR1534) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115d) · [After (L1534)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/babylon-backend.js#L1534) · [Before (L1534)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/babylon-backend.js#L1534)

```diff
-         oU[RU.colorPositions + DU] = UU.gradient, UU.color1.toArray(oU, RU.color1 + 4 * DU), (null !== (MU = UU.color2) && void 0 !== MU ? MU : UU.color1).toArray(oU, RU.color2 + 4 * DU)
+         uU[aU.colorPositions + gU] = UU.gradient, UU.color1.toArray(uU, aU.color1 + 4 * gU), (null !== (NU = UU.color2) && void 0 !== NU ? NU : UU.color1).toArray(uU, aU.color2 + 4 * gU)
```

#### 213. `bundles/bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L1537` → after: `L1537`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115dR1537) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115d) · [After (L1537)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/babylon-backend.js#L1537) · [Before (L1537)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/babylon-backend.js#L1537)

```diff
-         nU = hU(UU, ZU, "HC", qU);
+         AU = WU(UU, dU, "Re", tU);
```

#### 214. `bundles/bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L1539` → after: `L1539`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115dR1539) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115d) · [After (L1539)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/babylon-backend.js#L1539) · [Before (L1539)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/babylon-backend.js#L1539)

```diff
-       for (let DU = 0; DU < nU; DU++) KU(oU, RU.HC + 4 * DU, ZU[PU(ZU, DU)]);
+       for (let gU = 0; gU < AU; gU++) qU(uU, aU.Re + 4 * gU, dU[KU(dU, gU)]);
```

#### 215. `bundles/bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L1549` → after: `L1549`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115dR1549) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115d) · [After (L1549)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/babylon-backend.js#L1549) · [Before (L1549)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/babylon-backend.js#L1549)

```diff
-         texels: new Uint8Array(4 * DU.l)
+         texels: new Uint8Array(4 * gU.k)
```

#### 216. `bundles/bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L1556` → after: `L1556`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115dR1556) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115d) · [After (L1556)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/babylon-backend.js#L1556) · [Before (L1556)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/babylon-backend.js#L1556)

```diff
-         for (let yU = 0; yU < DU.l; yU++) RU.i.GetCurrentGradient(yU / DU.l, UU, ((UU, oU, yU) => {
+         for (let FU = 0; FU < gU.k; FU++) aU.m.GetCurrentGradient(FU / gU.k, UU, ((UU, uU, FU) => {
```

#### 217. `bundles/bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L1573` → after: `L1573`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115dR1573) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115d) · [After (L1573)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/babylon-backend.js#L1573) · [Before (L1573)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/babylon-backend.js#L1573)

```diff
-       return oU ? oU.length > DU.c ? (qU(`particleStops:${yU}`, `GPU particles use the first 2 and last ${DU.c-2} of more than ${DU.c} ${yU} gradient stops (${UU.name})`), DU.c) : oU.length : 0
+       return uU ? uU.length > gU.e ? (tU(`particleStops:${FU}`, `GPU particles use the first 2 and last ${gU.e-2} of more than ${gU.e} ${FU} gradient stops (${UU.name})`), gU.e) : uU.length : 0
```

#### 218. `bundles/bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L1577` → after: `L1577`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115dR1577) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115d) · [After (L1577)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/babylon-backend.js#L1577) · [Before (L1577)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/babylon-backend.js#L1577)

```diff
-       return oU < 2 || UU.length <= DU.c ? oU : UU.length - DU.c + oU
+       return uU < 2 || UU.length <= gU.e ? uU : UU.length - gU.e + uU
```

#### 219. `bundles/bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L1579` → after: `L1579`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115dR1579) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115d) · [After (L1579)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/babylon-backend.js#L1579) · [Before (L1579)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/babylon-backend.js#L1579)

```diff
-     const pU = new Float32Array(DU.r),
+     const xU = new Float32Array(gU.o),
```

#### 220. `bundles/bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L1595` → after: `L1595`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115dR1595) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115d) · [After (L1595)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/babylon-backend.js#L1595) · [Before (L1595)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/babylon-backend.js#L1595)

```diff
-       UU[oU] = yU.gradient, UU[oU + 1] = yU.factor1, UU[oU + 2] = null !== (qU = yU.factor2) && void 0 !== qU ? qU : yU.factor1
+       UU[uU] = FU.gradient, UU[uU + 1] = FU.factor1, UU[uU + 2] = null !== (tU = FU.factor2) && void 0 !== tU ? tU : FU.factor1
```

#### 221. `bundles/bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L1598` → after: `L1598`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115dR1598) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115d) · [After (L1598)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/babylon-backend.js#L1598) · [Before (L1598)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/babylon-backend.js#L1598)

```diff
-   44520: (UU, oU, yU) => {
+   44905: (UU, uU, FU) => {
```

#### 222. `bundles/bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L1625` → after: `L1625`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115dR1625) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115d) · [After (L1625)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/babylon-backend.js#L1625) · [Before (L1625)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/babylon-backend.js#L1625)

```diff
-       g: () => DU
+       d: () => gU
```

#### 223. `bundles/bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L1631` → after: `L1631`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115dR1631) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115d) · [After (L1631)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/babylon-backend.js#L1631) · [Before (L1631)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/babylon-backend.js#L1631)

```diff
-       const VU = null !== (qU = RU.get(UU)) && void 0 !== qU ? qU : new Map;
+       const pU = null !== (tU = aU.get(UU)) && void 0 !== tU ? tU : new Map;
```

#### 224. `bundles/bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L1633` → after: `L1633`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115dR1633) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115d) · [After (L1633)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/babylon-backend.js#L1633) · [Before (L1633)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/babylon-backend.js#L1633)

```diff
-       const kU = null !== (DU = VU.get(oU[0])) && void 0 !== DU ? DU : [];
+       const nU = null !== (gU = pU.get(uU[0])) && void 0 !== gU ? gU : [];
```

#### 225. `bundles/bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L1646` → after: `L1646`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115dR1646) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115d) · [After (L1646)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/babylon-backend.js#L1646) · [Before (L1646)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/babylon-backend.js#L1646)

```diff
-   41719: (UU, oU, yU) => {
+   42094: (UU, uU, FU) => {
```

#### 226. `bundles/bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L1649-L1651` → after: `L1650-L1651`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115dR1650) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115d) · [After (L1650-L1651)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/babylon-backend.js#L1650-L1651) · [Before (L1649-L1651)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/babylon-backend.js#L1649-L1651)

```diff
-       g: () => RU,
-       i: () => MU,
-       j: () => TU
+       f: () => NU,
+       h: () => oU
```

#### 227. `bundles/bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L1653` → after: `L1653`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115dR1653) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115d) · [After (L1653)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/babylon-backend.js#L1653) · [Before (L1653)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/babylon-backend.js#L1653)

```diff
-     var qU = yU(40077);
+     var tU = FU(40504);
```

#### 228. `bundles/bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L1667` → after: `L1667`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115dR1667) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115d) · [After (L1667)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/babylon-backend.js#L1667) · [Before (L1667)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/babylon-backend.js#L1667)

```diff
-       return null !== (oU = kU.get(UU)) && void 0 !== oU ? oU : UU
+       return null !== (uU = nU.get(UU)) && void 0 !== uU ? uU : UU
```

#### 229. `bundles/bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L1678` → after: `L1678`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115dR1678) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115d) · [After (L1678)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/babylon-backend.js#L1678) · [Before (L1678)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/babylon-backend.js#L1678)

```diff
-   56046: (UU, oU, yU) => {
+   56686: (UU, uU, FU) => {
```

#### 230. `bundles/bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L1687` → after: `L1687`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115dR1687) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115d) · [After (L1687)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/babylon-backend.js#L1687) · [Before (L1687)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/babylon-backend.js#L1687)

```diff
-       c: () => qU
+       e: () => tU
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/blockFaceTable.js` (rnibpp.06cc369f → gn1nl.b9ab5dee)

- **File**: `bundles/bloxd.io/chunks/js/blockFaceTable.js` (1 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-b8d2cff165f2f6c9ab69fd9b5a3062b7590431fc863af19dafe1f2caf4651fcd)

#### 1. `bundles/bloxd.io/chunks/js/blockFaceTable.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-b8d2cff165f2f6c9ab69fd9b5a3062b7590431fc863af19dafe1f2caf4651fcdR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-b8d2cff165f2f6c9ab69fd9b5a3062b7590431fc863af19dafe1f2caf4651fcd) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/blockFaceTable.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/blockFaceTable.js#L4)

```diff
-   66758: (UU, oU, yU) => {
+   67261: (UU, uU, FU) => {
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/blockIconDrawing.js` (rnibpp.06cc369f → gn1nl.b9ab5dee)

- **File**: `bundles/bloxd.io/chunks/js/blockIconDrawing.js` (34 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-ac3b4ac4b7e40bd514fcb9de6259051b1ae2d79abe9e01b93b8f7f858fa17a7d)

#### 1. `bundles/bloxd.io/chunks/js/blockIconDrawing.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-ac3b4ac4b7e40bd514fcb9de6259051b1ae2d79abe9e01b93b8f7f858fa17a7dR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-ac3b4ac4b7e40bd514fcb9de6259051b1ae2d79abe9e01b93b8f7f858fa17a7d) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/blockIconDrawing.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/blockIconDrawing.js#L4)

```diff
-   39320: (UU, oU, yU) => {
+   39723: (UU, uU, FU) => {
```

#### 2. `bundles/bloxd.io/chunks/js/blockIconDrawing.js` (Changed code · before: `L11` → after: `L11`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-ac3b4ac4b7e40bd514fcb9de6259051b1ae2d79abe9e01b93b8f7f858fa17a7dR11) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-ac3b4ac4b7e40bd514fcb9de6259051b1ae2d79abe9e01b93b8f7f858fa17a7d) · [After (L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/blockIconDrawing.js#L11) · [Before (L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/blockIconDrawing.js#L11)

```diff
-     var qU = yU(39324);
+     var tU = FU(39732);
```

#### 3. `bundles/bloxd.io/chunks/js/blockIconDrawing.js` (Changed code · before: `L72-L73` → after: `L72-L73`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-ac3b4ac4b7e40bd514fcb9de6259051b1ae2d79abe9e01b93b8f7f858fa17a7dR72) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-ac3b4ac4b7e40bd514fcb9de6259051b1ae2d79abe9e01b93b8f7f858fa17a7d) · [After (L72-L73)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/blockIconDrawing.js#L72-L73) · [Before (L72-L73)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/blockIconDrawing.js#L72-L73)

```diff
-     var ZU = yU(39329),
-       nU = yU(36286);
+     var dU = FU(39737),
+       AU = FU(36579);
```

#### 4. `bundles/bloxd.io/chunks/js/blockIconDrawing.js` (Changed code · before: `L84` → after: `L84`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-ac3b4ac4b7e40bd514fcb9de6259051b1ae2d79abe9e01b93b8f7f858fa17a7dR84) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-ac3b4ac4b7e40bd514fcb9de6259051b1ae2d79abe9e01b93b8f7f858fa17a7d) · [After (L84)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/blockIconDrawing.js#L84) · [Before (L84)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/blockIconDrawing.js#L84)

```diff
-       return `${oU}|${yU}|${UU}`
+       return `${uU}|${FU}|${UU}`
```

#### 5. `bundles/bloxd.io/chunks/js/blockIconDrawing.js` (Changed code · before: `L113` → after: `L113`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-ac3b4ac4b7e40bd514fcb9de6259051b1ae2d79abe9e01b93b8f7f858fa17a7dR113) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-ac3b4ac4b7e40bd514fcb9de6259051b1ae2d79abe9e01b93b8f7f858fa17a7d) · [After (L113)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/blockIconDrawing.js#L113) · [Before (L113)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/blockIconDrawing.js#L113)

```diff
-         return (0, nU.m)("encodeMs", (() => VU.toDataURL()))
+         return (0, AU.q)("encodeMs", (() => pU.toDataURL()))
```

#### 6. `bundles/bloxd.io/chunks/js/blockIconDrawing.js` (Changed code · before: `L124` → after: `L124`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-ac3b4ac4b7e40bd514fcb9de6259051b1ae2d79abe9e01b93b8f7f858fa17a7dR124) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-ac3b4ac4b7e40bd514fcb9de6259051b1ae2d79abe9e01b93b8f7f858fa17a7d) · [After (L124)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/blockIconDrawing.js#L124) · [Before (L124)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/blockIconDrawing.js#L124)

```diff
-       return (0, nU.i)(!1), (0, nU.m)("rasterMs", (() => {
+       return (0, AU.m)(!1), (0, AU.q)("rasterMs", (() => {
```

#### 7. `bundles/bloxd.io/chunks/js/blockIconDrawing.js` (Changed code · before: `L126-L129` → after: `L126-L129`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-ac3b4ac4b7e40bd514fcb9de6259051b1ae2d79abe9e01b93b8f7f858fa17a7dR126) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-ac3b4ac4b7e40bd514fcb9de6259051b1ae2d79abe9e01b93b8f7f858fa17a7d) · [After (L126-L129)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/blockIconDrawing.js#L126-L129) · [Before (L126-L129)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/blockIconDrawing.js#L126-L129)

```diff
-             const DU = (0, qU.k)(yU, RU),
-               VU = DU * qU.e.across,
-               kU = DU * qU.e.down,
-               ZU = DU * qU.e.up,
+             const gU = (0, tU.h)(FU, aU),
+               pU = gU * tU.c.across,
+               nU = gU * tU.c.down,
+               dU = gU * tU.c.up,
```

#### 8. `bundles/bloxd.io/chunks/js/blockIconDrawing.js` (Changed code · before: `L148` → after: `L148`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-ac3b4ac4b7e40bd514fcb9de6259051b1ae2d79abe9e01b93b8f7f858fa17a7dR148) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-ac3b4ac4b7e40bd514fcb9de6259051b1ae2d79abe9e01b93b8f7f858fa17a7d) · [After (L148)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/blockIconDrawing.js#L148) · [Before (L148)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/blockIconDrawing.js#L148)

```diff
-                 rect: oU.cropFaces ? DU : [0, 0, 1, 1],
+                 rect: uU.cropFaces ? gU : [0, 0, 1, 1],
```

#### 9. `bundles/bloxd.io/chunks/js/blockIconDrawing.js` (Changed code · before: `L153` → after: `L153`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-ac3b4ac4b7e40bd514fcb9de6259051b1ae2d79abe9e01b93b8f7f858fa17a7dR153) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-ac3b4ac4b7e40bd514fcb9de6259051b1ae2d79abe9e01b93b8f7f858fa17a7d) · [After (L153)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/blockIconDrawing.js#L153) · [Before (L153)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/blockIconDrawing.js#L153)

```diff
-               wU = qU.g;
+               bU = tU.d;
```

#### 10. `bundles/bloxd.io/chunks/js/blockIconDrawing.js` (Changed code · before: `L160` → after: `L160`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-ac3b4ac4b7e40bd514fcb9de6259051b1ae2d79abe9e01b93b8f7f858fa17a7dR160) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-ac3b4ac4b7e40bd514fcb9de6259051b1ae2d79abe9e01b93b8f7f858fa17a7d) · [After (L160)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/blockIconDrawing.js#L160) · [Before (L160)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/blockIconDrawing.js#L160)

```diff
-             return (0, qU.l)(mU, yU, RU, (UU => 1 === CU[UU])), mU
+             return (0, tU.i)(LU, FU, aU, (UU => 1 === eU[UU])), LU
```

#### 11. `bundles/bloxd.io/chunks/js/blockIconDrawing.js` (Changed code · before: `L166` → after: `L166`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-ac3b4ac4b7e40bd514fcb9de6259051b1ae2d79abe9e01b93b8f7f858fa17a7dR166) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-ac3b4ac4b7e40bd514fcb9de6259051b1ae2d79abe9e01b93b8f7f858fa17a7d) · [After (L166)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/blockIconDrawing.js#L166) · [Before (L166)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/blockIconDrawing.js#L166)

```diff
-             return "SlabBlock" === UU ? DU : "StairsBlock" === UU ? VU : RU
+             return "SlabBlock" === UU ? gU : "StairsBlock" === UU ? pU : aU
```

#### 12. `bundles/bloxd.io/chunks/js/blockIconDrawing.js` (Changed code · before: `L181` → after: `L181`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-ac3b4ac4b7e40bd514fcb9de6259051b1ae2d79abe9e01b93b8f7f858fa17a7dR181) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-ac3b4ac4b7e40bd514fcb9de6259051b1ae2d79abe9e01b93b8f7f858fa17a7d) · [After (L181)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/blockIconDrawing.js#L181) · [Before (L181)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/blockIconDrawing.js#L181)

```diff
-         return (0, nU.m)("textureMs", (() => {
+         return (0, AU.q)("textureMs", (() => {
```

#### 13. `bundles/bloxd.io/chunks/js/blockIconDrawing.js` (Changed code · before: `L197` → after: `L197`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-ac3b4ac4b7e40bd514fcb9de6259051b1ae2d79abe9e01b93b8f7f858fa17a7dR197) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-ac3b4ac4b7e40bd514fcb9de6259051b1ae2d79abe9e01b93b8f7f858fa17a7d) · [After (L197)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/blockIconDrawing.js#L197) · [Before (L197)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/blockIconDrawing.js#L197)

```diff
-   36286: (UU, oU, yU) => {
+   36579: (UU, uU, FU) => {
```

#### 14. `bundles/bloxd.io/chunks/js/blockIconDrawing.js` (Changed code · before: `L205` → after: `L202-L205`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-ac3b4ac4b7e40bd514fcb9de6259051b1ae2d79abe9e01b93b8f7f858fa17a7dR202) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-ac3b4ac4b7e40bd514fcb9de6259051b1ae2d79abe9e01b93b8f7f858fa17a7d) · [After (L202-L205)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/blockIconDrawing.js#L202-L205) · [Before (L205)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/blockIconDrawing.js#L205)

```diff
-       m: () => kU
+       l: () => oU,
+       m: () => NU,
+       n: () => dU,
+       q: () => nU
```

#### 15. `bundles/bloxd.io/chunks/js/blockIconDrawing.js` (Changed code · before: `L207-L208` → after: `L207-L208`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-ac3b4ac4b7e40bd514fcb9de6259051b1ae2d79abe9e01b93b8f7f858fa17a7dR207) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-ac3b4ac4b7e40bd514fcb9de6259051b1ae2d79abe9e01b93b8f7f858fa17a7d) · [After (L207-L208)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/blockIconDrawing.js#L207-L208) · [Before (L207-L208)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/blockIconDrawing.js#L207-L208)

```diff
-     var qU = yU(4308),
-       RU = yU(28);
+     var tU = FU(4437),
+       aU = FU(25);
```

#### 16. `bundles/bloxd.io/chunks/js/blockIconDrawing.js` (Changed code · before: `L223` → after: `L223`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-ac3b4ac4b7e40bd514fcb9de6259051b1ae2d79abe9e01b93b8f7f858fa17a7dR223) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-ac3b4ac4b7e40bd514fcb9de6259051b1ae2d79abe9e01b93b8f7f858fa17a7d) · [After (L223)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/blockIconDrawing.js#L223) · [Before (L223)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/blockIconDrawing.js#L223)

```diff
-       return (0, qU.n)("frame")
+       return (0, tU.q)("frame")
```

#### 17. `bundles/bloxd.io/chunks/js/blockIconDrawing.js` (Changed code · before: `L263` → after: `L263`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-ac3b4ac4b7e40bd514fcb9de6259051b1ae2d79abe9e01b93b8f7f858fa17a7dR263) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-ac3b4ac4b7e40bd514fcb9de6259051b1ae2d79abe9e01b93b8f7f858fa17a7d) · [After (L263)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/blockIconDrawing.js#L263) · [Before (L263)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/blockIconDrawing.js#L263)

```diff
-     RU.m.subscribe("gameJoined", (() => {
+     aU.h.subscribe("gameJoined", (() => {
```

#### 18. `bundles/bloxd.io/chunks/js/blockIconDrawing.js` (Changed code · before: `L270` → after: `L270`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-ac3b4ac4b7e40bd514fcb9de6259051b1ae2d79abe9e01b93b8f7f858fa17a7dR270) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-ac3b4ac4b7e40bd514fcb9de6259051b1ae2d79abe9e01b93b8f7f858fa17a7d) · [After (L270)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/blockIconDrawing.js#L270) · [Before (L270)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/blockIconDrawing.js#L270)

```diff
-   39329: (UU, oU, yU) => {
+   39737: (UU, uU, FU) => {
```

#### 19. `bundles/bloxd.io/chunks/js/blockIconDrawing.js` (Changed code · before: `L273` → after: `L273`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-ac3b4ac4b7e40bd514fcb9de6259051b1ae2d79abe9e01b93b8f7f858fa17a7dR273) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-ac3b4ac4b7e40bd514fcb9de6259051b1ae2d79abe9e01b93b8f7f858fa17a7d) · [After (L273)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/blockIconDrawing.js#L273) · [Before (L273)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/blockIconDrawing.js#L273)

```diff
-       i: () => QU,
+       h: () => zU,
```

#### 20. `bundles/bloxd.io/chunks/js/blockIconDrawing.js` (Changed code · before: `L278-L280` → after: `L278-L280`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-ac3b4ac4b7e40bd514fcb9de6259051b1ae2d79abe9e01b93b8f7f858fa17a7dR278) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-ac3b4ac4b7e40bd514fcb9de6259051b1ae2d79abe9e01b93b8f7f858fa17a7d) · [After (L278-L280)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/blockIconDrawing.js#L278-L280) · [Before (L278-L280)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/blockIconDrawing.js#L278-L280)

```diff
-     var qU = yU(305),
-       RU = yU(99);
-     const DU = new(yU(38802).d)(new URL(yU.p + yU.u(3), yU.b), {
+     var tU = FU(301),
+       aU = FU(101);
+     const gU = new(FU(39243).d)(new URL(FU.p + FU.u(3), FU.b), {
```

#### 21. `bundles/bloxd.io/chunks/js/blockIconDrawing.js` (Changed code · before: `L284-L286` → after: `L284-L286`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-ac3b4ac4b7e40bd514fcb9de6259051b1ae2d79abe9e01b93b8f7f858fa17a7dR284) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-ac3b4ac4b7e40bd514fcb9de6259051b1ae2d79abe9e01b93b8f7f858fa17a7d) · [After (L284-L286)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/blockIconDrawing.js#L284-L286) · [Before (L284-L286)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/blockIconDrawing.js#L284-L286)

```diff
-     var VU = yU(921),
-       kU = yU(2711),
-       MU = yU(36286);
+     var pU = FU(888),
+       nU = FU(2760),
+       NU = FU(36579);
```

#### 22. `bundles/bloxd.io/chunks/js/blockIconDrawing.js` (Changed code · before: `L323` → after: `L323`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-ac3b4ac4b7e40bd514fcb9de6259051b1ae2d79abe9e01b93b8f7f858fa17a7dR323) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-ac3b4ac4b7e40bd514fcb9de6259051b1ae2d79abe9e01b93b8f7f858fa17a7d) · [After (L323)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/blockIconDrawing.js#L323) · [Before (L323)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/blockIconDrawing.js#L323)

```diff
-       return (0, MU.e)(), PU ??= async function() {
+       return (0, NU.k)(), KU ??= async function() {
```

#### 23. `bundles/bloxd.io/chunks/js/blockIconDrawing.js` (Changed code · before: `L325` → after: `L325`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-ac3b4ac4b7e40bd514fcb9de6259051b1ae2d79abe9e01b93b8f7f858fa17a7dR325) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-ac3b4ac4b7e40bd514fcb9de6259051b1ae2d79abe9e01b93b8f7f858fa17a7d) · [After (L325)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/blockIconDrawing.js#L325) · [Before (L325)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/blockIconDrawing.js#L325)

```diff
-         if ("page" === qU.b.ios_icon_worker_v1 && (0, RU.isWebKit)()) return;
+         if ("page" === tU.d.ios_icon_worker_v1 && (0, aU.isWebKit)()) return;
```

#### 24. `bundles/bloxd.io/chunks/js/blockIconDrawing.js` (Changed code · before: `L331` → after: `L331`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-ac3b4ac4b7e40bd514fcb9de6259051b1ae2d79abe9e01b93b8f7f858fa17a7dR331) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-ac3b4ac4b7e40bd514fcb9de6259051b1ae2d79abe9e01b93b8f7f858fa17a7d) · [After (L331)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/blockIconDrawing.js#L331) · [Before (L331)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/blockIconDrawing.js#L331)

```diff
-           return void lU(`did not start (${String(kU)})`)
+           return void iU(`did not start (${String(nU)})`)
```

#### 25. `bundles/bloxd.io/chunks/js/blockIconDrawing.js` (Changed code · before: `L341-L342` → after: `L341-L342`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-ac3b4ac4b7e40bd514fcb9de6259051b1ae2d79abe9e01b93b8f7f858fa17a7dR341) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-ac3b4ac4b7e40bd514fcb9de6259051b1ae2d79abe9e01b93b8f7f858fa17a7d) · [After (L341-L342)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/blockIconDrawing.js#L341-L342) · [Before (L341-L342)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/blockIconDrawing.js#L341-L342)

```diff
-           if ("started" === yU.type) hU = TU, (0, MU.h)(), UU();
-           else if ("failed" === yU.type) lU(`failed a draw (${yU.message})`);
+           if ("started" === FU.type) WU = oU, (0, NU.l)(), UU();
+           else if ("failed" === FU.type) iU(`failed a draw (${FU.message})`);
```

#### 26. `bundles/bloxd.io/chunks/js/blockIconDrawing.js` (Changed code · before: `L346` → after: `L346`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-ac3b4ac4b7e40bd514fcb9de6259051b1ae2d79abe9e01b93b8f7f858fa17a7dR346) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-ac3b4ac4b7e40bd514fcb9de6259051b1ae2d79abe9e01b93b8f7f858fa17a7d) · [After (L346)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/blockIconDrawing.js#L346) · [Before (L346)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/blockIconDrawing.js#L346)

```diff
-             UU && ((0, MU.k)(), UU(yU.url), CU.delete(yU.id)), null === (qU = wU) || void 0 === qU || qU()
+             UU && ((0, NU.n)(), UU(FU.url), eU.delete(FU.id)), null === (tU = bU) || void 0 === tU || tU()
```

#### 27. `bundles/bloxd.io/chunks/js/blockIconDrawing.js` (Changed code · before: `L349` → after: `L349`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-ac3b4ac4b7e40bd514fcb9de6259051b1ae2d79abe9e01b93b8f7f858fa17a7dR349) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-ac3b4ac4b7e40bd514fcb9de6259051b1ae2d79abe9e01b93b8f7f858fa17a7d) · [After (L349)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/blockIconDrawing.js#L349) · [Before (L349)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/blockIconDrawing.js#L349)

```diff
-           oU.preventDefault(), lU(`stopped (${oU.message||"its script did not load or run"})`), UU()
+           uU.preventDefault(), iU(`stopped (${uU.message||"its script did not load or run"})`), UU()
```

#### 28. `bundles/bloxd.io/chunks/js/blockIconDrawing.js` (Changed code · before: `L351-L352` → after: `L351-L352`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-ac3b4ac4b7e40bd514fcb9de6259051b1ae2d79abe9e01b93b8f7f858fa17a7dR351) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-ac3b4ac4b7e40bd514fcb9de6259051b1ae2d79abe9e01b93b8f7f858fa17a7d) · [After (L351-L352)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/blockIconDrawing.js#L351-L352) · [Before (L351-L352)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/blockIconDrawing.js#L351-L352)

```diff
-         const yU = `did not start in ${nU/1e3} s`;
-         await (0, VU.i)(oU, nU, yU).catch((() => {
+         const FU = `did not start in ${AU/1e3} s`;
+         await (0, pU.h)(uU, AU, FU).catch((() => {
```

#### 29. `bundles/bloxd.io/chunks/js/blockIconDrawing.js` (Changed code · before: `L363-L364` → after: `L363-L364`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-ac3b4ac4b7e40bd514fcb9de6259051b1ae2d79abe9e01b93b8f7f858fa17a7dR363) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-ac3b4ac4b7e40bd514fcb9de6259051b1ae2d79abe9e01b93b8f7f858fa17a7d) · [After (L363-L364)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/blockIconDrawing.js#L363-L364) · [Before (L363-L364)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/blockIconDrawing.js#L363-L364)

```diff
-         oU = `did not answer in ${ZU/1e3} s`;
-       (0, VU.i)(UU, ZU, oU).then((() => {
+         uU = `did not answer in ${dU/1e3} s`;
+       (0, pU.h)(UU, dU, uU).then((() => {
```

#### 30. `bundles/bloxd.io/chunks/js/blockIconDrawing.js` (Changed code · before: `L387` → after: `L387`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-ac3b4ac4b7e40bd514fcb9de6259051b1ae2d79abe9e01b93b8f7f858fa17a7dR387) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-ac3b4ac4b7e40bd514fcb9de6259051b1ae2d79abe9e01b93b8f7f858fa17a7d) · [After (L387)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/blockIconDrawing.js#L387) · [Before (L387)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/blockIconDrawing.js#L387)

```diff
-           lU(`could not take an image (${String(RU)})`)
+           iU(`could not take an image (${String(aU)})`)
```

#### 31. `bundles/bloxd.io/chunks/js/blockIconDrawing.js` (Changed code · before: `L449` → after: `L449`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-ac3b4ac4b7e40bd514fcb9de6259051b1ae2d79abe9e01b93b8f7f858fa17a7dR449) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-ac3b4ac4b7e40bd514fcb9de6259051b1ae2d79abe9e01b93b8f7f858fa17a7d) · [After (L449)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/blockIconDrawing.js#L449) · [Before (L449)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/blockIconDrawing.js#L449)

```diff
-   39324: (UU, oU, yU) => {
+   39732: (UU, uU, FU) => {
```

#### 32. `bundles/bloxd.io/chunks/js/blockIconDrawing.js` (Changed code · before: `L451-L455` → after: `L451-L455`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-ac3b4ac4b7e40bd514fcb9de6259051b1ae2d79abe9e01b93b8f7f858fa17a7dR451) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-ac3b4ac4b7e40bd514fcb9de6259051b1ae2d79abe9e01b93b8f7f858fa17a7d) · [After (L451-L455)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/blockIconDrawing.js#L451-L455) · [Before (L451-L455)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/blockIconDrawing.js#L451-L455)

```diff
-       e: () => qU,
-       g: () => MU,
-       k: () => VU,
-       l: () => hU,
-       p: () => ZU
+       c: () => tU,
+       d: () => NU,
+       h: () => pU,
+       i: () => WU,
+       k: () => dU
```

#### 33. `bundles/bloxd.io/chunks/js/blockIconDrawing.js` (Changed code · before: `L561` → after: `L561`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-ac3b4ac4b7e40bd514fcb9de6259051b1ae2d79abe9e01b93b8f7f858fa17a7dR561) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-ac3b4ac4b7e40bd514fcb9de6259051b1ae2d79abe9e01b93b8f7f858fa17a7d) · [After (L561)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/blockIconDrawing.js#L561) · [Before (L561)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/blockIconDrawing.js#L561)

```diff
-   38802: (UU, oU, yU) => {
+   39243: (UU, uU, FU) => {
```

#### 34. `bundles/bloxd.io/chunks/js/blockIconDrawing.js` (Changed code · before: `L601` → after: `L601`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-ac3b4ac4b7e40bd514fcb9de6259051b1ae2d79abe9e01b93b8f7f858fa17a7dR601) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-ac3b4ac4b7e40bd514fcb9de6259051b1ae2d79abe9e01b93b8f7f858fa17a7d) · [After (L601)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/blockIconDrawing.js#L601) · [Before (L601)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/blockIconDrawing.js#L601)

```diff
-           if (oU > 0 && yU.searchParams.set("cache-bust", `${Date.now()}-${oU}`), await this.fetchWhole(yU, UU)) return this.scriptUrl = yU, !0;
+           if (uU > 0 && FU.searchParams.set("cache-bust", `${Date.now()}-${uU}`), await this.fetchWhole(FU, UU)) return this.scriptUrl = FU, !0;
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/blockIconWorker.js` (rnibpp.06cc369f → gn1nl.b9ab5dee)

- **File**: `bundles/bloxd.io/chunks/js/blockIconWorker.js` (4 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-b360aba7a0a18820e3736257f1ebdb2080d3af6deb3836603b04462b7f92665d)

#### 1. `bundles/bloxd.io/chunks/js/blockIconWorker.js` (Changed code · before: `L19` → after: `L19-L21`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-b360aba7a0a18820e3736257f1ebdb2080d3af6deb3836603b04462b7f92665dR19) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-b360aba7a0a18820e3736257f1ebdb2080d3af6deb3836603b04462b7f92665d) · [After (L19-L21)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/blockIconWorker.js#L19-L21) · [Before (L19)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/blockIconWorker.js#L19)

```diff
-               oU.message = oU.message.replace("Loading chunk", "Loading CSS chunk").replace(VU, kU), oU.request = kU
+               uU.message = uU.message.replace("Loading chunk", "Loading CSS chunk").replace(pU, nU), uU.request = nU, "function" === typeof reportError ? reportError(uU) : console.error(uU);
+               var NU = [];
+               return __webpack_require__.f.j(aU, NU), Promise.all(NU)
```

#### 2. `bundles/bloxd.io/chunks/js/blockIconWorker.js` (Changed code · before: `L197` → after: `L199`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-b360aba7a0a18820e3736257f1ebdb2080d3af6deb3836603b04462b7f92665dR199) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-b360aba7a0a18820e3736257f1ebdb2080d3af6deb3836603b04462b7f92665d) · [After (L199)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/blockIconWorker.js#L199) · [Before (L197)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/blockIconWorker.js#L197)

```diff
-     if (void 0 === qU) throw new Error(`no ${yU} was sent for ${oU.slice(0,100)}`);
+     if (void 0 === tU) throw new Error(`no ${FU} was sent for ${uU.slice(0,100)}`);
```

#### 3. `bundles/bloxd.io/chunks/js/blockIconWorker.js` (Changed code · before: `L290` → after: `L292`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-b360aba7a0a18820e3736257f1ebdb2080d3af6deb3836603b04462b7f92665dR292) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-b360aba7a0a18820e3736257f1ebdb2080d3af6deb3836603b04462b7f92665d) · [After (L292)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/blockIconWorker.js#L292) · [Before (L290)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/blockIconWorker.js#L290)

```diff
-               rect: RU.cropFaces ? DU : [0, 0, 1, 1],
+               rect: aU.cropFaces ? gU : [0, 0, 1, 1],
```

#### 4. `bundles/bloxd.io/chunks/js/blockIconWorker.js` (Changed code · before: `L308` → after: `L310`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-b360aba7a0a18820e3736257f1ebdb2080d3af6deb3836603b04462b7f92665dR310) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-b360aba7a0a18820e3736257f1ebdb2080d3af6deb3836603b04462b7f92665d) · [After (L310)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/blockIconWorker.js#L310) · [Before (L308)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/blockIconWorker.js#L308)

```diff
-           return "SlabBlock" === UU ? PU : "StairsBlock" === UU ? pU : hU
+           return "SlabBlock" === UU ? KU : "StairsBlock" === UU ? xU : WU
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/blockModelIcons.js` (rnibpp.06cc369f → gn1nl.b9ab5dee)

- **File**: `bundles/bloxd.io/chunks/js/blockModelIcons.js` (35 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-eb60594866f561922d76df997987e682904caee944b8c015d0166bccaa046035)

#### 1. `bundles/bloxd.io/chunks/js/blockModelIcons.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-eb60594866f561922d76df997987e682904caee944b8c015d0166bccaa046035R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-eb60594866f561922d76df997987e682904caee944b8c015d0166bccaa046035) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/blockModelIcons.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/blockModelIcons.js#L4)

```diff
-   39341: (UU, oU, yU) => {
+   39745: (UU, uU, FU) => {
```

#### 2. `bundles/bloxd.io/chunks/js/blockModelIcons.js` (Changed code · before: `L6-L307` → after: `L6-L307`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-eb60594866f561922d76df997987e682904caee944b8c015d0166bccaa046035R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-eb60594866f561922d76df997987e682904caee944b8c015d0166bccaa046035) · [After (L6-L307)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/blockModelIcons.js#L6-L307) · [Before (L6-L307)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/blockModelIcons.js#L6-L307)

```diff
-       "./67 Statue.json": [54069, 340],
-       "./A Doe Through The Green.json": [54077, 341],
-       "./Artisan Bench.json": [54083, 342],
-       "./Aspen Door.json": [54091, 343],
-       "./Aspen Item Pedestal.json": [54100, 344],
-       "./Aspen Ladder.json": [54106, 345],
-       "./Aspen Trapdoor.json": [54108, 346],
-       "./Auto Miner.json": [54115, 347],
-       "./Bebek Bebek Bebek Statue.json": [54117, 348],
-       "./Bin.json": [54124, 349],
-       "./Black Banner.json": [54128, 350],
-       "./Black Bed.json": [54131, 351],
-       "./Black Carpet.json": [54140, 352],
-       "./Black Directional Arrow.json": [54146, 353],
-       "./Black Strongbed.json": [54148, 354],
-       "./Black Torch.json": [54156, 355],
- ... (286 more removed lines; see GitHub link above)
+       "./67 Statue.json": [54483, 343],
+       "./A Doe Through The Green.json": [54486, 344],
+       "./Artisan Bench.json": [54490, 345],
+       "./Aspen Door.json": [54497, 346],
+       "./Aspen Item Pedestal.json": [54506, 347],
+       "./Aspen Ladder.json": [54515, 348],
+       "./Aspen Trapdoor.json": [54524, 349],
+       "./Auto Miner.json": [54530, 350],
+       "./Bebek Bebek Bebek Statue.json": [54532, 351],
+       "./Bin.json": [54537, 352],
+       "./Black Banner.json": [54546, 353],
+       "./Black Bed.json": [54555, 354],
+       "./Black Carpet.json": [54564, 355],
+       "./Black Directional Arrow.json": [54569, 356],
+       "./Black Strongbed.json": [54573, 357],
+       "./Black Torch.json": [54578, 358],
+ ... (286 more added lines; see GitHub link above)
```

#### 3. `bundles/bloxd.io/chunks/js/blockModelIcons.js` (Changed code · before: `L319` → after: `L319`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-eb60594866f561922d76df997987e682904caee944b8c015d0166bccaa046035R319) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-eb60594866f561922d76df997987e682904caee944b8c015d0166bccaa046035) · [After (L319)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/blockModelIcons.js#L319) · [Before (L319)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/blockModelIcons.js#L319)

```diff
-     RU.keys = () => Object.keys(qU), RU.id = 39341, UU.exports = RU
+     aU.keys = () => Object.keys(tU), aU.id = 39745, UU.exports = aU
```

#### 4. `bundles/bloxd.io/chunks/js/blockModelIcons.js` (Changed code · before: `L321` → after: `L321`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-eb60594866f561922d76df997987e682904caee944b8c015d0166bccaa046035R321) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-eb60594866f561922d76df997987e682904caee944b8c015d0166bccaa046035) · [After (L321)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/blockModelIcons.js#L321) · [Before (L321)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/blockModelIcons.js#L321)

```diff
-   36286: (UU, oU, yU) => {
+   36579: (UU, uU, FU) => {
```

#### 5. `bundles/bloxd.io/chunks/js/blockModelIcons.js` (Changed code · before: `L329` → after: `L326-L329`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-eb60594866f561922d76df997987e682904caee944b8c015d0166bccaa046035R326) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-eb60594866f561922d76df997987e682904caee944b8c015d0166bccaa046035) · [After (L326-L329)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/blockModelIcons.js#L326-L329) · [Before (L329)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/blockModelIcons.js#L329)

```diff
-       m: () => kU
+       l: () => oU,
+       m: () => NU,
+       n: () => dU,
+       q: () => nU
```

#### 6. `bundles/bloxd.io/chunks/js/blockModelIcons.js` (Changed code · before: `L331-L332` → after: `L331-L332`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-eb60594866f561922d76df997987e682904caee944b8c015d0166bccaa046035R331) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-eb60594866f561922d76df997987e682904caee944b8c015d0166bccaa046035) · [After (L331-L332)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/blockModelIcons.js#L331-L332) · [Before (L331-L332)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/blockModelIcons.js#L331-L332)

```diff
-     var qU = yU(4308),
-       RU = yU(28);
+     var tU = FU(4437),
+       aU = FU(25);
```

#### 7. `bundles/bloxd.io/chunks/js/blockModelIcons.js` (Changed code · before: `L347` → after: `L347`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-eb60594866f561922d76df997987e682904caee944b8c015d0166bccaa046035R347) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-eb60594866f561922d76df997987e682904caee944b8c015d0166bccaa046035) · [After (L347)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/blockModelIcons.js#L347) · [Before (L347)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/blockModelIcons.js#L347)

```diff
-       return (0, qU.n)("frame")
+       return (0, tU.q)("frame")
```

#### 8. `bundles/bloxd.io/chunks/js/blockModelIcons.js` (Changed code · before: `L387` → after: `L387`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-eb60594866f561922d76df997987e682904caee944b8c015d0166bccaa046035R387) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-eb60594866f561922d76df997987e682904caee944b8c015d0166bccaa046035) · [After (L387)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/blockModelIcons.js#L387) · [Before (L387)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/blockModelIcons.js#L387)

```diff
-     RU.m.subscribe("gameJoined", (() => {
+     aU.h.subscribe("gameJoined", (() => {
```

#### 9. `bundles/bloxd.io/chunks/js/blockModelIcons.js` (Changed code · before: `L394` → after: `L394`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-eb60594866f561922d76df997987e682904caee944b8c015d0166bccaa046035R394) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-eb60594866f561922d76df997987e682904caee944b8c015d0166bccaa046035) · [After (L394)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/blockModelIcons.js#L394) · [Before (L394)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/blockModelIcons.js#L394)

```diff
-   39329: (UU, oU, yU) => {
+   39737: (UU, uU, FU) => {
```

#### 10. `bundles/bloxd.io/chunks/js/blockModelIcons.js` (Changed code · before: `L397` → after: `L397`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-eb60594866f561922d76df997987e682904caee944b8c015d0166bccaa046035R397) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-eb60594866f561922d76df997987e682904caee944b8c015d0166bccaa046035) · [After (L397)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/blockModelIcons.js#L397) · [Before (L397)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/blockModelIcons.js#L397)

```diff
-       i: () => QU,
+       h: () => zU,
```
