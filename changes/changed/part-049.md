# Changed — Bundle Modifications Report (Part 049 / 087)

- **Updated at**: `2026-12-04T01:13 JST`
- **Part**: `49 / 87` (**456** changed item(s) on this page)
- **Navigation**: [Index (`changes/changed.md`)](../changed.md) · [← Part 048](part-048.md) · [Part 050 →](part-050.md)

## `bloxd.io` · `bundles/bloxd.io/chunks/js/controller.js` (rnibpp.06cc369f → gn1nl.b9ab5dee · continued)

- **File**: `bundles/bloxd.io/chunks/js/controller.js` (936 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2)

#### 726. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L8081` → after: `L8081`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R8081) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L8081)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/controller.js#L8081) · [Before (L8081)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/controller.js#L8081)

```diff
-         const yU = (0, OU.t)(UU.kind, oU.reportId, oU.data, UU.device.productId);
+         const FU = (0, hU.u)(UU.kind, uU.reportId, uU.data, UU.device.productId);
```

#### 727. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L8086-L8087` → after: `L8086-L8087`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R8086) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L8086-L8087)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/controller.js#L8086-L8087) · [Before (L8086-L8087)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/controller.js#L8086-L8087)

```diff
-         if (null !== RU && qU > 0 && (RU = Math.max(.001, Math.min(.017, qU / yU.readings.length))), null === RU && null !== yU.sensorClock && (0, OU.e)(UU.kind)) {
-           const oU = (0, OU.w)(UU.kind, UU.lastClock, yU.sensorClock);
+         if (null !== aU && tU > 0 && (aU = Math.max(.001, Math.min(.017, tU / FU.readings.length))), null === aU && null !== FU.sensorClock && (0, hU.h)(UU.kind)) {
+           const uU = (0, hU.y)(UU.kind, UU.lastClock, FU.sensorClock);
```

#### 728. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L8093` → after: `L8093`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R8093) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L8093)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/controller.js#L8093) · [Before (L8093)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/controller.js#L8093)

```diff
-             this.sink(VU, null !== (DU = RU) && void 0 !== DU ? DU : qU, `hid${UU.openedOrder}`)
+             this.sink(pU, null !== (gU = aU) && void 0 !== gU ? gU : tU, `hid${UU.openedOrder}`)
```

#### 729. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L8097` → after: `L8097`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R8097) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L8097)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/controller.js#L8097) · [Before (L8097)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/controller.js#L8097)

```diff
-         const yU = UU => 1e6 * OU.p[UU.kind] + UU.openedOrder;
+         const FU = UU => 1e6 * hU.q[UU.kind] + UU.openedOrder;
```

#### 730. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L8103` → after: `L8103`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R8103) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L8103)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/controller.js#L8103) · [Before (L8103)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/controller.js#L8103)

```diff
-     var GU = yU(99);
+     var yU = FU(101);
```

#### 731. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L8109` → after: `L8109`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R8109) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L8109)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/controller.js#L8109) · [Before (L8109)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/controller.js#L8109)

```diff
-         return "number" === typeof oU ? oU : "number" === typeof window.orientation ? window.orientation : 0
+         return "number" === typeof uU ? uU : "number" === typeof window.orientation ? window.orientation : 0
```

#### 732. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L8174-L8175` → after: `L8174-L8175`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R8174) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L8174-L8175)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/controller.js#L8174-L8175) · [Before (L8174-L8175)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/controller.js#L8174-L8175)

```diff
-         zB: 0,
-         kS: 0
+         uH: 0,
+         nH: 0
```

#### 733. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L8184` → after: `L8184`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R8184) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L8184)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/controller.js#L8184) · [Before (L8184)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/controller.js#L8184)

```diff
-           const oU = UU.gyroAiming && kU.e.hasConnectedPad();
+           const uU = UU.gyroAiming && nU.h.hasConnectedPad();
```

#### 734. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L8196` → after: `L8196`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R8196) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L8196)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/controller.js#L8196) · [Before (L8196)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/controller.js#L8196)

```diff
-           RU.m.MT(bU, this.getStatus())
+           aU.h.ao(ZU, this.getStatus())
```

#### 735. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L8209-L8211` → after: `L8209-L8211`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R8209) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L8209-L8211)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/controller.js#L8209-L8211) · [Before (L8209-L8211)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/controller.js#L8209-L8211)

```diff
-         }), this.publishStatus) : null, RU.m.subscribe(ZU.g, this.syncWithSettings), kU.e.onConnectedPadsChanged((() => {
-           this.syncWithSettings((0, ZU.k)()), this.publishStatus()
-         })), this.syncWithSettings((0, ZU.k)())
+         }), this.publishStatus) : null, aU.h.subscribe(dU.e, this.syncWithSettings), nU.h.onConnectedPadsChanged((() => {
+           this.syncWithSettings((0, dU.i)()), this.publishStatus()
+         })), this.syncWithSettings((0, dU.i)())
```

#### 736. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L8224-L8225` → after: `L8224-L8225`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R8224) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L8224-L8225)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/controller.js#L8224-L8225) · [Before (L8224-L8225)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/controller.js#L8224-L8225)

```diff
-           phoneMotion: null !== (yU = null === (qU = this.phone) || void 0 === qU ? void 0 : qU.getState()) && void 0 !== yU ? yU : "off",
-           padConnected: kU.e.hasConnectedPad()
+           phoneMotion: null !== (FU = null === (tU = this.phone) || void 0 === tU ? void 0 : tU.getState()) && void 0 !== FU ? FU : "off",
+           padConnected: nU.h.hasConnectedPad()
```

#### 737. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L8246` → after: `L8246`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R8246) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L8246)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/controller.js#L8246) · [Before (L8246)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/controller.js#L8246)

```diff
-         const yU = (0, ZU.k)();
+         const FU = (0, dU.i)();
```

#### 738. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L8254` → after: `L8254`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R8254) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L8254)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/controller.js#L8254) · [Before (L8254)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/controller.js#L8254)

```diff
-           return "always" === oU || yU("aiming" === oU ? qU : RU)
+           return "always" === uU || FU("aiming" === uU ? tU : aU)
```

#### 739. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L8257` → after: `L8257`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R8257) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L8257)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/controller.js#L8257) · [Before (L8257)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/controller.js#L8257)

```diff
-           isHeld: UU => MU.d.isButtonHeld(UU),
+           isHeld: UU => NU.b.isButtonHeld(UU),
```

#### 740. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L8261-L8262` → after: `L8261-L8262`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R8261) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L8261-L8262)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/controller.js#L8261-L8262) · [Before (L8261-L8262)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/controller.js#L8261-L8262)

```diff
-           zB: -UU.yawDeg * oU * TU,
-           kS: -UU.pitchDeg * oU * TU
+           uH: -UU.yawDeg * uU * oU,
+           nH: -UU.pitchDeg * uU * oU
```

#### 741. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L8284` → after: `L8284`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R8284) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L8284)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/controller.js#L8284) · [Before (L8284)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/controller.js#L8284)

```diff
-         return (0, DU.i)(bU, oU), (0, qU.useEffect)((() => {
+         return (0, gU.d)(ZU, uU), (0, tU.useEffect)((() => {
```

#### 742. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L8289` → after: `L8289`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R8289) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L8289)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/controller.js#L8289) · [Before (L8289)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/controller.js#L8289)

```diff
-   10603: (UU, oU, yU) => {
+   10851: (UU, uU, FU) => {
```

#### 743. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L8293` → after: `L8292-L8293`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R8292) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L8292-L8293)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/controller.js#L8292-L8293) · [Before (L8293)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/controller.js#L8293)

```diff
-       F: () => FU,
+       D: () => sU,
+       H: () => CU,
```

#### 744. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L8296-L8301` → after: `L8296-L8301`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R8296) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L8296-L8301)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/controller.js#L8296-L8301) · [Before (L8296-L8301)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/controller.js#L8296-L8301)

```diff
-       e: () => qU,
-       i: () => kU,
-       m: () => ZU,
-       p: () => nU,
-       t: () => KU,
-       w: () => CU
+       h: () => tU,
+       k: () => nU,
+       n: () => dU,
+       q: () => AU,
+       u: () => qU,
+       y: () => eU
```

#### 745. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L8351` → after: `L8351`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R8351) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L8351)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/controller.js#L8351) · [Before (L8351)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/controller.js#L8351)

```diff
-         return null !== (yU = null === (qU = VU.find((yU => yU.vendorId === UU && yU.productId === oU))) || void 0 === qU ? void 0 : qU.kind) && void 0 !== yU ? yU : null
+         return null !== (FU = null === (tU = pU.find((FU => FU.vendorId === UU && FU.productId === uU))) || void 0 === tU ? void 0 : tU.kind) && void 0 !== FU ? FU : null
```

#### 746. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L8434` → after: `L8434`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R8434) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L8434)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/controller.js#L8434) · [Before (L8434)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/controller.js#L8434)

```diff
-   9949: (UU, oU, yU) => {
+   10172: (UU, uU, FU) => {
```

#### 747. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L8436-L8437` → after: `L8436`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R8436) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L8436)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/controller.js#L8436) · [Before (L8436-L8437)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/controller.js#L8436-L8437)

```diff
-       b: () => zU,
-       c: () => jU,
+       e: () => rU,
```

#### 748. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L8439` → after: `L8438-L8439`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R8438) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L8438-L8439)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/controller.js#L8438-L8439) · [Before (L8439)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/controller.js#L8439)

```diff
-       i: () => PU.n,
+       g: () => sU,
+       j: () => KU.m,
```

#### 749. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L8441` → after: `L8441`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R8441) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L8441)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/controller.js#L8441) · [Before (L8441)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/controller.js#L8441)

```diff
-       n: () => tU,
+       o: () => kU,
```

#### 750. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L8443-L8448` → after: `L8443-L8448`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R8443) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L8443-L8448)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/controller.js#L8443-L8448) · [Before (L8443-L8448)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/controller.js#L8443-L8448)

```diff
-       r: () => LU,
-       t: () => PU.v,
-       w: () => PU.y,
-       y: () => SU,
-       C: () => PU.B,
-       F: () => HU
+       s: () => MU,
+       u: () => KU.v,
+       w: () => KU.z,
+       z: () => lU,
+       C: () => KU.D,
+       G: () => SU
```

#### 751. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L8450-L8464` → after: `L8450-L8464`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R8450) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L8450-L8464)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/controller.js#L8450-L8464) · [Before (L8450-L8464)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/controller.js#L8450-L8464)

```diff
-     var qU = yU(68),
-       RU = yU(21),
-       DU = yU(28),
-       VU = yU(1793),
-       kU = yU(1560),
-       MU = yU(9923),
-       ZU = yU(9958),
-       nU = yU(9907),
-       TU = yU(9898),
-       hU = yU(9962),
-       PU = yU(1744),
-       pU = yU(9902),
-       mU = yU(10413),
-       CU = yU(5689),
-       wU = yU(123);
+     var tU = FU(55),
+       aU = FU(22),
+       gU = FU(25),
+       pU = FU(1789),
+       nU = FU(1565),
+       NU = FU(10145),
+       dU = FU(10181),
+       AU = FU(10123),
+       oU = FU(10113),
+       WU = FU(10186),
+       KU = FU(1727),
+       xU = FU(10120),
+       LU = FU(10649),
+       eU = FU(5846),
+       bU = FU(121);
```

#### 752. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L8475` → after: `L8475`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R8475) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L8475)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/controller.js#L8475) · [Before (L8475)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/controller.js#L8475)

```diff
-     const FU = UU => UU.values.flatMap(((UU, oU) => UU >= pU.S ? [String(oU)] : [])).join(",") || "none",
+     const CU = UU => UU.values.flatMap(((UU, uU) => UU >= xU.W ? [String(uU)] : [])).join(",") || "none",
```

#### 753. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L8480-L8481` → after: `L8480-L8481`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R8480) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L8480-L8481)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/controller.js#L8480-L8481) · [Before (L8480-L8481)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/controller.js#L8480-L8481)

```diff
-           ZU = "AZ" === UU ? "touch HUD pad held" : "touch HUD pad released";
-         Promise.all([Promise.resolve().then((() => yU(4608))), Promise.resolve().then((() => yU(1573))), Promise.resolve().then((() => yU(142)))]).then((yU => {
+           dU = "ld" === UU ? "touch HUD pad held" : "touch HUD pad released";
+         Promise.all([Promise.resolve().then((() => FU(4753))), Promise.resolve().then((() => FU(1583))), Promise.resolve().then((() => FU(147)))]).then((FU => {
```

#### 754. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L8497` → after: `L8497`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R8497) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L8497)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/controller.js#L8497) · [Before (L8497)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/controller.js#L8497)

```diff
-           pad_mapping: null !== (MU = null === yU || void 0 === yU ? void 0 : yU.mapping) && void 0 !== MU ? MU : "unread",
+           pad_mapping: null !== (NU = null === FU || void 0 === FU ? void 0 : FU.mapping) && void 0 !== NU ? NU : "unread",
```

#### 755. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L8508` → after: `L8508`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R8508) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L8508)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/controller.js#L8508) · [Before (L8508)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/controller.js#L8508)

```diff
-     const sU = UU => !UU.repeat && !(0, mU.b)(UU.key),
+     const sU = UU => !UU.repeat && !(0, LU.d)(UU.key),
```

#### 756. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L8522` → after: `L8522`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R8522) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L8522)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/controller.js#L8522) · [Before (L8522)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/controller.js#L8522)

```diff
-             const RU = UU >= (this.buttonsDown[qU] ? pU.V : pU.S);
+             const aU = UU >= (this.buttonsDown[tU] ? xU.Z : xU.W);
```

#### 757. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L8527` → after: `L8527`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R8527) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L8527)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/controller.js#L8527) · [Before (L8527)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/controller.js#L8527)

```diff
-             Math.hypot(UU.x, UU.y) < (RU ? pU.V : .3) ? this.stickAnchors[qU] = null : (!RU || Math.hypot(UU.x - RU.x, UU.y - RU.y) >= .3) && (this.stickAnchors[qU] = {
+             Math.hypot(UU.x, UU.y) < (aU ? xU.Z : .3) ? this.stickAnchors[tU] = null : (!aU || Math.hypot(UU.x - aU.x, UU.y - aU.y) >= .3) && (this.stickAnchors[tU] = {
```

#### 758. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L8546` → after: `L8546`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R8546) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L8546)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/controller.js#L8546) · [Before (L8546)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/controller.js#L8546)

```diff
-       GU = (YU = () => TU.e.getActiveGamepad(), new KU({
+       yU = (cU = () => oU.h.getActiveGamepad(), new qU({
```

#### 759. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L8548` → after: `L8548`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R8548) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L8548)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/controller.js#L8548) · [Before (L8548)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/controller.js#L8548)

```diff
-         setMayHide: PU.w,
+         setMayHide: KU.x,
```

#### 760. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L8550` → after: `L8550`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R8550) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L8550)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/controller.js#L8550) · [Before (L8550)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/controller.js#L8550)

```diff
-           eU("AZ", UU, oU, YU(), null)
+           vU("ld", UU, uU, cU(), null)
```

#### 761. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L8567` → after: `L8567`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R8567) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L8567)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/controller.js#L8567) · [Before (L8567)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/controller.js#L8567)

```diff
-         if (GU.observe(UU, oU, JU.isStickOffRest()), vU && JU.wasOnlyMoveOn() && !(0, PU.n)()) return !1;
+         if (yU.observe(UU, uU, EU.isStickOffRest()), IU && EU.wasOnlyMoveOn() && !(0, KU.m)()) return !1;
```

#### 762. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L8569` → after: `L8569`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R8569) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L8569)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/controller.js#L8569) · [Before (L8569)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/controller.js#L8569)

```diff
-         const yU = !(0, PU.n)();
+         const FU = !(0, KU.m)();
```

#### 763. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L8572` → after: `L8572`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R8572) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L8572)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/controller.js#L8572) · [Before (L8572)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/controller.js#L8572)

```diff
-         } : null), xU = !1, (0, PU.v)("gamepad"), OU(!0), (0, hU.m)((0, MU.o)()), yU
+         } : null), jU = !1, (0, KU.v)("gamepad"), hU(!0), (0, WU.k)((0, NU.k)()), FU
```

#### 764. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L8574` → after: `L8574`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R8574) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L8574)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/controller.js#L8574) · [Before (L8574)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/controller.js#L8574)

```diff
-       gU = UU => !(0, PU.n)() || UU === QU,
+       BU = UU => !(0, KU.m)() || UU === zU,
```

#### 765. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L8579-L8580` → after: `L8579-L8580`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R8579) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L8579-L8580)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/controller.js#L8579-L8580) · [Before (L8579-L8580)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/controller.js#L8579-L8580)

```diff
-         const UU = RU.e.get("activeInputDevice"),
-           oU = "gamepad" === UU ? TU.e.getActivePad() : null;
+         const UU = aU.d.get("activeInputDevice"),
+           uU = "gamepad" === UU ? oU.h.getActivePad() : null;
```

#### 766. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L8583-L8584` → after: `L8583-L8584`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R8583) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L8583-L8584)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/controller.js#L8583-L8584) · [Before (L8583-L8584)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/controller.js#L8583-L8584)

```diff
-           inGame: (0, kU.v)(),
-           padMovesMouse: null !== oU && (0, nU.e)(oU.id)
+           inGame: (0, nU.C)(),
+           padMovesMouse: null !== uU && (0, AU.g)(uU.id)
```

#### 767. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L8594` → after: `L8594`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R8594) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L8594)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/controller.js#L8594) · [Before (L8594)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/controller.js#L8594)

```diff
-         const UU = new CU.c,
+         const UU = new eU.b,
```

#### 768. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L8601` → after: `L8601`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R8601) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L8601)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/controller.js#L8601) · [Before (L8601)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/controller.js#L8601)

```diff
-                 if ((0, PU.u)(UU), !sU(UU)) return;
+                 if ((0, KU.s)(UU), !sU(UU)) return;
```

#### 769. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L8627` → after: `L8627`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R8627) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L8627)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/controller.js#L8627) · [Before (L8627)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/controller.js#L8627)

```diff
-             if (xU = !0, OU(!1), "keyboardMouse" === RU.e.get("activeInputDevice")) return;
+             if (jU = !0, hU(!1), "keyboardMouse" === aU.d.get("activeInputDevice")) return;
```

#### 770. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L8640` → after: `L8640`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R8640) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L8640)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/controller.js#L8640) · [Before (L8640)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/controller.js#L8640)

```diff
-                 inGame: kU.inGame && (0, ZU.c)(),
+                 inGame: nU.inGame && (0, dU.f)(),
```

#### 771. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L8653-L8655` → after: `L8653-L8655`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R8653) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L8653-L8655)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/controller.js#L8653-L8655) · [Before (L8653-L8655)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/controller.js#L8653-L8655)

```diff
-         const TU = DU.m.subscribe("appManagerUpdated|activeInputDevice", MU);
-         return MU(RU.e.get("activeInputDevice")), () => {
-           window.removeEventListener("keydown", yU, nU), window.removeEventListener("pointerdown", yU, nU), window.removeEventListener("wheel", yU, nU), window.removeEventListener("touchstart", qU, nU), window.removeEventListener("pointermove", kU, nU), window.removeEventListener … [truncated]
+         const oU = gU.h.subscribe("appManagerUpdated|activeInputDevice", NU);
+         return NU(aU.d.get("activeInputDevice")), () => {
+           window.removeEventListener("keydown", FU, AU), window.removeEventListener("pointerdown", FU, AU), window.removeEventListener("wheel", FU, AU), window.removeEventListener("touchstart", tU, AU), window.removeEventListener("pointermove", nU, AU), window.removeEventListener … [truncated]
```

#### 772. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L8659-L8663` → after: `L8659-L8663`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R8659) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L8659-L8663)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/controller.js#L8659-L8663) · [Before (L8659-L8663)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/controller.js#L8659-L8663)

```diff
-         const [UU, oU] = (0, qU.useState)(MU.o);
-         return (0, VU.i)(MU.d, (() => {
-           oU((0, MU.o)())
-         })), (0, VU.i)(TU.c, (() => {
-           oU((0, MU.o)())
+         const [UU, uU] = (0, tU.useState)(NU.k);
+         return (0, pU.d)(NU.d, (() => {
+           uU((0, NU.k)())
+         })), (0, pU.d)(oU.e, (() => {
+           uU((0, NU.k)())
```

#### 773. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L8667` → after: `L8667`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R8667) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L8667)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/controller.js#L8667) · [Before (L8667)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/controller.js#L8667)

```diff
-   9925: (UU, oU, yU) => {
+   10152: (UU, uU, FU) => {
```

#### 774. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L8669-L8670` → after: `L8669-L8670`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R8669) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L8669-L8670)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/controller.js#L8669-L8670) · [Before (L8669-L8670)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/controller.js#L8669-L8670)

```diff
-       d: () => qU,
-       e: () => RU
+       c: () => tU,
+       f: () => aU
```

#### 775. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L8675` → after: `L8675`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R8675) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L8675)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/controller.js#L8675) · [Before (L8675)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/controller.js#L8675)

```diff
-   10449: (UU, oU, yU) => {
+   10688: (UU, uU, FU) => {
```

#### 776. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L8680` → after: `L8680`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R8680) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L8680)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/controller.js#L8680) · [Before (L8680)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/controller.js#L8680)

```diff
-       l: () => kU
+       j: () => nU
```

#### 777. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L8682-L8683` → after: `L8682-L8683`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R8682) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L8682-L8683)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/controller.js#L8682-L8683) · [Before (L8682-L8683)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/controller.js#L8682-L8683)

```diff
-     var qU = yU(1793),
-       RU = yU(1760);
+     var tU = FU(1789),
+       aU = FU(1740);
```

#### 778. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L8701` → after: `L8701`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R8701) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L8701)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/controller.js#L8701) · [Before (L8701)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/controller.js#L8701)

```diff
-         return (0, qU.l)(DU, null !== (UU = null === (oU = (0, RU.g)()) || void 0 === oU ? void 0 : oU.getInventoryCursorState()) && void 0 !== UU ? UU : VU)
+         return (0, tU.h)(gU, null !== (UU = null === (uU = (0, aU.h)()) || void 0 === uU ? void 0 : uU.getInventoryCursorState()) && void 0 !== UU ? UU : pU)
```

#### 779. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L8705` → after: `L8705`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R8705) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L8705)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/controller.js#L8705) · [Before (L8705)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/controller.js#L8705)

```diff
-         return null !== (UU = null === (oU = (0, RU.g)()) || void 0 === oU ? void 0 : oU.isPadSteppingSlots()) && void 0 !== UU && UU
+         return null !== (UU = null === (uU = (0, aU.h)()) || void 0 === uU ? void 0 : uU.isPadSteppingSlots()) && void 0 !== UU && UU
```

#### 780. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L8708` → after: `L8708`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R8708) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L8708)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/controller.js#L8708) · [Before (L8708)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/controller.js#L8708)

```diff
-   10446: (UU, oU, yU) => {
+   10685: (UU, uU, FU) => {
```

#### 781. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L8711` → after: `L8711-L8714`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R8711) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L8711-L8714)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/controller.js#L8711-L8714) · [Before (L8711)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/controller.js#L8711)

```diff
-       i: () => kU,
+       f: () => nU,
+       g: () => NU,
+       h: () => pU,
+       j: () => gU,
```

#### 782. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L8713-L8716` → after: `L8716`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R8716) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L8716)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/controller.js#L8716) · [Before (L8713-L8716)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/controller.js#L8713-L8716)

```diff
-       n: () => VU,
-       p: () => DU,
-       s: () => nU,
-       w: () => TU
+       o: () => oU
```

#### 783. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L8741` → after: `L8741`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R8741) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L8741)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/controller.js#L8741) · [Before (L8741)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/controller.js#L8741)

```diff
-         return null !== (yU = null !== (qU = UU.find((UU => UU.element === oU))) && void 0 !== qU ? qU : UU.find((UU => UU.element.contains(oU)))) && void 0 !== yU ? yU : null
+         return null !== (FU = null !== (tU = UU.find((UU => UU.element === uU))) && void 0 !== tU ? tU : UU.find((UU => UU.element.contains(uU)))) && void 0 !== FU ? FU : null
```

#### 784. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L8744` → after: `L8744`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R8744) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L8744)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/controller.js#L8744) · [Before (L8744)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/controller.js#L8744)

```diff
-   10451: (UU, oU, yU) => {
+   10694: (UU, uU, FU) => {
```

#### 785. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L8746-L8747` → after: `L8746-L8747`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R8746) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L8746-L8747)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/controller.js#L8746-L8747) · [Before (L8746-L8747)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/controller.js#L8746-L8747)

```diff
-       d: () => DU,
-       h: () => VU
+       e: () => gU,
+       i: () => pU
```

#### 786. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L8749` → after: `L8749`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R8749) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L8749)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/controller.js#L8749) · [Before (L8749)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/controller.js#L8749)

```diff
-     var qU = yU(68);
+     var tU = FU(55);
```

#### 787. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L8753` → after: `L8753`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R8753) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L8753)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/controller.js#L8753) · [Before (L8753)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/controller.js#L8753)

```diff
-         return null !== (oU = null === (yU = RU.get(UU)) || void 0 === yU ? void 0 : yU.current) && void 0 !== oU ? oU : null
+         return null !== (uU = null === (FU = aU.get(UU)) || void 0 === FU ? void 0 : FU.current) && void 0 !== uU ? uU : null
```

#### 788. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L8769` → after: `L8769`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R8769) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L8769)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/controller.js#L8769) · [Before (L8769)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/controller.js#L8769)

```diff
-   10575: (UU, oU, yU) => {
+   10820: (UU, uU, FU) => {
```

#### 789. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L8771-L8773` → after: `L8771-L8774`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R8771) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L8771-L8774)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/controller.js#L8771-L8774) · [Before (L8771-L8773)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/controller.js#L8771-L8773)

```diff
-       d: () => kU,
-       f: () => ZU,
-       i: () => TU,
+       b: () => nU,
+       c: () => dU,
+       e: () => oU,
+       h: () => AU,
```

#### 790. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L8775-L8776` → after: `L8776`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R8776) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L8776)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/controller.js#L8776) · [Before (L8775-L8776)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/controller.js#L8775-L8776)

```diff
-       n: () => MU,
-       o: () => PU
+       l: () => KU
```

#### 791. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L8778-L8781` → after: `L8778-L8781`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R8778) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L8778-L8781)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/controller.js#L8778-L8781) · [Before (L8778-L8781)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/controller.js#L8778-L8781)

```diff
-     var qU = yU(28),
-       RU = yU(2431),
-       DU = yU(1760),
-       VU = yU(1744);
+     var tU = FU(25),
+       aU = FU(2393),
+       gU = FU(1740),
+       pU = FU(1727);
```

#### 792. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L8784` → after: `L8784`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R8784) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L8784)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/controller.js#L8784) · [Before (L8784)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/controller.js#L8784)

```diff
-         return (0, VU.n)() && null !== (oU = null === (yU = (0, DU.g)()) || void 0 === yU ? void 0 : yU.getGlyphForNoaAction(UU)) && void 0 !== oU ? oU : null
+         return (0, pU.m)() && null !== (uU = null === (FU = (0, gU.h)()) || void 0 === FU ? void 0 : FU.getGlyphForNoaAction(UU)) && void 0 !== uU ? uU : null
```

#### 793. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L8789` → after: `L8789`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R8789) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L8789)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/controller.js#L8789) · [Before (L8789)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/controller.js#L8789)

```diff
-         return null !== (oU = null === (yU = (0, DU.g)()) || void 0 === yU ? void 0 : yU.getPadGlyphIconName(UU)) && void 0 !== oU ? oU : `${MU}xbox/${UU}`
+         return null !== (uU = null === (FU = (0, gU.h)()) || void 0 === FU ? void 0 : FU.getPadGlyphIconName(UU)) && void 0 !== uU ? uU : `${NU}xbox/${UU}`
```

#### 794. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L8794` → after: `L8794`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R8794) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L8794)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/controller.js#L8794) · [Before (L8794)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/controller.js#L8794)

```diff
-         return nU(UU) && null !== (oU = null === (yU = (0, DU.g)()) || void 0 === yU ? void 0 : yU.getPadGlyphIconUrl(UU)) && void 0 !== oU ? oU : null
+         return AU(UU) && null !== (uU = null === (FU = (0, gU.h)()) || void 0 === FU ? void 0 : FU.getPadGlyphIconUrl(UU)) && void 0 !== uU ? uU : null
```

#### 795. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L8796` → after: `L8796`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R8796) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L8796)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/controller.js#L8796) · [Before (L8796)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/controller.js#L8796)

```diff
-       hU = ["customBindingsChanged", "appManagerUpdated|isTouchScreen", VU.e, RU.f, RU.e],
+       WU = ["customBindingsChanged", "appManagerUpdated|isTouchScreen", pU.e, aU.d, aU.c],
```

#### 796. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L8798` → after: `L8798`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R8798) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L8798)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/controller.js#L8798) · [Before (L8798)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/controller.js#L8798)

```diff
-         const oU = hU.map((oU => qU.m.subscribe(oU, UU)));
+         const uU = WU.map((uU => tU.h.subscribe(uU, UU)));
```

#### 797. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L8800` → after: `L8800`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R8800) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L8800)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/controller.js#L8800) · [Before (L8800)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/controller.js#L8800)

```diff
-           for (const UU of oU) qU.m.unsubscribe(UU)
+           for (const UU of uU) tU.h.unsubscribe(UU)
```

#### 798. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L8804` → after: `L8804`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R8804) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L8804)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/controller.js#L8804) · [Before (L8804)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/controller.js#L8804)

```diff
-   9958: (UU, oU, yU) => {
+   10181: (UU, uU, FU) => {
```

#### 799. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L8806-L8807` → after: `L8806`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R8806) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L8806)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/controller.js#L8806) · [Before (L8806-L8807)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/controller.js#L8806-L8807)

```diff
-       b: () => ZU,
-       c: () => nU,
+       e: () => dU,
```

#### 800. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L8809` → after: `L8808-L8809`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R8808) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L8808-L8809)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/controller.js#L8808-L8809) · [Before (L8809)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/controller.js#L8809)

```diff
-       h: () => kU
+       i: () => NU,
+       m: () => nU
```

#### 801. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L8811-L8813` → after: `L8811-L8813`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R8811) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L8811-L8813)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/controller.js#L8811-L8813) · [Before (L8811-L8813)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/controller.js#L8811-L8813)

```diff
-     var qU = yU(21),
-       RU = yU(1980),
-       DU = yU(2107);
+     var tU = FU(22),
+       aU = FU(1999),
+       gU = FU(2163);
```

#### 802. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L8818` → after: `L8818`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R8818) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L8818)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/controller.js#L8818) · [Before (L8818)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/controller.js#L8818)

```diff
-       MU = () => (0, DU.b)(document.activeElement),
+       NU = () => (0, gU.e)(document.activeElement),
```

#### 803. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L8827` → after: `L8827`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R8827) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L8827)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/controller.js#L8827) · [Before (L8827)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/controller.js#L8827)

```diff
-         return "inGame" === qU.e.get("gameState") && (!(0, RU.j)() && (!MU() && null === ZU(UU)))
+         return "inGame" === tU.d.get("gameState") && (!(0, aU.n)() && (!NU() && null === dU(UU)))
```

#### 804. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L8830` → after: `L8830`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R8830) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L8830)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/controller.js#L8830) · [Before (L8830)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/controller.js#L8830)

```diff
-   9902: (UU, oU, yU) => {
+   10120: (UU, uU, FU) => {
```

#### 805. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L8834-L8835` → after: `L8833-L8835`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R8833) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L8833-L8835)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/controller.js#L8833-L8835) · [Before (L8834-L8835)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/controller.js#L8834-L8835)

```diff
-       F: () => eU,
-       J: () => wU,
+       G: () => oU,
+       H: () => CU,
+       L: () => zU,
```

#### 806. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L8840-L8844` → after: `L8840-L8843`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R8840) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L8840-L8843)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/controller.js#L8840-L8843) · [Before (L8840-L8844)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/controller.js#L8840-L8844)

```diff
-       Y: () => RU,
-       b: () => HU,
-       c: () => YU,
-       db: () => sU,
-       f: () => nU,
+       W: () => WU,
+       Z: () => KU,
+       bb: () => aU,
+       e: () => SU,
```

#### 807. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L8846-L8848` → after: `L8845-L8847`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R8845) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L8845-L8847)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/controller.js#L8845-L8847) · [Before (L8846-L8848)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/controller.js#L8846-L8848)

```diff
-       h: () => MU,
-       jb: () => AU,
-       l: () => kU,
+       gb: () => sU,
+       i: () => cU,
+       kb: () => yU,
```

#### 808. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L8852-L8855` → after: `L8852-L8855`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R8852) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L8852-L8855)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/controller.js#L8852-L8855) · [Before (L8852-L8855)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/controller.js#L8852-L8855)

```diff
-       t: () => rU,
-       w: () => DU,
-       x: () => TU,
-       z: () => FU
+       pb: () => iU,
+       r: () => PU,
+       v: () => qU,
+       y: () => GU
```

#### 809. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L8898` → after: `L8898`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R8898) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L8898)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/controller.js#L8898) · [Before (L8898)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/controller.js#L8898)

```diff
-           return "linear" === oU ? yU : yU * yU
+           return "linear" === uU ? FU : FU * FU
```

#### 810. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L8939` → after: `L8939`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R8939) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L8939)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/controller.js#L8939) · [Before (L8939)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/controller.js#L8939)

```diff
-         this.readTiming = UU, this.AZ = !1, this.timing = null, this.nextFireMs = 0
+         this.readTiming = UU, this.ld = !1, this.timing = null, this.nextFireMs = 0
```

#### 811. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L8942` → after: `L8942`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R8942) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L8942)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/controller.js#L8942) · [Before (L8942)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/controller.js#L8942)

```diff
-         return UU ? this.AZ ? !!(this.timing && oU >= this.nextFireMs) && (this.nextFireMs = oU + this.timing.intervalMs, !0) : (this.AZ = !0, this.timing = this.readTiming(), this.nextFireMs = oU + (null !== (yU = null === (qU = this.timing) || void 0 === qU ? void 0 : qU.initia … [truncated]
+         return UU ? this.ld ? !!(this.timing && uU >= this.nextFireMs) && (this.nextFireMs = uU + this.timing.intervalMs, !0) : (this.ld = !0, this.timing = this.readTiming(), this.nextFireMs = uU + (null !== (FU = null === (tU = this.timing) || void 0 === tU ? void 0 : tU.initia … [truncated]
```

#### 812. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L8946` → after: `L8946`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R8946) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L8946)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/controller.js#L8946) · [Before (L8946)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/controller.js#L8946)

```diff
-         this.AZ = !1
+         this.ld = !1
```

#### 813. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L8969` → after: `L8969`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R8969) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L8969)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/controller.js#L8969) · [Before (L8969)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/controller.js#L8969)

```diff
-   10459: (UU, oU, yU) => {
+   10698: (UU, uU, FU) => {
```

#### 814. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L8972` → after: `L8972`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R8972) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L8972)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/controller.js#L8972) · [Before (L8972)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/controller.js#L8972)

```diff
-       i: () => DU
+       f: () => gU
```

#### 815. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L8980` → after: `L8980`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R8980) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L8980)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/controller.js#L8980) · [Before (L8980)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/controller.js#L8980)

```diff
-   10419: (UU, oU, yU) => {
+   10656: (UU, uU, FU) => {
```

#### 816. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L8982` → after: `L8982`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R8982) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L8982)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/controller.js#L8982) · [Before (L8982)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/controller.js#L8982)

```diff
-       c: () => VU,
+       b: () => pU,
```

#### 817. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L8985-L8988` → after: `L8985-L8988`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R8985) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L8985-L8988)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/controller.js#L8985-L8988) · [Before (L8985-L8988)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/controller.js#L8985-L8988)

```diff
-     var qU = yU(9923),
-       RU = yU(9902);
-     const DU = UU => (0, RU.fb)(UU, (0, qU.k)().buttonRepeat),
-       VU = UU => new RU.c((() => DU(UU)))
+     var tU = FU(10145),
+       aU = FU(10120);
+     const gU = UU => (0, aU.kb)(UU, (0, tU.i)().buttonRepeat),
+       pU = UU => new aU.i((() => gU(UU)))
```

#### 818. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L8990` → after: `L8990`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R8990) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L8990)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/controller.js#L8990) · [Before (L8990)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/controller.js#L8990)

```diff
-   9937: (UU, oU, yU) => {
+   10161: (UU, uU, FU) => {
```

#### 819. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L8992-L8994` → after: `L8992-L8994`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R8992) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L8992-L8994)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/controller.js#L8992-L8994) · [Before (L8992-L8994)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/controller.js#L8992-L8994)

```diff
-       d: () => MU,
-       f: () => DU,
-       i: () => kU
+       e: () => NU,
+       g: () => gU,
+       j: () => nU
```

#### 820. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L8996-L8998` → after: `L8996-L8998`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R8996) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L8996-L8998)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/controller.js#L8996-L8998) · [Before (L8996-L8998)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/controller.js#L8996-L8998)

```diff
-     var qU = yU(28),
-       RU = yU(9923);
-     const DU = (UU, oU) => "OpenShop" === UU ? "shop" === oU : "OpenLobbyLeaderboard" !== UU || "leaderboard" === oU;
+     var tU = FU(25),
+       aU = FU(10145);
+     const gU = (UU, uU) => "OpenShop" === UU ? "shop" === uU : "OpenLobbyLeaderboard" !== UU || "leaderboard" === uU;
```

#### 821. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L9001` → after: `L9001`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R9001) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L9001)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/controller.js#L9001) · [Before (L9001)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/controller.js#L9001)

```diff
-         UU !== VU && (VU = UU, qU.m.MT(RU.d, (0, RU.k)()))
+         UU !== pU && (pU = UU, tU.h.ao(aU.d, (0, aU.i)()))
```

#### 822. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L9003` → after: `L9003`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R9003) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L9003)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/controller.js#L9003) · [Before (L9003)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/controller.js#L9003)

```diff
-       MU = () => ((UU, oU) => "shop" === UU && oU ? "shop" : "leaderboard")((0, RU.k)().leaderboardButton, VU)
+       NU = () => ((UU, uU) => "shop" === UU && uU ? "shop" : "leaderboard")((0, aU.i)().leaderboardButton, pU)
```

#### 823. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L9005` → after: `L9005`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R9005) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L9005)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/controller.js#L9005) · [Before (L9005)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/controller.js#L9005)

```diff
-   9929: (UU, oU, yU) => {
+   10159: (UU, uU, FU) => {
```

#### 824. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L9007-L9008` → after: `L9007`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R9007) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L9007)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/controller.js#L9007) · [Before (L9007-L9008)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/controller.js#L9007-L9008)

```diff
-       A: () => MU,
-       Ab: () => aU,
+       B: () => nU,
```

#### 825. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L9010` → after: `L9009-L9010`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R9009) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L9009-L9010)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/controller.js#L9009-L9010) · [Before (L9010)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/controller.js#L9010)

```diff
-       H: () => lU,
+       F: () => WU,
+       I: () => KU,
```

#### 826. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L9016-L9017` → after: `L9016`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R9016) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L9016)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/controller.js#L9016) · [Before (L9016-L9017)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/controller.js#L9016-L9017)

```diff
-       _: () => wU,
-       b: () => xU,
+       Z: () => CU,
```

#### 827. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L9019` → after: `L9018`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R9018) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L9018)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/controller.js#L9018) · [Before (L9019)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/controller.js#L9019)

```diff
-       cb: () => FU,
+       e: () => jU,
```

#### 828. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L9021-L9023` → after: `L9020-L9022`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R9020) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L9020-L9022)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/controller.js#L9020-L9022) · [Before (L9021-L9023)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/controller.js#L9021-L9023)

```diff
-       f: () => zU,
-       h: () => GU,
-       hb: () => CU,
+       gb: () => xU,
+       i: () => rU,
+       kb: () => qU,
```

#### 829. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L9025-L9028` → after: `L9024-L9027`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R9024) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L9024-L9027)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/controller.js#L9024-L9027) · [Before (L9025-L9028)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/controller.js#L9025-L9028)

```diff
-       lb: () => pU,
-       p: () => OU,
-       pb: () => KU,
-       rb: () => AU,
+       mb: () => JU,
+       o: () => pU,
+       qb: () => gU,
+       r: () => hU,
```

#### 830. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L9034` → after: `L9032-L9034`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R9032) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L9032-L9034)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/controller.js#L9032-L9034) · [Before (L9034)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/controller.js#L9034)

```diff
-       wb: () => sU,
+       xb: () => QU,
+       y: () => AU,
+       z: () => NU,
```

#### 831. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L9037-L9038` → after: `L9037-L9038`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R9037) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L9037-L9038)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/controller.js#L9037-L9038) · [Before (L9037-L9038)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/controller.js#L9037-L9038)

```diff
-     var qU = yU(9918),
-       RU = yU(9902);
+     var tU = FU(10139),
+       aU = FU(10120);
```

#### 832. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L9252` → after: `L9252`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R9252) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L9252)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/controller.js#L9252) · [Before (L9252)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/controller.js#L9252)

```diff
-       AU = qU.f.map((UU => {
+       JU = tU.g.map((UU => {
```

#### 833. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L9266` → after: `L9266`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R9266) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L9266)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/controller.js#L9266) · [Before (L9266)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/controller.js#L9266)

```diff
-       HU = RU.$.filter((UU => "Home" !== UU)),
+       SU = aU.fb.filter((UU => "Home" !== UU)),
```

#### 834. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L9277` → after: `L9277`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R9277) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L9277)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/controller.js#L9277) · [Before (L9277)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/controller.js#L9277)

```diff
-         const qU = oU - (null !== (yU = this.startMs) && void 0 !== yU ? yU : oU) >= 250;
+         const tU = uU - (null !== (FU = this.startMs) && void 0 !== FU ? FU : uU) >= 250;
```

#### 835. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L9320` → after: `L9320`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R9320) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L9320)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/controller.js#L9320) · [Before (L9320)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/controller.js#L9320)

```diff
-           AZ: qU
+           ld: tU
```

#### 836. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L9330` → after: `L9330`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R9330) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L9330)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/controller.js#L9330) · [Before (L9330)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/controller.js#L9330)

```diff
-   10471: (UU, oU, yU) => {
+   10709: (UU, uU, FU) => {
```

#### 837. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L9332-L9333` → after: `L9332-L9333`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R9332) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L9332-L9333)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/controller.js#L9332-L9333) · [Before (L9332-L9333)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/controller.js#L9332-L9333)

```diff
-       c: () => DU,
-       f: () => RU
+       d: () => gU,
+       h: () => aU
```

#### 838. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L9350` → after: `L9350`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R9350) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L9350)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/controller.js#L9350) · [Before (L9350)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/controller.js#L9350)

```diff
-   6512: (UU, oU, yU) => {
+   6641: (UU, uU, FU) => {
```

#### 839. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L9352-L9353` → after: `L9352-L9353`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R9352) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L9352-L9353)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/controller.js#L9352-L9353) · [Before (L9352-L9353)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/controller.js#L9352-L9353)

```diff
-       c: () => DU,
-       g: () => VU
+       d: () => gU,
+       f: () => pU
```

#### 840. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L9355` → after: `L9355`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R9355) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L9355)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/controller.js#L9355) · [Before (L9355)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/controller.js#L9355)

```diff
-     var qU = yU(68);
+     var tU = FU(55);
```

#### 841. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L9360` → after: `L9360`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R9360) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L9360)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/controller.js#L9360) · [Before (L9360)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/controller.js#L9360)

```diff
-         return yU && null !== (oU = RU.get(yU)) && void 0 !== oU ? oU : null
+         return FU && null !== (uU = aU.get(FU)) && void 0 !== uU ? uU : null
```

#### 842. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L9381` → after: `L9381`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R9381) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L9381)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/controller.js#L9381) · [Before (L9381)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/controller.js#L9381)

```diff
-   10566: (UU, oU, yU) => {
+   10809: (UU, uU, FU) => {
```

#### 843. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L9384-L9387` → after: `L9385-L9387`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R9385) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L9385-L9387)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/controller.js#L9385-L9387) · [Before (L9384-L9387)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/controller.js#L9384-L9387)

```diff
-       g: () => VU,
-       k: () => DU,
-       m: () => qU,
-       p: () => kU,
+       h: () => gU,
+       l: () => tU,
+       n: () => nU,
```

#### 844. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L9402` → after: `L9402`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R9402) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L9402)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/controller.js#L9402) · [Before (L9402)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/controller.js#L9402)

```diff
-   10562: (UU, oU, yU) => {
+   10806: (UU, uU, FU) => {
```

#### 845. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L9404-L9405` → after: `L9404-L9405`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R9404) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L9404-L9405)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/controller.js#L9404-L9405) · [Before (L9404-L9405)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/controller.js#L9404-L9405)

```diff
-       d: () => DU,
-       h: () => RU
+       c: () => gU,
+       f: () => aU
```

#### 846. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L9413` → after: `L9413`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R9413) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L9413)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/controller.js#L9413) · [Before (L9413)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/controller.js#L9413)

```diff
-   10466: (UU, oU, yU) => {
+   10706: (UU, uU, FU) => {
```

#### 847. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L9415-L9420` → after: `L9415-L9420`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R9415) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L9415-L9420)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/controller.js#L9415-L9420) · [Before (L9415-L9420)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/controller.js#L9415-L9420)

```diff
-       b: () => MU,
-       f: () => RU,
-       h: () => VU,
-       i: () => DU,
-       l: () => qU,
-       o: () => ZU
+       e: () => NU,
+       g: () => aU,
+       j: () => pU,
+       n: () => gU,
+       p: () => tU,
+       t: () => dU
```

#### 848. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L9432` → after: `L9432`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R9432) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L9432)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/controller.js#L9432) · [Before (L9432)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/controller.js#L9432)

```diff
-   10483: (UU, oU, yU) => {
+   10721: (UU, uU, FU) => {
```

#### 849. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L9434-L9435` → after: `L9434-L9435`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R9434) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L9434-L9435)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/controller.js#L9434-L9435) · [Before (L9434-L9435)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/controller.js#L9434-L9435)

```diff
-       c: () => DU,
-       e: () => RU
+       d: () => gU,
+       g: () => aU
```

#### 850. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L9437` → after: `L9437`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R9437) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L9437)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/controller.js#L9437) · [Before (L9437)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/controller.js#L9437)

```diff
-     var qU = yU(28);
+     var tU = FU(25);
```

#### 851. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L9443` → after: `L9443`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R9443) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L9443)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/controller.js#L9443) · [Before (L9443)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/controller.js#L9443)

```diff
-           "Air" === kU && qU.m.MT(RU)
+           "Air" === nU && tU.h.ao(aU)
```

#### 852. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L9448` → after: `L9448`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R9448) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L9448)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/controller.js#L9448) · [Before (L9448)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/controller.js#L9448)

```diff
-   10475: (UU, oU, yU) => {
+   10712: (UU, uU, FU) => {
```

#### 853. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L9450` → after: `L9450`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R9450) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L9450)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/controller.js#L9450) · [Before (L9450)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/controller.js#L9450)

```diff
-       e: () => RU
+       c: () => aU
```

#### 854. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L9452` → after: `L9452`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R9452) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L9452)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/controller.js#L9452) · [Before (L9452)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/controller.js#L9452)

```diff
-     var qU = yU(1514);
+     var tU = FU(1506);
```

#### 855. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L9457` → after: `L9457`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R9457) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L9457)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/controller.js#L9457) · [Before (L9457)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/controller.js#L9457)

```diff
-         const yU = (0, qU.b)();
+         const FU = (0, tU.e)();
```

#### 856. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L9467` → after: `L9467`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R9467) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L9467)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/controller.js#L9467) · [Before (L9467)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/controller.js#L9467)

```diff
-   10523: (UU, oU, yU) => {
+   10777: (UU, uU, FU) => {
```

#### 857. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L9469` → after: `L9469`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R9469) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L9469)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/controller.js#L9469) · [Before (L9469)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/controller.js#L9469)

```diff
-       e: () => VU
+       c: () => pU
```

#### 858. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L9471-L9473` → after: `L9471-L9473`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R9471) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L9471-L9473)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/controller.js#L9471-L9473) · [Before (L9471-L9473)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/controller.js#L9471-L9473)

```diff
-     var qU = yU(10528),
-       RU = yU(734),
-       DU = yU(142);
+     var tU = FU(10783),
+       aU = FU(721),
+       gU = FU(147);
```

#### 859. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L9477` → after: `L9477`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R9477) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L9477)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/controller.js#L9477) · [Before (L9477)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/controller.js#L9477)

```diff
-       if ((0, RU.P)(UU)) return !0;
+       if ((0, aU.Q)(UU)) return !0;
```

#### 860. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L9483` → after: `L9483`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R9483) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L9483)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/controller.js#L9483) · [Before (L9483)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/controller.js#L9483)

```diff
-             if ((0, qU.n)(oU.items[UU], VU)) return !1
+             if ((0, tU.g)(uU.items[UU], pU)) return !1
```

#### 861. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L9488-L9489` → after: `L9488-L9489`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R9488) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L9488-L9489)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/controller.js#L9488-L9489) · [Before (L9488-L9489)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/controller.js#L9488-L9489)

```diff
-   10571: () => {},
-   9971: (UU, oU, yU) => {
+   10814: () => {},
+   10199: (UU, uU, FU) => {
```

#### 862. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L9492` → after: `L9492`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R9492) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L9492)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/controller.js#L9492) · [Before (L9492)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/controller.js#L9492)

```diff
-   9973: (UU, oU, yU) => {
+   10203: (UU, uU, FU) => {
```

#### 863. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L9495` → after: `L9495`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R9495) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L9495)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/controller.js#L9495) · [Before (L9495)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/controller.js#L9495)

```diff
-   9982: (UU, oU, yU) => {
+   10207: (UU, uU, FU) => {
```

#### 864. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L9498` → after: `L9498`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R9498) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L9498)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/controller.js#L9498) · [Before (L9498)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/controller.js#L9498)

```diff
-   9986: (UU, oU, yU) => {
+   10214: (UU, uU, FU) => {
```

#### 865. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L9501` → after: `L9501`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R9501) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L9501)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/controller.js#L9501) · [Before (L9501)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/controller.js#L9501)

```diff
-   9994: (UU, oU, yU) => {
+   10220: (UU, uU, FU) => {
```

#### 866. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L9504` → after: `L9504`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R9504) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L9504)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/controller.js#L9504) · [Before (L9504)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/controller.js#L9504)

```diff
-   10001: (UU, oU, yU) => {
+   10227: (UU, uU, FU) => {
```

#### 867. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L9507` → after: `L9507`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R9507) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L9507)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/controller.js#L9507) · [Before (L9507)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/controller.js#L9507)

```diff
-   10005: (UU, oU, yU) => {
+   10233: (UU, uU, FU) => {
```

#### 868. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L9510` → after: `L9510`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R9510) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L9510)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/controller.js#L9510) · [Before (L9510)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/controller.js#L9510)

```diff
-   10012: (UU, oU, yU) => {
+   10241: (UU, uU, FU) => {
```

#### 869. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L9513` → after: `L9513`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R9513) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L9513)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/controller.js#L9513) · [Before (L9513)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/controller.js#L9513)

```diff
-   10017: (UU, oU, yU) => {
+   10243: (UU, uU, FU) => {
```

#### 870. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L9516` → after: `L9516`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R9516) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L9516)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/controller.js#L9516) · [Before (L9516)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/controller.js#L9516)

```diff
-   10026: (UU, oU, yU) => {
+   10251: (UU, uU, FU) => {
```

#### 871. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L9519` → after: `L9519`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R9519) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L9519)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/controller.js#L9519) · [Before (L9519)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/controller.js#L9519)

```diff
-   10033: (UU, oU, yU) => {
+   10260: (UU, uU, FU) => {
```

#### 872. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L9522` → after: `L9522`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R9522) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L9522)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/controller.js#L9522) · [Before (L9522)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/controller.js#L9522)

```diff
-   10035: (UU, oU, yU) => {
+   10268: (UU, uU, FU) => {
```

#### 873. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L9525` → after: `L9525`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R9525) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L9525)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/controller.js#L9525) · [Before (L9525)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/controller.js#L9525)

```diff
-   10042: (UU, oU, yU) => {
+   10277: (UU, uU, FU) => {
```

#### 874. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L9528` → after: `L9528`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R9528) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L9528)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/controller.js#L9528) · [Before (L9528)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/controller.js#L9528)

```diff
-   10046: (UU, oU, yU) => {
+   10286: (UU, uU, FU) => {
```

#### 875. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L9531` → after: `L9531`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R9531) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L9531)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/controller.js#L9531) · [Before (L9531)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/controller.js#L9531)

```diff
-   10055: (UU, oU, yU) => {
+   10290: (UU, uU, FU) => {
```

#### 876. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L9534` → after: `L9534`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R9534) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L9534)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/controller.js#L9534) · [Before (L9534)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/controller.js#L9534)

```diff
-   10057: (UU, oU, yU) => {
+   10296: (UU, uU, FU) => {
```

#### 877. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L9537` → after: `L9537`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R9537) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L9537)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/controller.js#L9537) · [Before (L9537)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/controller.js#L9537)

```diff
-   10066: (UU, oU, yU) => {
+   10300: (UU, uU, FU) => {
```

#### 878. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L9540` → after: `L9540`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R9540) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L9540)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/controller.js#L9540) · [Before (L9540)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/controller.js#L9540)

```diff
-   10069: (UU, oU, yU) => {
+   10302: (UU, uU, FU) => {
```

#### 879. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L9543` → after: `L9543`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R9543) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L9543)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/controller.js#L9543) · [Before (L9543)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/controller.js#L9543)

```diff
-   10075: (UU, oU, yU) => {
+   10304: (UU, uU, FU) => {
```

#### 880. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L9546` → after: `L9546`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R9546) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L9546)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/controller.js#L9546) · [Before (L9546)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/controller.js#L9546)

```diff
-   10080: (UU, oU, yU) => {
+   10311: (UU, uU, FU) => {
```

#### 881. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L9549` → after: `L9549`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R9549) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L9549)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/controller.js#L9549) · [Before (L9549)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/controller.js#L9549)

```diff
-   10086: (UU, oU, yU) => {
+   10319: (UU, uU, FU) => {
```

#### 882. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L9552` → after: `L9552`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R9552) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L9552)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/controller.js#L9552) · [Before (L9552)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/controller.js#L9552)

```diff
-   10092: (UU, oU, yU) => {
+   10323: (UU, uU, FU) => {
```

#### 883. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L9555` → after: `L9555`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R9555) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L9555)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/controller.js#L9555) · [Before (L9555)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/controller.js#L9555)

```diff
-   10097: (UU, oU, yU) => {
+   10328: (UU, uU, FU) => {
```

#### 884. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L9558` → after: `L9558`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R9558) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L9558)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/controller.js#L9558) · [Before (L9558)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/controller.js#L9558)

```diff
-   10099: (UU, oU, yU) => {
+   10331: (UU, uU, FU) => {
```

#### 885. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L9561` → after: `L9561`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R9561) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L9561)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/controller.js#L9561) · [Before (L9561)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/controller.js#L9561)

```diff
-   10105: (UU, oU, yU) => {
+   10339: (UU, uU, FU) => {
```

#### 886. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L9564` → after: `L9564`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R9564) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L9564)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/controller.js#L9564) · [Before (L9564)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/controller.js#L9564)

```diff
-   10109: (UU, oU, yU) => {
+   10346: (UU, uU, FU) => {
```

#### 887. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L9567` → after: `L9567`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R9567) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L9567)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/controller.js#L9567) · [Before (L9567)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/controller.js#L9567)

```diff
-   10118: (UU, oU, yU) => {
+   10353: (UU, uU, FU) => {
```

#### 888. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L9570` → after: `L9570`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R9570) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L9570)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/controller.js#L9570) · [Before (L9570)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/controller.js#L9570)

```diff
-   10122: (UU, oU, yU) => {
+   10362: (UU, uU, FU) => {
```

#### 889. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L9573` → after: `L9573`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R9573) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L9573)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/controller.js#L9573) · [Before (L9573)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/controller.js#L9573)

```diff
-   10126: (UU, oU, yU) => {
+   10365: (UU, uU, FU) => {
```

#### 890. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L9576` → after: `L9576`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R9576) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L9576)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/controller.js#L9576) · [Before (L9576)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/controller.js#L9576)

```diff
-   10129: (UU, oU, yU) => {
+   10374: (UU, uU, FU) => {
```

#### 891. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L9579` → after: `L9579`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R9579) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L9579)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/controller.js#L9579) · [Before (L9579)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/controller.js#L9579)

```diff
-   10138: (UU, oU, yU) => {
+   10377: (UU, uU, FU) => {
```

#### 892. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L9582` → after: `L9582`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R9582) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L9582)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/controller.js#L9582) · [Before (L9582)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/controller.js#L9582)

```diff
-   10144: (UU, oU, yU) => {
+   10385: (UU, uU, FU) => {
```

#### 893. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L9585` → after: `L9585`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R9585) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L9585)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/controller.js#L9585) · [Before (L9585)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/controller.js#L9585)

```diff
-   10150: (UU, oU, yU) => {
+   10394: (UU, uU, FU) => {
```

#### 894. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L9588` → after: `L9588`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R9588) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L9588)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/controller.js#L9588) · [Before (L9588)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/controller.js#L9588)

```diff
-   10153: (UU, oU, yU) => {
+   10397: (UU, uU, FU) => {
```

#### 895. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L9591` → after: `L9591`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R9591) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L9591)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/controller.js#L9591) · [Before (L9591)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/controller.js#L9591)

```diff
-   10160: (UU, oU, yU) => {
+   10406: (UU, uU, FU) => {
```

#### 896. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L9594` → after: `L9594`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R9594) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L9594)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/controller.js#L9594) · [Before (L9594)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/controller.js#L9594)

```diff
-   10165: (UU, oU, yU) => {
+   10408: (UU, uU, FU) => {
```

#### 897. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L9597` → after: `L9597`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R9597) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L9597)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/controller.js#L9597) · [Before (L9597)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/controller.js#L9597)

```diff
-   10172: (UU, oU, yU) => {
+   10415: (UU, uU, FU) => {
```

#### 898. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L9600` → after: `L9600`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R9600) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L9600)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/controller.js#L9600) · [Before (L9600)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/controller.js#L9600)

```diff
-   10181: (UU, oU, yU) => {
+   10422: (UU, uU, FU) => {
```

#### 899. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L9603` → after: `L9603`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R9603) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L9603)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/controller.js#L9603) · [Before (L9603)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/controller.js#L9603)

```diff
-   10183: (UU, oU, yU) => {
+   10430: (UU, uU, FU) => {
```

#### 900. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L9606` → after: `L9606`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R9606) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L9606)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/controller.js#L9606) · [Before (L9606)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/controller.js#L9606)

```diff
-   10188: (UU, oU, yU) => {
+   10439: (UU, uU, FU) => {
```

#### 901. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L9609` → after: `L9609`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R9609) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L9609)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/controller.js#L9609) · [Before (L9609)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/controller.js#L9609)

```diff
-   10193: (UU, oU, yU) => {
+   10443: (UU, uU, FU) => {
```

#### 902. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L9612` → after: `L9612`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R9612) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L9612)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/controller.js#L9612) · [Before (L9612)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/controller.js#L9612)

```diff
-   10201: (UU, oU, yU) => {
+   10451: (UU, uU, FU) => {
```

#### 903. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L9615` → after: `L9615`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R9615) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L9615)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/controller.js#L9615) · [Before (L9615)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/controller.js#L9615)

```diff
-   10206: (UU, oU, yU) => {
+   10455: (UU, uU, FU) => {
```

#### 904. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L9618` → after: `L9618`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R9618) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L9618)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/controller.js#L9618) · [Before (L9618)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/controller.js#L9618)

```diff
-   10212: (UU, oU, yU) => {
+   10459: (UU, uU, FU) => {
```

#### 905. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L9621` → after: `L9621`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R9621) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L9621)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/controller.js#L9621) · [Before (L9621)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/controller.js#L9621)

```diff
-   10220: (UU, oU, yU) => {
+   10467: (UU, uU, FU) => {
```

#### 906. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L9624` → after: `L9624`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R9624) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L9624)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/controller.js#L9624) · [Before (L9624)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/controller.js#L9624)

```diff
-   10227: (UU, oU, yU) => {
+   10474: (UU, uU, FU) => {
```

#### 907. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L9627` → after: `L9627`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R9627) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L9627)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/controller.js#L9627) · [Before (L9627)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/controller.js#L9627)

```diff
-   10232: (UU, oU, yU) => {
+   10483: (UU, uU, FU) => {
```

#### 908. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L9630` → after: `L9630`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R9630) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L9630)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/controller.js#L9630) · [Before (L9630)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/controller.js#L9630)

```diff
-   10241: (UU, oU, yU) => {
+   10485: (UU, uU, FU) => {
```

#### 909. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L9633` → after: `L9633`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R9633) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L9633)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/controller.js#L9633) · [Before (L9633)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/controller.js#L9633)

```diff
-   10247: (UU, oU, yU) => {
+   10488: (UU, uU, FU) => {
```

#### 910. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L9636` → after: `L9636`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R9636) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L9636)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/controller.js#L9636) · [Before (L9636)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/controller.js#L9636)

```diff
-   10256: (UU, oU, yU) => {
+   10496: (UU, uU, FU) => {
```

#### 911. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L9639` → after: `L9639`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R9639) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L9639)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/controller.js#L9639) · [Before (L9639)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/controller.js#L9639)

```diff
-   10265: (UU, oU, yU) => {
+   10500: (UU, uU, FU) => {
```

#### 912. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L9642` → after: `L9642`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R9642) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L9642)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/controller.js#L9642) · [Before (L9642)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/controller.js#L9642)

```diff
-   10269: (UU, oU, yU) => {
+   10503: (UU, uU, FU) => {
```

#### 913. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L9645` → after: `L9645`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R9645) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L9645)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/controller.js#L9645) · [Before (L9645)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/controller.js#L9645)

```diff
-   10273: (UU, oU, yU) => {
+   10505: (UU, uU, FU) => {
```

#### 914. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L9648` → after: `L9648`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R9648) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L9648)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/controller.js#L9648) · [Before (L9648)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/controller.js#L9648)

```diff
-   10279: (UU, oU, yU) => {
+   10508: (UU, uU, FU) => {
```

#### 915. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L9651` → after: `L9651`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R9651) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L9651)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/controller.js#L9651) · [Before (L9651)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/controller.js#L9651)

```diff
-   10283: (UU, oU, yU) => {
+   10517: (UU, uU, FU) => {
```

#### 916. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L9654` → after: `L9654`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R9654) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L9654)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/controller.js#L9654) · [Before (L9654)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/controller.js#L9654)

```diff
-   10291: (UU, oU, yU) => {
+   10524: (UU, uU, FU) => {
```

#### 917. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L9657` → after: `L9657`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R9657) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L9657)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/controller.js#L9657) · [Before (L9657)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/controller.js#L9657)

```diff
-   10294: (UU, oU, yU) => {
+   10531: (UU, uU, FU) => {
```

#### 918. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L9660` → after: `L9660`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R9660) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L9660)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/controller.js#L9660) · [Before (L9660)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/controller.js#L9660)

```diff
-   10301: (UU, oU, yU) => {
+   10534: (UU, uU, FU) => {
```

#### 919. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L9663` → after: `L9663`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R9663) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L9663)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/controller.js#L9663) · [Before (L9663)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/controller.js#L9663)

```diff
-   10303: (UU, oU, yU) => {
+   10540: (UU, uU, FU) => {
```

#### 920. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L9666` → after: `L9666`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R9666) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L9666)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/controller.js#L9666) · [Before (L9666)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/controller.js#L9666)

```diff
-   10305: (UU, oU, yU) => {
+   10546: (UU, uU, FU) => {
```

#### 921. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L9669` → after: `L9669`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R9669) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L9669)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/controller.js#L9669) · [Before (L9669)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/controller.js#L9669)

```diff
-   10312: (UU, oU, yU) => {
+   10553: (UU, uU, FU) => {
```

#### 922. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L9672` → after: `L9672`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R9672) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L9672)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/controller.js#L9672) · [Before (L9672)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/controller.js#L9672)

```diff
-   10317: (UU, oU, yU) => {
+   10559: (UU, uU, FU) => {
```

#### 923. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L9675` → after: `L9675`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R9675) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L9675)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/controller.js#L9675) · [Before (L9675)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/controller.js#L9675)

```diff
-   10326: (UU, oU, yU) => {
+   10566: (UU, uU, FU) => {
```

#### 924. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L9678` → after: `L9678`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R9678) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L9678)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/controller.js#L9678) · [Before (L9678)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/controller.js#L9678)

```diff
-   10328: (UU, oU, yU) => {
+   10570: (UU, uU, FU) => {
```

#### 925. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L9681` → after: `L9681`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R9681) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L9681)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/controller.js#L9681) · [Before (L9681)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/controller.js#L9681)

```diff
-   10337: (UU, oU, yU) => {
+   10573: (UU, uU, FU) => {
```

#### 926. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L9684` → after: `L9684`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R9684) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L9684)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/controller.js#L9684) · [Before (L9684)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/controller.js#L9684)

```diff
-   10344: (UU, oU, yU) => {
+   10581: (UU, uU, FU) => {
```

#### 927. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L9687` → after: `L9687`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R9687) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L9687)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/controller.js#L9687) · [Before (L9687)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/controller.js#L9687)

```diff
-   10350: (UU, oU, yU) => {
+   10589: (UU, uU, FU) => {
```

#### 928. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L9690` → after: `L9690`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R9690) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L9690)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/controller.js#L9690) · [Before (L9690)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/controller.js#L9690)

```diff
-   10357: (UU, oU, yU) => {
+   10593: (UU, uU, FU) => {
```

#### 929. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L9693` → after: `L9693`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R9693) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L9693)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/controller.js#L9693) · [Before (L9693)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/controller.js#L9693)

```diff
-   10362: (UU, oU, yU) => {
+   10602: (UU, uU, FU) => {
```

#### 930. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L9696` → after: `L9696`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R9696) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L9696)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/controller.js#L9696) · [Before (L9696)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/controller.js#L9696)

```diff
-   10371: (UU, oU, yU) => {
+   10604: (UU, uU, FU) => {
```

#### 931. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L9699` → after: `L9699`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R9699) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L9699)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/controller.js#L9699) · [Before (L9699)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/controller.js#L9699)

```diff
-   10378: (UU, oU, yU) => {
+   10611: (UU, uU, FU) => {
```

#### 932. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L9702` → after: `L9702`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R9702) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L9702)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/controller.js#L9702) · [Before (L9702)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/controller.js#L9702)

```diff
-   10384: (UU, oU, yU) => {
+   10616: (UU, uU, FU) => {
```

#### 933. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L9705` → after: `L9705`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R9705) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L9705)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/controller.js#L9705) · [Before (L9705)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/controller.js#L9705)

```diff
-   10386: (UU, oU, yU) => {
+   10618: (UU, uU, FU) => {
```

#### 934. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L9708` → after: `L9708`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R9708) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L9708)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/controller.js#L9708) · [Before (L9708)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/controller.js#L9708)

```diff
-   10395: (UU, oU, yU) => {
+   10625: (UU, uU, FU) => {
```

#### 935. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L9711` → after: `L9711`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R9711) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L9711)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/controller.js#L9711) · [Before (L9711)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/controller.js#L9711)

```diff
-   10401: (UU, oU, yU) => {
+   10633: (UU, uU, FU) => {
```

#### 936. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L9714` → after: `L9714`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R9714) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L9714)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/controller.js#L9714) · [Before (L9714)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/controller.js#L9714)

```diff
-   10410: (UU, oU, yU) => {
+   10640: (UU, uU, FU) => {
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/debugDeviceHeader.js` (rnibpp.06cc369f → gn1nl.b9ab5dee)

- **File**: `bundles/bloxd.io/chunks/js/debugDeviceHeader.js` (14 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-be2e5ebdd1175a4133666d3be8f85cbc8926dd97f2c0780d5a18ee847301ec00)

#### 1. `bundles/bloxd.io/chunks/js/debugDeviceHeader.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-be2e5ebdd1175a4133666d3be8f85cbc8926dd97f2c0780d5a18ee847301ec00R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-be2e5ebdd1175a4133666d3be8f85cbc8926dd97f2c0780d5a18ee847301ec00) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/debugDeviceHeader.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/debugDeviceHeader.js#L4)

```diff
-   36204: (UU, oU, yU) => {
+   36495: (UU, uU, FU) => {
```

#### 2. `bundles/bloxd.io/chunks/js/debugDeviceHeader.js` (Changed code · before: `L9-L14` → after: `L9-L14`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-be2e5ebdd1175a4133666d3be8f85cbc8926dd97f2c0780d5a18ee847301ec00R9) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-be2e5ebdd1175a4133666d3be8f85cbc8926dd97f2c0780d5a18ee847301ec00) · [After (L9-L14)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/debugDeviceHeader.js#L9-L14) · [Before (L9-L14)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/debugDeviceHeader.js#L9-L14)

```diff
-     var qU = yU(770),
-       RU = yU(99),
-       DU = yU(142),
-       VU = yU(138),
-       kU = yU(869),
-       MU = yU(856);
+     var tU = FU(755),
+       aU = FU(101),
+       gU = FU(147),
+       pU = FU(139),
+       nU = FU(845),
+       NU = FU(831);
```

#### 3. `bundles/bloxd.io/chunks/js/debugDeviceHeader.js` (Changed code · before: `L21` → after: `L21`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-be2e5ebdd1175a4133666d3be8f85cbc8926dd97f2c0780d5a18ee847301ec00R21) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-be2e5ebdd1175a4133666d3be8f85cbc8926dd97f2c0780d5a18ee847301ec00) · [After (L21)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/debugDeviceHeader.js#L21) · [Before (L21)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/debugDeviceHeader.js#L21)

```diff
-         if (null !== oU) return `${oU} (the in-app browser's iOS token)`;
+         if (null !== uU) return `${uU} (the in-app browser's iOS token)`;
```

#### 4. `bundles/bloxd.io/chunks/js/debugDeviceHeader.js` (Changed code · before: `L26` → after: `L26`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-be2e5ebdd1175a4133666d3be8f85cbc8926dd97f2c0780d5a18ee847301ec00R26) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-be2e5ebdd1175a4133666d3be8f85cbc8926dd97f2c0780d5a18ee847301ec00) · [After (L26)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/debugDeviceHeader.js#L26) · [Before (L26)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/debugDeviceHeader.js#L26)

```diff
-         if ("Safari" === yU.name && yU.version) return `${yU.version} (Safari's version, which follows iOS)`;
+         if ("Safari" === FU.name && FU.version) return `${FU.version} (Safari's version, which follows iOS)`;
```

#### 5. `bundles/bloxd.io/chunks/js/debugDeviceHeader.js` (Changed code · before: `L30` → after: `L30`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-be2e5ebdd1175a4133666d3be8f85cbc8926dd97f2c0780d5a18ee847301ec00R30) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-be2e5ebdd1175a4133666d3be8f85cbc8926dd97f2c0780d5a18ee847301ec00) · [After (L30)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/debugDeviceHeader.js#L30) · [Before (L30)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/debugDeviceHeader.js#L30)

```diff
-         return DU < 18 || 18 === DU && VU < 6 ? `${RU} (user agent)` : `? (the user agent says ${RU}, frozen from iOS 26)`
+         return gU < 18 || 18 === gU && pU < 6 ? `${aU} (user agent)` : `? (the user agent says ${aU}, frozen from iOS 26)`
```

#### 6. `bundles/bloxd.io/chunks/js/debugDeviceHeader.js` (Changed code · before: `L33` → after: `L33`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-be2e5ebdd1175a4133666d3be8f85cbc8926dd97f2c0780d5a18ee847301ec00R33) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-be2e5ebdd1175a4133666d3be8f85cbc8926dd97f2c0780d5a18ee847301ec00) · [After (L33)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/debugDeviceHeader.js#L33) · [Before (L33)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/debugDeviceHeader.js#L33)

```diff
-       if (oU) return "windows" === UU.os ? `${oU} (${function(UU){const oU=parseInt(UU,10);if(oU>=13)return"Windows 11";return oU>=1?"Windows 10":"Windows 8.1 or older"}(oU)}, client hints)` : `${oU} (client hints)`;
+       if (uU) return "windows" === UU.os ? `${uU} (${function(UU){const uU=parseInt(UU,10);if(uU>=13)return"Windows 11";return uU>=1?"Windows 10":"Windows 8.1 or older"}(uU)}, client hints)` : `${uU} (client hints)`;
```

#### 7. `bundles/bloxd.io/chunks/js/debugDeviceHeader.js` (Changed code · before: `L35` → after: `L35`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-be2e5ebdd1175a4133666d3be8f85cbc8926dd97f2c0780d5a18ee847301ec00R35) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-be2e5ebdd1175a4133666d3be8f85cbc8926dd97f2c0780d5a18ee847301ec00) · [After (L35)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/debugDeviceHeader.js#L35) · [Before (L35)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/debugDeviceHeader.js#L35)

```diff
-       return yU ? ZU.has(yU) ? `${yU} (user agent, which may be frozen)` : `${yU} (user agent)` : "?"
+       return FU ? dU.has(FU) ? `${FU} (user agent, which may be frozen)` : `${FU} (user agent)` : "?"
```

#### 8. `bundles/bloxd.io/chunks/js/debugDeviceHeader.js` (Changed code · before: `L40` → after: `L40`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-be2e5ebdd1175a4133666d3be8f85cbc8926dd97f2c0780d5a18ee847301ec00R40) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-be2e5ebdd1175a4133666d3be8f85cbc8926dd97f2c0780d5a18ee847301ec00) · [After (L40)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/debugDeviceHeader.js#L40) · [Before (L40)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/debugDeviceHeader.js#L40)

```diff
-       const yU = (null !== (oU = UU.fullVersionList) && void 0 !== oU ? oU : []).filter((UU => {
+       const FU = (null !== (uU = UU.fullVersionList) && void 0 !== uU ? uU : []).filter((UU => {
```

#### 9. `bundles/bloxd.io/chunks/js/debugDeviceHeader.js` (Changed code · before: `L50` → after: `L50`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-be2e5ebdd1175a4133666d3be8f85cbc8926dd97f2c0780d5a18ee847301ec00R50) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-be2e5ebdd1175a4133666d3be8f85cbc8926dd97f2c0780d5a18ee847301ec00) · [After (L50)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/debugDeviceHeader.js#L50) · [Before (L50)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/debugDeviceHeader.js#L50)

```diff
-         return `${oU} ${yU}`
+         return `${uU} ${FU}`
```

#### 10. `bundles/bloxd.io/chunks/js/debugDeviceHeader.js` (Changed code · before: `L52` → after: `L52`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-be2e5ebdd1175a4133666d3be8f85cbc8926dd97f2c0780d5a18ee847301ec00R52) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-be2e5ebdd1175a4133666d3be8f85cbc8926dd97f2c0780d5a18ee847301ec00) · [After (L52)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/debugDeviceHeader.js#L52) · [Before (L52)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/debugDeviceHeader.js#L52)

```diff
-       return `${UU.platform} ${UU.platformVersion||"?"}, ${yU.join(", ")||"?"}, ${UU.architecture||"?"} ${UU.bitness||"?"}-bit, model ${UU.model||"?"}, mobile ${UU.mobile}`
+       return `${UU.platform} ${UU.platformVersion||"?"}, ${FU.join(", ")||"?"}, ${UU.architecture||"?"} ${UU.bitness||"?"}-bit, model ${UU.model||"?"}, mobile ${UU.mobile}`
```

#### 11. `bundles/bloxd.io/chunks/js/debugDeviceHeader.js` (Changed code · before: `L64-L65` → after: `L64-L65`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-be2e5ebdd1175a4133666d3be8f85cbc8926dd97f2c0780d5a18ee847301ec00R64) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-be2e5ebdd1175a4133666d3be8f85cbc8926dd97f2c0780d5a18ee847301ec00) · [After (L64-L65)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/debugDeviceHeader.js#L64-L65) · [Before (L64-L65)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/debugDeviceHeader.js#L64-L65)

```diff
-       const UU = (0, VU.t)(),
-         oU = null !== UU && void 0 !== UU ? UU : (0, VU.k)(),
+       const UU = (0, pU.s)(),
+         uU = null !== UU && void 0 !== UU ? UU : (0, pU.l)(),
```

#### 12. `bundles/bloxd.io/chunks/js/debugDeviceHeader.js` (Changed code · before: `L67` → after: `L67`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-be2e5ebdd1175a4133666d3be8f85cbc8926dd97f2c0780d5a18ee847301ec00R67) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-be2e5ebdd1175a4133666d3be8f85cbc8926dd97f2c0780d5a18ee847301ec00) · [After (L67)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/debugDeviceHeader.js#L67) · [Before (L67)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/debugDeviceHeader.js#L67)

```diff
-       return [oU ? `webgl ${oU.vendor} / ${oU.renderer} (${UU?"the renderer's context":"a probe"})` : "webgl ?", yU ? `webgpu adapter ${yU.vendor||"?"}/${yU.architecture||"?"}` : "webgpu adapter ?"].join("; ")
+       return [uU ? `webgl ${uU.vendor} / ${uU.renderer} (${UU?"the renderer's context":"a probe"})` : "webgl ?", FU ? `webgpu adapter ${FU.vendor||"?"}/${FU.architecture||"?"}` : "webgpu adapter ?"].join("; ")
```

#### 13. `bundles/bloxd.io/chunks/js/debugDeviceHeader.js` (Changed code · before: `L78` → after: `L78`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-be2e5ebdd1175a4133666d3be8f85cbc8926dd97f2c0780d5a18ee847301ec00R78) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-be2e5ebdd1175a4133666d3be8f85cbc8926dd97f2c0780d5a18ee847301ec00) · [After (L78)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/debugDeviceHeader.js#L78) · [Before (L78)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/debugDeviceHeader.js#L78)

```diff
-           appIosVersion: kU.f,
+           appIosVersion: nU.d,
```

#### 14. `bundles/bloxd.io/chunks/js/debugDeviceHeader.js` (Changed code · before: `L81-L82` → after: `L81-L82`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-be2e5ebdd1175a4133666d3be8f85cbc8926dd97f2c0780d5a18ee847301ec00R81) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-be2e5ebdd1175a4133666d3be8f85cbc8926dd97f2c0780d5a18ee847301ec00) · [After (L81-L82)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/debugDeviceHeader.js#L81-L82) · [Before (L81-L82)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/debugDeviceHeader.js#L81-L82)

```diff
-         wU = (0, qU.r)(navigator.platform, navigator.maxTouchPoints, DU.siteUsed, (0, RU.getWebGpuSupported)());
-       return [`os ${pU} ${CU}; user agent's ${null!==(UU=PU.os.name)&&void 0!==UU?UU:"?"} ${null!==(oU=PU.os.version)&&void 0!==oU?oU:"?"}, platform ${navigator.platform}, touch points ${navigator.maxTouchPoints}, ${(0,RU.getPlatformType)()}`, `browser ${null!==(yU=PU.browser.nam … [truncated]
+         bU = (0, tU.k)(navigator.platform, navigator.maxTouchPoints, gU.siteUsed, (0, aU.getWebGpuSupported)());
+       return [`os ${xU} ${eU}; user agent's ${null!==(UU=KU.os.name)&&void 0!==UU?UU:"?"} ${null!==(uU=KU.os.version)&&void 0!==uU?uU:"?"}, platform ${navigator.platform}, touch points ${navigator.maxTouchPoints}, ${(0,aU.getPlatformType)()}`, `browser ${null!==(FU=KU.browser.nam … [truncated]
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/defaultTexturePack.js` (rnibpp.06cc369f → gn1nl.b9ab5dee)

- **File**: `bundles/bloxd.io/chunks/js/defaultTexturePack.js` (4106 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064)

#### 1. `bundles/bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L4)

```diff
-   30969: (UU, oU, yU) => {
+   31171: (UU, uU, FU) => {
```

#### 2. `bundles/bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L6-L116` → after: `L6-L116`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064) · [After (L6-L116)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L6-L116) · [Before (L6-L116)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L6-L116)

```diff
-       "./Player_Atlas.png": 29987,
-       "./astro_set_1_attachable.png": 29994,
-       "./astro_set_2_attachable.png": 29996,
-       "./astro_set_3_attachable.png": 30002,
-       "./astro_set_4_attachable.png": 30006,
-       "./beaver_lumberjack.png": 30009,
-       "./bee_set_1_attachable.png": 30018,
-       "./bee_set_2_attachable.png": 30024,
-       "./bee_set_3_attachable_blue.png": 30033,
-       "./bee_set_3_attachable_green.png": 30039,
-       "./bee_set_3_attachable_red.png": 30047,
-       "./bee_set_4_attachable.png": 30051,
-       "./capeTextures/cape_cow_cream.png": 30059,
-       "./capeTextures/cape_cow_normal.png": 30063,
-       "./capeTextures/cape_creator_level1.png": 30069,
-       "./capeTextures/cape_creator_level2.png": 30075,
- ... (95 more removed lines; see GitHub link above)
+       "./Player_Atlas.png": 30094,
+       "./astro_set_1_attachable.png": 30096,
+       "./astro_set_2_attachable.png": 30105,
+       "./astro_set_3_attachable.png": 30111,
+       "./astro_set_4_attachable.png": 30116,
+       "./beaver_lumberjack.png": 30124,
+       "./bee_set_1_attachable.png": 30133,
+       "./bee_set_2_attachable.png": 30137,
+       "./bee_set_3_attachable_blue.png": 30145,
+       "./bee_set_3_attachable_green.png": 30151,
+       "./bee_set_3_attachable_red.png": 30159,
+       "./bee_set_4_attachable.png": 30164,
+       "./capeTextures/cape_cow_cream.png": 30166,
+       "./capeTextures/cape_cow_normal.png": 30174,
+       "./capeTextures/cape_creator_level1.png": 30177,
+       "./capeTextures/cape_creator_level2.png": 30184,
+ ... (95 more added lines; see GitHub link above)
```

#### 3. `bundles/bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L133` → after: `L133`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064R133) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064) · [After (L133)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L133) · [Before (L133)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L133)

```diff
-     }, RU.resolve = DU, UU.exports = RU, RU.id = 30969
+     }, aU.resolve = gU, UU.exports = aU, aU.id = 31171
```

#### 4. `bundles/bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L135` → after: `L135`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064R135) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064) · [After (L135)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L135) · [Before (L135)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L135)

```diff
-   35393: (UU, oU, yU) => {
+   35680: (UU, uU, FU) => {
```

#### 5. `bundles/bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L137-L284` → after: `L137-L284`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064R137) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064) · [After (L137-L284)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L137-L284) · [Before (L137-L284)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L137-L284)

```diff
-       "./67/67_Model.glb": 35396,
-       "./67/67_Reconstructed.glb": 35398,
-       "./Armour Collector/Armour Collector_Model.glb": 35405,
-       "./Armour Collector/Armour Collector_Reconstructed.glb": 35409,
-       "./Bear/Bear_Model.glb": 35418,
-       "./Bobino Musculino/Bobino Musculino_Model.glb": 35424,
-       "./Bobino Musculino/Bobino Musculino_Reconstructed.glb": 35433,
-       "./Camel/Camel_Model.glb": 35440,
-       "./Capitano Explovissimo/Capitano Explovissimo_Model.glb": 35447,
-       "./Capitano Explovissimo/Capitano Explovissimo_Reconstructed.glb": 35450,
-       "./Cave Golem/Cave Golem_Model.glb": 35454,
-       "./Cow/Cow_Model.glb": 35457,
-       "./Crone/Crone_Model.glb": 35461,
-       "./Deer/Deer_Model.glb": 35465,
-       "./Desert Fennec/Desert Fennec_Model.glb": 35472,
-       "./Diamond Guardian/Diamond Guardian_Model.glb": 35476,
- ... (132 more removed lines; see GitHub link above)
+       "./67/67_Model.glb": 35682,
+       "./67/67_Reconstructed.glb": 35690,
+       "./Armour Collector/Armour Collector_Model.glb": 35692,
+       "./Armour Collector/Armour Collector_Reconstructed.glb": 35694,
+       "./Bear/Bear_Model.glb": 35703,
+       "./Bobino Musculino/Bobino Musculino_Model.glb": 35706,
+       "./Bobino Musculino/Bobino Musculino_Reconstructed.glb": 35708,
+       "./Camel/Camel_Model.glb": 35714,
+       "./Capitano Explovissimo/Capitano Explovissimo_Model.glb": 35717,
+       "./Capitano Explovissimo/Capitano Explovissimo_Reconstructed.glb": 35723,
+       "./Cave Golem/Cave Golem_Model.glb": 35726,
+       "./Cow/Cow_Model.glb": 35732,
+       "./Crone/Crone_Model.glb": 35739,
+       "./Deer/Deer_Model.glb": 35748,
+       "./Desert Fennec/Desert Fennec_Model.glb": 35757,
+       "./Diamond Guardian/Diamond Guardian_Model.glb": 35766,
+ ... (132 more added lines; see GitHub link above)
```

#### 6. `bundles/bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L301` → after: `L301`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064R301) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064) · [After (L301)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L301) · [Before (L301)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L301)

```diff
-     }, RU.resolve = DU, UU.exports = RU, RU.id = 35393
+     }, aU.resolve = gU, UU.exports = aU, aU.id = 35680
```

#### 7. `bundles/bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L303` → after: `L303`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064R303) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064) · [After (L303)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L303) · [Before (L303)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L303)

```diff
-   29236: (UU, oU, yU) => {
+   29330: (UU, uU, FU) => {
```

#### 8. `bundles/bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L305-L622` → after: `L305-L622`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064R305) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064) · [After (L305-L622)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L305-L622) · [Before (L305-L622)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L305-L622)

```diff
-       "./67/67_Atlas.png": 29240,
-       "./67/variations/0_67_default.png": 29245,
-       "./Armour Collector/Armour Collector_Atlas.png": 29250,
-       "./Armour Collector/variations/0_armour collector_default.png": 29258,
-       "./Bear/BearSaddle_Atlas.png": 29261,
-       "./Bear/Bear_Atlas.png": 29268,
-       "./Bear/variations/0_bear_default.png": 29276,
-       "./Bobino Musculino/Bobino Musculino_Atlas.png": 29278,
-       "./Bobino Musculino/variations/0_bobino musculino_default.png": 29285,
-       "./Camel/CamelSaddle_Atlas.png": 29287,
-       "./Camel/Camel_Armour.png": 29294,
-       "./Camel/Camel_Atlas.png": 29302,
-       "./Camel/variations/0_camel_default.png": 29307,
-       "./Camel/variations/1_camel_brown.png": 29309,
-       "./Capitano Explovissimo/Capitano Explovissimo_Atlas.png": 29318,
-       "./Capitano Explovissimo/variations/0_capitano explovissimo_default.png": 29320,
- ... (302 more removed lines; see GitHub link above)
+       "./67/67_Atlas.png": 29333,
+       "./67/variations/0_67_default.png": 29341,
+       "./Armour Collector/Armour Collector_Atlas.png": 29344,
+       "./Armour Collector/variations/0_armour collector_default.png": 29347,
+       "./Bear/BearSaddle_Atlas.png": 29350,
+       "./Bear/Bear_Atlas.png": 29352,
+       "./Bear/variations/0_bear_default.png": 29354,
+       "./Bobino Musculino/Bobino Musculino_Atlas.png": 29356,
+       "./Bobino Musculino/variations/0_bobino musculino_default.png": 29364,
+       "./Camel/CamelSaddle_Atlas.png": 29369,
+       "./Camel/Camel_Armour.png": 29378,
+       "./Camel/Camel_Atlas.png": 29386,
+       "./Camel/variations/0_camel_default.png": 29392,
+       "./Camel/variations/1_camel_brown.png": 29401,
+       "./Capitano Explovissimo/Capitano Explovissimo_Atlas.png": 29407,
+       "./Capitano Explovissimo/variations/0_capitano explovissimo_default.png": 29410,
+ ... (302 more added lines; see GitHub link above)
```

#### 9. `bundles/bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L639` → after: `L639`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064R639) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064) · [After (L639)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L639) · [Before (L639)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L639)

```diff
-     }, RU.resolve = DU, UU.exports = RU, RU.id = 29236
+     }, aU.resolve = gU, UU.exports = aU, aU.id = 29330
```

#### 10. `bundles/bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L641` → after: `L641`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064R641) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064) · [After (L641)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L641) · [Before (L641)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L641)

```diff
-   30976: (UU, oU, yU) => {
+   31180: (UU, uU, FU) => {
```

#### 11. `bundles/bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L643-L1450` → after: `L643-L1450`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064R643) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064) · [After (L643-L1450)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L643-L1450) · [Before (L643-L1450)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L643-L1450)

```diff
-       "./2_block.glb": 30983,
-       "./67.glb": 30985,
-       "./Artisan Bench.glb": 30990,
-       "./Aspen Door.glb": 30993,
-       "./Aspen Item Pedestal.glb": 30995,
-       "./Aspen Ladder.glb": 30998,
-       "./Aspen Trapdoor.glb": 31003,
-       "./Black Banner.glb": 31011,
-       "./Black Bed.glb": 31013,
-       "./Black Directional Arrow.glb": 31022,
-       "./Black Strongbed.glb": 31030,
-       "./Blue Banner.glb": 31038,
-       "./Blue Bed.glb": 31041,
-       "./Blue Directional Arrow.glb": 31046,
-       "./Blue Present.glb": 31052,
-       "./Blue Strongbed.glb": 31061,
- ... (792 more removed lines; see GitHub link above)
+       "./2_block.glb": 31187,
+       "./67.glb": 31191,
+       "./Artisan Bench.glb": 31194,
+       "./Aspen Door.glb": 31198,
+       "./Aspen Item Pedestal.glb": 31207,
+       "./Aspen Ladder.glb": 31213,
+       "./Aspen Trapdoor.glb": 31218,
+       "./Black Banner.glb": 31220,
+       "./Black Bed.glb": 31222,
+       "./Black Directional Arrow.glb": 31226,
+       "./Black Strongbed.glb": 31229,
+       "./Blue Banner.glb": 31232,
+       "./Blue Bed.glb": 31238,
+       "./Blue Directional Arrow.glb": 31245,
+       "./Blue Present.glb": 31253,
+       "./Blue Strongbed.glb": 31260,
+ ... (792 more added lines; see GitHub link above)
```

#### 12. `bundles/bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L1467` → after: `L1467`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064R1467) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064) · [After (L1467)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L1467) · [Before (L1467)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L1467)

```diff
-     }, RU.resolve = DU, UU.exports = RU, RU.id = 30976
+     }, aU.resolve = gU, UU.exports = aU, aU.id = 31180
```

#### 13. `bundles/bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L1469` → after: `L1469`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064R1469) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064) · [After (L1469)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L1469) · [Before (L1469)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L1469)

```diff
-   11233: (UU, oU, yU) => {
+   11445: (UU, uU, FU) => {
```

#### 14. `bundles/bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L1471-L2896` → after: `L1471-L2896`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064R1471) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064) · [After (L1471-L2896)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L1471-L2896) · [Before (L1471-L2896)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L1471-L2896)

```diff
-       "./allium.png": 11237,
-       "./alloy_kiln_back.png": 11241,
-       "./alloy_kiln_front.png": 11246,
-       "./alloy_kiln_side.png": 11248,
-       "./alloy_kiln_side_running0.png": 11252,
-       "./alloy_kiln_side_running1.png": 11261,
-       "./alloy_kiln_side_running2.png": 11263,
-       "./alloy_kiln_side_running3.png": 11272,
-       "./alloy_kiln_top.png": 11279,
-       "./andesite_brick.png": 11283,
-       "./apple_block_bottom.png": 11291,
-       "./apple_block_side.png": 11295,
-       "./apple_block_top.png": 11303,
-       "./armour_lucky_block.png": 11306,
-       "./armour_lucky_block_rare.png": 11315,
-       "./armour_lucky_block_super.png": 11318,
- ... (1410 more removed lines; see GitHub link above)
+       "./allium.png": 11453,
+       "./alloy_kiln_back.png": 11456,
+       "./alloy_kiln_front.png": 11464,
+       "./alloy_kiln_side.png": 11468,
+       "./alloy_kiln_side_running0.png": 11471,
+       "./alloy_kiln_side_running1.png": 11476,
+       "./alloy_kiln_side_running2.png": 11485,
+       "./alloy_kiln_side_running3.png": 11487,
+       "./alloy_kiln_top.png": 11493,
+       "./andesite_brick.png": 11497,
+       "./apple_block_bottom.png": 11503,
+       "./apple_block_side.png": 11507,
+       "./apple_block_top.png": 11514,
+       "./armour_lucky_block.png": 11519,
+       "./armour_lucky_block_rare.png": 11522,
+       "./armour_lucky_block_super.png": 11530,
+ ... (1410 more added lines; see GitHub link above)
```

#### 15. `bundles/bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L2913` → after: `L2913`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064R2913) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064) · [After (L2913)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L2913) · [Before (L2913)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L2913)

```diff
-     }, RU.resolve = DU, UU.exports = RU, RU.id = 11233
+     }, aU.resolve = gU, UU.exports = aU, aU.id = 11445
```

#### 16. `bundles/bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L2915` → after: `L2915`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064R2915) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064) · [After (L2915)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L2915) · [Before (L2915)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L2915)

```diff
-   28731: (UU, oU, yU) => {
+   28777: (UU, uU, FU) => {
```

#### 17. `bundles/bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L2917-L3012` → after: `L2917-L3012`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064R2917) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064) · [After (L2917-L3012)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L2917-L3012) · [Before (L2917-L3012)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L2917-L3012)

```diff
-       "./Air Walk.png": 28733,
-       "./Antlers Bonus.png": 28736,
-       "./Arrow Damage Enchantment.png": 28742,
-       "./Arrow Speed Enchantment.png": 28749,
-       "./Attack Speed Enchantment.png": 28754,
-       "./Blindness.png": 28761,
-       "./Boating.png": 28763,
-       "./Bounciness.png": 28769,
-       "./Brain Rot.png": 28772,
-       "./Break Speed Enchantment.png": 28779,
-       "./Bunny Hop.png": 28786,
-       "./Critical Damage Enchantment.png": 28793,
-       "./Cross.png": 28797,
-       "./Damage Enchantment.png": 28804,
-       "./Damage Reduction.png": 28809,
-       "./Damage.png": 28816,
- ... (80 more removed lines; see GitHub link above)
+       "./Air Walk.png": 28782,
+       "./Antlers Bonus.png": 28791,
+       "./Arrow Damage Enchantment.png": 28799,
+       "./Arrow Speed Enchantment.png": 28801,
+       "./Attack Speed Enchantment.png": 28806,
+       "./Blindness.png": 28813,
+       "./Boating.png": 28817,
+       "./Bounciness.png": 28821,
+       "./Brain Rot.png": 28826,
+       "./Break Speed Enchantment.png": 28835,
+       "./Bunny Hop.png": 28844,
+       "./Critical Damage Enchantment.png": 28849,
+       "./Cross.png": 28857,
+       "./Damage Enchantment.png": 28864,
+       "./Damage Reduction.png": 28869,
+       "./Damage.png": 28876,
+ ... (80 more added lines; see GitHub link above)
```

#### 18. `bundles/bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L3029` → after: `L3029`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064R3029) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064) · [After (L3029)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L3029) · [Before (L3029)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L3029)

```diff
-     }, RU.resolve = DU, UU.exports = RU, RU.id = 28731
+     }, aU.resolve = gU, UU.exports = aU, aU.id = 28777
```

#### 19. `bundles/bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L3031` → after: `L3031`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064R3031) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064) · [After (L3031)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L3031) · [Before (L3031)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L3031)

```diff
-   19133: (UU, oU, yU) => {
+   19338: (UU, uU, FU) => {
```

#### 20. `bundles/bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L3033-L4771` → after: `L3033-L4771`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064R3033) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064) · [After (L3033-L4771)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L3033-L4771) · [Before (L3033-L4771)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L3033-L4771)

```diff
-       "./67.png": 19137,
-       "./67_projectile_base.png": 19139,
-       "./67_projectile_boosted.png": 19141,
-       "./AK-47.png": 19149,
-       "./AWP.png": 19154,
-       "./Block-19.png": 19157,
-       "./DMR.png": 19166,
-       "./Deagle.png": 19172,
-       "./Double-barreled.png": 19178,
-       "./FMR.png": 19186,
-       "./GPMG.png": 19195,
-       "./M16.png": 19201,
-       "./M1911.png": 19210,
-       "./MP40.png": 19214,
-       "./Mini Izu.png": 19220,
-       "./Minigun.png": 19226,
- ... (1723 more removed lines; see GitHub link above)
+       "./67.png": 19342,
+       "./67_projectile_base.png": 19349,
+       "./67_projectile_boosted.png": 19355,
+       "./AK-47.png": 19362,
+       "./AWP.png": 19364,
+       "./Block-19.png": 19371,
+       "./DMR.png": 19378,
+       "./Deagle.png": 19387,
+       "./Double-barreled.png": 19396,
+       "./FMR.png": 19403,
+       "./GPMG.png": 19408,
+       "./M16.png": 19410,
+       "./M1911.png": 19413,
+       "./MP40.png": 19422,
+       "./Mini Izu.png": 19427,
+       "./Minigun.png": 19429,
+ ... (1723 more added lines; see GitHub link above)
```

#### 21. `bundles/bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L4788` → after: `L4788`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064R4788) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064) · [After (L4788)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L4788) · [Before (L4788)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L4788)

```diff
-     }, RU.resolve = DU, UU.exports = RU, RU.id = 19133
+     }, aU.resolve = gU, UU.exports = aU, aU.id = 19338
```

#### 22. `bundles/bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L4790` → after: `L4790`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064R4790) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064) · [After (L4790)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L4790) · [Before (L4790)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L4790)

```diff
-   11117: (UU, oU, yU) => {
+   11308: (UU, uU, FU) => {
```

#### 23. `bundles/bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L4792` → after: `L4792`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064R4792) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064) · [After (L4792)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L4792) · [Before (L4792)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L4792)

```diff
-       blockMetadata: () => VU.i,
+       blockMetadata: () => pU.j,
```

#### 24. `bundles/bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L4796` → after: `L4796`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064R4796) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064) · [After (L4796)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L4796) · [Before (L4796)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L4796)

```diff
-       textureNameToIndex: () => VU.w
+       textureNameToIndex: () => pU.z
```

#### 25. `bundles/bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L4798-L4802` → after: `L4798-L4802`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064R4798) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064) · [After (L4798-L4802)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L4798-L4802) · [Before (L4798-L4802)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L4798-L4802)

```diff
-     var qU = yU(5016),
-       RU = yU(36193),
-       DU = yU(1449),
-       VU = yU(11120),
-       kU = yU(730);
+     var tU = FU(5156),
+       aU = FU(36477),
+       gU = FU(1437),
+       pU = FU(11314),
+       nU = FU(717);
```

#### 26. `bundles/bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L4804-L4805` → after: `L4804-L4805`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064R4804) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064) · [After (L4804-L4805)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L4804-L4805) · [Before (L4804-L4805)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L4804-L4805)

```diff
-       block: UU => yU(11233)(`./${UU}.png`),
-       item: UU => yU(19133)(`./${UU}.png`)
+       block: UU => FU(11445)(`./${UU}.png`),
+       item: UU => FU(19338)(`./${UU}.png`)
```

#### 27. `bundles/bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L4811-L4812` → after: `L4811-L4812`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064R4811) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064) · [After (L4811-L4812)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L4811-L4812) · [Before (L4811-L4812)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L4811-L4812)

```diff
-         if (oU === qU.i.BLOCK) RU = {
-           type: qU.j.BASE64,
+         if (uU === tU.e.BLOCK) aU = {
+           type: tU.f.BASE64,
```

#### 28. `bundles/bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L4815-L4816` → after: `L4815-L4816`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064R4815) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064) · [After (L4815-L4816)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L4815-L4816) · [Before (L4815-L4816)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L4815-L4816)

```diff
-         else if (oU === qU.i.ITEM) RU = {
-           type: qU.j.BASE64,
+         else if (uU === tU.e.ITEM) aU = {
+           type: tU.f.BASE64,
```

#### 29. `bundles/bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L4819-L4821` → after: `L4819-L4821`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064R4819) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064) · [After (L4819-L4821)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L4819-L4821) · [Before (L4819-L4821)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L4819-L4821)

```diff
-         else if (oU === qU.i.ICON) RU = {
-           type: qU.j.BASE64,
-           url: yU(28731)(`./${UU}.png`)
+         else if (uU === tU.e.ICON) aU = {
+           type: tU.f.BASE64,
+           url: FU(28777)(`./${UU}.png`)
```

#### 30. `bundles/bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L4823` → after: `L4823`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064R4823) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064) · [After (L4823)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L4823) · [Before (L4823)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L4823)

```diff
-         else if (oU === qU.i.LIFEFORM_ATLAS) {
+         else if (uU === tU.e.LIFEFORM_ATLAS) {
```

#### 31. `bundles/bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L4825` → after: `L4825`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064R4825) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064) · [After (L4825)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L4825) · [Before (L4825)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L4825)

```diff
-           for (const yU of kU.k)
+           for (const FU of nU.q)
```

#### 32. `bundles/bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L4830-L4831` → after: `L4830-L4831`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064R4830) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064) · [After (L4830-L4831)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L4830-L4831) · [Before (L4830-L4831)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L4830-L4831)

```diff
-             type: qU.j.BASE64,
-             url: yU(29236)(`./${oU}/${UU}.png`)
+             type: tU.f.BASE64,
+             url: FU(29330)(`./${uU}/${UU}.png`)
```

#### 33. `bundles/bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L4833-L4835` → after: `L4833-L4835`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064R4833) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064) · [After (L4833-L4835)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L4833-L4835) · [Before (L4833-L4835)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L4833-L4835)

```diff
-         } else oU === qU.i.PLAYER_ASSET && (RU = {
-           type: qU.j.BASE64,
-           url: yU(30969)(`./${UU}.png`)
+         } else uU === tU.e.PLAYER_ASSET && (aU = {
+           type: tU.f.BASE64,
+           url: FU(31171)(`./${UU}.png`)
```

#### 34. `bundles/bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L4846-L4847` → after: `L4846-L4847`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064R4846) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064) · [After (L4846-L4847)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L4846-L4847) · [Before (L4846-L4847)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L4846-L4847)

```diff
-         if (oU === qU.e.BLOCK) {
-           const oU = yU(30976)(`./${UU}.glb`);
+         if (uU === tU.c.BLOCK) {
+           const uU = FU(31180)(`./${UU}.glb`);
```

#### 35. `bundles/bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L4849` → after: `L4849`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064R4849) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064) · [After (L4849)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L4849) · [Before (L4849)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L4849)

```diff
-             type: qU.j.BASE64,
+             type: tU.f.BASE64,
```

#### 36. `bundles/bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L4852-L4854` → after: `L4852-L4854`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064R4852) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064) · [After (L4852-L4854)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L4852-L4854) · [Before (L4852-L4854)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L4852-L4854)

```diff
-         } else if (oU === qU.e.ITEM) RU = {
-           type: qU.j.HTTP,
-           url: `${DU.clientSideServerUrls.staticUrl}/models/${UU}.glb`
+         } else if (uU === tU.c.ITEM) aU = {
+           type: tU.f.HTTP,
+           url: `${gU.clientSideServerUrls.staticUrl}/models/${UU}.glb`
```

#### 37. `bundles/bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L4856-L4857` → after: `L4856-L4857`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064R4856) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064) · [After (L4856-L4857)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L4856-L4857) · [Before (L4856-L4857)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L4856-L4857)

```diff
-         else if (oU === qU.e.LIFEFORM) {
-           const oU = yU(35393)(`./${UU}.glb`);
+         else if (uU === tU.c.LIFEFORM) {
+           const uU = FU(35680)(`./${UU}.glb`);
```

#### 38. `bundles/bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L4859` → after: `L4859`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064R4859) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064) · [After (L4859)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L4859) · [Before (L4859)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L4859)

```diff
-             type: qU.j.BASE64,
+             type: tU.f.BASE64,
```

#### 39. `bundles/bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L4870` → after: `L4870`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064R4870) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064) · [After (L4870)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L4870) · [Before (L4870)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L4870)

```diff
-       return RU.m[UU]
+       return aU.i[UU]
```

#### 40. `bundles/bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L4873` → after: `L4873`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064R4873) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064) · [After (L4873)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L4873) · [Before (L4873)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L4873)

```diff
-   36193: (UU, oU, yU) => {
+   36477: (UU, uU, FU) => {
```

#### 41. `bundles/bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L4877-L4879` → after: `L4876-L4879`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064R4876) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064) · [After (L4876-L4879)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L4876-L4879) · [Before (L4877-L4879)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L4877-L4879)

```diff
-       f: () => VU,
-       j: () => RU,
-       m: () => qU
+       e: () => nU,
+       g: () => pU,
+       h: () => aU,
+       i: () => tU
```

#### 42. `bundles/bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L4973` → after: `L4973`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064R4973) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064) · [After (L4973)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L4973) · [Before (L4973)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L4973)

```diff
-   30983: UU => {
+   31187: UU => {
```

#### 43. `bundles/bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L4976` → after: `L4976`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064R4976) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064) · [After (L4976)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L4976) · [Before (L4976)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L4976)

```diff
-   30985: UU => {
+   31191: UU => {
```

#### 44. `bundles/bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L4979` → after: `L4979`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064R4979) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064) · [After (L4979)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L4979) · [Before (L4979)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L4979)

```diff
-   30990: UU => {
+   31194: UU => {
```

#### 45. `bundles/bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L4982` → after: `L4982`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064R4982) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064) · [After (L4982)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L4982) · [Before (L4982)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L4982)

```diff
-   30993: UU => {
+   31198: UU => {
```

#### 46. `bundles/bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L4985` → after: `L4985`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064R4985) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064) · [After (L4985)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L4985) · [Before (L4985)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L4985)

```diff
-   30995: UU => {
+   31207: UU => {
```

#### 47. `bundles/bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L4988` → after: `L4988`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064R4988) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064) · [After (L4988)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L4988) · [Before (L4988)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L4988)

```diff
-   30998: UU => {
+   31213: UU => {
```

#### 48. `bundles/bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L4991` → after: `L4991`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064R4991) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064) · [After (L4991)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L4991) · [Before (L4991)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L4991)

```diff
-   31003: UU => {
+   31218: UU => {
```

#### 49. `bundles/bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L4994` → after: `L4994`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064R4994) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064) · [After (L4994)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L4994) · [Before (L4994)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L4994)

```diff
-   31011: UU => {
+   31220: UU => {
```

#### 50. `bundles/bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L4997` → after: `L4997`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064R4997) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064) · [After (L4997)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L4997) · [Before (L4997)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L4997)

```diff
-   31013: UU => {
+   31222: UU => {
```

#### 51. `bundles/bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L5000` → after: `L5000`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064R5000) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064) · [After (L5000)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5000) · [Before (L5000)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5000)

```diff
-   31022: UU => {
+   31226: UU => {
```

#### 52. `bundles/bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L5003` → after: `L5003`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064R5003) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064) · [After (L5003)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5003) · [Before (L5003)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5003)

```diff
-   31030: UU => {
+   31229: UU => {
```

#### 53. `bundles/bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L5006` → after: `L5006`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064R5006) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064) · [After (L5006)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5006) · [Before (L5006)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5006)

```diff
-   31038: UU => {
+   31232: UU => {
```

#### 54. `bundles/bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L5009` → after: `L5009`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064R5009) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064) · [After (L5009)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5009) · [Before (L5009)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5009)

```diff
-   31041: UU => {
+   31238: UU => {
```

#### 55. `bundles/bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L5012` → after: `L5012`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064R5012) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064) · [After (L5012)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5012) · [Before (L5012)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5012)

```diff
-   31046: UU => {
+   31245: UU => {
```

#### 56. `bundles/bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L5015` → after: `L5015`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064R5015) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064) · [After (L5015)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5015) · [Before (L5015)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5015)

```diff
-   31052: UU => {
+   31253: UU => {
```

#### 57. `bundles/bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L5018` → after: `L5018`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064R5018) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064) · [After (L5018)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5018) · [Before (L5018)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5018)

```diff
-   31061: UU => {
+   31260: UU => {
```

#### 58. `bundles/bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L5021` → after: `L5021`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064R5021) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064) · [After (L5021)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5021) · [Before (L5021)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5021)

```diff
-   31065: UU => {
+   31264: UU => {
```

#### 59. `bundles/bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L5024` → after: `L5024`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064R5024) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064) · [After (L5024)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5024) · [Before (L5024)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5024)

```diff
-   31069: UU => {
+   31269: UU => {
```

#### 60. `bundles/bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L5027` → after: `L5027`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064R5027) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064) · [After (L5027)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5027) · [Before (L5027)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5027)

```diff
-   31075: UU => {
+   31274: UU => {
```

#### 61. `bundles/bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L5030` → after: `L5030`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064R5030) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064) · [After (L5030)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5030) · [Before (L5030)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5030)

```diff
-   31082: UU => {
+   31277: UU => {
```

#### 62. `bundles/bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L5033` → after: `L5033`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064R5033) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064) · [After (L5033)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5033) · [Before (L5033)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5033)

```diff
-   31089: UU => {
+   31281: UU => {
```

#### 63. `bundles/bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L5036` → after: `L5036`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064R5036) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064) · [After (L5036)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5036) · [Before (L5036)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5036)

```diff
-   31094: UU => {
+   31283: UU => {
```

#### 64. `bundles/bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L5039` → after: `L5039`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064R5039) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064) · [After (L5039)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5039) · [Before (L5039)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5039)

```diff
-   31096: UU => {
+   31288: UU => {
```

#### 65. `bundles/bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L5042` → after: `L5042`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064R5042) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064) · [After (L5042)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5042) · [Before (L5042)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5042)

```diff
-   31104: UU => {
+   31290: UU => {
```

#### 66. `bundles/bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L5045` → after: `L5045`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064R5045) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064) · [After (L5045)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5045) · [Before (L5045)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5045)

```diff
-   31111: UU => {
+   31293: UU => {
```

#### 67. `bundles/bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L5048` → after: `L5048`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064R5048) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064) · [After (L5048)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5048) · [Before (L5048)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5048)

```diff
-   31115: UU => {
+   31302: UU => {
```

#### 68. `bundles/bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L5051` → after: `L5051`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064R5051) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064) · [After (L5051)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5051) · [Before (L5051)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5051)

```diff
-   31119: UU => {
+   31304: UU => {
```

#### 69. `bundles/bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L5054` → after: `L5054`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064R5054) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064) · [After (L5054)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5054) · [Before (L5054)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5054)

```diff
-   31122: UU => {
+   31312: UU => {
```

#### 70. `bundles/bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L5057` → after: `L5057`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064R5057) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064) · [After (L5057)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5057) · [Before (L5057)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5057)

```diff
-   31129: UU => {
+   31314: UU => {
```

#### 71. `bundles/bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L5060` → after: `L5060`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064R5060) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064) · [After (L5060)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5060) · [Before (L5060)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5060)

```diff
-   31132: UU => {
+   31316: UU => {
```

#### 72. `bundles/bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L5063` → after: `L5063`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064R5063) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064) · [After (L5063)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5063) · [Before (L5063)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5063)

```diff
-   31139: UU => {
+   31321: UU => {
```

#### 73. `bundles/bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L5066` → after: `L5066`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064R5066) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064) · [After (L5066)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5066) · [Before (L5066)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5066)

```diff
-   31146: UU => {
+   31329: UU => {
```

#### 74. `bundles/bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L5069` → after: `L5069`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064R5069) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064) · [After (L5069)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5069) · [Before (L5069)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5069)

```diff
-   31152: UU => {
+   31332: UU => {
```

#### 75. `bundles/bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L5072` → after: `L5072`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064R5072) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064) · [After (L5072)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5072) · [Before (L5072)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5072)

```diff
-   31158: UU => {
+   31337: UU => {
```

#### 76. `bundles/bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L5075` → after: `L5075`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064R5075) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064) · [After (L5075)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5075) · [Before (L5075)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5075)

```diff
-   31164: UU => {
+   31343: UU => {
```

#### 77. `bundles/bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L5078` → after: `L5078`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064R5078) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064) · [After (L5078)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5078) · [Before (L5078)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5078)

```diff
-   31171: UU => {
+   31350: UU => {
```

#### 78. `bundles/bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L5081` → after: `L5081`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064R5081) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064) · [After (L5081)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5081) · [Before (L5081)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5081)

```diff
-   31173: UU => {
+   31359: UU => {
```

#### 79. `bundles/bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L5084` → after: `L5084`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064R5084) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064) · [After (L5084)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5084) · [Before (L5084)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5084)

```diff
-   31178: UU => {
+   31364: UU => {
```

#### 80. `bundles/bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L5087` → after: `L5087`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064R5087) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064) · [After (L5087)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5087) · [Before (L5087)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5087)

```diff
-   31184: UU => {
+   31370: UU => {
```

#### 81. `bundles/bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L5090` → after: `L5090`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064R5090) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064) · [After (L5090)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5090) · [Before (L5090)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5090)

```diff
-   31188: UU => {
+   31374: UU => {
```

#### 82. `bundles/bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L5093` → after: `L5093`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064R5093) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064) · [After (L5093)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5093) · [Before (L5093)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5093)

```diff
-   31194: UU => {
+   31381: UU => {
```

#### 83. `bundles/bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L5096` → after: `L5096`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064R5096) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064) · [After (L5096)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5096) · [Before (L5096)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5096)

```diff
-   31201: UU => {
+   31389: UU => {
```

#### 84. `bundles/bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L5099` → after: `L5099`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064R5099) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064) · [After (L5099)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5099) · [Before (L5099)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5099)

```diff
-   31203: UU => {
+   31395: UU => {
```

#### 85. `bundles/bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L5102` → after: `L5102`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064R5102) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064) · [After (L5102)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5102) · [Before (L5102)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5102)

```diff
-   31210: UU => {
+   31404: UU => {
```

#### 86. `bundles/bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L5105` → after: `L5105`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064R5105) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064) · [After (L5105)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5105) · [Before (L5105)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5105)

```diff
-   31215: UU => {
+   31406: UU => {
```

#### 87. `bundles/bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L5108` → after: `L5108`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064R5108) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064) · [After (L5108)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5108) · [Before (L5108)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5108)

```diff
-   31217: UU => {
+   31415: UU => {
```

#### 88. `bundles/bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L5111` → after: `L5111`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064R5111) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064) · [After (L5111)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5111) · [Before (L5111)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5111)

```diff
-   31223: UU => {
+   31420: UU => {
```

#### 89. `bundles/bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L5114` → after: `L5114`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064R5114) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064) · [After (L5114)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5114) · [Before (L5114)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5114)

```diff
-   31232: UU => {
+   31427: UU => {
```

#### 90. `bundles/bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L5117` → after: `L5117`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064R5117) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064) · [After (L5117)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5117) · [Before (L5117)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5117)

```diff
-   31235: UU => {
+   31435: UU => {
```

#### 91. `bundles/bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L5120` → after: `L5120`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064R5120) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064) · [After (L5120)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5120) · [Before (L5120)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5120)

```diff
-   31239: UU => {
+   31437: UU => {
```

#### 92. `bundles/bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L5123` → after: `L5123`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064R5123) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064) · [After (L5123)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5123) · [Before (L5123)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5123)

```diff
-   31242: UU => {
+   31439: UU => {
```

#### 93. `bundles/bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L5126` → after: `L5126`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064R5126) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064) · [After (L5126)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5126) · [Before (L5126)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5126)

```diff
-   31251: UU => {
+   31441: UU => {
```

#### 94. `bundles/bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L5129` → after: `L5129`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064R5129) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064) · [After (L5129)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5129) · [Before (L5129)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5129)

```diff
-   31259: UU => {
+   31448: UU => {
```

#### 95. `bundles/bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L5132` → after: `L5132`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064R5132) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064) · [After (L5132)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5132) · [Before (L5132)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5132)

```diff
-   31267: UU => {
+   31452: UU => {
```

#### 96. `bundles/bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L5135` → after: `L5135`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064R5135) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064) · [After (L5135)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5135) · [Before (L5135)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5135)

```diff
-   31269: UU => {
+   31461: UU => {
```

#### 97. `bundles/bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L5138` → after: `L5138`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064R5138) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064) · [After (L5138)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5138) · [Before (L5138)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5138)

```diff
-   31276: UU => {
+   31465: UU => {
```

#### 98. `bundles/bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L5141` → after: `L5141`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064R5141) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064) · [After (L5141)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5141) · [Before (L5141)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5141)

```diff
-   31285: UU => {
+   31468: UU => {
```

#### 99. `bundles/bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L5144` → after: `L5144`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064R5144) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064) · [After (L5144)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5144) · [Before (L5144)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5144)

```diff
-   31294: UU => {
+   31470: UU => {
```

#### 100. `bundles/bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L5147` → after: `L5147`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064R5147) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064) · [After (L5147)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5147) · [Before (L5147)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5147)

```diff
-   31303: UU => {
+   31472: UU => {
```

#### 101. `bundles/bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L5150` → after: `L5150`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064R5150) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064) · [After (L5150)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5150) · [Before (L5150)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5150)

```diff
-   31312: UU => {
+   31474: UU => {
```

#### 102. `bundles/bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L5153` → after: `L5153`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064R5153) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064) · [After (L5153)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5153) · [Before (L5153)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5153)

```diff
-   31316: UU => {
+   31481: UU => {
```

#### 103. `bundles/bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L5156` → after: `L5156`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064R5156) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064) · [After (L5156)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5156) · [Before (L5156)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5156)

```diff
-   31319: UU => {
+   31490: UU => {
```

#### 104. `bundles/bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L5159` → after: `L5159`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064R5159) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064) · [After (L5159)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5159) · [Before (L5159)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5159)

```diff
-   31324: UU => {
+   31493: UU => {
```

#### 105. `bundles/bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L5162` → after: `L5162`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064R5162) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064) · [After (L5162)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5162) · [Before (L5162)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5162)

```diff
-   31332: UU => {
+   31501: UU => {
```

#### 106. `bundles/bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L5165` → after: `L5165`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064R5165) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064) · [After (L5165)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5165) · [Before (L5165)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5165)

```diff
-   31338: UU => {
+   31508: UU => {
```

#### 107. `bundles/bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L5168` → after: `L5168`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064R5168) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064) · [After (L5168)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5168) · [Before (L5168)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5168)

```diff
-   31346: UU => {
+   31510: UU => {
```

#### 108. `bundles/bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L5171` → after: `L5171`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064R5171) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064) · [After (L5171)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5171) · [Before (L5171)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5171)

```diff
-   31351: UU => {
+   31515: UU => {
```

#### 109. `bundles/bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L5174` → after: `L5174`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064R5174) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064) · [After (L5174)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5174) · [Before (L5174)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5174)

```diff
-   31357: UU => {
+   31517: UU => {
```

#### 110. `bundles/bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L5177` → after: `L5177`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064R5177) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064) · [After (L5177)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5177) · [Before (L5177)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5177)

```diff
-   31361: UU => {
+   31520: UU => {
```

#### 111. `bundles/bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L5180` → after: `L5180`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064R5180) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064) · [After (L5180)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5180) · [Before (L5180)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5180)

```diff
-   31367: UU => {
+   31529: UU => {
```

#### 112. `bundles/bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L5183` → after: `L5183`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064R5183) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064) · [After (L5183)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5183) · [Before (L5183)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5183)

```diff
-   31372: UU => {
+   31531: UU => {
```

#### 113. `bundles/bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L5186` → after: `L5186`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064R5186) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064) · [After (L5186)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5186) · [Before (L5186)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5186)

```diff
-   31374: UU => {
+   31533: UU => {
```

#### 114. `bundles/bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L5189` → after: `L5189`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064R5189) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064) · [After (L5189)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5189) · [Before (L5189)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5189)

```diff
-   31379: UU => {
+   31539: UU => {
```

#### 115. `bundles/bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L5192` → after: `L5192`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064R5192) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064) · [After (L5192)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5192) · [Before (L5192)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5192)

```diff
-   31382: UU => {
+   31547: UU => {
```

#### 116. `bundles/bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L5195` → after: `L5195`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064R5195) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064) · [After (L5195)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5195) · [Before (L5195)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5195)

```diff
-   31389: UU => {
+   31552: UU => {
```

#### 117. `bundles/bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L5198` → after: `L5198`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064R5198) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064) · [After (L5198)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5198) · [Before (L5198)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5198)

```diff
-   31396: UU => {
+   31555: UU => {
```

#### 118. `bundles/bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L5201` → after: `L5201`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064R5201) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064) · [After (L5201)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5201) · [Before (L5201)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5201)

```diff
-   31399: UU => {
+   31557: UU => {
```

#### 119. `bundles/bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L5204` → after: `L5204`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064R5204) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064) · [After (L5204)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5204) · [Before (L5204)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5204)

```diff
-   31401: UU => {
+   31559: UU => {
```

#### 120. `bundles/bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L5207` → after: `L5207`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064R5207) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064) · [After (L5207)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5207) · [Before (L5207)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5207)

```diff
-   31410: UU => {
+   31564: UU => {
```

#### 121. `bundles/bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L5210` → after: `L5210`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064R5210) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064) · [After (L5210)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5210) · [Before (L5210)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5210)

```diff
-   31418: UU => {
+   31572: UU => {
```

#### 122. `bundles/bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L5213` → after: `L5213`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064R5213) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064) · [After (L5213)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5213) · [Before (L5213)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5213)

```diff
-   31425: UU => {
+   31580: UU => {
```

#### 123. `bundles/bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L5216` → after: `L5216`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064R5216) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064) · [After (L5216)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5216) · [Before (L5216)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5216)

```diff
-   31434: UU => {
+   31587: UU => {
```

#### 124. `bundles/bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L5219` → after: `L5219`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064R5219) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064) · [After (L5219)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5219) · [Before (L5219)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5219)

```diff
-   31443: UU => {
+   31590: UU => {
```

#### 125. `bundles/bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L5222` → after: `L5222`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064R5222) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064) · [After (L5222)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5222) · [Before (L5222)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5222)

```diff
-   31451: UU => {
+   31599: UU => {
```

#### 126. `bundles/bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L5225` → after: `L5225`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064R5225) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064) · [After (L5225)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5225) · [Before (L5225)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5225)

```diff
-   31454: UU => {
+   31602: UU => {
```

#### 127. `bundles/bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L5228` → after: `L5228`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064R5228) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064) · [After (L5228)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5228) · [Before (L5228)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5228)

```diff
-   31456: UU => {
+   31606: UU => {
```

#### 128. `bundles/bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L5231` → after: `L5231`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064R5231) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064) · [After (L5231)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5231) · [Before (L5231)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5231)

```diff
-   31459: UU => {
+   31610: UU => {
```

#### 129. `bundles/bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L5234` → after: `L5234`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064R5234) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064) · [After (L5234)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5234) · [Before (L5234)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5234)

```diff
-   31467: UU => {
+   31616: UU => {
```

#### 130. `bundles/bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L5237` → after: `L5237`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064R5237) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064) · [After (L5237)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5237) · [Before (L5237)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5237)

```diff
-   31472: UU => {
+   31620: UU => {
```

#### 131. `bundles/bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L5240` → after: `L5240`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064R5240) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064) · [After (L5240)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5240) · [Before (L5240)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5240)

```diff
-   31477: UU => {
+   31628: UU => {
```

#### 132. `bundles/bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L5243` → after: `L5243`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064R5243) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064) · [After (L5243)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5243) · [Before (L5243)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5243)

```diff
-   31486: UU => {
+   31630: UU => {
```

#### 133. `bundles/bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L5246` → after: `L5246`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064R5246) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064) · [After (L5246)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5246) · [Before (L5246)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5246)

```diff
-   31488: UU => {
+   31633: UU => {
```

#### 134. `bundles/bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L5249` → after: `L5249`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064R5249) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064) · [After (L5249)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5249) · [Before (L5249)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5249)

```diff
-   31490: UU => {
+   31642: UU => {
```

#### 135. `bundles/bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L5252` → after: `L5252`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064R5252) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064) · [After (L5252)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5252) · [Before (L5252)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5252)

```diff
-   31496: UU => {
+   31645: UU => {
```

#### 136. `bundles/bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L5255` → after: `L5255`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064R5255) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064) · [After (L5255)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5255) · [Before (L5255)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5255)

```diff
-   31502: UU => {
+   31650: UU => {
```

#### 137. `bundles/bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L5258` → after: `L5258`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064R5258) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064) · [After (L5258)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5258) · [Before (L5258)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5258)

```diff
-   31509: UU => {
+   31656: UU => {
```

#### 138. `bundles/bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L5261` → after: `L5261`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064R5261) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064) · [After (L5261)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5261) · [Before (L5261)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5261)

```diff
-   31514: UU => {
+   31662: UU => {
```

#### 139. `bundles/bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L5264` → after: `L5264`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064R5264) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064) · [After (L5264)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5264) · [Before (L5264)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5264)

```diff
-   31521: UU => {
+   31665: UU => {
```

#### 140. `bundles/bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L5267` → after: `L5267`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064R5267) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064) · [After (L5267)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5267) · [Before (L5267)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5267)

```diff
-   31523: UU => {
+   31669: UU => {
```

#### 141. `bundles/bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L5270` → after: `L5270`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064R5270) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064) · [After (L5270)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5270) · [Before (L5270)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5270)

```diff
-   31530: UU => {
+   31672: UU => {
```

#### 142. `bundles/bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L5273` → after: `L5273`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064R5273) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064) · [After (L5273)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5273) · [Before (L5273)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5273)

```diff
-   31534: UU => {
+   31678: UU => {
```

#### 143. `bundles/bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L5276` → after: `L5276`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064R5276) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064) · [After (L5276)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5276) · [Before (L5276)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5276)

```diff
-   31543: UU => {
+   31684: UU => {
```

#### 144. `bundles/bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L5279` → after: `L5279`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064R5279) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064) · [After (L5279)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5279) · [Before (L5279)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5279)

```diff
-   31550: UU => {
+   31689: UU => {
```

#### 145. `bundles/bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L5282` → after: `L5282`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064R5282) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064) · [After (L5282)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5282) · [Before (L5282)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5282)

```diff
-   31552: UU => {
+   31698: UU => {
```

#### 146. `bundles/bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L5285` → after: `L5285`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064R5285) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064) · [After (L5285)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5285) · [Before (L5285)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5285)

```diff
-   31554: UU => {
+   31706: UU => {
```

#### 147. `bundles/bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L5288` → after: `L5288`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064R5288) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064) · [After (L5288)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5288) · [Before (L5288)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5288)

```diff
-   31556: UU => {
+   31710: UU => {
```

#### 148. `bundles/bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L5291` → after: `L5291`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064R5291) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064) · [After (L5291)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5291) · [Before (L5291)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5291)

```diff
-   31559: UU => {
+   31719: UU => {
```

#### 149. `bundles/bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L5294` → after: `L5294`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064R5294) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064) · [After (L5294)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5294) · [Before (L5294)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5294)

```diff
-   31562: UU => {
+   31725: UU => {
```

#### 150. `bundles/bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L5297` → after: `L5297`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064R5297) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064) · [After (L5297)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5297) · [Before (L5297)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5297)

```diff
-   31569: UU => {
+   31728: UU => {
```

#### 151. `bundles/bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L5300` → after: `L5300`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064R5300) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064) · [After (L5300)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5300) · [Before (L5300)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5300)

```diff
-   31571: UU => {
+   31734: UU => {
```

#### 152. `bundles/bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L5303` → after: `L5303`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064R5303) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064) · [After (L5303)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5303) · [Before (L5303)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5303)

```diff
-   31580: UU => {
+   31743: UU => {
```

#### 153. `bundles/bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L5306` → after: `L5306`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064R5306) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064) · [After (L5306)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5306) · [Before (L5306)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5306)

```diff
-   31587: UU => {
+   31752: UU => {
```

#### 154. `bundles/bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L5309` → after: `L5309`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064R5309) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064) · [After (L5309)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5309) · [Before (L5309)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5309)

```diff
-   31589: UU => {
+   31756: UU => {
```

#### 155. `bundles/bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L5312` → after: `L5312`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064R5312) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064) · [After (L5312)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5312) · [Before (L5312)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5312)

```diff
-   31595: UU => {
+   31758: UU => {
```

#### 156. `bundles/bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L5315` → after: `L5315`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064R5315) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064) · [After (L5315)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5315) · [Before (L5315)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5315)

```diff
-   31601: UU => {
+   31763: UU => {
```

#### 157. `bundles/bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L5318` → after: `L5318`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064R5318) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064) · [After (L5318)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5318) · [Before (L5318)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5318)

```diff
-   31609: UU => {
+   31770: UU => {
```

#### 158. `bundles/bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L5321` → after: `L5321`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064R5321) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064) · [After (L5321)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5321) · [Before (L5321)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5321)

```diff
-   31613: UU => {
+   31772: UU => {
```

#### 159. `bundles/bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L5324` → after: `L5324`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064R5324) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064) · [After (L5324)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5324) · [Before (L5324)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5324)

```diff
-   31615: UU => {
+   31779: UU => {
```

#### 160. `bundles/bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L5327` → after: `L5327`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064R5327) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064) · [After (L5327)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5327) · [Before (L5327)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5327)

```diff
-   31623: UU => {
+   31785: UU => {
```

#### 161. `bundles/bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L5330` → after: `L5330`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064R5330) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064) · [After (L5330)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5330) · [Before (L5330)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5330)

```diff
-   31629: UU => {
+   31790: UU => {
```

#### 162. `bundles/bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L5333` → after: `L5333`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064R5333) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064) · [After (L5333)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5333) · [Before (L5333)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5333)

```diff
-   31637: UU => {
+   31797: UU => {
```

#### 163. `bundles/bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L5336` → after: `L5336`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064R5336) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064) · [After (L5336)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5336) · [Before (L5336)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5336)

```diff
-   31640: UU => {
+   31803: UU => {
```

#### 164. `bundles/bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L5339` → after: `L5339`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064R5339) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064) · [After (L5339)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5339) · [Before (L5339)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5339)

```diff
-   31642: UU => {
+   31808: UU => {
```

#### 165. `bundles/bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L5342` → after: `L5342`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064R5342) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064) · [After (L5342)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5342) · [Before (L5342)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5342)

```diff
-   31648: UU => {
+   31813: UU => {
```

#### 166. `bundles/bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L5345` → after: `L5345`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064R5345) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064) · [After (L5345)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5345) · [Before (L5345)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5345)

```diff
-   31656: UU => {
+   31819: UU => {
```

#### 167. `bundles/bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L5348` → after: `L5348`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064R5348) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064) · [After (L5348)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5348) · [Before (L5348)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5348)

```diff
-   31663: UU => {
+   31826: UU => {
```

#### 168. `bundles/bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L5351` → after: `L5351`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064R5351) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064) · [After (L5351)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5351) · [Before (L5351)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5351)

```diff
-   31666: UU => {
+   31831: UU => {
```

#### 169. `bundles/bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L5354` → after: `L5354`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064R5354) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064) · [After (L5354)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5354) · [Before (L5354)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5354)

```diff
-   31673: UU => {
+   31840: UU => {
```

#### 170. `bundles/bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L5357` → after: `L5357`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064R5357) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064) · [After (L5357)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5357) · [Before (L5357)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5357)

```diff
-   31675: UU => {
+   31847: UU => {
```

#### 171. `bundles/bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L5360` → after: `L5360`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064R5360) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064) · [After (L5360)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5360) · [Before (L5360)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5360)

```diff
-   31682: UU => {
+   31853: UU => {
```

#### 172. `bundles/bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L5363` → after: `L5363`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064R5363) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064) · [After (L5363)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5363) · [Before (L5363)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5363)

```diff
-   31684: UU => {
+   31855: UU => {
```

#### 173. `bundles/bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L5366` → after: `L5366`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064R5366) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064) · [After (L5366)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5366) · [Before (L5366)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5366)

```diff
-   31691: UU => {
+   31858: UU => {
```

#### 174. `bundles/bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L5369` → after: `L5369`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064R5369) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064) · [After (L5369)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5369) · [Before (L5369)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5369)

```diff
-   31693: UU => {
+   31865: UU => {
```

#### 175. `bundles/bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L5372` → after: `L5372`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064R5372) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064) · [After (L5372)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5372) · [Before (L5372)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5372)

```diff
-   31697: UU => {
+   31869: UU => {
```

#### 176. `bundles/bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L5375` → after: `L5375`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064R5375) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064) · [After (L5375)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5375) · [Before (L5375)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5375)

```diff
-   31704: UU => {
+   31874: UU => {
```

#### 177. `bundles/bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L5378` → after: `L5378`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064R5378) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064) · [After (L5378)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5378) · [Before (L5378)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5378)

```diff
-   31713: UU => {
+   31883: UU => {
```

#### 178. `bundles/bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L5381` → after: `L5381`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064R5381) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064) · [After (L5381)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5381) · [Before (L5381)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5381)

```diff
-   31721: UU => {
+   31890: UU => {
```

#### 179. `bundles/bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L5384` → after: `L5384`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064R5384) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064) · [After (L5384)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5384) · [Before (L5384)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5384)

```diff
-   31726: UU => {
+   31894: UU => {
```

#### 180. `bundles/bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L5387` → after: `L5387`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064R5387) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064) · [After (L5387)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5387) · [Before (L5387)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5387)

```diff
-   31733: UU => {
+   31903: UU => {
```

#### 181. `bundles/bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L5390` → after: `L5390`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064R5390) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064) · [After (L5390)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5390) · [Before (L5390)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5390)

```diff
-   31742: UU => {
+   31911: UU => {
```

#### 182. `bundles/bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L5393` → after: `L5393`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064R5393) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064) · [After (L5393)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5393) · [Before (L5393)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5393)

```diff
-   31745: UU => {
+   31920: UU => {
```

#### 183. `bundles/bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L5396` → after: `L5396`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064R5396) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064) · [After (L5396)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5396) · [Before (L5396)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5396)

```diff
-   31754: UU => {
+   31928: UU => {
```

#### 184. `bundles/bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L5399` → after: `L5399`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064R5399) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064) · [After (L5399)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5399) · [Before (L5399)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5399)

```diff
-   31757: UU => {
+   31936: UU => {
```

#### 185. `bundles/bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L5402` → after: `L5402`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064R5402) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064) · [After (L5402)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5402) · [Before (L5402)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5402)

```diff
-   31761: UU => {
+   31939: UU => {
```

#### 186. `bundles/bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L5405` → after: `L5405`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064R5405) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064) · [After (L5405)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5405) · [Before (L5405)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5405)

```diff
-   31768: UU => {
+   31941: UU => {
```

#### 187. `bundles/bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L5408` → after: `L5408`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064R5408) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064) · [After (L5408)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5408) · [Before (L5408)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5408)

```diff
-   31770: UU => {
+   31946: UU => {
```

#### 188. `bundles/bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L5411` → after: `L5411`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064R5411) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064) · [After (L5411)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5411) · [Before (L5411)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5411)

```diff
-   31773: UU => {
+   31952: UU => {
```

#### 189. `bundles/bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L5414` → after: `L5414`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064R5414) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064) · [After (L5414)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5414) · [Before (L5414)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5414)

```diff
-   31775: UU => {
+   31956: UU => {
```

#### 190. `bundles/bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L5417` → after: `L5417`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064R5417) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064) · [After (L5417)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5417) · [Before (L5417)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5417)

```diff
-   31782: UU => {
+   31960: UU => {
```

#### 191. `bundles/bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L5420` → after: `L5420`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064R5420) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064) · [After (L5420)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5420) · [Before (L5420)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5420)

```diff
-   31788: UU => {
+   31966: UU => {
```

#### 192. `bundles/bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L5423` → after: `L5423`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064R5423) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064) · [After (L5423)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5423) · [Before (L5423)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5423)

```diff
-   31793: UU => {
+   31972: UU => {
```

#### 193. `bundles/bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L5426` → after: `L5426`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064R5426) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064) · [After (L5426)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5426) · [Before (L5426)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5426)

```diff
-   31801: UU => {
+   31975: UU => {
```

#### 194. `bundles/bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L5429` → after: `L5429`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064R5429) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064) · [After (L5429)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5429) · [Before (L5429)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5429)

```diff
-   31805: UU => {
+   31981: UU => {
```

#### 195. `bundles/bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L5432` → after: `L5432`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064R5432) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064) · [After (L5432)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5432) · [Before (L5432)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5432)

```diff
-   31814: UU => {
+   31988: UU => {
```

#### 196. `bundles/bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L5435` → after: `L5435`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064R5435) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064) · [After (L5435)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5435) · [Before (L5435)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5435)

```diff
-   31819: UU => {
+   31990: UU => {
```

#### 197. `bundles/bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L5438` → after: `L5438`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064R5438) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064) · [After (L5438)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5438) · [Before (L5438)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5438)

```diff
-   31827: UU => {
+   31997: UU => {
```

#### 198. `bundles/bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L5441` → after: `L5441`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064R5441) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064) · [After (L5441)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5441) · [Before (L5441)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5441)

```diff
-   31829: UU => {
+   32005: UU => {
```

#### 199. `bundles/bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L5444` → after: `L5444`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064R5444) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064) · [After (L5444)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5444) · [Before (L5444)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5444)

```diff
-   31838: UU => {
+   32009: UU => {
```

#### 200. `bundles/bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L5447` → after: `L5447`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064R5447) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064) · [After (L5447)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5447) · [Before (L5447)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5447)

```diff
-   31842: UU => {
+   32016: UU => {
```

#### 201. `bundles/bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L5450` → after: `L5450`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064R5450) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064) · [After (L5450)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5450) · [Before (L5450)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5450)

```diff
-   31851: UU => {
+   32021: UU => {
```

#### 202. `bundles/bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L5453` → after: `L5453`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064R5453) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064) · [After (L5453)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5453) · [Before (L5453)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5453)

```diff
-   31857: UU => {
+   32028: UU => {
```

#### 203. `bundles/bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L5456` → after: `L5456`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064R5456) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064) · [After (L5456)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5456) · [Before (L5456)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5456)

```diff
-   31861: UU => {
+   32034: UU => {
```

#### 204. `bundles/bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L5459` → after: `L5459`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064R5459) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064) · [After (L5459)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5459) · [Before (L5459)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5459)

```diff
-   31866: UU => {
+   32040: UU => {
```

#### 205. `bundles/bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L5462` → after: `L5462`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064R5462) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064) · [After (L5462)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5462) · [Before (L5462)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5462)

```diff
-   31874: UU => {
+   32045: UU => {
```

#### 206. `bundles/bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L5465` → after: `L5465`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064R5465) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064) · [After (L5465)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5465) · [Before (L5465)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5465)

```diff
-   31880: UU => {
+   32049: UU => {
```

#### 207. `bundles/bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L5468` → after: `L5468`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064R5468) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064) · [After (L5468)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5468) · [Before (L5468)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5468)

```diff
-   31882: UU => {
+   32055: UU => {
```

#### 208. `bundles/bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L5471` → after: `L5471`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064R5471) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064) · [After (L5471)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5471) · [Before (L5471)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5471)

```diff
-   31886: UU => {
+   32057: UU => {
```

#### 209. `bundles/bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L5474` → after: `L5474`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064R5474) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064) · [After (L5474)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5474) · [Before (L5474)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5474)

```diff
-   31892: UU => {
+   32061: UU => {
```

#### 210. `bundles/bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L5477` → after: `L5477`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064R5477) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064) · [After (L5477)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5477) · [Before (L5477)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5477)

```diff
-   31897: UU => {
+   32063: UU => {
```

#### 211. `bundles/bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L5480` → after: `L5480`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064R5480) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064) · [After (L5480)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5480) · [Before (L5480)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5480)

```diff
-   31899: UU => {
+   32067: UU => {
```

#### 212. `bundles/bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L5483` → after: `L5483`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064R5483) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064) · [After (L5483)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5483) · [Before (L5483)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5483)

```diff
-   31901: UU => {
+   32075: UU => {
```

#### 213. `bundles/bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L5486` → after: `L5486`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064R5486) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064) · [After (L5486)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5486) · [Before (L5486)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5486)

```diff
-   31910: UU => {
+   32077: UU => {
```

#### 214. `bundles/bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L5489` → after: `L5489`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064R5489) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064) · [After (L5489)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5489) · [Before (L5489)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5489)

```diff
-   31914: UU => {
+   32081: UU => {
```

#### 215. `bundles/bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L5492` → after: `L5492`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064R5492) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064) · [After (L5492)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5492) · [Before (L5492)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5492)

```diff
-   31916: UU => {
+   32090: UU => {
```

#### 216. `bundles/bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L5495` → after: `L5495`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064R5495) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064) · [After (L5495)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5495) · [Before (L5495)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5495)

```diff
-   31924: UU => {
+   32098: UU => {
```

#### 217. `bundles/bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L5498` → after: `L5498`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064R5498) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064) · [After (L5498)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5498) · [Before (L5498)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5498)

```diff
-   31933: UU => {
+   32107: UU => {
```

#### 218. `bundles/bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L5501` → after: `L5501`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064R5501) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064) · [After (L5501)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5501) · [Before (L5501)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5501)

```diff
-   31935: UU => {
+   32112: UU => {
```

#### 219. `bundles/bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L5504` → after: `L5504`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064R5504) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064) · [After (L5504)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5504) · [Before (L5504)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5504)

```diff
-   31944: UU => {
+   32121: UU => {
```

#### 220. `bundles/bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L5507` → after: `L5507`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064R5507) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064) · [After (L5507)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5507) · [Before (L5507)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5507)

```diff
-   31953: UU => {
+   32129: UU => {
```

#### 221. `bundles/bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L5510` → after: `L5510`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064R5510) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064) · [After (L5510)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5510) · [Before (L5510)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5510)

```diff
-   31960: UU => {
+   32132: UU => {
```

#### 222. `bundles/bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L5513` → after: `L5513`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064R5513) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064) · [After (L5513)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5513) · [Before (L5513)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5513)

```diff
-   31962: UU => {
+   32141: UU => {
```

#### 223. `bundles/bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L5516` → after: `L5516`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064R5516) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064) · [After (L5516)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5516) · [Before (L5516)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5516)

```diff
-   31967: UU => {
+   32144: UU => {
```

#### 224. `bundles/bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L5519` → after: `L5519`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064R5519) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064) · [After (L5519)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5519) · [Before (L5519)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5519)

```diff
-   31974: UU => {
+   32147: UU => {
```

#### 225. `bundles/bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L5522` → after: `L5522`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064R5522) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064) · [After (L5522)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5522) · [Before (L5522)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5522)

```diff
-   31977: UU => {
+   32149: UU => {
```

#### 226. `bundles/bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L5525` → after: `L5525`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064R5525) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064) · [After (L5525)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5525) · [Before (L5525)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5525)

```diff
-   31980: UU => {
+   32158: UU => {
```

#### 227. `bundles/bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L5528` → after: `L5528`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064R5528) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064) · [After (L5528)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5528) · [Before (L5528)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5528)

```diff
-   31985: UU => {
+   32160: UU => {
```

#### 228. `bundles/bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L5531` → after: `L5531`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064R5531) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064) · [After (L5531)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5531) · [Before (L5531)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5531)

```diff
-   31993: UU => {
+   32168: UU => {
```

#### 229. `bundles/bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L5534` → after: `L5534`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064R5534) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064) · [After (L5534)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5534) · [Before (L5534)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5534)

```diff
-   31998: UU => {
+   32176: UU => {
```

#### 230. `bundles/bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L5537` → after: `L5537`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064R5537) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064) · [After (L5537)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5537) · [Before (L5537)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5537)

```diff
-   32001: UU => {
+   32185: UU => {
```

#### 231. `bundles/bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L5540` → after: `L5540`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064R5540) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064) · [After (L5540)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5540) · [Before (L5540)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5540)

```diff
-   32008: UU => {
+   32191: UU => {
```
