# Changed — Bundle Modifications Report (Part 062 / 127)

- **Updated at**: `2026-12-10T00:58 JST`
- **Part**: `62 / 127` (**319** changed item(s) on this page)
- **Navigation**: [Index (`changes/changed.md`)](../changed.md) · [← Part 061](part-061.md) · [Part 063 →](part-063.md)

## `bloxd.io` · `bundles/bloxd.io/chunks/js/298.js` (pj3onf.6e808522 → 8wx45.6e265ffb · continued)

- **File**: `bundles/bloxd.io/chunks/js/298.js` (35 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89)

#### 15. `bundles/bloxd.io/chunks/js/298.js` (Changed code · before: `L2418-L2421` → after: `L307-L311`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89R307) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89) · [After (L307-L311)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/298.js#L307-L311) · [Before (L2418-L2421)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/298.js#L2418-L2421)

```diff
-       static RotationZToRef(ee, Qe) {
-         const je = Math.sin(ee),
-           le = Math.cos(ee);
-         return fe.FromValuesToRef(le, je, 0, 0, -je, le, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, Qe), Qe._updateIdentityStatus(1 === le && 0 === je), Qe
+       update(tt, pt, ht, Lt, Rt) {
+         if (!Rt) return this.release(), tt.wasPressed(pt);
+         if (null !== this.zoomBodies) return tt.isHeld(pt) || this.endZoom(), !1;
+         const At = this.gesture.update(tt.wasPressed(pt), tt.isHeld(pt), ht, Lt);
+         return "hold" === At && tt.isHeld(pt) && (this.zoomBodies = this.bodies(), this.zoomBodies.zoom(!0)), "tap" === At
```

#### 16. `bundles/bloxd.io/chunks/js/298.js` (Changed code · before: `L2423-L2425` → after: `L313-L314`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89R313) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89) · [After (L313-L314)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/298.js#L313-L314) · [Before (L2423-L2425)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/298.js#L2423-L2425)

```diff
-       static RotationAxis(ee, Qe) {
-         const je = new fe;
-         return fe.RotationAxisToRef(ee, Qe, je), je
+       release() {
+         this.gesture.release(), this.endZoom()
```

#### 17. `bundles/bloxd.io/chunks/js/298.js` (Changed code · before: `L2427-L2433` → after: `L316-L318`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89R316) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89) · [After (L316-L318)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/298.js#L316-L318) · [Before (L2427-L2433)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/298.js#L2427-L2433)

```diff
-       static RotationAxisToRef(ee, Qe, je) {
-         const le = Math.sin(-Qe),
-           Me = Math.cos(-Qe),
-           ae = 1 - Me;
-         ee = ee.normalizeToRef(Ne.Qf[0]);
-         const Re = je._m;
-         return Re[0] = ee._x * ee._x * ae + Me, Re[1] = ee._x * ee._y * ae - ee._z * le, Re[2] = ee._x * ee._z * ae + ee._y * le, Re[3] = 0, Re[4] = ee._y * ee._x * ae + ee._z * le, Re[5] = ee._y * ee._y * ae + Me, Re[6] = ee._y * ee._z * ae - ee._x * le, Re[7] = 0, Re[8] = ee._z … [truncated]
+       endZoom() {
+         var tt;
+         null === (tt = this.zoomBodies) || void 0 === tt || tt.zoom(!1), this.zoomBodies = null
```

#### 18. `bundles/bloxd.io/chunks/js/298.js` (Changed code · before: `L2435-L2443` → after: `L320-L329`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89R320) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89) · [After (L320-L329)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/298.js#L320-L329) · [Before (L2435-L2443)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/298.js#L2435-L2443)

```diff
-       static RotationAlignToRef(ee, Qe, je) {
-         let Me = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
-         const ae = ie.Dot(Qe, ee),
-           Re = je._m;
-         if (ae < -1 + le.c) Re[0] = -1, Re[1] = 0, Re[2] = 0, Re[3] = 0, Re[4] = 0, Re[5] = Me ? 1 : -1, Re[6] = 0, Re[7] = 0, Re[8] = 0, Re[9] = 0, Re[10] = Me ? -1 : 1, Re[11] = 0;
-         else {
-           const je = ie.Cross(Qe, ee),
-             le = 1 / (1 + ae);
-           Re[0] = je._x * je._x * le + ae, Re[1] = je._y * je._x * le - je._z, Re[2] = je._z * je._x * le + je._y, Re[3] = 0, Re[4] = je._x * je._y * le + je._z, Re[5] = je._y * je._y * le + ae, Re[6] = je._z * je._y * le - je._x, Re[7] = 0, Re[8] = je._x * je._z * le - je._y, Re … [truncated]
+     }
+     var Ht = ht(11270),
+       Vt = ht(11327);
+     const ct = () => Ht.b[(0, Tt.i)().tapHoldTime].wheelMs,
+       zt = () => ((0, kt.b)(), (0, Vt.d)("controllerMenuKey")),
+       Et = (tt, pt, ht) => new jt((ht => {
+         const Lt = tt.bodies();
+         return {
+           bodies: Lt,
+           press: pt(Lt, ht)
```

#### 19. `bundles/bloxd.io/chunks/js/298.js` (Changed code · before: `L2445-L2591` → after: `L331-L363`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89R331) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89) · [After (L331-L363)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/298.js#L331-L363) · [Before (L2445-L2591)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/298.js#L2445-L2591)

```diff
-         return Re[12] = 0, Re[13] = 0, Re[14] = 0, Re[15] = 1, je.markAsUpdated(), je
-       }
-       static RotationYawPitchRoll(ee, Qe, je) {
-         const le = new fe;
-         return fe.RotationYawPitchRollToRef(ee, Qe, je, le), le
-       }
-       static RotationYawPitchRollToRef(ee, Qe, je, le) {
-         return we.RotationYawPitchRollToRef(ee, Qe, je, Ne.Quaternion[0]), Ne.Quaternion[0].toRotationMatrix(le), le
-       }
-       static Scaling(ee, Qe, je) {
-         const le = new fe;
-         return fe.ScalingToRef(ee, Qe, je, le), le
-       }
-       static ScalingToRef(ee, Qe, je, le) {
-         return fe.FromValuesToRef(ee, 0, 0, 0, 0, Qe, 0, 0, 0, 0, je, 0, 0, 0, 0, 1, le), le._updateIdentityStatus(1 === ee && 1 === Qe && 1 === je), le
-       }
- ... (131 more removed lines; see GitHub link above)
+       }), (tt => {
+         let {
+           bodies: pt,
+           press: Lt
+         } = tt;
+         ht(pt, Lt)
+       })),
+       St = {
+         running: !1,
+         latchedAtMs: -1 / 0
+       },
+       Jt = tt => {
+         const pt = {
+           x: 0,
+           y: 0,
+           magnitude: 0,
+ ... (17 more added lines; see GitHub link above)
```

#### 20. `bundles/bloxd.io/chunks/js/298.js` (Changed code · before: `L2593-L2704` → after: `L365-L513`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89R365) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89) · [After (L365-L513)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/298.js#L365-L513) · [Before (L2593-L2704)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/298.js#L2593-L2704)

```diff
-           ne = 2 * je / ee,
-           Ye = 2 * je / Qe,
-           re = (le + je) / (le - je),
-           oe = -2 * le * je / (le - je),
-           Ke = Math.tan(ae);
-         return fe.FromValuesToRef(ne, 0, 0, 0, 0, Ye, 0, Ke, 0, 0, re, 1, 0, 0, oe, 0, Re), Me && Re.multiplyToRef(me, Re), Re._updateIdentityStatus(!1), Re
-       }
-       static PerspectiveFovLH(ee, Qe, je, le, Me) {
-         let ae = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : 0,
-           Re = arguments.length > 6 && void 0 !== arguments[6] && arguments[6];
-         const ne = new fe;
-         return fe.PerspectiveFovLHToRef(ee, Qe, je, le, ne, !0, Me, ae, Re), ne
-       }
-       static PerspectiveFovLHToRef(ee, Qe, je, le, Me) {
-         let ae = !(arguments.length > 5 && void 0 !== arguments[5]) || arguments[5],
-           Re = arguments.length > 6 ? arguments[6] : void 0,
- ... (96 more removed lines; see GitHub link above)
+           Jt = tt.look,
+           tp = new Mt.e,
+           pp = new Mt.e,
+           hp = Xt(tt),
+           Lp = Rt.m.subscribe(It.o, (pt => {
+             hp.pressPicked(tt.bodies(), pt)
+           })),
+           Rp = Et(tt, ((tt, pt) => tt.primaryFireDown(!pt)), ((tt, pt) => {
+             tt.primaryFireUp(pt)
+           })),
+           Ap = Et(tt, (tt => tt.altFireDown()), ((tt, pt) => {
+             tt.altFireUp(pt)
+           }));
+         let bp = !1,
+           Up = -1 / 0,
+           Gp = !1,
+ ... (133 more added lines; see GitHub link above)
```

#### 21. `bundles/bloxd.io/chunks/js/298.js` (Changed code · before: `L2706-L2708` → after: `L515-L546`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89R515) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89) · [After (L515-L546)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/298.js#L515-L546) · [Before (L2706-L2708)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/298.js#L2706-L2708)

```diff
-       static Reflection(ee) {
-         const Qe = new fe;
-         return fe.ReflectionToRef(ee, Qe), Qe
+   },
+   45415: (tt, pt, ht) => {
+     ht.d(pt, {
+       e: () => rt,
+       h: () => Kt,
+       k: () => Ot
+     });
+     var Lt = ht(1516),
+       Rt = ht(6026),
+       At = ht(11412),
+       bt = ht(41063),
+       Ut = ht(2141),
+       Gt = ht(1413),
+       et = ht(10826),
+       kt = ht(11316),
+       mt = ht(11428);
+ ... (16 more added lines; see GitHub link above)
```

#### 22. `bundles/bloxd.io/chunks/js/298.js` (Changed code · before: `L2710-L2718` → after: `L548-L563`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89R548) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89) · [After (L548-L563)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/298.js#L548-L563) · [Before (L2710-L2718)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/298.js#L2710-L2718)

```diff
-       static ReflectionToRef(ee, Qe) {
-         ee.normalize();
-         const je = ee.normal.x,
-           le = ee.normal.y,
-           Me = ee.normal.z,
-           ae = -2 * je,
-           Re = -2 * le,
-           ne = -2 * Me;
-         return fe.FromValuesToRef(ae * je + 1, Re * je, ne * je, 0, ae * le, Re * le + 1, ne * le, 0, ae * Me, Re * Me, ne * Me + 1, 0, ae * ee.d, Re * ee.d, ne * ee.d, 1, Qe), Qe
+   },
+   45406: (tt, pt, ht) => {
+     ht.d(pt, {
+       b: () => Rt,
+       e: () => Gt,
+       g: () => Ut,
+       i: () => kt,
+       k: () => bt,
+       o: () => At,
+       r: () => et,
+       t: () => mt
+     });
+     var Lt = ht(10775);
+     class Rt {
+       constructor() {
+         this.fullTiltSinceMs = null
```

#### 23. `bundles/bloxd.io/chunks/js/298.js` (Changed code · before: `L2720-L2721` → after: `L565-L571`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89R565) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89) · [After (L565-L571)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/298.js#L565-L571) · [Before (L2720-L2721)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/298.js#L2720-L2721)

```diff
-       static FromXYZAxesToRef(ee, Qe, je, le) {
-         return fe.FromValuesToRef(ee._x, ee._y, ee._z, 0, Qe._x, Qe._y, Qe._z, 0, je._x, je._y, je._z, 0, 0, 0, 0, 1, le), le
+       update(tt, pt, ht) {
+         const Rt = (0, Lt.l)(tt, pt.lookDeadzone);
+         if (Math.hypot(Rt.x, Rt.y) < .9 || Math.abs(Rt.x) < Math.abs(Rt.y)) return this.fullTiltSinceMs = null, 1;
+         null === this.fullTiltSinceMs && (this.fullTiltSinceMs = ht);
+         const At = (bt = pt.lookSensitivityX, Math.min(1, 100 / bt));
+         var bt;
+         return 1 + (1.6 - 1) * Math.max(0, Math.min(1, (ht - this.fullTiltSinceMs - 250 * At) / (200 * At)))
```

#### 24. `bundles/bloxd.io/chunks/js/298.js` (Changed code · before: `L2723-L2733` → after: `L573-L574`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89R573) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89) · [After (L573-L574)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/298.js#L573-L574) · [Before (L2723-L2733)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/298.js#L2723-L2733)

```diff
-       static FromQuaternionToRef(ee, Qe) {
-         const je = ee._x * ee._x,
-           le = ee._y * ee._y,
-           Me = ee._z * ee._z,
-           ae = ee._x * ee._y,
-           Re = ee._z * ee._w,
-           ne = ee._z * ee._x,
-           Ye = ee._y * ee._w,
-           re = ee._y * ee._z,
-           oe = ee._x * ee._w;
-         return Qe._m[0] = 1 - 2 * (le + Me), Qe._m[1] = 2 * (ae + Re), Qe._m[2] = 2 * (ne - Ye), Qe._m[3] = 0, Qe._m[4] = 2 * (ae - Re), Qe._m[5] = 1 - 2 * (Me + je), Qe._m[6] = 2 * (re + oe), Qe._m[7] = 0, Qe._m[8] = 2 * (ne + Ye), Qe._m[9] = 2 * (re - oe), Qe._m[10] = 1 - 2 * ( … [truncated]
+       reset() {
+         this.fullTiltSinceMs = null
```

#### 25. `bundles/bloxd.io/chunks/js/298.js` (Changed code · before: `L2736-L2764` → after: `L577-L603`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89R577) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89) · [After (L577-L603)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/298.js#L577-L603) · [Before (L2736-L2764)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/298.js#L2736-L2764)

```diff
-     fe._IdentityReadOnly = fe.Identity();
-     class Ne {}
-     Ne.Qf = (0, Me.e)(11, ie.Zero), Ne.Matrix = (0, Me.e)(2, fe.Identity), Ne.Quaternion = (0, Me.e)(3, we.Zero);
-     class Pe {}
-     Pe.Vector2 = (0, Me.e)(3, Ke.Zero), Pe.Qf = (0, Me.e)(13, ie.Zero), Pe.Vector4 = (0, Me.e)(3, Ae.Zero), Pe.Quaternion = (0, Me.e)(3, we.Zero), Pe.Matrix = (0, Me.e)(8, fe.Identity);
-     const me = fe.FromValues(1, 0, 0, 0, 0, 1, 0, 0, 0, 0, .5, 0, 0, 0, .5, 1);
-     let pe = !1;
- 
-     function ce() {
-       pe || (pe = !0, Object.defineProperties(Ke.prototype, {
-         dimension: {
-           value: [2]
-         },
-         rank: {
-           value: 1
-         }
- ... (13 more removed lines; see GitHub link above)
+     const At = (tt, pt, ht, Rt, At) => {
+         let bt = 1;
+         return "boost" === ht.lookCurve ? bt = tt.update(pt, ht, At) : tt.reset(),
+           function(tt, pt) {
+             let {
+               yawBoost: ht = 1,
+               aiming: Rt = !1
+             } = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
+             const At = (0, Lt.h)((0, Lt.l)(tt, pt.lookDeadzone), pt.lookCurve),
+               bt = 220 * Math.PI / 180,
+               Ut = Rt ? pt.aimLookSensitivity / 100 : 1,
+               Gt = pt.lookSensitivityX / 100 * Ut,
+               et = pt.lookSensitivityY / 100 * Ut;
+             return {
+               yawRadPerSec: At.x * bt * Gt * ht * (pt.invertLookX ? -1 : 1),
+               pitchRadPerSec: At.y * bt * .7 * et * (pt.invertLookY ? -1 : 1)
+ ... (11 more added lines; see GitHub link above)
```

#### 26. `bundles/bloxd.io/chunks/js/298.js` (Changed code · before: `L2766-L2771` → after: `L605-L621`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89R605) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89) · [After (L605-L621)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/298.js#L605-L621) · [Before (L2766-L2771)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/298.js#L2766-L2771)

```diff
-       }), Object.defineProperties(we.prototype, {
-         dimension: {
-           value: [4]
-         },
-         rank: {
-           value: 1
+       },
+       Ut = (tt, pt) => pt ? {
+         move: tt.rightStick,
+         look: tt.leftStick
+       } : {
+         move: tt.leftStick,
+         look: tt.rightStick
+       },
+       Gt = (tt, pt) => {
+         const ht = (0, Lt.l)(tt, pt),
+           Rt = Math.min(1, Math.hypot(ht.x, ht.y));
+         return {
+           magnitude: Rt,
+           speed: Math.min(1, Rt / .8),
+           headingOffset: 0 === Rt ? 0 : Math.atan2(ht.x, -ht.y),
+           x: ht.x,
+ ... (1 more added lines; see GitHub link above)
```

#### 27. `bundles/bloxd.io/chunks/js/298.js` (Changed code · before: `L2773-L2778` → after: `L623-L648`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89R623) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89) · [After (L623-L648)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/298.js#L623-L648) · [Before (L2773-L2778)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/298.js#L2773-L2778)

```diff
-       }), Object.defineProperties(fe.prototype, {
-         dimension: {
-           value: [4, 4]
-         },
-         rank: {
-           value: 2
+       },
+       et = (tt, pt) => {
+         let {
+           sprintPressed: ht,
+           magnitude: Lt,
+           autoSprint: Rt,
+           nowMs: At
+         } = pt;
+         const bt = ht ? At : tt.latchedAtMs,
+           Ut = (tt => {
+             let {
+               running: pt,
+               magnitude: ht,
+               sprintPressed: Lt,
+               autoSprint: Rt
+             } = tt;
+ ... (10 more added lines; see GitHub link above)
```

#### 28. `bundles/bloxd.io/chunks/js/298.js` (Changed code · before: `L2780-L2781` → after: `L650-L658`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89R650) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89) · [After (L650-L658)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/298.js#L650-L658) · [Before (L2780-L2781)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/298.js#L2780-L2781)

```diff
-       }), (0, re.e)("BABYLON.Vector2", Ke), (0, re.e)("BABYLON.Vector3", ie), (0, re.e)("BABYLON.Vector4", Ae), (0, re.e)("BABYLON.Matrix", fe))
-     }
+       },
+       kt = (tt, pt, ht) => ht && tt.gyroAiming && "button" === tt.gyroActivation && tt.gyroButton !== pt ? tt.gyroButton : null,
+       mt = (tt, pt) => pt ? {
+         ...tt,
+         isHeld: ht => ht !== pt && tt.isHeld(ht),
+         wasPressed: ht => ht !== pt && tt.wasPressed(ht),
+         wasReleased: ht => ht !== pt && tt.wasReleased(ht),
+         value: ht => ht === pt ? 0 : tt.value(ht)
+       } : tt
```

#### 29. `bundles/bloxd.io/chunks/js/298.js` (Changed code · before: `L2783` → after: `L660`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89R660) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89) · [After (L660)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/298.js#L660) · [Before (L2783)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/298.js#L2783)

```diff
-   40942: (ee, Qe, je) => {
+   45423: (tt, pt, ht) => {
```

#### 30. `bundles/bloxd.io/chunks/js/298.js` (Changed code · before: `L2785` → after: `L662-L663`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89R662) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89) · [After (L662-L663)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/298.js#L662-L663) · [Before (L2785)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/298.js#L2785)

```diff
-       e: () => Re
+       d: () => Rt,
+       h: () => Lt
```

#### 31. `bundles/bloxd.io/chunks/js/298.js` (Changed code · before: `L2787-L2801` → after: `L665-L688`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89R665) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89) · [After (L665-L688)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/298.js#L665-L688) · [Before (L2787-L2801)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/298.js#L2787-L2801)

```diff
-     const le = "undefined" !== typeof WeakRef;
-     class Me {
-       constructor(ee) {
-         let Qe = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
-           je = arguments.length > 2 ? arguments[2] : void 0,
-           le = arguments.length > 3 ? arguments[3] : void 0;
-         this.initialize(ee, Qe, je, le)
-       }
-       initialize(ee) {
-         let Qe = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
-           je = arguments.length > 2 ? arguments[2] : void 0,
-           le = arguments.length > 3 ? arguments[3] : void 0;
-         return this.mask = ee, this.skipNextObservers = Qe, this.target = je, this.currentTarget = le, this
-       }
-     }
+     const Lt = tt => {
+       let {
+         mode: pt,
+         sneakHeld: ht,
+         sneakPressed: Lt,
+         sneakTogglePressed: Rt,
+         descending: At,
+         canCrouch: bt,
+         toggled: Ut
+       } = tt;
+       return bt ? At ? {
+         crouchHeld: ht,
+         toggled: !1
+       } : "hold" === pt ? {
+         crouchHeld: ht,
+         toggled: Rt ? !Ut : Ut
+ ... (8 more added lines; see GitHub link above)
```

#### 32. `bundles/bloxd.io/chunks/js/298.js` (Changed code · before: `L2803-L2809` → after: `L690-L703`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89R690) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89) · [After (L690-L703)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/298.js#L690-L703) · [Before (L2803-L2809)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/298.js#L2803-L2809)

```diff
-       constructor(ee, Qe) {
-         let je = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
-         this.callback = ee, this.mask = Qe, this.scope = je, this._willBeUnregistered = !1, this.unregisterOnNextCall = !1, this._remove = null
-       }
-       remove() {
-         let ee = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
-         this._remove && this._remove(ee)
+       constructor() {
+         this.regainPending = !1, this.regainedAtMs = -1 / 0, this.graceEndsMs = -1 / 0, this.ignoringHeld = !1
+       }
+       lostToPadScreen() {
+         this.regainPending = !0
+       }
+       filter(tt, pt) {
+         this.regainPending && (this.regainPending = !1, this.regainedAtMs = pt, this.graceEndsMs = pt + 500);
+         const ht = pt < this.graceEndsMs;
+         return ht && (tt.sneakPressed || tt.sneakTogglePressed) && (this.graceEndsMs = Math.min(this.regainedAtMs + 1e3, Math.max(this.graceEndsMs, pt + 300))), tt.sneakHeld ? ht && tt.sneakPressed && (this.ignoringHeld = !0) : this.ignoringHeld = !1, {
+           sneakHeld: tt.sneakHeld && !this.ignoringHeld,
+           sneakPressed: tt.sneakPressed && !this.ignoringHeld,
+           sneakTogglePressed: tt.sneakTogglePressed && !ht
+         }
```

#### 33. `bundles/bloxd.io/chunks/js/298.js` (Changed code · before: `L2812-L2855` → after: `L706-L736`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89R706) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89) · [After (L706-L736)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/298.js#L706-L736) · [Before (L2812-L2855)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/298.js#L2812-L2855)

```diff
-     class Re {
-       static FromPromise(ee, Qe) {
-         const je = new Re;
-         return ee.then((ee => {
-           je.notifyObservers(ee)
-         })).catch((ee => {
-           if (!Qe) throw ee;
-           Qe.notifyObservers(ee)
-         })), je
-       }
-       get observers() {
-         return this._observers
-       }
-       constructor(ee) {
-         let Qe = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
-         this.notifyIfTriggered = Qe, this._observers = new Array, this._numObserversMarkedAsDeleted = 0, this._hasNotified = !1, this._eventState = new Me(0), ee && (this._onObserverAdded = ee)
- ... (28 more removed lines; see GitHub link above)
+   },
+   45391: (tt, pt, ht) => {
+     ht(11483)
+   },
+   45398: (tt, pt, ht) => {
+     ht.d(pt, {
+       c: () => ot
+     });
+     var Lt = ht(26),
+       Rt = ht(11412),
+       At = ht(11415),
+       bt = ht(10799),
+       Ut = ht(10817),
+       Gt = ht(10804),
+       et = ht(45406),
+       kt = ht(45415),
+ ... (15 more added lines; see GitHub link above)
```

#### 34. `bundles/bloxd.io/chunks/js/298.js` (Changed code · before: `L2857-L2900` → after: `L738-L761`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89R738) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89) · [After (L738-L761)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/298.js#L738-L761) · [Before (L2857-L2900)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/298.js#L2857-L2900)

```diff
-         return !1
-       }
-       _deferUnregister(ee) {
-         ee._willBeUnregistered || (this._numObserversMarkedAsDeleted++, ee.unregisterOnNextCall = !1, ee._willBeUnregistered = !0, setTimeout((() => {
-           this._remove(ee)
-         }), 0))
-       }
-       _remove(ee) {
-         let Qe = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
-         if (!ee) return !1;
-         const je = this._observers.indexOf(ee);
-         return -1 !== je && (Qe && this._numObserversMarkedAsDeleted--, this._observers.splice(je, 1), !0)
-       }
-       makeObserverTopPriority(ee) {
-         this._remove(ee, !1), this._observers.unshift(ee)
-       }
- ... (28 more removed lines; see GitHub link above)
+       }, {
+         isOpen: Ot.d,
+         openButton: () => (0, bt.e)("chat"),
+         aim: tt => {
+           Lt.m.bm(Ot.h, tt)
+         },
+         commit: tt => {
+           Lt.m.bm(Ot.n, tt)
+         },
+         close: () => {
+           Lt.m.bm(Ot.j)
+         },
+         keptOpenBy: [kt.e]
+       }, {
+         isOpen: rt.s,
+         openButton: () => (0, bt.e)("actionButton"),
+ ... (8 more added lines; see GitHub link above)
```

#### 35. `bundles/bloxd.io/chunks/js/298.js` (Changed code · before: `L2902-L2915` → after: `L763-L800`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89R763) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89) · [After (L763-L800)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/298.js#L763-L800) · [Before (L2902-L2915)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/298.js#L2902-L2915)

```diff
-         this._onObserverAdded = null, this._numObserversMarkedAsDeleted = 0, this.cleanLastNotifiedState()
-       }
-       cleanLastNotifiedState() {
-         this._hasNotified = !1, this._lastNotifiedValue = void 0
-       }
-       clone() {
-         const ee = new Re;
-         return ee._observers = this._observers.slice(0), ee
-       }
-       hasSpecificMask() {
-         let ee = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : -1;
-         for (const Qe of this._observers)
-           if (Qe.mask & ee || Qe.mask === ee) return !0;
-         return !1
+       }],
+       Kt = () => {
+         var tt;
+         return null !== (tt = ft.find((tt => tt.isOpen()))) && void 0 !== tt ? tt : null
+       },
+       it = tt => (0, bt.G)(tt.openButton()),
+       qt = (tt, pt) => !(0, Tt.P)(tt.frame.values, pt),
+       ot = () => {
+         let tt = null,
+           pt = !1,
+           ht = !1;
+         return Ut.d.register({
+           name: "wheel",
+           isActive: () => null !== Kt(),
+           peek: () => {
+             const tt = Kt();
+ ... (22 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/299.js` (pj3onf.6e808522 → 8wx45.6e265ffb)

- **File**: `bundles/bloxd.io/chunks/js/299.js` (3 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8)

#### 1. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L4` → after: `L4-L75`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L4-L75)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/299.js#L4-L75) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/299.js#L4)

```diff
-   41046: (ee, Qe, je) => {
+   44644: (tt, pt, ht) => {
+     ht.r(pt), ht.d(pt, {
+       getBlockFaces: () => Tt,
+       getIngameIconUrl: () => ft,
+       getItemIconUrl: () => rt,
+       getItemTextureUrl: () => Ot,
+       getParticleTextureUrl: () => Kt
+     });
+     var Lt = ht(6360),
+       Rt = ht(41157),
+       At = ht(11923),
+       bt = ht(5546);
+     const Ut = new Set,
+       Gt = new Set;
+     let et = null;
+ 
+ ... (56 more added lines; see GitHub link above)
```

#### 2. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L6-L9` → after: `L77`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R77) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L77)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/299.js#L77) · [Before (L6-L9)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/299.js#L6-L9)

```diff
-       d: () => Ke,
-       h: () => ie,
-       j: () => fe,
-       m: () => Ae
+       c: () => Lt
```

#### 3. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L11-L36` → after: `L79-L235`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R79) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L79-L235)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/299.js#L79-L235) · [Before (L11-L36)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/299.js#L11-L36)

```diff
-     var le = je(40924),
-       Me = je(40920),
-       ae = je(40951),
-       Re = je(40959);
- 
-     function ne(ee) {
-       return Math.pow(ee, Me.g)
-     }
- 
-     function Ye(ee) {
-       return ee <= .04045 ? .0773993808 * ee : Math.pow(.947867299 * (ee + .055), 2.4)
-     }
- 
-     function re(ee) {
-       return Math.pow(ee, Me.f)
-     }
- ... (10 more removed lines; see GitHub link above)
+     const Lt = {
+       "skyblock:forged:astral-astral-astral": {
+         name: "Heart of the Cosmos",
+         lore: "Three shards of the night sky, forged as one. The stars answer whoever holds it.",
+         damageMultiplier: 1.8,
+         cooldownMultiplier: .8,
+         ability: "starfall"
+       },
+       "skyblock:forged:astral-moonstone-sanguine": {
+         name: "Eclipse Edge",
+         lore: "Moonlight over starlight over blood: the sky goes dark wherever it is drawn.",
+         damageMultiplier: 1.7,
+         cooldownMultiplier: .81,
+         ability: "eclipseField"
+       },
+       "skyblock:forged:astral-diamond-moonstone": {
+ ... (141 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/300.js` (pj3onf.6e808522 → 8wx45.6e265ffb)

- **File**: `bundles/bloxd.io/chunks/js/300.js` (4 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008)

#### 1. `bundles/bloxd.io/chunks/js/300.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/300.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/300.js#L4)

```diff
-   40933: (ee, Qe, je) => {
+   41232: (tt, pt, ht) => {
```

#### 2. `bundles/bloxd.io/chunks/js/300.js` (Changed code · before: `L6-L70` → after: `L6-L161`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008) · [After (L6-L161)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/300.js#L6-L161) · [Before (L6-L70)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/300.js#L6-L70)

```diff
-       b: () => Me
-     });
-     var le = je(40942);
-     class Me {
-       static get LastCreatedEngine() {
-         return 0 === this.Instances.length ? null : this.Instances[this.Instances.length - 1]
-       }
-       static get LastCreatedScene() {
-         return this._LastCreatedScene
-       }
-     }
-     Me.Instances = [], Me.OnEnginesDisposedObservable = new le.e, Me._LastCreatedScene = null, Me.UseFallbackTexture = !0, Me.FallbackTexture = ""
-   },
-   42664: (ee, Qe, je) => {
-     je.d(Qe, {
-       c: () => ae
- ... (49 more removed lines; see GitHub link above)
+       d: () => At,
+       e: () => Lt,
+       i: () => Rt
+     });
+     const Lt = 1 / 2.2,
+       Rt = 2.2;
+     Math.sqrt(5);
+     let At = .001
+   },
+   41267: (tt, pt, ht) => {
+     function Lt(tt) {
+       return parseInt(tt.toString().replace(/\W/g, ""))
+     }
+ 
+     function Rt(tt, pt) {
+       let ht = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1401298e-51;
+ ... (140 more added lines; see GitHub link above)
```

#### 3. `bundles/bloxd.io/chunks/js/300.js` (Changed code · before: `L73-L280` → after: `L164`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008R164) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008) · [After (L164)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/300.js#L164) · [Before (L73-L280)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/300.js#L73-L280)

```diff
-   42668: (ee, Qe, je) => {
-     je.d(Qe, {
-       d: () => le
-     });
-     class le {
-       static _CheckLimit(ee, Qe) {
-         let je = le._LogLimitOutputs[ee];
-         return je ? je.current++ : (je = {
-           limit: Qe,
-           current: 1
-         }, le._LogLimitOutputs[ee] = je), je.current <= je.limit
-       }
-       static _GenerateLimitMessage(ee) {
-         let Qe = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
-         const je = le._LogLimitOutputs[ee];
-         if (!je || !le.MessageLimitReached) return;
- ... (192 more removed lines; see GitHub link above)
+   41223: (tt, pt, ht) => {
```

#### 4. `bundles/bloxd.io/chunks/js/300.js` (Changed code · before: `L282-L290` → after: `L166-L186`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008R166) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008) · [After (L166-L186)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/300.js#L166-L186) · [Before (L282-L290)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/300.js#L282-L290)

```diff
-       AsyncLoop: () => le.c,
-       RegisterTools: () => le.d,
-       Tools: () => le.f,
-       className: () => le.g
-     });
-     var le = je(44522);
-     (0, le.d)()
-   },
-   40959: (ee, Qe, je) => {
+       Matrix: () => Lt.c,
+       Quaternion: () => Lt.g,
+       RegisterMathVector: () => Lt.k,
+       TmpVectors: () => Lt.n,
+       Vector2: () => Lt.p,
+       ar: () => Lt.s,
+       Vector4: () => Lt.w
+     });
+     var Lt = ht(41225);
+     (0, Lt.k)()
+   },
+   41239: (tt, pt, ht) => {
+     function Lt(tt, pt) {
+       const ht = [];
+       for (let Lt = 0; Lt < tt; ++Lt) ht.push(pt());
+       return ht
+ ... (5 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/301.js` (pj3onf.6e808522 → 8wx45.6e265ffb)

- **File**: `bundles/bloxd.io/chunks/js/301.js` (44 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad)

#### 1. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L2` → after: `L3`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR3) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L3)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/301.js#L3) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/301.js#L2)

```diff
- export const ids = [301];
+ export const ids = [301, 307];
```

#### 2. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L4-L8` → after: `L5-L25`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR5) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L5-L25)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/301.js#L5-L25) · [Before (L4-L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/301.js#L4-L8)

```diff
-   40985: (ee, Qe, je) => {
-     je.d(Qe, {
-       c: () => ne,
-       e: () => Re,
-       g: () => Me
+   42504: tt => {
+     tt.exports = function(tt) {
+       return null != tt && null != tt.constructor && "function" === typeof tt.constructor.isBuffer && tt.constructor.isBuffer(tt)
+     }
+   },
+   42483: (tt, pt, ht) => {
+     var Lt = ht(42492),
+       Rt = ht(42500),
+       At = ht(42504);
+     ht.g.__TYPEDARRAY_POOL || (ht.g.__TYPEDARRAY_POOL = {
+       UINT8: Rt([32, 0]),
+       UINT16: Rt([32, 0]),
+       UINT32: Rt([32, 0]),
+       INT8: Rt([32, 0]),
+       INT16: Rt([32, 0]),
+       INT32: Rt([32, 0]),
+ ... (5 more added lines; see GitHub link above)
```

#### 3. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L10-L25` → after: `L27-L37`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR27) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L27-L37)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/301.js#L27-L37) · [Before (L10-L25)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/301.js#L10-L25)

```diff
-     const le = 1024,
-       Me = 16,
-       ae = 36e4;
-     class Re {
-       constructor(ee) {
-         this.boneCount = ee, this.rotation = void 0, this.position = void 0, this.scale = void 0, this.touched = void 0, this.rotation = new Float64Array(3 * ee), this.position = new Float64Array(3 * ee), this.scale = new Float64Array(3 * ee).fill(1), this.touched = new Uint8Arra … [truncated]
-       }
-       clampToLimits() {
-         for (let ee = 0; ee < this.boneCount; ee++)
-           if (0 !== this.touched[ee])
-             for (let Qe = 3 * ee; Qe < 3 * ee + 3; Qe++) {
-               const ee = this.rotation[Qe],
-                 je = this.position[Qe],
-                 Re = this.scale[Qe];
-               ee >= -36e4 && ee <= ae || (this.rotation[Qe] = Ye(ee, ae)), je >= -1024 && je <= le || (this.position[Qe] = Ye(je, le)), Re >= -Me && Re <= Me || (this.scale[Qe] = Ye(Re, Me, 1))
-             }
+     var bt = "undefined" !== typeof Uint8ClampedArray,
+       Ut = ht.g.__TYPEDARRAY_POOL;
+     Ut.UINT8C || (Ut.UINT8C = Rt([32, 0])), Ut.BUFFER || (Ut.BUFFER = Rt([32, 0]));
+     var Gt = Ut.DATA,
+       et = Ut.BUFFER;
+ 
+     function kt(tt) {
+       if (tt) {
+         var pt = tt.length || tt.byteLength,
+           ht = Lt.log2(pt);
+         Gt[ht].push(tt)
```

#### 4. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L27-L32` → after: `L39-L128`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR39) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L39-L128)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/301.js#L39-L128) · [Before (L27-L32)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/301.js#L27-L32)

```diff
-       reset() {
-         for (let ee = 0; ee < this.boneCount; ee++)
-           if (0 !== this.touched[ee]) {
-             this.touched[ee] = 0;
-             for (let Qe = 3 * ee; Qe < 3 * ee + 3; Qe++) this.rotation[Qe] = 0, this.position[Qe] = 0, this.scale[Qe] = 1
-           }
+     }
+ 
+     function mt(tt) {
+       tt = Lt.nextPow2(tt);
+       var pt = Lt.log2(tt),
+         ht = Gt[pt];
+       return ht.length > 0 ? ht.pop() : new ArrayBuffer(tt)
+     }
+ 
+     function Tt(tt) {
+       return new Uint8Array(mt(tt), 0, tt)
+     }
+ 
+     function Ot(tt) {
+       return new Uint16Array(mt(2 * tt), 0, tt)
+     }
+ ... (74 more added lines; see GitHub link above)
```

#### 5. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L35-L54` → after: `L134-L220`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR134) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L134-L220)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/301.js#L134-L220) · [Before (L35-L54)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/301.js#L35-L54)

```diff
-     class ne {
-       constructor(ee) {
-         this.rotation = void 0, this.position = void 0, this.scaleDelta = void 0, this.boneWeight = void 0, this.touched = void 0, this.overrides = void 0, this.touchedBones = void 0, this.touchedCount = 0, this.rotation = new Float64Array(3 * ee), this.position = new Float64Arra … [truncated]
-       }
-       touch(ee, Qe, je) {
-         0 === this.touched[ee] && (this.touched[ee] = 1, this.touchedBones[this.touchedCount++] = ee), this.boneWeight[ee] += Qe, je && (this.overrides[ee] = 1)
-       }
-       applyTo(ee, Qe, je) {
-         let le = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
-         for (let Me = 0; Me < this.touchedCount; Me++) {
-           const ae = this.touchedBones[Me],
-             Re = this.boneWeight[ae];
-           if (je || 1 === this.overrides[ae]) {
-             const je = Qe * Math.min(1, Re);
-             for (let Qe = 3 * ae; Qe < 3 * ae + 3; Qe++) ee.rotation[Qe] += (this.rotation[Qe] / Re - ee.rotation[Qe]) * je, ee.position[Qe] += (this.position[Qe] / Re - ee.position[Qe]) * je, ee.scale[Qe] += (1 + this.scaleDelta[Qe] / Re - ee.scale[Qe]) * je
-           } else {
- ... (4 more removed lines; see GitHub link above)
+   },
+   42492: (tt, pt) => {
+     function ht(tt) {
+       var pt = 32;
+       return (tt &= -tt) && pt--, 65535 & tt && (pt -= 16), 16711935 & tt && (pt -= 8), 252645135 & tt && (pt -= 4), 858993459 & tt && (pt -= 2), 1431655765 & tt && (pt -= 1), pt
+     }
+     pt.INT_BITS = 32, pt.INT_MAX = 2147483647, pt.INT_MIN = -1 << 31, pt.sign = function(tt) {
+       return (tt > 0) - (tt < 0)
+     }, pt.abs = function(tt) {
+       var pt = tt >> 31;
+       return (tt ^ pt) - pt
+     }, pt.min = function(tt, pt) {
+       return pt ^ (tt ^ pt) & -(tt < pt)
+     }, pt.max = function(tt, pt) {
+       return tt ^ (tt ^ pt) & -(tt < pt)
+     }, pt.isPow2 = function(tt) {
+ ... (71 more added lines; see GitHub link above)
```

#### 6. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L57-L61` → after: `L223-L243`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR223) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L223-L243)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/301.js#L223-L243) · [Before (L57-L61)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/301.js#L57-L61)

```diff
-       clear() {
-         for (let ee = 0; ee < this.touchedCount; ee++) {
-           const Qe = this.touchedBones[ee];
-           this.touched[Qe] = 0, this.overrides[Qe] = 0, this.boneWeight[Qe] = 0;
-           for (let ee = 3 * Qe; ee < 3 * Qe + 3; ee++) this.rotation[ee] = 0, this.position[ee] = 0, this.scaleDelta[ee] = 0
+       return At
+     }
+ 
+     function et(tt, pt, ht, Lt) {
+       var Ut = tt.length,
+         et = pt.length;
+       if (!(Ut <= 0 || et <= 0)) {
+         var kt = tt[0].length >>> 1;
+         if (!(kt <= 0)) {
+           var mt, Tt = Rt.mallocDouble(2 * kt * Ut),
+             Ot = Rt.mallocInt32(Ut);
+           if ((Ut = Gt(tt, kt, Tt, Ot)) > 0) {
+             if (1 === kt && Lt) At.init(Ut), mt = At.sweepComplete(kt, ht, 0, Ut, Tt, Ot, 0, Ut, Tt, Ot);
+             else {
+               var rt = Rt.mallocDouble(2 * kt * et),
+                 ft = Rt.mallocInt32(et);
+ ... (5 more added lines; see GitHub link above)
```

#### 7. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L68-L69` → after: `L249`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR249) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L249)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/301.js#L249) · [Before (L68-L69)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/301.js#L68-L69)

```diff
-       let je = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
-       return Number.isNaN(ee) ? je : Math.min(Qe, Math.max(-Qe, ee))
+       Lt.push([tt, pt])
```

#### 8. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L72-L80` → after: `L252-L263`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR252) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L252-L263)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/301.js#L252-L263) · [Before (L72-L80)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/301.js#L72-L80)

```diff
-   40982: (ee, Qe, je) => {
-     je.d(Qe, {
-       b: () => Ye,
-       d: () => ne
-     });
-     var le = je(40971),
-       Me = je(450),
-       ae = je(2311),
-       Re = je(40985);
+   42525: (tt, pt) => {
+     var ht = "d",
+       Lt = "ax",
+       Rt = "fp",
+       At = "es",
+       bt = "rs",
+       Ut = "re",
+       Gt = "rb",
+       et = "bs",
+       kt = "be",
+       mt = "bb",
+       Tt = [ht, Lt, "vv", bt, Ut, Gt, "ri", et, kt, mt, "bi"];
```

#### 9. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L83-L85` → after: `L266-L270`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR266) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L266-L270)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/301.js#L266-L270) · [Before (L83-L85)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/301.js#L83-L85)

```diff
-       if ("Fe" in ee) return Fe.createAnimationScript(ee);
-       return new oe(ee).createAnimationScript()
-     }
+       var pt = "bruteForce" + (tt ? "Full" : "Partial"),
+         Lt = [],
+         bt = Tt.slice();
+       tt || bt.splice(3, 0, Rt);
+       var Ut = ["function " + pt + "(" + bt.join() + "){"];
```

#### 10. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L87-L89` → after: `L272-L287`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR272) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L272-L287)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/301.js#L272-L287) · [Before (L87-L89)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/301.js#L87-L89)

```diff
-     function Ye(ee, Qe, je, Me) {
-       const ae = ee.Fe <= 0 ? 1 : Qe + je * Math.max(0, Me) / ee.Fe;
-       return ee.ge === le.j.LoopOnLastFrame ? ae % 1 : ee.ge === le.j.NoLoop && ae >= 1 ? null : Math.min(1, ae)
+       function Gt(pt, Rt) {
+         var bt = function(tt, pt, Lt) {
+           var Rt = "bruteForce" + (tt ? "Red" : "Blue") + (pt ? "Flip" : "") + (Lt ? "Full" : ""),
+             bt = ["function ", Rt, "(", Tt.join(), "){", "var ", At, "=2*", ht, ";"],
+             Ut = "for(var i=rs,rp=es*rs;i<re;++i,rp+=es){var x0=rb[ax+rp],x1=rb[ax+rp+d],xi=ri[i];",
+             Gt = "for(var j=bs,bp=es*bs;j<be;++j,bp+=es){var y0=bb[ax+bp]," + (Lt ? "y1=bb[ax+bp+d]," : "") + "yi=bi[j];";
+           return tt ? bt.push(Ut, "Q", ":", Gt) : bt.push(Gt, "Q", ":", Ut), Lt ? bt.push("if(y1<x0||x1<y0)continue;") : pt ? bt.push("if(y0<=x0||x1<y0)continue;") : bt.push("if(y0<x0||x1<y0)continue;"), bt.push("for(var k=ax+1;k<d;++k){var r0=rb[k+rp],r1=rb[k+d+rp],b0=bb[k+bp],b … [truncated]
+             name: Rt,
+             code: bt.join("")
+           }
+         }(pt, Rt, tt);
+         Lt.push(bt.code), Ut.push("return " + bt.name + "(" + Tt.join() + ");")
+       }
+       Ut.push("if(re-rs>be-bs){"), tt ? (Gt(!0, !1), Ut.push("}else{"), Gt(!1, !1)) : (Ut.push("if(fp){"), Gt(!0, !0), Ut.push("}else{"), Gt(!0, !1), Ut.push("}}else{if(fp){"), Gt(!1, !0), Ut.push("}else{"), Gt(!1, !1), Ut.push("}")), Ut.push("}}return " + pt);
+       var et = Lt.join("") + Ut.join("");
+       return new Function(et)()
```

#### 11. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L91-L101` → after: `L289-L363`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR289) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L289-L363)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/301.js#L289-L363) · [Before (L91-L101)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/301.js#L91-L101)

```diff
-     class re {
-       createAnimationScript(ee) {
-         const {
-           Fe: Qe,
-           loop: je,
-           te: le
-         } = ee;
-         return {
-           Fe: Math.round(Qe),
-           ge: this.createLoopMode(null !== je && void 0 !== je && je),
-           te: this.createNodeSkeletonAnimationScript(null !== le && void 0 !== le ? le : null)
+     pt.partial = Ot(!1), pt.full = Ot(!0)
+   },
+   42518: (tt, pt, ht) => {
+     tt.exports = function(tt, pt, ht, At, kt, jt, lt, Xt, st) {
+       ! function(tt, pt) {
+         var ht = 8 * Rt.log2(pt + 1) * (tt + 1) | 0,
+           At = Rt.nextPow2(It * ht);
+         Yt.length < At && (Lt.free(Yt), Yt = Lt.mallocInt32(At));
+         var bt = Rt.nextPow2(Qt * ht);
+         Bt.length < bt && (Lt.free(Bt), Bt = Lt.mallocDouble(bt))
+       }(tt, At + lt);
+       var dt, Wt = 0,
+         ut = 2 * tt;
+       Dt(Wt++, 0, 0, At, 0, lt, ht ? 16 : 0, -1 / 0, 1 / 0), ht || Dt(Wt++, 0, 0, lt, 0, At, 1, -1 / 0, 1 / 0);
+       for (; Wt > 0;) {
+         var Pt = (Wt -= 1) * It,
+ ... (59 more added lines; see GitHub link above)
```

#### 12. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L104-L120` → after: `L366-L410`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR366) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L366-L410)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/301.js#L366-L410) · [Before (L104-L120)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/301.js#L104-L120)

```diff
-       createLoopMode(ee) {
-         switch (ee) {
-           case !1:
-             return le.j.NoLoop;
-           case !0:
-             return le.j.LoopOnLastFrame;
-           case "hold-on-last-frame":
-             return le.j.HoldOnLastFrame
-         }
-         throw new Error(`Invalid loop mode schema: ${ee}`)
-       }
-       createNodeSkeletonAnimationScript(ee) {
-         if (null === ee) return null;
-         const Qe = {};
-         for (const je in ee) {
-           const le = ee[je];
- ... (1 more removed lines; see GitHub link above)
+     };
+     var Lt = ht(42483),
+       Rt = ht(42492),
+       At = ht(42525),
+       bt = At.partial,
+       Ut = At.full,
+       Gt = ht(42507),
+       et = ht(42534),
+       kt = ht(42540),
+       mt = 128,
+       Tt = 1 << 22,
+       Ot = 1 << 22,
+       rt = kt("!(lo>=p0)&&!(p1>=hi)", ["p0", "p1"]),
+       ft = kt("lo===p0", ["p0"]),
+       Kt = kt("lo<p0", ["p0"]),
+       it = kt("hi<=p0", ["p0"]),
+ ... (29 more added lines; see GitHub link above)
```

#### 13. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L124-L131` → after: `L413-L433`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR413) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L413-L433)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/301.js#L413-L433) · [Before (L124-L131)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/301.js#L124-L131)

```diff
-       createNodeAnimationScript(ee) {
-         const {
-           timeline: Qe
-         } = ee, je = Qe.filter((ee => Number.isFinite(ee.timeFraction)));
-         return je.sort(((ee, Qe) => ee.timeFraction - Qe.timeFraction)), {
-           rotation: this.createTimelineFromKeyframes(je, "rotation", Ae),
-           position: this.createTimelineFromKeyframes(je, "position", fe),
-           scale: this.createTimelineFromKeyframes(je, "scale", fe, Pe)
+     }
+ 
+     function Ct(tt, pt, ht, Lt, Rt, At, bt, Ut, Gt, et) {
+       var kt = 2 * tt,
+         mt = Ut * kt,
+         Tt = Gt[mt + pt];
+       tt: for (var Ot = Lt, rt = Lt * kt; Ot < Rt; ++Ot, rt += kt) {
+         var ft = bt[Ot];
+         if (ft !== et) {
+           var Kt = At[rt + pt],
+             it = At[rt + pt + tt];
+           if (!(Tt < Kt || it < Tt)) {
+             for (var qt = pt + 1; qt < tt; ++qt) {
+               Kt = At[rt + qt], it = At[rt + qt + tt];
+               var ot = Gt[mt + qt],
+                 It = Gt[mt + qt + tt];
+ ... (5 more added lines; see GitHub link above)
```

#### 14. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L134-L142` → after: `L436-L450`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR436) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L436-L450)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/301.js#L436-L450) · [Before (L134-L142)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/301.js#L134-L142)

```diff
-       createTimelineFromKeyframes(ee, Qe, je) {
-         let le = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : ee => ee;
-         const Me = [];
-         for (const re of ee) {
-           const ee = re[Qe];
-           if (ee) {
-             const Qe = this.createAnimationFrameWithoutPrecomputes(re.timeFraction, ee, le);
-             Ke(Qe) && Me.push(Qe)
-           }
+     }
+   },
+   42534: (tt, pt, ht) => {
+     tt.exports = function(tt, pt, ht, bt, Ut, Gt) {
+       if (bt <= ht + 1) return ht;
+       var et = ht,
+         kt = bt,
+         mt = bt + ht >>> 1,
+         Tt = 2 * tt,
+         Ot = mt,
+         rt = Ut[Tt * mt + pt];
+       for (; et < kt;) {
+         if (kt - et < Rt) {
+           At(tt, pt, et, kt, Ut, Gt), rt = Ut[Tt * mt + pt];
+           break
```

#### 15. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L144-L154` → after: `L452-L462`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR452) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L452-L462)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/301.js#L452-L462) · [Before (L144-L154)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/301.js#L144-L154)

```diff
-         const ae = [];
-         for (let re = 0; re < Me.length; re++) {
-           var Re, ne, Ye;
-           const ee = Me[re],
-             Qe = null !== (Re = Me[re - 1]) && void 0 !== Re ? Re : ee,
-             le = null !== (ne = Me[re + 1]) && void 0 !== ne ? ne : ee,
-             oe = null !== (Ye = Me[re + 2]) && void 0 !== Ye ? Ye : le;
-           ae.push({
-             ...ee,
-             ...je(Qe.post, Qe.timeFraction, ee.post, ee.timeFraction, le.pre, le.timeFraction, oe.pre, oe.timeFraction)
-           })
+         var ft = kt - et,
+           Kt = Math.random() * ft + et | 0,
+           it = Ut[Tt * Kt + pt],
+           qt = Math.random() * ft + et | 0,
+           ot = Ut[Tt * qt + pt],
+           It = Math.random() * ft + et | 0,
+           Qt = Ut[Tt * It + pt];
+         it <= ot ? Qt >= ot ? (Ot = qt, rt = ot) : it >= Qt ? (Ot = Kt, rt = it) : (Ot = It, rt = Qt) : ot >= Qt ? (Ot = qt, rt = ot) : Qt >= it ? (Ot = Kt, rt = it) : (Ot = It, rt = Qt);
+         for (var Yt = Tt * (kt - 1), Bt = Tt * Ot, Dt = 0; Dt < Tt; ++Dt, ++Yt, ++Bt) {
+           var Mt = Ut[Yt];
+           Ut[Yt] = Ut[Bt], Ut[Bt] = Mt
```

#### 16. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L156-L170` → after: `L464-L476`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR464) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L464-L476)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/301.js#L464-L476) · [Before (L156-L170)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/301.js#L156-L170)

```diff
-         return ae
-       }
-       createAnimationFrameWithoutPrecomputes(ee, Qe, je) {
-         let le, Me, ae = null;
-         var Re;
-         if ("object" === typeof Qe && "point" in Qe) ae = null !== (Re = Qe.Le) && void 0 !== Re ? Re : null, le = Qe.point, Me = Qe.point;
-         else if ("object" === typeof Qe && "pre" in Qe) {
-           var ne;
-           ae = null !== (ne = Qe.Le) && void 0 !== ne ? ne : null, le = Qe.pre, Me = Qe.post
-         } else le = Qe, Me = Qe;
-         return {
-           timeFraction: ee,
-           Le: this.createLerpMode(ae),
-           pre: je(le),
-           post: je(Me)
+         var Ct = Gt[kt - 1];
+         Gt[kt - 1] = Gt[Ot], Gt[Ot] = Ct;
+         for (Yt = Tt * (kt - 1), Bt = Tt * (Ot = Lt(tt, pt, et, kt - 1, Ut, Gt, rt)), Dt = 0; Dt < Tt; ++Dt, ++Yt, ++Bt) {
+           Mt = Ut[Yt];
+           Ut[Yt] = Ut[Bt], Ut[Bt] = Mt
+         }
+         Ct = Gt[kt - 1];
+         if (Gt[kt - 1] = Gt[Ot], Gt[Ot] = Ct, mt < Ot) {
+           for (kt = Ot - 1; et < kt && Ut[Tt * (kt - 1) + pt] === rt;) kt -= 1;
+           kt += 1
+         } else {
+           if (!(Ot < mt)) break;
+           for (et = Ot + 1; et < kt && Ut[Tt * et + pt] === rt;) et += 1
```

#### 17. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L173-L175` → after: `L479-L493`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR479) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L479-L493)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/301.js#L479-L493) · [Before (L173-L175)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/301.js#L173-L175)

```diff
-       createLerpMode(ee) {
-         return null === ee ? le.h.Linear : re.LERP_MODE_SCHEMA_MAPPING[ee]
-       }
+       return Lt(tt, pt, ht, mt, Ut, Gt, Ut[Tt * mt + pt])
+     };
+     var Lt = ht(42540)("lo<p0", ["p0"]),
+       Rt = 8;
+ 
+     function At(tt, pt, ht, Lt, Rt, At) {
+       for (var bt = 2 * tt, Ut = bt * (ht + 1) + pt, Gt = ht + 1; Gt < Lt; ++Gt, Ut += bt)
+         for (var et = Rt[Ut], kt = Gt, mt = bt * (Gt - 1); kt > ht && Rt[mt + pt] > et; --kt, mt -= bt) {
+           for (var Tt = mt, Ot = mt + bt, rt = 0; rt < bt; ++rt, ++Tt, ++Ot) {
+             var ft = Rt[Tt];
+             Rt[Tt] = Rt[Ot], Rt[Ot] = ft
+           }
+           var Kt = At[kt];
+           At[kt] = At[kt - 1], At[kt - 1] = Kt
+         }
```

#### 18. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L177-L179` → after: `L495-L502`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR495) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L495-L502)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/301.js#L495-L502) · [Before (L177-L179)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/301.js#L177-L179)

```diff
-     re.LERP_MODE_SCHEMA_MAPPING = {
-       linear: le.h.Linear,
-       "catmull-rom-spline": le.h.CatmullRomSpline
+   },
+   42540: tt => {
+     tt.exports = function(tt, ht) {
+       var Lt = "abcdef".split("").concat(ht),
+         Rt = [];
+       tt.indexOf("lo") >= 0 && Rt.push("lo=e[k+n]");
+       tt.indexOf("hi") >= 0 && Rt.push("hi=e[k+o]");
+       return Lt.push(pt.replace("_", Rt.join()).replace("$", tt)), Function.apply(void 0, Lt)
```

#### 19. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L181-L194` → after: `L504-L519`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR504) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L504-L519)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/301.js#L504-L519) · [Before (L181-L194)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/301.js#L181-L194)

```diff
-     class oe {
-       constructor(ee) {
-         this.animationSchema = ee
-       }
-       createAnimationScript() {
-         const {
-           animation_length: ee,
-           loop: Qe,
-           bones: je
-         } = this.animationSchema;
-         return {
-           Fe: Math.round(1e3 * ee),
-           ge: this.createLoopMode(null !== Qe && void 0 !== Qe && Qe),
-           te: this.createNodeSkeletonAnimationScript(null !== je && void 0 !== je ? je : null)
+     var pt = "for(var j=2*a,k=j*c,l=k,m=c,n=b,o=a+b,p=c;d>p;++p,k+=j){var _;if($)if(m===p)m+=1,l+=j;else{for(var s=0;j>s;++s){var t=e[k+s];e[k+s]=e[l],e[l++]=t}var u=f[p];f[p]=f[m],f[m++]=u}}return m"
+   },
+   42511: tt => {
+     tt.exports = function(tt, Lt) {
+       Lt <= 4 * pt ? ht(0, Lt - 1, tt) : et(0, Lt - 1, tt)
+     };
+     var pt = 32;
+ 
+     function ht(tt, pt, ht) {
+       for (var Lt = 2 * (tt + 1), Rt = tt + 1; Rt <= pt; ++Rt) {
+         for (var At = ht[Lt++], bt = ht[Lt++], Ut = Rt, Gt = Lt - 2; Ut-- > tt;) {
+           var et = ht[Gt - 2],
+             kt = ht[Gt - 1];
+           if (et < At) break;
+           if (et === At && kt < bt) break;
+           ht[Gt] = et, ht[Gt + 1] = kt, Gt -= 2
```

#### 20. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L197-L204` → after: `L523-L590`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR523) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L523-L590)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/301.js#L523-L590) · [Before (L197-L204)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/301.js#L197-L204)

```diff
-       createLoopMode(ee) {
-         switch (ee) {
-           case !1:
-             return le.j.NoLoop;
-           case !0:
-             return le.j.LoopOnLastFrame;
-           case "hold_on_last_frame":
-             return le.j.HoldOnLastFrame
+     }
+ 
+     function Lt(tt, pt, ht) {
+       pt *= 2;
+       var Lt = ht[tt *= 2],
+         Rt = ht[tt + 1];
+       ht[tt] = ht[pt], ht[tt + 1] = ht[pt + 1], ht[pt] = Lt, ht[pt + 1] = Rt
+     }
+ 
+     function Rt(tt, pt, ht) {
+       pt *= 2, ht[tt *= 2] = ht[pt], ht[tt + 1] = ht[pt + 1]
+     }
+ 
+     function At(tt, pt, ht, Lt) {
+       pt *= 2, ht *= 2;
+       var Rt = Lt[tt *= 2],
+ ... (52 more added lines; see GitHub link above)
```

#### 21. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L206-L213` → after: `L592-L612`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR592) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L592-L612)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/301.js#L592-L612) · [Before (L206-L213)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/301.js#L206-L213)

```diff
-         throw new Error(`Invalid Blockbench loop mode schema: ${ee}`)
-       }
-       createNodeSkeletonAnimationScript(ee) {
-         if (null === ee) return null;
-         const Qe = {};
-         for (const je in ee) {
-           const le = ee[je];
-           Qe[je] = this.createNodeAnimationScript(le)
+       bt(tt, Bt - 1, Ct, jt, mt), bt(kt, Dt + 1, lt, Xt, mt), Bt - 2 - tt <= pt ? ht(tt, Bt - 2, mt) : et(tt, Bt - 2, mt), kt - (Dt + 2) <= pt ? ht(Dt + 2, kt, mt) : et(Dt + 2, kt, mt), Dt - Bt <= pt ? ht(Bt, Dt, mt) : et(Bt, Dt, mt)
+     }
+   },
+   42507: (tt, pt, ht) => {
+     tt.exports = {
+       init: function(tt) {
+         var pt = Rt.nextPow2(tt);
+         Gt.length < pt && (Lt.free(Gt), Gt = Lt.mallocInt32(pt));
+         et.length < pt && (Lt.free(et), et = Lt.mallocInt32(pt));
+         kt.length < pt && (Lt.free(kt), kt = Lt.mallocInt32(pt));
+         mt.length < pt && (Lt.free(mt), mt = Lt.mallocInt32(pt));
+         Tt.length < pt && (Lt.free(Tt), Tt = Lt.mallocInt32(pt));
+         Ot.length < pt && (Lt.free(Ot), Ot = Lt.mallocInt32(pt));
+         var ht = 8 * pt;
+         rt.length < ht && (Lt.free(rt), rt = Lt.mallocDouble(ht))
+       },
+ ... (5 more added lines; see GitHub link above)
```

#### 22. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L215-L226` → after: `L614-L693`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR614) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L614-L693)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/301.js#L614-L693) · [Before (L215-L226)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/301.js#L215-L226)

```diff
-         return Qe
-       }
-       createNodeAnimationScript(ee) {
-         const {
-           rotation: Qe,
-           position: je,
-           scale: le
-         } = ee;
-         return {
-           rotation: this.createAnimationTimeline(null !== Qe && void 0 !== Qe ? Qe : null, pe, Ae, !0),
-           position: this.createAnimationTimeline(null !== je && void 0 !== je ? je : null, ve, fe, !1),
-           scale: this.createAnimationTimeline(null !== le && void 0 !== le ? le : null, Ne, fe, !1)
+         for (Bt = Tt; Bt < Ot; ++Bt) {
+           Dt = qt[Bt] + bt;
+           var Ct = It * Bt;
+           rt[ot++] = it[Ct + Qt], rt[ot++] = -Dt, rt[ot++] = it[Ct + Yt], rt[ot++] = Dt
+         }
+         var jt = ot >>> 1;
+         At(rt, jt);
+         var lt = 0,
+           Xt = 0;
+         for (Bt = 0; Bt < jt; ++Bt) {
+           var st = 0 | rt[2 * Bt + 1];
+           if (st >= bt) ft(kt, mt, Xt--, st = st - bt | 0);
+           else if (st >= 0) ft(Gt, et, lt--, st);
+           else if (st <= -bt) {
+             st = -st - bt | 0;
+             for (var dt = 0; dt < lt; ++dt) {
+ ... (64 more added lines; see GitHub link above)
```

#### 23. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L229-L250` → after: `L853-L864`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR853) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L853-L864)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/301.js#L853-L864) · [Before (L229-L250)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/301.js#L229-L250)

```diff
-       createAnimationTimeline(ee, Qe, je, le) {
-         if (null === ee) return [];
-         (Array.isArray(ee) || "number" === typeof ee) && (ee = {
-           "0.0": ee
-         });
-         const Me = Object.entries(ee).map((ee => {
-           let [je, le] = ee;
-           const Me = Number(je) / this.animationSchema.animation_length;
-           return this.createAnimationFrameWithoutPrecomputes(Me, le, Qe)
-         })).filter(Ke);
-         Me.sort(((ee, Qe) => ee.timeFraction - Qe.timeFraction)), le && function(ee) {
-           for (let Qe = 1; Qe < ee.length; Qe++) {
-             const je = ee[Qe - 1].post,
-               le = ee[Qe],
-               Me = Se(le.pre),
-               ae = Se(le.post),
- ... (6 more removed lines; see GitHub link above)
+ 
+       function mt() {
+         Ut.multiComps.length && function(tt) {
+           for (var pt = 0; pt < tt.length; pt++) {
+             var {
+               entID: ht,
+               data: Lt
+             } = tt[pt], Rt = Lt.hash[ht];
+             if (Rt) {
+               for (var At = 0; At < Rt.length; At++) Rt[At] || (Rt.splice(At, 1), At--);
+               0 === Rt.length && (Lt.remove(ht), Ut.removals.push(Lt))
+             }
```

#### 24. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L252-L263` → after: `L866-L962`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR866) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L866-L962)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/301.js#L866-L962) · [Before (L252-L263)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/301.js#L252-L263)

```diff
-         }(Me);
-         const ae = [];
-         for (let re = 0; re < Me.length; re++) {
-           var Re, ne, Ye;
-           const ee = Me[re],
-             Qe = null !== (Re = Me[re - 1]) && void 0 !== Re ? Re : ee,
-             le = null !== (ne = Me[re + 1]) && void 0 !== ne ? ne : ee,
-             oe = null !== (Ye = Me[re + 2]) && void 0 !== Ye ? Ye : le;
-           ae.push({
-             ...ee,
-             ...je(Qe.post, Qe.timeFraction, ee.post, ee.timeFraction, le.pre, le.timeFraction, oe.pre, oe.timeFraction)
-           })
+           tt.length = 0
+         }(Ut.multiComps), Ut.removals.length && function(tt) {
+           for (var pt = 0; pt < tt.length; pt++) {
+             tt[pt].flush()
+           }
+           tt.length = 0
+         }(Ut.removals)
+       }
+       this.gf = Rt, this._systems = At, this._renderSystems = bt, this.ztt = function(pt) {
+         var Lt = ht++;
+         return Array.isArray(pt) && pt.forEach((pt => tt.Y5(Lt, pt))), Lt
+       }, this.deleteEntity = function(pt) {
+         return Object.keys(Rt).forEach((tt => {
+           Rt[tt].hash[pt] && Gt(pt, tt)
+         })), tt
+       }, this.fAt = function(tt) {
+ ... (81 more added lines; see GitHub link above)
```

#### 25. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L266-L274` → after: `L965-L971`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR965) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L965-L971)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/301.js#L965-L971) · [Before (L266-L274)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/301.js#L266-L274)

```diff
-       }
-       createAnimationFrameWithoutPrecomputes(ee, Qe, je) {
-         let le, Me, ae = null;
-         if ("object" === typeof Qe && "post" in Qe) {
-           var Re;
-           ae = null !== (Re = Qe.lerp_mode) && void 0 !== Re ? Re : null, Me = je(Qe.post), le = void 0 !== Qe.pre ? je(Qe.pre) : Me
-         } else {
-           const ee = je(Qe);
-           Me = ee, le = ee
+       }, this.render = function(ht) {
+         mt();
+         for (var Lt = 0; Lt < bt.length; Lt++) {
+           var At = bt[Lt],
+             Ut = pt[At],
+             Gt = Rt[At];
+           Ut.YC(ht, Gt.list), mt()
```

#### 26. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L276-L280` → after: `L973-L1024`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR973) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L973-L1024)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/301.js#L973-L1024) · [Before (L276-L280)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/301.js#L276-L280)

```diff
-         return {
-           timeFraction: ee,
-           Le: this.createLerpMode(ae),
-           pre: le,
-           post: Me
+         return tt
+       }, this.removeMultiComponent = function(ht, Lt, At) {
+         var bt = pt[Lt],
+           Gt = Rt[Lt];
+         if (!Gt) throw new Error(`Unknown component: ${Lt}.`);
+         if (!bt.multi) throw new Error("removeMultiComponent called on non-multi component");
+         return function(tt, pt, ht, Lt) {
+           var Rt = ht.hash[tt];
+           if (Rt) {
+             var At = Rt[Lt];
+             At && (Rt[Lt] = null, pt.tV && pt.tV(tt, At), Ut.multiComps.push({
+               entID: tt,
+               data: ht
+             }), et())
+           }
+         }(ht, bt, Gt, At), tt
+ ... (36 more added lines; see GitHub link above)
```

#### 27. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L283-L284` → after: `L1028-L1104`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR1028) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L1028-L1104)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/301.js#L1028-L1104) · [Before (L283-L284)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/301.js#L283-L284)

```diff
-       createLerpMode(ee) {
-         return null === ee ? le.h.Linear : oe.LERP_MODE_SCHEMA_MAPPING[ee]
+     }
+   },
+   42260: (tt, pt, ht) => {
+     tt = ht.nmd(tt);
+     var Lt = "__lodash_hash_undefined__",
+       Rt = 9007199254740991,
+       At = "[object Arguments]",
+       bt = "[object Boolean]",
+       Ut = "[object Date]",
+       Gt = "[object Function]",
+       et = "[object GeneratorFunction]",
+       kt = "[object Map]",
+       mt = "[object Number]",
+       Tt = "[object Object]",
+       Ot = "[object Promise]",
+       rt = "[object RegExp]",
+ ... (61 more added lines; see GitHub link above)
```

#### 28. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L289` → after: `L1109-L1113`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR1109) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L1109-L1113)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/301.js#L1109-L1113) · [Before (L289)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/301.js#L289)

```diff
-       return Number.isFinite(ee.timeFraction) && ie(ee.pre) && ie(ee.post)
+       var pt = -1,
+         ht = Array(tt.size);
+       return tt.forEach((function(tt) {
+         ht[++pt] = tt
+       })), ht
```

#### 29. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L293` → after: `L1152-L1157`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR1152) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L1152-L1157)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/301.js#L1152-L1157) · [Before (L293)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/301.js#L293)

```diff
-       return Number.isFinite(ee[0]) && Number.isFinite(ee[1]) && Number.isFinite(ee[2])
+       var pt = -1,
+         ht = tt ? tt.length : 0;
+       for (this.clear(); ++pt < ht;) {
+         var Lt = tt[pt];
+         this.set(Lt[0], Lt[1])
+       }
```

#### 30. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L296-L304` → after: `L1160-L1165`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR1160) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L1160-L1165)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/301.js#L1160-L1165) · [Before (L296-L304)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/301.js#L296-L304)

```diff
-     function Ae(ee, Qe, je, le, Me, ae, Re, ne) {
-       const Ye = ae - Qe,
-         re = ae - le,
-         oe = ne - le,
-         Ke = [null, null, null];
-       for (let ie = 0; ie < Ke.length; ie++) Ke[ie] = we(ee[ie], je[ie], Me[ie], Re[ie], Ye, oe);
-       return {
-         Te: re,
-         Ue: Ke
+     function Xp(tt) {
+       var pt = -1,
+         ht = tt ? tt.length : 0;
+       for (this.clear(); ++pt < ht;) {
+         var Lt = tt[pt];
+         this.set(Lt[0], Lt[1])
```

#### 31. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L308-L312` → after: `L1169-L1174`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR1169) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L1169-L1174)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/301.js#L1169-L1174) · [Before (L308-L312)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/301.js#L308-L312)

```diff
-     function we(ee, Qe, je, le, ae, Re) {
-       return {
-         Je: Me.c.computeShortestRotation(ee, je) / ae,
-         Ce: Me.c.computeShortestRotation(Qe, le) / Re,
-         delta: Me.c.computeShortestRotation(Qe, je)
+     function sp(tt) {
+       var pt = -1,
+         ht = tt ? tt.length : 0;
+       for (this.clear(); ++pt < ht;) {
+         var Lt = tt[pt];
+         this.set(Lt[0], Lt[1])
```

#### 32. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L316-L328` → after: `L1178-L1297`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR1178) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L1178-L1297)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/301.js#L1178-L1297) · [Before (L316-L328)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/301.js#L316-L328)

```diff
-     function fe(ee, Qe, je, le, Me, ae, Re, ne) {
-       const Ye = ae - Qe,
-         re = ae - le,
-         oe = ne - le,
-         Ke = [null, null, null];
-       for (let ie = 0; ie < Ke.length; ie++) Ke[ie] = {
-         Je: (Me[ie] - ee[ie]) / Ye,
-         Ce: (Re[ie] - je[ie]) / oe,
-         delta: Me[ie] - je[ie]
-       };
-       return {
-         Te: re,
-         Ue: Ke
+     function dp(tt) {
+       this.__data__ = new Xp(tt)
+     }
+ 
+     function Wp(tt, pt) {
+       var ht = ap(tt) || function(tt) {
+           return function(tt) {
+             return function(tt) {
+               return !!tt && "object" == typeof tt
+             }(tt) && Ep(tt)
+           }(tt) && hp.call(tt, "callee") && (!kp.call(tt, "callee") || Lp.call(tt) == At)
+         }(tt) ? function(tt, pt) {
+           for (var ht = -1, Lt = Array(tt); ++ht < tt;) Lt[ht] = pt(ht);
+           return Lt
+         }(tt.length, String) : [],
+         Lt = ht.length,
+ ... (104 more added lines; see GitHub link above)
```

#### 33. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L333` → after: `L1319-L1320`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR1319) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L1319-L1320)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/301.js#L1319-L1320) · [Before (L333)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/301.js#L333)

```diff
-       return Pe("number" === typeof ee ? [ee, ee, ee] : ee)
+       return !(!th(tt) || (pt = tt, tp && tp in pt)) && (Jp(tt) || xt(tt) ? Rp : dt).test(cp(tt));
+       var pt
```

#### 34. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L337` → after: `L1324-L1423`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR1324) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L1324-L1423)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/301.js#L1324-L1423) · [Before (L337)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/301.js#L337)

```diff
-       return [me(ee[0]), me(ee[1]), me(ee[2])]
+       var pt = new tt.constructor(tt.byteLength);
+       return new Up(pt).set(new Up(tt)), pt
+     }
+ 
+     function Zp(tt, pt, ht, Lt) {
+       ht || (ht = {});
+       for (var Rt = -1, At = pt.length; ++Rt < At;) {
+         var bt = pt[Rt],
+           Ut = Lt ? Lt(ht[bt], tt[bt], bt, ht, tt) : void 0;
+         Pp(ht, bt, void 0 === Ut ? tt[bt] : Ut)
+       }
+       return ht
+     }
+ 
+     function yp(tt, pt) {
+       var ht = tt.__data__;
+ ... (84 more added lines; see GitHub link above)
```

#### 35. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L341` → after: `L1427-L1428`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR1427) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L1427-L1428)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/301.js#L1427-L1428) · [Before (L341)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/301.js#L341)

```diff
-       return Number.isFinite(ee) ? Math.min(Re.g, Math.max(-Re.g, ee)) : ee
+       var pt = tt && tt.constructor;
+       return tt === ("function" == typeof pt && pt.prototype || St)
```

#### 36. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L345-L346` → after: `L1432-L1440`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR1432) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L1432-L1440)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/301.js#L1432-L1440) · [Before (L345-L346)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/301.js#L345-L346)

```diff
-       const [Qe, je, le] = ee, Re = -(0, ae.l)(Qe), ne = -(0, ae.l)(je), Ye = (0, ae.l)(le), re = Me.c.quaternionFromEulerZYX(Re, ne, Ye);
-       return Me.c.eulerYXZFromQuaternion(re)
+       if (null != tt) {
+         try {
+           return pp.call(tt)
+         } catch (pt) {}
+         try {
+           return tt + ""
+         } catch (pt) {}
+       }
+       return ""
```

#### 37. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L348-L350` → after: `L1442-L1471`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR1442) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L1442-L1471)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/301.js#L1442-L1471) · [Before (L348-L350)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/301.js#L348-L350)

```diff
-     oe.LERP_MODE_SCHEMA_MAPPING = {
-       linear: le.h.Linear,
-       catmullrom: le.h.CatmullRomSpline
+ 
+     function zp(tt, pt) {
+       return tt === pt || tt !== tt && pt !== pt
+     }(fp && xp(new fp(new ArrayBuffer(1))) != It || Kp && xp(new Kp) != kt || ip && xp(ip.resolve()) != Ot || qp && xp(new qp) != ft || op && xp(new op) != qt) && (xp = function(tt) {
+       var pt = Lp.call(tt),
+         ht = pt == Tt ? tt.constructor : void 0,
+         Lt = ht ? cp(ht) : void 0;
+       if (Lt) switch (Lt) {
+         case Qp:
+           return It;
+         case Yp:
+           return kt;
+         case Bp:
+           return Ot;
+         case Dp:
+           return ft;
+ ... (14 more added lines; see GitHub link above)
```

#### 38. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L355` → after: `L1475-L1476`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR1475) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L1475-L1476)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/301.js#L1475-L1476) · [Before (L355)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/301.js#L355)

```diff
-       return [-ee[0] * ce, ee[1] * ce, ee[2] * ce]
+       var pt = th(tt) ? Lp.call(tt) : "";
+       return pt == Gt || pt == et
```

#### 39. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L359-L360` → after: `L1480-L1481`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR1480) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L1480-L1481)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/301.js#L1480-L1481) · [Before (L359-L360)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/301.js#L359-L360)

```diff
-       const [Qe, je, le] = ee;
-       return [Qe >= 0 ? Math.PI - Qe : -Math.PI - Qe, he(je + Math.PI), he(le + Math.PI)]
+       var pt = typeof tt;
+       return !!tt && ("object" == pt || "function" == pt)
```

#### 40. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L364` → after: `L1485-L1490`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR1485) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L1485-L1490)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/301.js#L1485-L1490) · [Before (L364)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/301.js#L364)

```diff
-       return Me.c.mod(ee + Math.PI, 2 * Math.PI) - Math.PI
+       return Ep(tt) ? Wp(tt) : function(tt) {
+         if (!Vp(tt)) return rp(tt);
+         var pt = [];
+         for (var ht in Object(tt)) hp.call(tt, ht) && "constructor" != ht && pt.push(ht);
+         return pt
+       }(tt)
```

#### 41. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L367-L368` → after: `L1523-L1550`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR1523) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L1523-L1550)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/301.js#L1523-L1550) · [Before (L367-L368)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/301.js#L367-L368)

```diff
-     function Ge(ee, Qe) {
-       return Math.abs(Me.c.computeShortestRotation(ee[0], Qe[0])) + Math.abs(Me.c.computeShortestRotation(ee[1], Qe[1])) + Math.abs(Me.c.computeShortestRotation(ee[2], Qe[2]))
+     function Rt(tt) {
+       for (var pt, ht, Rt = 0, At = tt.length, bt = 0; bt < tt.length;) {
+         for (pt = tt[bt], ht = 0; bt < At && tt[bt] === pt;) ++bt, ++ht;
+         Rt += Lt.log2(ht) / 7 | 0, Rt += Lt.log2(pt >>> 0) / 7 | 0, Rt += 2
+       }
+       return Rt
+     }
+     pt.size = Rt, pt.encode = function(tt, pt) {
+       pt || (pt = new Uint8Array(Rt(tt)));
+       for (var ht, Lt, At = 0, bt = pt.length, Ut = 0; Ut < tt.length;) {
+         for (ht = tt[Ut], Lt = 0; Ut < tt.length && tt[Ut] === ht;) ++Ut, ++Lt;
+         for (; At < bt && Lt >= 128;) pt[At++] = 128 + (127 & Lt), Lt >>>= 7;
+         if (At >= bt) throw new Error("RLE buffer overflow");
+         for (pt[At++] = Lt, ht >>>= 0; At < bt && ht >= 128;) pt[At++] = 128 + (127 & ht), ht >>>= 7;
+         if (At >= bt) throw new Error("RLE buffer overflow");
+         pt[At++] = ht
+ ... (12 more added lines; see GitHub link above)
```

#### 42. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L372` → after: `L1553-L1607`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR1553) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L1553-L1607)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/301.js#L1553-L1607) · [Before (L372)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/301.js#L372)

```diff
-   40971: (ee, Qe, je) => {
+   41933: (tt, pt) => {
+     function ht(tt) {
+       var pt = 32;
+       return (tt &= -tt) && pt--, 65535 & tt && (pt -= 16), 16711935 & tt && (pt -= 8), 252645135 & tt && (pt -= 4), 858993459 & tt && (pt -= 2), 1431655765 & tt && (pt -= 1), pt
+     }
+     pt.INT_BITS = 32, pt.INT_MAX = 2147483647, pt.INT_MIN = -1 << 31, pt.sign = function(tt) {
+       return (tt > 0) - (tt < 0)
+     }, pt.abs = function(tt) {
+       var pt = tt >> 31;
+       return (tt ^ pt) - pt
+     }, pt.min = function(tt, pt) {
+       return pt ^ (tt ^ pt) & -(tt < pt)
+     }, pt.max = function(tt, pt) {
+       return tt ^ (tt ^ pt) & -(tt < pt)
+     }, pt.isPow2 = function(tt) {
+       return !(tt & tt - 1) && !!tt
+ ... (39 more added lines; see GitHub link above)
```

#### 43. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L374-L377` → after: `L1609-L1610`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR1609) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L1609-L1610)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/301.js#L1609-L1610) · [Before (L374-L377)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/301.js#L374-L377)

```diff
-       d: () => Re,
-       f: () => ae,
-       h: () => le,
-       j: () => Me
+       Color3: () => Lt.c,
+       d: () => Lt.e
```

#### 44. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L379-L390` → after: `L1612-L1786`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR1612) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L1612-L1786)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/301.js#L1612-L1786) · [Before (L379-L390)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/301.js#L379-L390)

```diff
-     let le = function(ee) {
-         return ee[ee.Linear = 0] = "Linear", ee[ee.CatmullRomSpline = 1] = "CatmullRomSpline", ee
-       }({}),
-       Me = function(ee) {
-         return ee[ee.NoLoop = 0] = "NoLoop", ee[ee.LoopOnLastFrame = 1] = "LoopOnLastFrame", ee[ee.HoldOnLastFrame = 2] = "HoldOnLastFrame", ee
-       }({}),
-       ae = function(ee) {
-         return ee[ee.Movement = 0] = "Movement", ee[ee.Action = 1] = "Action", ee[ee.Emote = 2] = "Emote", ee[ee.Custom = 3] = "Custom", ee
-       }({}),
-       Re = function(ee) {
-         return ee[ee.Start = 0] = "Start", ee[ee.Stop = 1] = "Stop", ee
-       }({})
+     var Lt = ht(41329);
+     (0, Lt.g)()
+   },
+   41955: (tt, pt, ht) => {
+     ht.d(pt, {
+       c: () => Rt
+     });
+     var Lt = ht(41957);
+     class Rt {
+       static GetPlanes(tt) {
+         const pt = [];
+         for (let ht = 0; ht < 6; ht++) pt.push(new Lt.d(0, 0, 0, 0));
+         return Rt.GetPlanesToRef(tt, pt), pt
+       }
+       static GetNearPlaneToRef(tt, pt) {
+         const ht = tt.m;
+ ... (159 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/302.js` (pj3onf.6e808522 → 8wx45.6e265ffb)

- **File**: `bundles/bloxd.io/chunks/js/302.js` (2 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5a)

#### 1. `bundles/bloxd.io/chunks/js/302.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5aR2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5a) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/302.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/302.js#L2)

```diff
- export const ids = [302];
+ export const ids = [302, 307, 311];
```

#### 2. `bundles/bloxd.io/chunks/js/302.js` (Changed code · before: `L4-L10` → after: `L4-L838`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5aR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5a) · [After (L4-L838)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/302.js#L4-L838) · [Before (L4-L10)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/302.js#L4-L10)

```diff
-   41040: (ee, Qe, je) => {
-     je.d(Qe, {
-       Color3: () => le.d,
-       e: () => le.h
-     });
-     var le = je(41046);
-     (0, le.j)()
+   45069: (tt, pt, ht) => {
+     ht.d(pt, {
+       e: () => bt,
+       g: () => Ut
+     });
+     var Lt = ht(42964),
+       Rt = ht(44854),
+       At = ht(45044),
+       bt = {};
+     class Ut {
+       constructor(tt) {
+         this.attachedToElement = !1, this.attached = {}, this.camera = tt, this.checkInputs = () => {}
+       }
+       add(tt) {
+         const pt = tt.getSimpleName();
+         this.attached[pt] ? Lt.c.Warn("camera input of type " + pt + " already exists on camera") : (this.attached[pt] = tt, tt.camera = this.camera, tt.checkInputs && (this.checkInputs = this._addCheckInputs(tt.checkInputs.bind(tt))), this.attachedToElement && tt.attachControl(t … [truncated]
+ ... (819 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/303.js` (pj3onf.6e808522 → 8wx45.6e265ffb)

- **File**: `bundles/bloxd.io/chunks/js/303.js` (51 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284a)

#### 1. `bundles/bloxd.io/chunks/js/303.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284aR2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284a) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/303.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/303.js#L2)

```diff
- export const ids = [303];
+ export const ids = [303, 307];
```

#### 2. `bundles/bloxd.io/chunks/js/303.js` (Changed code · before: `L4` → after: `L4-L171`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284aR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284a) · [After (L4-L171)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/303.js#L4-L171) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/303.js#L4)

```diff
-   68165: (ee, Qe, je) => {
+   58e3: (tt, pt, ht) => {
+     ht.d(pt, {
+       c: () => bt
+     });
+     var Lt = ht(57939),
+       Rt = ht(44821);
+     let At = !1;
+ 
+     function bt() {
+       At || (At = !0, Rt.c.prototype._sphericalPolynomialTargetSize = 0, Rt.c.prototype.forceSphericalPolynomialsRecompute = function() {
+         this._texture && (this._texture._sphericalPolynomial = null, this._texture._sphericalPolynomialPromise = null, this._texture._sphericalPolynomialComputed = !1)
+       }, Object.defineProperty(Rt.c.prototype, "sphericalPolynomial", {
+         get: function() {
+           if (this._texture) {
+             if (this._texture._sphericalPolynomial || this._texture._sphericalPolynomialComputed) return this._texture._sphericalPolynomial;
+             if (this._texture.isReady) return this._texture._sphericalPolynomialPromise || (this._texture._sphericalPolynomialPromise = Lt.d.ConvertCubeMapTextureToSphericalPolynomial(this), null === this._texture._sphericalPolynomialPromise ? this._texture._sphericalPolynomialCo … [truncated]
+ ... (152 more added lines; see GitHub link above)
```

#### 3. `bundles/bloxd.io/chunks/js/303.js` (Changed code · before: `L6-L7` → after: `L173-L179`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284aR173) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284a) · [After (L173-L179)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/303.js#L173-L179) · [Before (L6-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/303.js#L6-L7)

```diff
-       DEVTOOLS_SHADERS: () => ae,
-       registerDevtoolsShader: () => Re
+       Matrix: () => Lt.c,
+       Quaternion: () => Lt.g,
+       RegisterMathVector: () => Lt.k,
+       TmpVectors: () => Lt.n,
+       Vector2: () => Lt.p,
+       ar: () => Lt.s,
+       Vector4: () => Lt.w
```

#### 4. `bundles/bloxd.io/chunks/js/303.js` (Changed code · before: `L9-L15` → after: `L181-L284`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284aR181) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284a) · [After (L181-L284)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/303.js#L181-L284) · [Before (L9-L15)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/303.js#L9-L15)

```diff
-     var le = je(44284),
-       Me = je(41069);
-     const ae = {
-       devtoolsNormal: function(ee) {
-         return {
-           vertex: `\n\t\t\t${(0,Me.e)(ee,"position","vec3")}\n\t\t\t${(0,Me.e)(ee,"normal","vec3")}\n\t\t\t${(0,Me.nb)(ee,"worldViewProjection","mat4")}\n\t\t\t${(0,Me.nb)(ee,"world","mat4")}\n\t\t\t${(0,Me.rb)(ee,"vNormal","vec3","mediump")}\n\n\t\t\t${(0,Me.ub)(ee,`\n\t\t\t\t${ … [truncated]
-           fragment: `\n\t\t\t${(0,Me.rb)(ee,"vNormal","vec3","mediump")}\n\n\t\t\t${(0,Me.I)(ee,`\n\t\t\t\t\n\t\t\t\t${(0,Me.w)(ee,"vec3","normalColor",`abs(${(0,Me.J)(ee,"vNormal")})`)}\n\t\t\t\t${(0,Me.C)(ee)} = ${(0,Me.k)(ee,"vec4","normalColor","1.0")};\n\t\t\t`)}\n\t\t`
+     var Lt = ht(41225);
+     (0, Lt.k)()
+   },
+   42300: (tt, pt, ht) => {
+     ht.d(pt, {
+       c: () => Lt
+     });
+     class Lt {
+       constructor(tt, pt, ht, Lt) {
+         this.x = tt, this.y = pt, this.width = ht, this.height = Lt
+       }
+       toGlobal(tt, pt) {
+         return new Lt(this.x * tt, this.y * pt, this.width * tt, this.height * pt)
+       }
+       toGlobalToRef(tt, pt, ht) {
+         return ht.x = this.x * tt, ht.y = this.y * pt, ht.width = this.width * tt, ht.height = this.height * pt, this
+ ... (88 more added lines; see GitHub link above)
```

#### 5. `bundles/bloxd.io/chunks/js/303.js` (Changed code · before: `L17-L21` → after: `L286-L303`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284aR286) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284a) · [After (L286-L303)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/303.js#L286-L303) · [Before (L17-L21)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/303.js#L17-L21)

```diff
-       },
-       devtoolsWhite: function(ee) {
-         return {
-           vertex: `\n\t\t\t${(0,Me.e)(ee,"position","vec3")}\n\t\t\t${(0,Me.nb)(ee,"worldViewProjection","mat4")}\n\n\t\t\t${(0,Me.ub)(ee,`\n\t\t\t\t${(0,Me.j)(ee)} = ${(0,Me.pb)(ee,"worldViewProjection")} * ${(0,Me.k)(ee,"vec4",(0,Me.vb)(ee,"position"),"1.0")};\n\t\t\t`)}\n\t\t` … [truncated]
-           fragment: `\n\t\t\t${(0,Me.I)(ee,`\n\t\t\t\t${(0,Me.C)(ee)} = ${(0,Me.k)(ee,"vec4","1.0","1.0","1.0","1.0")};\n\t\t\t`)}\n\t\t`
+         if (tt instanceof Float32Array) return bt;
+         const et = new(0, tt.constructor)(At);
+         for (let kt = 0; kt < At; kt++) et[kt] = bt[kt] + .5 | 0;
+         return et
+       }
+       static ConvertCubeMapToSphericalPolynomial(tt) {
+         let pt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
+         const ht = pt > 0 ? this._NearestPow2Floor(pt) : 0;
+         if (ht > 0 && tt.size > ht) {
+           const pt = 5 === tt.format ? 4 : 3,
+             Lt = ["right", "left", "up", "down", "front", "back"],
+             Rt = {};
+           for (const At of Lt) Rt[At] = this._DownsampleFace(tt[At], tt.size, ht, pt);
+           tt = {
+             ...tt,
+             ...Rt,
+ ... (2 more added lines; see GitHub link above)
```

#### 6. `bundles/bloxd.io/chunks/js/303.js` (Changed code · before: `L23-L27` → after: `L305-L338`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284aR305) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284a) · [After (L305-L338)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/303.js#L305-L338) · [Before (L23-L27)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/303.js#L23-L27)

```diff
-       },
-       devtoolsDepth: function(ee) {
-         return {
-           vertex: `\n\t\t\t${(0,Me.e)(ee,"position","vec3")}\n\t\t\t${(0,Me.nb)(ee,"worldViewProjection","mat4")}\n\t\t\t${(0,Me.nb)(ee,"world","mat4")}\n\t\t\t${(0,Me.nb)(ee,"cameraPosition","vec3")}\n\t\t\t${(0,Me.rb)(ee,"vDepth","float","mediump")}\n\n\t\t\t${(0,Me.ub)(ee,`\n\ … [truncated]
-           fragment: `\n\t\t\t${(0,Me.rb)(ee,"vDepth","float","mediump")}\n\t\t\t${(0,Me.nb)(ee,"maxDepth","float")}\n\t\t\t${(0,Me.nb)(ee,"minDepth","float")}\n\n\t\t\t${(0,Me.I)(ee,`\n\t\t\t\t\n\t\t\t\t${(0,Me.w)(ee,"float","normalizedDepth",`clamp((${(0,Me.J)(ee,"vDepth")} - ${ … [truncated]
+         const Lt = new At.b;
+         let Gt = 0;
+         const et = 2 / tt.size,
+           kt = et,
+           mt = .5 * et,
+           Tt = mt - 1;
+         for (let At = 0; At < 6; At++) {
+           const pt = this._FileFaces[At],
+             ht = tt[pt.name];
+           let Ot = Tt;
+           const rt = 5 === tt.format ? 4 : 3;
+           for (let At = 0; At < tt.size; At++) {
+             let ft = Tt;
+             for (let kt = 0; kt < tt.size; kt++) {
+               const Tt = pt.worldAxisForFileX.scale(ft).add(pt.worldAxisForFileY.scale(Ot)).add(pt.worldAxisForNormal);
+               Tt.normalize();
+ ... (18 more added lines; see GitHub link above)
```

#### 7. `bundles/bloxd.io/chunks/js/303.js` (Changed code · before: `L40` → after: `L346`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284aR346) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284a) · [After (L346)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/303.js#L346) · [Before (L40)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/303.js#L40)

```diff
-   41069: (ee, Qe, je) => {
+   57815: (tt, pt, ht) => {
```

#### 8. `bundles/bloxd.io/chunks/js/303.js` (Changed code · before: `L42-L78` → after: `L348-L349`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284aR348) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284a) · [After (L348-L349)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/303.js#L348-L349) · [Before (L42-L78)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/303.js#L42-L78)

```diff
-       A: () => ae,
-       C: () => Je,
-       G: () => qe,
-       I: () => ce,
-       J: () => Be,
-       M: () => Le,
-       P: () => ye,
-       T: () => Me,
-       V: () => Ue,
-       Z: () => He,
-       _: () => be,
-       ab: () => he,
-       c: () => le,
-       db: () => Se,
-       e: () => fe,
-       g: () => Fe,
- ... (21 more removed lines; see GitHub link above)
+       b: () => Lt.l,
+       c: () => Lt.t
```

#### 9. `bundles/bloxd.io/chunks/js/303.js` (Changed code · before: `L80-L86` → after: `L351-L13600`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284aR351) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284a) · [After (L351-L13600)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/303.js#L351-L13600) · [Before (L80-L86)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/303.js#L80-L86)

```diff
-     const le = {
-       GLSL: 0,
-       WGSL: 1
-     };
- 
-     function Me(ee) {
-       return ee === le.WGSL
+     var Lt = ht(44872);
+     (0, Lt.z)()
+   },
+   42119: (tt, pt, ht) => {
+     function Lt() {
+       return "xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx".replace(/[xy]/g, (tt => {
+         const pt = 16 * Math.random() | 0;
+         return ("x" === tt ? pt : 3 & pt | 8).toString(16)
+       }))
+     }
+     ht.d(pt, {
+       e: () => Lt
+     })
+   },
+   57980: (tt, pt, ht) => {
+     ht.d(pt, {
+ ... (13234 more added lines; see GitHub link above)
```

#### 10. `bundles/bloxd.io/chunks/js/303.js` (Changed code · before: `L89-L90` → after: `L13604-L13605`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284aR13604) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284a) · [After (L13604-L13605)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/303.js#L13604-L13605) · [Before (L89-L90)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/303.js#L89-L90)

```diff
-     function ae(ee, Qe, je) {
-       return Me(ee) ? je : Qe
+     function xA() {
+       wA || (wA = !0, gL.RegisterExtension(yA, (() => new NA)))
```

#### 11. `bundles/bloxd.io/chunks/js/303.js` (Changed code · before: `L92-L107` → after: `L13607-L13640`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284aR13607) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284a) · [After (L13607-L13640)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/303.js#L13607-L13640) · [Before (L92-L107)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/303.js#L92-L107)

```diff
-     const Re = new Map([
-       ["int", "i32"],
-       ["float", "f32"],
-       ["vec2", "vec2f"],
-       ["vec3", "vec3f"],
-       ["vec4", "vec4f"],
-       ["mat2", "mat2x2f"],
-       ["mat3", "mat3x3f"],
-       ["mat4", "mat4x4f"]
-     ]);
- 
-     function ne(ee, Qe) {
-       if (!Me(ee)) return Qe;
-       const je = Re.get(Qe);
-       if (!je) throw new Error(`No WGSL name for shader type "${Qe}"`);
-       return je
+     xA();
+     const HA = "KHR_texture_transform";
+     class VA {
+       constructor() {
+         this.name = HA, this.enabled = !0, this.required = !1, this._wasUsed = !1
+       }
+       dispose() {}
+       get wasUsed() {
+         return this._wasUsed
+       }
+       postExportTexture(tt, pt, ht) {
+         if (ht.bJ() || Mp.j.Warn(`${tt}: "scene" is not defined for Babylon texture ${ht.name}!`), (0 !== ht.uAng || 0 !== ht.vAng) && (Mp.j.Warn(`${tt}: Texture ${ht.name} with rotation in the u or v axis is not supported in glTF.`), 0 !== ht.uRotationCenter || 0 !== ht.vRotatio … [truncated]
+         const Lt = {};
+         let Rt = !1;
+         if (0 === ht.uOffset && 0 === ht.vOffset || (Lt.offset = [ht.uOffset, ht.vOffset], Rt = !0), 1 === ht.uScale && 1 === ht.vScale || (Lt.scale = [ht.uScale, ht.vScale], Rt = !0), 0 !== ht.wAng) {
+           if (0 !== ht.uRotationCenter || 0 !== ht.vRotationCenter) {
+ ... (18 more added lines; see GitHub link above)
```

#### 12. `bundles/bloxd.io/chunks/js/303.js` (Changed code · before: `L110-L112` → after: `L13644-L13645`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284aR13644) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284a) · [After (L13644-L13645)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/303.js#L13644-L13645) · [Before (L110-L112)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/303.js#L110-L112)

```diff
-     function Ye(ee, Qe) {
-       for (var je = arguments.length, le = new Array(je > 2 ? je - 2 : 0), Me = 2; Me < je; Me++) le[Me - 2] = arguments[Me];
-       return `${ne(ee,Qe)}(${le.join(", ")})`
+     function zA() {
+       cA || (cA = !0, gL.RegisterExtension(HA, (() => new VA)))
```

#### 13. `bundles/bloxd.io/chunks/js/303.js` (Changed code · before: `L114-L116` → after: `L13647-L13666`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284aR13647) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284a) · [After (L13647-L13666)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/303.js#L13647-L13666) · [Before (L114-L116)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/303.js#L114-L116)

```diff
- 
-     function re(ee, Qe) {
-       return Ye(ee, "int", Qe)
+     zA();
+     var aA = ht(44872);
+     const EA = "KHR_texture_basisu";
+     class SA {
+       get wasUsed() {
+         return this._wasUsed
+       }
+       constructor(tt) {
+         this.name = EA, this.enabled = !0, this.required = !0, this._wasUsed = !1, this._exporter = tt
+       }
+       dispose() {}
+       postExportTexture(tt, pt) {
+         const ht = this._exporter._textures[pt.index],
+           Lt = ht.source;
+         if (void 0 === Lt) return;
+         const Rt = this._exporter._images[Lt];
+ ... (4 more added lines; see GitHub link above)
```

#### 14. `bundles/bloxd.io/chunks/js/303.js` (Changed code · before: `L119-L120` → after: `L13670-L13691`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284aR13670) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284a) · [After (L13670-L13691)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/303.js#L13670-L13691) · [Before (L119-L120)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/303.js#L119-L120)

```diff
-     function oe(ee, Qe, je, le, ae) {
-       return Me(ee) ? `var ${je}: ${ne(ee,Qe)} = ${le};` : `${we(ee,ae)}${Qe} ${je} = ${le};`
+     function tb() {
+       JA || (JA = !0, gL.RegisterExtension(EA, (tt => new SA(tt))))
+     }
+     tb();
+     const pb = "EXT_texture_webp";
+     class hb {
+       get wasUsed() {
+         return this._wasUsed
+       }
+       constructor(tt) {
+         this.name = pb, this.enabled = !0, this.required = !0, this._wasUsed = !1, this._exporter = tt
+       }
+       dispose() {}
+       postExportTexture(tt, pt) {
+         const ht = this._exporter._textures[pt.index],
+           Lt = ht.source;
+ ... (6 more added lines; see GitHub link above)
```

#### 15. `bundles/bloxd.io/chunks/js/303.js` (Changed code · before: `L123-L124` → after: `L13695-L13696`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284aR13695) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284a) · [After (L13695-L13696)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/303.js#L13695-L13696) · [Before (L123-L124)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/303.js#L123-L124)

```diff
-     function Ke(ee, Qe, je) {
-       return Me(ee) ? `var ${je}: ${ne(ee,Qe)};` : `${Qe} ${je};`
+     function Rb() {
+       Lb || (Lb = !0, gL.RegisterExtension(pb, (tt => new hb(tt))))
```

#### 16. `bundles/bloxd.io/chunks/js/303.js` (Changed code · before: `L127-L128` → after: `L13720-L13792`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284aR13720) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284a) · [After (L13720-L13792)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/303.js#L13720-L13792) · [Before (L127-L128)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/303.js#L127-L128)

```diff
-     function ie(ee, Qe, je, le) {
-       return Me(ee) ? `const ${je}: ${ne(ee,Qe)} = ${le};` : `const ${Qe} ${je} = ${le};`
+     function Gb() {
+       Ub || (Ub = !0, gL.RegisterExtension(Ab, (tt => new bb(tt))))
+     }
+     Gb();
+     class eb {
+       static CreateSTL(tt) {
+         let pt = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1],
+           ht = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "stlmesh",
+           Rt = arguments.length > 3 && void 0 !== arguments[3] && arguments[3],
+           At = !(arguments.length > 4 && void 0 !== arguments[4]) || arguments[4],
+           bt = arguments.length > 5 && void 0 !== arguments[5] && arguments[5],
+           Ut = arguments.length > 6 && void 0 !== arguments[6] && arguments[6],
+           Gt = arguments.length > 7 && void 0 !== arguments[7] && arguments[7];
+         const et = function(tt, pt, ht) {
+             const Rt = [3 * tt[ht], 3 * tt[ht + 1], 3 * tt[ht + 2]],
+               At = [new Lt.ar(pt[Rt[0]], pt[Rt[0] + 2], pt[Rt[0] + 1]), new Lt.ar(pt[Rt[1]], pt[Rt[1] + 2], pt[Rt[1] + 1]), new Lt.ar(pt[Rt[2]], pt[Rt[2] + 2], pt[Rt[2] + 1])],
+ ... (57 more added lines; see GitHub link above)
```

#### 17. `bundles/bloxd.io/chunks/js/303.js` (Changed code · before: `L131-L133` → after: `L13795-L13803`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284aR13795) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284a) · [After (L13795-L13803)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/303.js#L13795-L13803) · [Before (L131-L133)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/303.js#L131-L133)

```diff
-     function Ae(ee, Qe, je, le, ae) {
-       if (Me(ee)) {
-         return `fn ${je}(${le.map((Qe=>`${Qe.name}: ${ne(ee,Qe.type)}`)).join(", ")}) -> ${ne(ee,Qe)} {${ae}}`
+     function kb(tt, pt) {
+       let ht = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 3,
+         Lt = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
+       const Rt = [];
+       for (let At = 0; At < tt.length / ht; At++) {
+         const bt = tt[At * ht] * (Lt ? -1 : 1),
+           Ut = tt[At * ht + 1],
+           Gt = tt[At * ht + 2];
+         Rt.push(`(${bt.toPrecision(pt.precision)}, ${Ut.toPrecision(pt.precision)}, ${Gt.toPrecision(pt.precision)})`)
```

#### 18. `bundles/bloxd.io/chunks/js/303.js` (Changed code · before: `L135` → after: `L13805`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284aR13805) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284a) · [After (L13805)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/303.js#L13805) · [Before (L135)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/303.js#L135)

```diff
-       return `${Qe} ${je}(${le.map((ee=>`${ee.type} ${ee.name}`)).join(", ")}) {${ae}}`
+       return Rt.join(", ")
```

#### 19. `bundles/bloxd.io/chunks/js/303.js` (Changed code · before: `L139` → after: `L13809-L13815`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284aR13809) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284a) · [After (L13809-L13815)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/303.js#L13809-L13815) · [Before (L139)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/303.js#L139)

```diff
-       return !Qe || Me(ee) ? "" : `${Qe} `
+       const ht = [];
+       for (let Lt = 0; Lt < tt.length / 2; Lt++) {
+         const Rt = tt[2 * Lt],
+           At = tt[2 * Lt + 1];
+         ht.push(`(${Rt.toPrecision(pt.precision)}, ${(1-At).toPrecision(pt.precision)})`)
+       }
+       return ht.join(", ")
```

#### 20. `bundles/bloxd.io/chunks/js/303.js` (Changed code · before: `L143` → after: `L13819-L13825`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284aR13819) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284a) · [After (L13819-L13825)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/303.js#L13819-L13825) · [Before (L143)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/303.js#L143)

```diff
-       return Me(ee) ? `attribute ${Qe}: ${ne(ee,je)};` : `attribute ${we(ee,le)}${je} ${Qe};`
+       const Rt = tt.getVerticesData(kt.g.PositionKind),
+         At = tt.getVerticesData(kt.g.NormalKind);
+       if (Rt && At) return `\n\tdef Mesh "Geometry"\n\t{\n        uniform token orientation = "${ht}"\n\t\tint[] faceVertexCounts = [${function(tt){const pt=tt.UUt()?.length?tt.getTotalIndices():tt.getTotalVertices();return Array(pt/3).fill(3).join(", ")}(tt)}]\n\t\tint[] faceVer … [truncated]
+       n\ tcolor3f[] primvars: displayColor = [$ {
+         kb(Lt, pt, Lt.length / tt.getTotalVertices())
+       }](\n\ t\ tinterpolation = "vertex"\
+         n\ t\ t)`),ht}(tt,pt)}\n\t\tuniform token subdivisionScheme = "none"\n\t}\n`
```

#### 21. `bundles/bloxd.io/chunks/js/303.js` (Changed code · before: `L147` → after: `L13829`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284aR13829) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284a) · [After (L13829)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/303.js#L13829) · [Before (L147)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/303.js#L147)

```diff
-       return Me(ee) ? `varying ${Qe}: ${ne(ee,je)};` : `varying ${we(ee,le)}${je} ${Qe};`
+       return `\n        def "Geometry"\n        {\n        ${Tb(tt,pt,ht,Lt)}\n        }\n        `
```

#### 22. `bundles/bloxd.io/chunks/js/303.js` (Changed code · before: `L150-L151` → after: `L13832-L13834`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284aR13832) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284a) · [After (L13832-L13834)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/303.js#L13832-L13834) · [Before (L150-L151)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/303.js#L150-L151)

```diff
-     function Pe(ee, Qe, je) {
-       return Me(ee) ? `uniform ${Qe}: ${ne(ee,je)};` : `uniform ${je} ${Qe};`
+     function rb(tt) {
+       let pt = '#usda 1.0\n    (\n        customLayerData = {\n            string creator = "Babylon.js USDZExportAsync"\n        }\n        defaultPrim = "Root"\n        metersPerUnit = 1\n        upAxis = "Y"\n    )';
+       return pt += tt, fflate.strToU8(pt)
```

#### 23. `bundles/bloxd.io/chunks/js/303.js` (Changed code · before: `L155` → after: `L13838-L13839`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284aR13838) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284a) · [After (L13838-L13839)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/303.js#L13838-L13839) · [Before (L155)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/303.js#L155)

```diff
-       return Me(ee) ? "vertexOutputs.position" : "gl_Position"
+       const pt = tt.m;
+       return `( ${Kb(pt,0)}, ${Kb(pt,4)}, ${Kb(pt,8)}, ${Kb(pt,12)} )`
```

#### 24. `bundles/bloxd.io/chunks/js/303.js` (Changed code · before: `L159` → after: `L13843`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284aR13843) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284a) · [After (L13843)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/303.js#L13843) · [Before (L159)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/303.js#L159)

```diff
-       return Me(ee) ? `@vertex\nfn main(input: VertexInputs) -> FragmentInputs {${Qe}}` : `void main() {${Qe}}`
+       return `(${tt[pt+0]}, ${tt[pt+1]}, ${tt[pt+2]}, ${tt[pt+3]})`
```

#### 25. `bundles/bloxd.io/chunks/js/303.js` (Changed code · before: `L163` → after: `L13847-L13849`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284aR13847) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284a) · [After (L13847-L13849)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/303.js#L13847-L13849) · [Before (L163)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/303.js#L163)

```diff
-       return Me(ee) ? `@fragment\nfn main(input: FragmentInputs) -> FragmentOutputs {${Qe}}` : `void main() {${Qe}}`
+       const ht = "Object_" + tt.uniqueId,
+         Lt = fb(pt);
+       return `def Xform "${ht}" (\n\tprepend references = @./geometries/Geometry_${tt.geometry.uniqueId}.usda@</Geometry>\n\tprepend apiSchemas = ["MaterialBindingAPI"]\n)\n{\n\tmatrix4d xformOp:transform = ${Lt}\n\tuniform token[] xformOpOrder = ["xformOp:transform"]\t\n\n    re … [truncated]
```

#### 26. `bundles/bloxd.io/chunks/js/303.js` (Changed code · before: `L166-L168` → after: `L13852-L13860`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284aR13852) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284a) · [After (L13852-L13860)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/303.js#L13852-L13860) · [Before (L166-L168)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/303.js#L166-L168)

```diff
-     function ve(ee, Qe, je) {
-       if (Me(ee)) {
-         return [`var ${Qe}Sampler: sampler;`, `var ${Qe}: ${"2dArray"===je?"texture_2d_array<f32>":"texture_2d<f32>"};`].join("\n")
+     function qb(tt) {
+       switch (tt) {
+         case Bt.d.TEXTURE_CLAMP_ADDRESSMODE:
+           return "clamp";
+         case Bt.d.TEXTURE_MIRROR_ADDRESSMODE:
+           return "mirror";
+         case Bt.d.TEXTURE_WRAP_ADDRESSMODE:
+         default:
+           return "repeat"
```

#### 27. `bundles/bloxd.io/chunks/js/303.js` (Changed code · before: `L173-L174` → after: `L13864-L13865`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284aR13864) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284a) · [After (L13864-L13865)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/303.js#L13864-L13865) · [Before (L173-L174)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/303.js#L173-L174)

```diff
-     function Se(ee, Qe, je) {
-       return Me(ee) ? `textureSample(${Qe}, ${Qe}Sampler, ${je})` : `texture2D(${Qe}, ${je})`
+     function ob(tt) {
+       return `(${tt.x}, ${tt.y})`
```

#### 28. `bundles/bloxd.io/chunks/js/303.js` (Changed code · before: `L177-L182` → after: `L13868-L13869`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284aR13868) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284a) · [After (L13868-L13869)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/303.js#L13868-L13869) · [Before (L177-L182)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/303.js#L177-L182)

```diff
-     function he(ee, Qe, je, le, ae) {
-       if (Me(ee)) {
-         return `${ae?"textureSampleLevel":"textureSample"}(${Qe}, ${Qe}Sampler, ${je}, ${re(ee,`round(${le})`)}${ae?`, ${ae}`:""})`
-       }
-       const Re = Ye(ee, "vec3", je, le);
-       return ae ? `textureLod(${Qe}, ${Re}, ${ae})` : `texture(${Qe}, ${Re})`
+     function Ib(tt) {
+       return `(${tt.r}, ${tt.g}, ${tt.b})`
```

#### 29. `bundles/bloxd.io/chunks/js/303.js` (Changed code · before: `L186` → after: `L13873-L13982`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284aR13873) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284a) · [After (L13873-L13982)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/303.js#L13873-L13982) · [Before (L186)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/303.js#L186)

```diff
-       return Me(ee) ? "!baseColor\\=\\w+\\(diffuseSampler,diffuseSamplerSampler,fragmentInputs\\.vDiffuseUV\\+uvOffset\\);" : "!baseColor\\=\\w+\\(diffuseSampler,vDiffuseUV\\+uvOffset\\);"
+       return "image/jpeg" === tt || "image/png" === tt
+     }
+ 
+     function Yb(tt, pt, ht, Rt, At, bt) {
+       const Ut = tt.getInternalTexture().uniqueId + "_" + tt.invertY,
+         et = tt.mimeType || (0, Gt.b)(tt.getInternalTexture()?.url ?? ""),
+         kt = Qb(et) ? et : "image/png",
+         mt = "image/jpeg" === kt ? "jpg" : "png";
+       At[Ut] = {
+         texture: tt,
+         mimeType: kt,
+         ext: mt
+       };
+       const Tt = tt.coordinatesIndex > 0 ? "st" + tt.coordinatesIndex : "st",
+         Ot = new Lt.Vector2(tt.uScale, tt.vScale),
+         rt = new Lt.Vector2(tt.uOffset, tt.vOffset),
+ ... (94 more added lines; see GitHub link above)
```

#### 30. `bundles/bloxd.io/chunks/js/303.js` (Changed code · before: `L190-L193` → after: `L13986-L14212`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284aR13986) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284a) · [After (L13986-L14212)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/303.js#L13986-L14212) · [Before (L190-L193)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/303.js#L190-L193)

```diff
-       return Me(ee) ? {
-         "!varying vMainUV1: vec2f;": "centroid varying vMainUV1: vec2f;"
-       } : {
-         "!varying vec2 vMainUV1;": "#ifdef WEBGL2\ncentroid varying vec2 vMainUV1;\n#else\nvarying vec2 vMainUV1;\n#endif"
+       tt.computeWorldMatrix(!0);
+       const pt = tt.getWorldMatrix().clone(),
+         ht = tt.bJ().useRightHandedSystem;
+       let Lt = tt.material?._getEffectiveOrientation(tt) ?? tt.sideOrientation,
+         bt = !ht,
+         Ut = tt.parent;
+       for (; Ut;) {
+         if (Fh(Ut, ht) && null === Ut.parent) {
+           ht || (pt.multiplyToRef(Ut.getWorldMatrix().invert(), pt), Lt = Lt === At.b.ClockWiseSideOrientation ? At.b.CounterClockWiseSideOrientation : At.b.ClockWiseSideOrientation), bt = !1;
+           break
+         }
+         Ut = Ut.parent
+       }
+       return pt.determinant() < 0 && Rt.Tools.Warn(`Mesh ${tt.name} has a negative scale, which may look incorrect in destinations like QuickLook.`), {
+         matrix: pt,
+         windingOrder: Lt === At.b.ClockWiseSideOrientation ? "leftHanded" : "rightHanded",
+ ... (211 more added lines; see GitHub link above)
```

#### 31. `bundles/bloxd.io/chunks/js/303.js` (Changed code · before: `L197-L198` → after: `L14216-L14217`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284aR14216) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284a) · [After (L14216-L14217)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/303.js#L14216-L14217) · [Before (L197-L198)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/303.js#L197-L198)

```diff
-     function ge(ee, Qe) {
-       return Me(ee) ? `vertexInputs.${Qe}` : Qe
+     function lb(tt) {
+       return "string" === typeof tt?.name
```

#### 32. `bundles/bloxd.io/chunks/js/303.js` (Changed code · before: `L202` → after: `L14223`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284aR14223) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284a) · [After (L14223)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/303.js#L14223) · [Before (L202)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/303.js#L202)

```diff
-       return Me(ee) ? `vertexOutputs.${Qe}` : Qe
+       Object.prototype.hasOwnProperty.call(tt.metadata, Xb) || (tt.metadata[Xb] = []), tt.metadata[Xb].push(pt)
```

#### 33. `bundles/bloxd.io/chunks/js/303.js` (Changed code · before: `L205-L206` → after: `L14226-L14229`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284aR14226) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284a) · [After (L14226-L14229)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/303.js#L14226-L14229) · [Before (L205-L206)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/303.js#L205-L206)

```diff
-     function Be(ee, Qe) {
-       return Me(ee) ? `fragmentInputs.${Qe}` : Qe
+     function Wb(tt) {
+       return (pt, ht) => {
+         pt[sb] = tt
+       }
```

#### 34. `bundles/bloxd.io/chunks/js/303.js` (Changed code · before: `L209-L210` → after: `L14232-L14237`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284aR14232) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284a) · [After (L14232-L14237)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/303.js#L14232-L14237) · [Before (L209-L210)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/303.js#L209-L210)

```diff
-     function ze(ee, Qe) {
-       return Me(ee) ? `uniforms.${Qe}` : Qe
+     function ub() {
+       return (tt, pt) => db(pt, {
+         kind: "none",
+         prop: String(pt.name),
+         ignore: !0
+       })
```

#### 35. `bundles/bloxd.io/chunks/js/303.js` (Changed code · before: `L213-L214` → after: `L14240-L14245`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284aR14240) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284a) · [After (L14240-L14245)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/303.js#L14240-L14245) · [Before (L213-L214)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/303.js#L213-L214)

```diff
-     function Le(ee, Qe, je) {
-       return Me(ee) ? `frame.${Qe}` : je
+     function Pb(tt) {
+       return (pt, ht) => db(ht, {
+         kind: "attr",
+         prop: String(ht.name),
+         ...tt
+       })
```

#### 36. `bundles/bloxd.io/chunks/js/303.js` (Changed code · before: `L218` → after: `L14249-L14253`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284aR14249) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284a) · [After (L14249-L14253)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/303.js#L14249-L14253) · [Before (L218)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/303.js#L218)

```diff
-       return Me(ee) ? "scene.vEyePosition" : "vEyePosition"
+       return (pt, ht) => db(ht, {
+         kind: "elem",
+         prop: String(ht.name),
+         ...tt
+       })
```

#### 37. `bundles/bloxd.io/chunks/js/303.js` (Changed code · before: `L222` → after: `L14257-L14263`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284aR14257) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284a) · [After (L14257-L14263)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/303.js#L14257-L14263) · [Before (L222)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/303.js#L222)

```diff
-       return Me(ee) ? "mesh.visibility" : "visibility"
+       const pt = "function" === typeof tt ? tt : tt?.constructor,
+         ht = pt?.[Symbol.metadata];
+       if (!ht) return [];
+       const Lt = [];
+       let Rt = ht;
+       for (; Rt;) Object.prototype.hasOwnProperty.call(Rt, Xb) && Lt.push(...Rt[Xb]), Rt = Object.getPrototypeOf(Rt);
+       return Lt
```

#### 38. `bundles/bloxd.io/chunks/js/303.js` (Changed code · before: `L226` → after: `L14267-L14268`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284aR14267) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284a) · [After (L14267-L14268)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/303.js#L14267-L14268) · [Before (L226)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/303.js#L226)

```diff
-       return Me(ee) ? "fragmentInputs.position" : "gl_FragCoord"
+       const pt = tt?.constructor?.[sb];
+       return pt || void 0
```

#### 39. `bundles/bloxd.io/chunks/js/303.js` (Changed code · before: `L230` → after: `L14272`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284aR14272) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284a) · [After (L14272)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/303.js#L14272) · [Before (L230)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/303.js#L230)

```diff
-       return Me(ee) ? "fragmentOutputs.color" : "gl_FragColor"
+       return /^[A-Za-z_][A-Za-z0-9._-]*$/.test(tt)
```

#### 40. `bundles/bloxd.io/chunks/js/303.js` (Changed code · before: `L233-L234` → after: `L14275-L14295`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284aR14275) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284a) · [After (L14275-L14295)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/303.js#L14275-L14295) · [Before (L233-L234)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/303.js#L233-L234)

```diff
-     function We(ee, Qe) {
-       return Me(ee) ? `dpdx(${Qe})` : `dFdx(${Qe})`
+     function Zb(tt) {
+       if (lb(tt)) return tt;
+       const pt = (tt ?? "").trim();
+       if (!pt) return {
+         name: ""
+       };
+       const ht = pt.indexOf(":");
+       if (-1 === ht) return {
+         name: pt
+       };
+       if (-1 !== pt.indexOf(":", ht + 1)) return {
+         name: pt
+       };
+       const Lt = pt.slice(0, ht),
+         Rt = pt.slice(ht + 1);
+       return vb(Lt) && vb(Rt) ? {
+ ... (5 more added lines; see GitHub link above)
```

#### 41. `bundles/bloxd.io/chunks/js/303.js` (Changed code · before: `L238` → after: `L14299`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284aR14299) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284a) · [After (L14299)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/303.js#L14299) · [Before (L238)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/303.js#L238)

```diff
-       return Me(ee) ? `dpdy(${Qe})` : `dFdy(${Qe})`
+       return pt ? `${pt}:${tt}` : tt
```

#### 42. `bundles/bloxd.io/chunks/js/303.js` (Changed code · before: `L241-L242` → after: `L14312-L14323`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284aR14312) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284a) · [After (L14312-L14323)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/303.js#L14312-L14323) · [Before (L241-L242)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/303.js#L241-L242)

```diff
-     function ye(ee, Qe) {
-       return Me(ee) ? `inverseSqrt(${Qe})` : `inversesqrt(${Qe})`
+     function xb(tt) {
+       const pt = tt?.eps ?? Nb.eps;
+       return {
+         eps: pt,
+         maxDecimalsCap: tt?.maxDecimalsCap ?? Nb.maxDecimalsCap,
+         trimTrailingZeros: tt?.trimTrailingZeros ?? Nb.trimTrailingZeros,
+         fixedDecimals: tt?.fixedDecimals,
+         allowScientific: tt?.allowScientific ?? Nb.allowScientific,
+         snapNearZero: tt?.snapNearZero ?? Nb.snapNearZero,
+         zeroThreshold: tt?.zeroThreshold ?? pt,
+         perAttributeEps: tt?.perAttributeEps
+       }
```

#### 43. `bundles/bloxd.io/chunks/js/303.js` (Changed code · before: `L245-L246` → after: `L14326-L14351`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284aR14326) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284a) · [After (L14326-L14351)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/303.js#L14326-L14351) · [Before (L245-L246)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/303.js#L245-L246)

```diff
-     function Ie(ee, Qe, je, le) {
-       return Me(ee) ? `select(${le}, ${je}, ${Qe})` : `((${Qe}) ? (${je}) : (${le}))`
+     function Hb(tt) {
+       return {
+         number: xb(tt?.number)
+       }
+     }
+     class Vb {
+       constructor(tt) {
+         if (this.o = tt, this._o = tt.number, !Number.isFinite(this._o.eps) || this._o.eps <= 0) throw new Error("opts.eps must be a finite, positive number")
+       }
+       toString(tt) {
+         if (!Number.isFinite(tt)) throw new Error(`Cannot format non-finite number: ${tt}`);
+         const pt = this._o,
+           ht = this._clampInt(pt.maxDecimalsCap ?? 15, 0, 20),
+           Lt = pt.trimTrailingZeros ?? !0,
+           Rt = pt.snapNearZero ?? !0,
+           At = pt.zeroThreshold ?? pt.eps,
+ ... (10 more added lines; see GitHub link above)
```

#### 44. `bundles/bloxd.io/chunks/js/303.js` (Changed code · before: `L249-L250` → after: `L14354-L14355`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284aR14354) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284a) · [After (L14354-L14355)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/303.js#L14354-L14355) · [Before (L249-L250)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/303.js#L249-L250)

```diff
-     function He(ee, Qe, je) {
-       return Me(ee) ? `((${Qe}) - (${je}) * floor((${Qe}) / (${je})))` : `mod(${Qe}, ${je})`
+     function cb(tt) {
+       return tt instanceof Date
```

#### 45. `bundles/bloxd.io/chunks/js/303.js` (Changed code · before: `L253-L254` → after: `L14358-L14359`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284aR14358) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284a) · [After (L14358-L14359)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/303.js#L14358-L14359) · [Before (L253-L254)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/303.js#L253-L254)

```diff
-     function se(ee, Qe, je) {
-       return Me(ee) ? `${Qe} = vec4f(${je}, ${Qe}.a);` : `${Qe}.rgb = ${je};`
+     function zb(tt) {
+       return "string" === typeof tt
```

#### 46. `bundles/bloxd.io/chunks/js/303.js` (Changed code · before: `L257-L258` → after: `L14362-L14363`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284aR14362) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284a) · [After (L14362-L14363)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/303.js#L14362-L14363) · [Before (L257-L258)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/303.js#L257-L258)

```diff
-     function be(ee, Qe, je) {
-       return Me(ee) ? `${Qe} = vec4f(${Qe}.rgb * (${je}), ${Qe}.a);` : `${Qe}.rgb *= ${je};`
+     function ab(tt) {
+       return "string" === typeof tt || "number" === typeof tt || "boolean" === typeof tt || "bigint" === typeof tt || cb(tt)
```

#### 47. `bundles/bloxd.io/chunks/js/303.js` (Changed code · before: `L261-L262` → after: `L14366-L16059`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284aR14366) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284a) · [After (L14366-L16059)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/303.js#L14366-L16059) · [Before (L261-L262)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/303.js#L261-L262)

```diff
-     function de(ee, Qe, je) {
-       return Me(ee) ? `${Qe} = vec4f(${je}, ${Qe}.w);` : `${Qe}.xyz = ${je};`
+     function Eb(tt) {
+       return "number" === typeof tt || "boolean" === typeof tt || "bigint" === typeof tt || cb(tt)
+     }
+     class Sb {
+       constructor(tt, pt) {
+         this._ns = new Map, this._prefixCount = 0, this._builder = tt, this._format = Hb(pt), this._nFmt = new Vb(this._format)
+       }
+       withNamespace() {
+         for (var tt = arguments.length, pt = new Array(tt), ht = 0; ht < tt; ht++) pt[ht] = arguments[ht];
+         for (const Lt of pt) this._assignNamespace(Lt);
+         return this
+       }
+       serialize(tt, pt) {
+         if (!(pt = pt ?? nb(tt))) throw new Error("can not find name for given object");
+         const ht = Zb(pt);
+         ht.ns && this._assignNamespace(ht.ns, "xmlns"), this._gatherNamespaces(tt, new WeakSet);
+ ... (1678 more added lines; see GitHub link above)
```

#### 48. `bundles/bloxd.io/chunks/js/303.js` (Changed code · before: `L270-L271` → after: `L16062-L16072`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284aR16062) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284a) · [After (L16062-L16072)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/303.js#L16062-L16072) · [Before (L270-L271)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/303.js#L270-L271)

```diff
-       static GetShadersRepository() {
-         return 0 === (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0) ? le.ShadersRepository : le.ShadersRepositoryWGSL
+       static async SerializeToMemoryAsync(tt) {
+         const pt = new Array;
+         let ht = 0;
+         for (var Lt = arguments.length, Rt = new Array(Lt > 1 ? Lt - 1 : 0), At = 1; At < Lt; At++) Rt[At - 1] = arguments[At];
+         if (await tt.serializeAsync((function(tt, Lt, Rt) {
+             pt.push(Lt), ht += Lt.length
+           }), ...Rt), !ht) return;
+         const bt = new Uint8Array(ht);
+         let Ut = 0;
+         for (const Gt of pt) bt.set(Gt, Ut), Ut += Gt.length;
+         return bt
```

#### 49. `bundles/bloxd.io/chunks/js/303.js` (Changed code · before: `L273-L274` → after: `L16074-L16187`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284aR16074) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284a) · [After (L16074-L16187)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/303.js#L16074-L16187) · [Before (L273-L274)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/303.js#L273-L274)

```diff
-       static GetShadersStore() {
-         return 0 === (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0) ? le.ShadersStore : le.ShadersStoreWGSL
+     }
+     class aU {}
+     aU.FFLATEUrl = "https://unpkg.com/fflate@0.8.2";
+     class EU {
+       constructor() {
+         let tt = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
+           pt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Number.MIN_SAFE_INTEGER,
+           ht = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1;
+         this._from = tt, this._to = pt, this._step = ht, this._i = tt
+       }
+       next() {
+         if (this._i < this._to) throw new Error("ST_ResourceID out of bound");
+         const tt = this._i;
+         return this._i += this._step, tt
+       }
+       reset() {
+ ... (98 more added lines; see GitHub link above)
```

#### 50. `bundles/bloxd.io/chunks/js/303.js` (Changed code · before: `L276-L277` → after: `L16189-L16191`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284aR16189) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284a) · [After (L16189-L16191)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/303.js#L16189-L16191) · [Before (L276-L277)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/303.js#L276-L277)

```diff
-       static GetIncludesShadersStore() {
-         return 0 === (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0) ? le.IncludesShadersStore : le.IncludesShadersStoreWGSL
+       _handleBabylonTo3mfMatrixTransformToRef(tt, pt) {
+         const ht = tt.multiplyToRef(SU._R_BJS_TO_3MF, nt.c.Zero()).m;
+         return pt.values = [ht[0], ht[1], ht[2], ht[4], ht[5], ht[6], ht[8], ht[9], ht[10], ht[12], ht[13], ht[14]], pt
```

#### 51. `bundles/bloxd.io/chunks/js/303.js` (Changed code · before: `L280` → after: `L16194-L16197`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284aR16194) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284a) · [After (L16194-L16197)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/303.js#L16194-L16197) · [Before (L280)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/303.js#L280)

```diff
-     le.ShadersRepository = "src/Shaders/", le.ShadersStore = {}, le.IncludesShadersStore = {}, le.ShadersRepositoryWGSL = "src/ShadersWGSL/", le.ShadersStoreWGSL = {}, le.IncludesShadersStoreWGSL = {}
+     SU.DefaultOptions = {
+       unit: bU.meter,
+       exportInstances: !1
+     }, SU._PositionKind = "position", SU._R_BJS_TO_3MF = nt.c.RotationX(Math.PI / 2).multiply(nt.c.Scaling(1, -1, 1))
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/304.js` (pj3onf.6e808522 → 8wx45.6e265ffb)

- **File**: `bundles/bloxd.io/chunks/js/304.js` (22 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedc)

#### 1. `bundles/bloxd.io/chunks/js/304.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedcR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedc) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/304.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/304.js#L4)

```diff
-   45481: (ee, Qe, je) => {
+   41251: (tt, pt, ht) => {
```

#### 2. `bundles/bloxd.io/chunks/js/304.js` (Changed code · before: `L6` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedcR6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedc) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/304.js#L6) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/304.js#L6)

```diff
-       noaDevTools: () => Ke
+       d: () => Rt
```

#### 3. `bundles/bloxd.io/chunks/js/304.js` (Changed code · before: `L8-L247` → after: `L8-L11`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedcR8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedc) · [After (L8-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/304.js#L8-L11) · [Before (L8-L247)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/304.js#L8-L247)

```diff
-     var le = je(41303),
-       Me = je(41289),
-       ae = je(2981),
-       Re = je(2119),
-       ne = je(45257);
- 
-     function Ye(ee) {
-       const {
-         CK: Qe
-       } = ee, je = Qe.engine, le = {
-         width: je.getRenderWidth(),
-         height: je.getRenderHeight()
-       };
-       return {
-         canvas: je.getRenderingCanvas(),
-         maxTextureSize: je.getCaps().maxTextureSize,
- ... (224 more removed lines; see GitHub link above)
+     var Lt = ht(41258);
+     class Rt {
+       static get LastCreatedEngine() {
+         return 0 === this.Instances.length ? null : this.Instances[this.Instances.length - 1]
```

#### 4. `bundles/bloxd.io/chunks/js/304.js` (Changed code · before: `L249-L250` → after: `L13-L14`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedcR13) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedc) · [After (L13-L14)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/304.js#L13-L14) · [Before (L249-L250)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/304.js#L249-L250)

```diff
-       snapshotNextFrame() {
-         return (0, ne.k)(Ye((0, ae.i)()))
+       static get LastCreatedScene() {
+         return this._LastCreatedScene
```

#### 5. `bundles/bloxd.io/chunks/js/304.js` (Changed code · before: `L254` → after: `L19`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedcR19) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedc) · [After (L19)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/304.js#L19) · [Before (L254)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/304.js#L254)

```diff
-   45257: (ee, Qe, je) => {
+   41246: (tt, pt, ht) => {
```

#### 6. `bundles/bloxd.io/chunks/js/304.js` (Changed code · before: `L256-L258` → after: `L21`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedcR21) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedc) · [After (L21)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/304.js#L21) · [Before (L256-L258)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/304.js#L256-L258)

```diff
-       d: () => ne,
-       g: () => re,
-       k: () => Ye
+       d: () => Lt
```

#### 7. `bundles/bloxd.io/chunks/js/304.js` (Changed code · before: `L260-L327` → after: `L23-L30`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedcR23) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedc) · [After (L23-L30)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/304.js#L23-L30) · [Before (L260-L327)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/304.js#L260-L327)

```diff
-     var le = je(2132);
-     const Me = 33177600,
-       ae = 3e4;
-     let Re = !1;
- 
-     function ne(ee, Qe, je) {
-       let le = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {};
-       const {
-         scale: ne = 1,
-         type: Ye = "image/png",
-         quality: re
-       } = le;
-       return ee.UK() ? Re ? Promise.reject(new Error("A screenshot is already being taken")) : (Re = !0, new Promise(((le, oe) => {
-         let Ke, ie = 2,
-           Ae = null;
-         const we = () => {
- ... (52 more removed lines; see GitHub link above)
+     class Lt {
+       static SetMatrixPrecision(tt) {
+         if (Lt.MatrixTrackPrecisionChange = !1, tt && !Lt.MatrixUse64Bits && Lt.MatrixTrackedMatrices)
+           for (let pt = 0; pt < Lt.MatrixTrackedMatrices.length; ++pt) {
+             const tt = Lt.MatrixTrackedMatrices[pt],
+               ht = tt._m;
+             tt._m = new Array(16);
+             for (let pt = 0; pt < 16; ++pt) tt._m[pt] = ht[pt]
```

#### 8. `bundles/bloxd.io/chunks/js/304.js` (Changed code · before: `L329-L349` → after: `L32`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedcR32) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedc) · [After (L32)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/304.js#L32) · [Before (L329-L349)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/304.js#L329-L349)

```diff
-         }))
-       }))) : Promise.reject(new Error("Screenshots need a game to be running"))
-     }
- 
-     function Ye(ee) {
-       return ee.UK() ? new Promise(((Qe, je) => {
-         let le;
-         const Me = ee.onFrameDrawn((() => {
-           Me(), clearTimeout(le), createImageBitmap(ee.canvas).then(Qe, je)
-         }));
-         le = setTimeout((() => {
-           Me(), je(new Error("No frame was drawn to take"))
-         }), ae)
-       })) : Promise.reject(new Error("No game is drawing"))
-     }
-     async function re(ee, Qe, je) {
- ... (5 more removed lines; see GitHub link above)
+         Lt.MatrixUse64Bits = tt, Lt.MatrixCurrentType = Lt.MatrixUse64Bits ? Array : Float32Array, Lt.MatrixTrackedMatrices = null
```

#### 9. `bundles/bloxd.io/chunks/js/304.js` (Changed code · before: `L353` → after: `L37`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedcR37) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedc) · [After (L37)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/304.js#L37) · [Before (L353)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/304.js#L353)

```diff
-   41303: (ee, Qe, je) => {
+   41274: (tt, pt, ht) => {
```

#### 10. `bundles/bloxd.io/chunks/js/304.js` (Changed code · before: `L356-L357` → after: `L40-L44`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedcR40) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedc) · [After (L40-L44)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/304.js#L40-L44) · [Before (L356-L357)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/304.js#L356-L357)

```diff
-       h: () => ne,
-       j: () => Re
+       f: () => et,
+       i: () => Gt,
+       m: () => Lt,
+       q: () => At,
+       t: () => bt
```

#### 11. `bundles/bloxd.io/chunks/js/304.js` (Changed code · before: `L359-L361` → after: `L46`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedcR46) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedc) · [After (L46)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/304.js#L46) · [Before (L359-L361)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/304.js#L359-L361)

```diff
-     var le = je(41299),
-       Me = je(41305);
-     let ae = 0;
+     class Lt {}
```

#### 12. `bundles/bloxd.io/chunks/js/304.js` (Changed code · before: `L363-L367` → after: `L48-L49`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedcR48) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedc) · [After (L48-L49)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/304.js#L48-L49) · [Before (L363-L367)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/304.js#L363-L367)

```diff
-     function Re(ee, Qe) {
-       const je = ee;
-       je._noaFaceGroups = null !== Qe && void 0 !== Qe ? Qe : null, je._noaFaceEpoch = -1, je._noaFaceMask = -1, je._noaFaceCount = -1, je._noaFaceMaterial = null;
-       const le = ee.fT;
-       le && 1 === le.length && (le[0].indexStart = 0, le[0].indexCount = ee.getTotalIndices())
+     function Rt(tt) {
+       tt.updateFlag = Lt._UpdateFlagSeed++
```

#### 13. `bundles/bloxd.io/chunks/js/304.js` (Changed code · before: `L370-L377` → after: `L52-L88`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedcR52) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedc) · [After (L52-L88)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/304.js#L52-L88) · [Before (L370-L377)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/304.js#L370-L377)

```diff
-     function ne(ee, Qe) {
-       if (Qe) {
-         ae++;
-         for (const Qe of ee) {
-           const ee = Qe._noaFaceGroups;
-           ee && Re(Qe, ee)
-         }
-       } else ae = Math.max(0, ae - 1)
+     function At(tt, pt, ht) {
+       let Lt = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0;
+       const Rt = tt.bUt(),
+         At = pt.bUt(),
+         bt = Rt[0],
+         Ut = Rt[1],
+         Gt = Rt[2],
+         et = Rt[3],
+         kt = Rt[4],
+         mt = Rt[5],
+         Tt = Rt[6],
+         Ot = Rt[7],
+         rt = Rt[8],
+         ft = Rt[9],
+         Kt = Rt[10],
+         it = Rt[11],
+ ... (21 more added lines; see GitHub link above)
```

#### 14. `bundles/bloxd.io/chunks/js/304.js` (Changed code · before: `L381-L437` → after: `L92-L93`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedcR92) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedc) · [After (L92-L93)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/304.js#L92-L93) · [Before (L381-L437)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/304.js#L381-L437)

```diff
-       let Me = -1,
-         ae = 0;
-       for (let Re = 0; Re < le.f; Re++) {
-         const je = ee[Re],
-           ne = ee[Re + 1];
-         ne > je && Qe & 1 << le.c[Re] && (Me < 0 && (Me = je), ae = ne)
-       }
-       return Me < 0 ? (je[0] = 0, je[1] = 0, 0) : (je[0] = Me, je[1] = ae - Me, ae - Me)
-     }
-     class re {
-       constructor(ee, Qe) {
-         this.tK = ee, this.engine = Qe, this.epoch = 0, this.eyeX = NaN, this.eyeY = NaN, this.eyeZ = NaN, this.focalPx = NaN, this.culling = !1, this.range = new Int32Array(2)
-       }
-       apply(ee, Qe) {
-         if (!Qe) return;
-         const je = Qe.getProjectionMatrix().m,
- ... (41 more removed lines; see GitHub link above)
+       let Lt = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0;
+       At(tt, pt, ht.bUt(), Lt), Rt(ht)
```

#### 15. `bundles/bloxd.io/chunks/js/304.js` (Changed code · before: `L450` → after: `L97-L99`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedcR97) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedc) · [After (L97-L99)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/304.js#L97-L99) · [Before (L450)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/304.js#L450)

```diff
-       ee._data = Qe
+       let ht = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
+       const Lt = tt.bUt();
+       pt[ht] = Lt[0], pt[ht + 1] = Lt[1], pt[ht + 2] = Lt[2], pt[ht + 3] = Lt[3], pt[ht + 4] = Lt[4], pt[ht + 5] = Lt[5], pt[ht + 6] = Lt[6], pt[ht + 7] = Lt[7], pt[ht + 8] = Lt[8], pt[ht + 9] = Lt[9], pt[ht + 10] = Lt[10], pt[ht + 11] = Lt[11], pt[ht + 12] = Lt[12], pt[ht + 13]  … [truncated]
```

#### 16. `bundles/bloxd.io/chunks/js/304.js` (Changed code · before: `L453-L478` → after: `L102-L104`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedcR102) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedc) · [After (L102-L104)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/304.js#L102-L104) · [Before (L453-L478)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/304.js#L453-L478)

```diff
-     function ne(ee) {
-       var Qe, je;
-       (null !== (Qe = null === (je = ee.getBuffer()) || void 0 === je ? void 0 : je.capacity) && void 0 !== Qe ? Qe : 0) > 0 && (le.add(ee), 0 === Me ? Re(ee, null) : ae.add(ee))
-     }
- 
-     function Ye(ee) {
-       Me++;
-       for (const je of function(ee) {
-           const Qe = new Set;
-           for (const Me of ee) {
-             const ee = Me.geometry;
-             for (const Me of Object.values(null !== (je = null === ee || void 0 === ee ? void 0 : ee.getVertexBuffers()) && void 0 !== je ? je : {})) {
-               var je;
-               const ee = Me.getWrapperBuffer();
-               le.has(ee) && Qe.add(ee)
-             }
- ... (10 more removed lines; see GitHub link above)
+     function Gt(tt, pt) {
+       const ht = et(tt, pt.bUt());
+       return ht && Rt(pt), ht
```

#### 17. `bundles/bloxd.io/chunks/js/304.js` (Changed code · before: `L481-L486` → after: `L107-L162`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedcR107) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedc) · [After (L107-L162)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/304.js#L107-L162) · [Before (L481-L486)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/304.js#L481-L486)

```diff
-     function re(ee) {
-       const Qe = ee.getBuffer();
-       if (!Qe || !(Qe.capacity > 0)) return;
-       const je = ee._engine,
-         le = new Uint8Array(Qe.capacity);
-       je.bindArrayBuffer(Qe), je._gl.getBufferSubData(je._gl.ARRAY_BUFFER, 0, le), je._resetVertexBufferBinding(), Re(ee, le)
+     function et(tt, pt) {
+       const ht = tt.bUt(),
+         Lt = ht[0],
+         Rt = ht[1],
+         At = ht[2],
+         bt = ht[3],
+         Ut = ht[4],
+         Gt = ht[5],
+         et = ht[6],
+         kt = ht[7],
+         mt = ht[8],
+         Tt = ht[9],
+         Ot = ht[10],
+         rt = ht[11],
+         ft = ht[12],
+         Kt = ht[13],
+ ... (40 more added lines; see GitHub link above)
```

#### 18. `bundles/bloxd.io/chunks/js/304.js` (Changed code · before: `L489` → after: `L166`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedcR166) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedc) · [After (L166)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/304.js#L166) · [Before (L489)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/304.js#L489)

```diff
-   41299: (ee, Qe, je) => {
+   41225: (tt, pt, ht) => {
```

#### 19. `bundles/bloxd.io/chunks/js/304.js` (Changed code · before: `L492-L522` → after: `L169-L174`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedcR169) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedc) · [After (L169-L174)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/304.js#L169-L174) · [Before (L492-L522)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/304.js#L492-L522)

```diff
-       f: () => ae,
-       h: () => Ye,
-       l: () => le,
-       o: () => ne,
-       r: () => Me,
-       u: () => re
-     });
-     const le = 6,
-       Me = [0, 2, 4, 1, 3, 5, 0, 2],
-       ae = 6,
-       Re = [1, 0, 3, 2, 5, 4];
-     for (let oe = ae; oe < Me.length; oe++)
-       if (Me[oe] !== Me[oe - ae]) throw new Error("FACE_LAYOUT must repeat a prefix of its base groups");
-     const ne = Me.length + 1,
-       Ye = (() => {
-         const ee = [];
- ... (15 more removed lines; see GitHub link above)
+       g: () => rt,
+       k: () => It,
+       n: () => it,
+       p: () => mt,
+       s: () => Tt,
+       w: () => Ot
```

#### 20. `bundles/bloxd.io/chunks/js/304.js` (Changed code · before: `L524-L544` → after: `L176-L487`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedcR176) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedc) · [After (L176-L487)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/304.js#L176-L487) · [Before (L524-L544)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/304.js#L524-L544)

```diff
-     var le = je(41299);
-     const Me = 1 / 16,
-       ae = 1 / 64,
-       Re = 2048;
-     le.l;
- 
-     function ne(ee, Qe, je) {
-       return Math.min(Math.abs(ee[0] * Qe), Math.abs(ee[5] * je)) / 2
-     }
- 
-     function Ye(ee, Qe) {
-       return Me + ae * ee * ee / Qe
-     }
- 
-     function re(ee, Qe, je, Me, ae) {
-       const Re = le.o;
- ... (5 more removed lines; see GitHub link above)
+     var Lt = ht(41232),
+       Rt = ht(41239),
+       At = ht(41246),
+       bt = ht(41251),
+       Ut = ht(41267),
+       Gt = ht(41274),
+       et = ht(41278);
+     const kt = tt => parseInt(tt.toString().replace(/\W/g, ""));
+     class mt {
+       constructor() {
+         let tt = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
+           pt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
+         this.x = tt, this.y = pt
+       }
+       toString() {
+         return `{X: ${this.x} Y: ${this.y}}`
+ ... (296 more added lines; see GitHub link above)
```

#### 21. `bundles/bloxd.io/chunks/js/304.js` (Changed code · before: `L546-L558` → after: `L489-L629`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedcR489) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedc) · [After (L489-L629)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/304.js#L489-L629) · [Before (L546-L558)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/304.js#L546-L558)

```diff
-     const Ke = (() => {
-         const ee = [];
-         for (let Qe = 0; Qe < le.r.length; Qe++) {
-           let je = 0;
-           for (let Me = Qe + 1; Me <= le.r.length; Me++) {
-             const ae = 1 << le.r[Me - 1];
-             if (je & ae) break;
-             je |= ae, ee.push({
-               start: Qe,
-               end: Me,
-               vQ: je
-             })
-           }
+     mt._V8PerformanceHack = new mt(.5, .5), mt._ZeroReadOnly = mt.Zero();
+     class Tt {
+       get x() {
+         return this._x
+       }
+       set x(tt) {
+         this._x = tt, this._isDirty = !0
+       }
+       get y() {
+         return this._y
+       }
+       set y(tt) {
+         this._y = tt, this._isDirty = !0
+       }
+       get z() {
+         return this._z
+ ... (125 more added lines; see GitHub link above)
```

#### 22. `bundles/bloxd.io/chunks/js/304.js` (Changed code · before: `L561-L603` → after: `L632-L2916`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedcR632) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedc) · [After (L632-L2916)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/304.js#L632-L2916) · [Before (L561-L603)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/304.js#L561-L603)

```diff
-       })(),
-       ie = [];
- 
-     function Ae(ee, Qe) {
-       const je = le.h[Qe];
-       return ee[je + 1] - ee[je]
-     }
- 
-     function we(ee, Qe, je) {
-       let Me = 0;
-       for (let Re = 0; Re < le.l; Re++) Ae(ee, Re) > 0 && (Me |= 1 << Re);
-       if (0 === (Qe &= Me)) return 0;
-       if (Qe === Me) return je[0] = 0, je[1] = ee[le.f], 1;
-       let ae = null,
-         ne = 1 / 0;
-       for (const re of function(ee) {
- ... (27 more removed lines; see GitHub link above)
+       }
+       equals(tt) {
+         return tt && this._x === tt._x && this._y === tt._y && this._z === tt._z
+       }
+       equalsWithEpsilon(tt) {
+         let pt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Lt.d;
+         return tt && (0, Ut.WithinEpsilon)(this._x, tt._x, pt) && (0, Ut.WithinEpsilon)(this._y, tt._y, pt) && (0, Ut.WithinEpsilon)(this._z, tt._z, pt)
+       }
+       Jkt(tt, pt, ht) {
+         return this._x === tt && this._y === pt && this._z === ht
+       }
+       multiplyInPlace(tt) {
+         return this._x *= tt._x, this._y *= tt._y, this._z *= tt._z, this._isDirty = !0, this
+       }
+       multiply(tt) {
+         return this.multiplyByFloats(tt._x, tt._y, tt._z)
+ ... (2269 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/305.js` (pj3onf.6e808522 → 8wx45.6e265ffb)

- **File**: `bundles/bloxd.io/chunks/js/305.js` (99 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8e)

#### 1. `bundles/bloxd.io/chunks/js/305.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8eR2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8e) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/305.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/305.js#L2)

```diff
- export const ids = [305, 306];
+ export const ids = [305];
```

#### 2. `bundles/bloxd.io/chunks/js/305.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8eR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8e) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/305.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/305.js#L4)

```diff
-   44675: (ee, Qe, je) => {
+   41329: (tt, pt, ht) => {
```

#### 3. `bundles/bloxd.io/chunks/js/305.js` (Changed code · before: `L7` → after: `L7-L9`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8eR7) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8e) · [After (L7-L9)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/305.js#L7-L9) · [Before (L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/305.js#L7)

```diff
-       e: () => ie
+       e: () => Tt,
+       g: () => ft,
+       h: () => Ot
```

#### 4. `bundles/bloxd.io/chunks/js/305.js` (Changed code · before: `L9-L92` → after: `L11-L14`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8eR11) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8e) · [After (L11-L14)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/305.js#L11-L14) · [Before (L9-L92)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/305.js#L9-L92)

```diff
-     var le = je(44416),
-       Me = je(44419),
-       ae = je(40916),
-       Re = je(41046),
-       ne = je(44679),
-       Ye = je(44643),
-       re = je(40959);
-     let oe = (() => {
-         var ee;
-         let Qe, je, Ye = ne.b,
-           re = [],
-           oe = [],
-           Ke = [],
-           ie = [];
-         return ee = class extends Ye {
-           constructor(ee, Qe, je, Me) {
- ... (68 more removed lines; see GitHub link above)
+     var Lt = ht(41239),
+       Rt = ht(41232),
+       At = ht(41267),
+       bt = ht(41278);
```

#### 5. `bundles/bloxd.io/chunks/js/305.js` (Changed code · before: `L94-L95` → after: `L16-L29`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8eR16) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8e) · [After (L16-L29)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/305.js#L16-L29) · [Before (L94-L95)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/305.js#L94-L95)

```diff
-     function ie() {
-       Ke || (Ke = !0, Ye.b.AddNodeConstructor("Light_Type_3", ((ee, Qe) => () => new oe(ee, ae.q.Zero(), Qe))), (0, re.e)("BABYLON.HemisphericLight", oe))
+     function Ut(tt) {
+       return Math.pow(tt, Rt.i)
+     }
+ 
+     function Gt(tt) {
+       return tt <= .04045 ? .0773993808 * tt : Math.pow(.947867299 * (tt + .055), 2.4)
+     }
+ 
+     function et(tt) {
+       return Math.pow(tt, Rt.e)
+     }
+ 
+     function kt(tt) {
+       return tt <= .0031308 ? 12.92 * tt : 1.055 * Math.pow(tt, .41666) - .055
```

#### 6. `bundles/bloxd.io/chunks/js/305.js` (Changed code · before: `L104-L107` → after: `L32-L36`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8eR32) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8e) · [After (L32-L36)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/305.js#L32-L36) · [Before (L104-L107)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/305.js#L104-L107)

```diff
-       static GetPlanes(ee) {
-         const Qe = [];
-         for (let je = 0; je < 6; je++) Qe.push(new le.c(0, 0, 0, 0));
-         return Me.GetPlanesToRef(ee, Qe), Qe
+       constructor() {
+         let tt = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
+           pt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
+           ht = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
+         this.r = tt, this.g = pt, this.b = ht
```

#### 7. `bundles/bloxd.io/chunks/js/305.js` (Changed code · before: `L109-L111` → after: `L38-L39`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8eR38) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8e) · [After (L38-L39)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/305.js#L38-L39) · [Before (L109-L111)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/305.js#L109-L111)

```diff
-       static GetNearPlaneToRef(ee, Qe) {
-         const je = ee.m;
-         Qe.normal.x = je[3] + je[2], Qe.normal.y = je[7] + je[6], Qe.normal.z = je[11] + je[10], Qe.d = je[15] + je[14], Qe.normalize()
+       toString() {
+         return "{R: " + this.r + " G:" + this.g + " B:" + this.b + "}"
```

#### 8. `bundles/bloxd.io/chunks/js/305.js` (Changed code · before: `L113-L115` → after: `L41-L42`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8eR41) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8e) · [After (L41-L42)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/305.js#L41-L42) · [Before (L113-L115)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/305.js#L113-L115)

```diff
-       static GetFarPlaneToRef(ee, Qe) {
-         const je = ee.m;
-         Qe.normal.x = je[3] - je[2], Qe.normal.y = je[7] - je[6], Qe.normal.z = je[11] - je[10], Qe.d = je[15] - je[14], Qe.normalize()
+       getClassName() {
+         return "Color3"
```

#### 9. `bundles/bloxd.io/chunks/js/305.js` (Changed code · before: `L117-L119` → after: `L44-L46`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8eR44) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8e) · [After (L44-L46)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/305.js#L44-L46) · [Before (L117-L119)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/305.js#L117-L119)

```diff
-       static GetLeftPlaneToRef(ee, Qe) {
-         const je = ee.m;
-         Qe.normal.x = je[3] + je[0], Qe.normal.y = je[7] + je[4], Qe.normal.z = je[11] + je[8], Qe.d = je[15] + je[12], Qe.normalize()
+       getHashCode() {
+         let tt = 255 * this.r | 0;
+         return tt = 397 * tt ^ 255 * this.g, tt = 397 * tt ^ 255 * this.b, tt
```

#### 10. `bundles/bloxd.io/chunks/js/305.js` (Changed code · before: `L121-L123` → after: `L48-L50`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8eR48) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8e) · [After (L48-L50)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/305.js#L48-L50) · [Before (L121-L123)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/305.js#L121-L123)

```diff
-       static GetRightPlaneToRef(ee, Qe) {
-         const je = ee.m;
-         Qe.normal.x = je[3] - je[0], Qe.normal.y = je[7] - je[4], Qe.normal.z = je[11] - je[8], Qe.d = je[15] - je[12], Qe.normalize()
+       toArray(tt) {
+         let pt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
+         return tt[pt] = this.r, tt[pt + 1] = this.g, tt[pt + 2] = this.b, this
```

#### 11. `bundles/bloxd.io/chunks/js/305.js` (Changed code · before: `L125-L127` → after: `L52-L54`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8eR52) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8e) · [After (L52-L54)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/305.js#L52-L54) · [Before (L125-L127)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/305.js#L125-L127)

```diff
-       static GetTopPlaneToRef(ee, Qe) {
-         const je = ee.m;
-         Qe.normal.x = je[3] - je[1], Qe.normal.y = je[7] - je[5], Qe.normal.z = je[11] - je[9], Qe.d = je[15] - je[13], Qe.normalize()
+       Gm(tt) {
+         let pt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
+         return mt.FromArrayToRef(tt, pt, this), this
```

#### 12. `bundles/bloxd.io/chunks/js/305.js` (Changed code · before: `L129-L131` → after: `L56-L58`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8eR56) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8e) · [After (L56-L58)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/305.js#L56-L58) · [Before (L129-L131)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/305.js#L129-L131)

```diff
-       static GetBottomPlaneToRef(ee, Qe) {
-         const je = ee.m;
-         Qe.normal.x = je[3] + je[1], Qe.normal.y = je[7] + je[5], Qe.normal.z = je[11] + je[9], Qe.d = je[15] + je[13], Qe.normalize()
+       toColor4() {
+         let tt = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1;
+         return new Tt(this.r, this.g, this.b, tt)
```

#### 13. `bundles/bloxd.io/chunks/js/305.js` (Changed code · before: `L133-L134` → after: `L60-L61`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8eR60) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8e) · [After (L60-L61)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/305.js#L60-L61) · [Before (L133-L134)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/305.js#L133-L134)

```diff
-       static GetPlanesToRef(ee, Qe) {
-         Me.GetNearPlaneToRef(ee, Qe[0]), Me.GetFarPlaneToRef(ee, Qe[1]), Me.GetLeftPlaneToRef(ee, Qe[2]), Me.GetRightPlaneToRef(ee, Qe[3]), Me.GetTopPlaneToRef(ee, Qe[4]), Me.GetBottomPlaneToRef(ee, Qe[5])
+       bUt() {
+         return [this.r, this.g, this.b]
```

#### 14. `bundles/bloxd.io/chunks/js/305.js` (Changed code · before: `L136-L139` → after: `L63-L64`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8eR63) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8e) · [After (L63-L64)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/305.js#L63-L64) · [Before (L136-L139)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/305.js#L136-L139)

```diff
-       static IsPointInFrustum(ee, Qe) {
-         for (let je = 0; je < 6; je++)
-           if (Qe[je].dotCoordinate(ee) < 0) return !1;
-         return !0
+       toLuminance() {
+         return .3 * this.r + .59 * this.g + .11 * this.b
```

#### 15. `bundles/bloxd.io/chunks/js/305.js` (Changed code · before: `L141-L150` → after: `L66-L67`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8eR66) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8e) · [After (L66-L67)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/305.js#L66-L67) · [Before (L141-L150)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/305.js#L141-L150)

```diff
-     }
-   },
-   41618: (ee, Qe, je) => {
-     je.d(Qe, {
-       c: () => Me
-     });
-     var le = je(40916);
-     class Me {
-       constructor(ee, Qe, je, Me) {
-         this.normal = new le.q(ee, Qe, je), this.d = Me
+       multiply(tt) {
+         return new mt(this.r * tt.r, this.g * tt.g, this.b * tt.b)
```

#### 16. `bundles/bloxd.io/chunks/js/305.js` (Changed code · before: `L152-L153` → after: `L69-L70`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8eR69) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8e) · [After (L69-L70)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/305.js#L69-L70) · [Before (L152-L153)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/305.js#L152-L153)

```diff
-       XRe() {
-         return [this.normal.x, this.normal.y, this.normal.z, this.d]
+       multiplyToRef(tt, pt) {
+         return pt.r = this.r * tt.r, pt.g = this.g * tt.g, pt.b = this.b * tt.b, pt
```

#### 17. `bundles/bloxd.io/chunks/js/305.js` (Changed code · before: `L155-L156` → after: `L72-L73`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8eR72) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8e) · [After (L72-L73)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/305.js#L72-L73) · [Before (L155-L156)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/305.js#L155-L156)

```diff
-       clone() {
-         return new Me(this.normal.x, this.normal.y, this.normal.z, this.d)
+       multiplyInPlace(tt) {
+         return this.r *= tt.r, this.g *= tt.g, this.b *= tt.b, this
```

#### 18. `bundles/bloxd.io/chunks/js/305.js` (Changed code · before: `L158-L159` → after: `L75-L76`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8eR75) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8e) · [After (L75-L76)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/305.js#L75-L76) · [Before (L158-L159)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/305.js#L158-L159)

```diff
-       getClassName() {
-         return "Plane"
+       multiplyByFloats(tt, pt, ht) {
+         return new mt(this.r * tt, this.g * pt, this.b * ht)
```

#### 19. `bundles/bloxd.io/chunks/js/305.js` (Changed code · before: `L161-L182` → after: `L78-L79`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8eR78) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8e) · [After (L78-L79)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/305.js#L78-L79) · [Before (L161-L182)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/305.js#L161-L182)

```diff
-       getHashCode() {
-         let ee = this.normal.getHashCode();
-         return ee = 397 * ee ^ this.d, ee
-       }
-       normalize() {
-         const ee = Math.sqrt(this.normal.x * this.normal.x + this.normal.y * this.normal.y + this.normal.z * this.normal.z);
-         let Qe = 0;
-         return 0 !== ee && (Qe = 1 / ee), this.normal.x *= Qe, this.normal.y *= Qe, this.normal.z *= Qe, this.d *= Qe, this
-       }
-       transform(ee) {
-         const Qe = Me._TmpMatrix;
-         ee.invertToRef(Qe);
-         const je = Qe.m,
-           le = this.normal.x,
-           ae = this.normal.y,
-           Re = this.normal.z,
- ... (6 more removed lines; see GitHub link above)
+       divide(tt) {
+         throw new ReferenceError("Can not divide a color")
```

#### 20. `bundles/bloxd.io/chunks/js/305.js` (Changed code · before: `L184-L205` → after: `L81-L82`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8eR81) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8e) · [After (L81-L82)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/305.js#L81-L82) · [Before (L184-L205)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/305.js#L184-L205)

```diff
-       dotCoordinate(ee) {
-         return this.normal.x * ee.x + this.normal.y * ee.y + this.normal.z * ee.z + this.d
-       }
-       copyFromPoints(ee, Qe, je) {
-         const le = Qe.x - ee.x,
-           Me = Qe.y - ee.y,
-           ae = Qe.z - ee.z,
-           Re = je.x - ee.x,
-           ne = je.y - ee.y,
-           Ye = je.z - ee.z,
-           re = Me * Ye - ae * ne,
-           oe = ae * Re - le * Ye,
-           Ke = le * ne - Me * Re,
-           ie = Math.sqrt(re * re + oe * oe + Ke * Ke);
-         let Ae;
-         return Ae = 0 !== ie ? 1 / ie : 0, this.normal.x = re * Ae, this.normal.y = oe * Ae, this.normal.z = Ke * Ae, this.d = -(this.normal.x * ee.x + this.normal.y * ee.y + this.normal.z * ee.z), this
- ... (6 more removed lines; see GitHub link above)
+       divideToRef(tt, pt) {
+         throw new ReferenceError("Can not divide a color")
```

#### 21. `bundles/bloxd.io/chunks/js/305.js` (Changed code · before: `L207-L208` → after: `L84-L85`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8eR84) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8e) · [After (L84-L85)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/305.js#L84-L85) · [Before (L207-L208)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/305.js#L207-L208)

```diff
-       static FromArray(ee) {
-         return new Me(ee[0], ee[1], ee[2], ee[3])
+       divideInPlace(tt) {
+         throw new ReferenceError("Can not divide a color")
```

#### 22. `bundles/bloxd.io/chunks/js/305.js` (Changed code · before: `L210-L212` → after: `L87-L88`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8eR87) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8e) · [After (L87-L88)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/305.js#L87-L88) · [Before (L210-L212)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/305.js#L210-L212)

```diff
-       static FromPoints(ee, Qe, je) {
-         const le = new Me(0, 0, 0, 0);
-         return le.copyFromPoints(ee, Qe, je), le
+       minimizeInPlace(tt) {
+         return this.minimizeInPlaceFromFloats(tt.r, tt.g, tt.b)
```

#### 23. `bundles/bloxd.io/chunks/js/305.js` (Changed code · before: `L214-L216` → after: `L90-L91`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8eR90) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8e) · [After (L90-L91)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/305.js#L90-L91) · [Before (L214-L216)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/305.js#L214-L216)

```diff
-       static FromPositionAndNormal(ee, Qe) {
-         const je = new Me(0, 0, 0, 0);
-         return this.FromPositionAndNormalToRef(ee, Qe, je)
+       maximizeInPlace(tt) {
+         return this.maximizeInPlaceFromFloats(tt.r, tt.g, tt.b)
```

#### 24. `bundles/bloxd.io/chunks/js/305.js` (Changed code · before: `L218-L219` → after: `L93-L94`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8eR93) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8e) · [After (L93-L94)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/305.js#L93-L94) · [Before (L218-L219)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/305.js#L218-L219)

```diff
-       static FromPositionAndNormalToRef(ee, Qe, je) {
-         return je.normal.fC(Qe), je.normal.normalize(), je.d = -ee.dot(je.normal), je
+       minimizeInPlaceFromFloats(tt, pt, ht) {
+         return this.r = Math.min(tt, this.r), this.g = Math.min(pt, this.g), this.b = Math.min(ht, this.b), this
```

#### 25. `bundles/bloxd.io/chunks/js/305.js` (Changed code · before: `L221-L223` → after: `L96-L97`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8eR96) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8e) · [After (L96-L97)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/305.js#L96-L97) · [Before (L221-L223)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/305.js#L221-L223)

```diff
-       static SignedDistanceToPlaneFromPositionAndNormal(ee, Qe, je) {
-         const Me = -(Qe.x * ee.x + Qe.y * ee.y + Qe.z * ee.z);
-         return le.q.Dot(je, Qe) + Me
+       maximizeInPlaceFromFloats(tt, pt, ht) {
+         return this.r = Math.max(tt, this.r), this.g = Math.max(pt, this.g), this.b = Math.max(ht, this.b), this
```

#### 26. `bundles/bloxd.io/chunks/js/305.js` (Changed code · before: `L225-L234` → after: `L99-L100`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8eR99) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8e) · [After (L99-L100)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/305.js#L99-L100) · [Before (L225-L234)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/305.js#L225-L234)

```diff
-     }
-     Me._TmpMatrix = le.b.Identity()
-   },
-   41958: (ee, Qe, je) => {
-     je.d(Qe, {
-       b: () => le
-     });
-     class le {
-       constructor(ee, Qe, je, le) {
-         this.x = ee, this.y = Qe, this.width = je, this.height = le
+       floorToRef(tt) {
+         throw new ReferenceError("Can not floor a color")
```

#### 27. `bundles/bloxd.io/chunks/js/305.js` (Changed code · before: `L236-L237` → after: `L102-L103`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8eR102) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8e) · [After (L102-L103)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/305.js#L102-L103) · [Before (L236-L237)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/305.js#L236-L237)

```diff
-       toGlobal(ee, Qe) {
-         return new le(this.x * ee, this.y * Qe, this.width * ee, this.height * Qe)
+       floor() {
+         throw new ReferenceError("Can not floor a color")
```

#### 28. `bundles/bloxd.io/chunks/js/305.js` (Changed code · before: `L239-L240` → after: `L105-L106`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8eR105) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8e) · [After (L105-L106)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/305.js#L105-L106) · [Before (L239-L240)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/305.js#L239-L240)

```diff
-       toGlobalToRef(ee, Qe, je) {
-         return je.x = this.x * ee, je.y = this.y * Qe, je.width = this.width * ee, je.height = this.height * Qe, this
+       fractToRef(tt) {
+         throw new ReferenceError("Can not fract a color")
```

#### 29. `bundles/bloxd.io/chunks/js/305.js` (Changed code · before: `L242-L243` → after: `L108-L109`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8eR108) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8e) · [After (L108-L109)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/305.js#L108-L109) · [Before (L242-L243)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/305.js#L242-L243)

```diff
-       clone() {
-         return new le(this.x, this.y, this.width, this.height)
+       fract() {
+         throw new ReferenceError("Can not fract a color")
```

#### 30. `bundles/bloxd.io/chunks/js/305.js` (Changed code · before: `L245-L286` → after: `L111-L112`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8eR111) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8e) · [After (L111-L112)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/305.js#L111-L112) · [Before (L245-L286)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/305.js#L245-L286)

```diff
-     }
-   },
-   42664: (ee, Qe, je) => {
-     je.d(Qe, {
-       c: () => ae
-     });
-     var le = je(42668);
-     const Me = (ee, Qe, je) => ee ? ee.getClassName && "Mesh" === ee.getClassName() ? null : !ee.getClassName || "SubMesh" !== ee.getClassName() && "PhysicsBody" !== ee.getClassName() ? ee.clone ? ee.clone() : Array.isArray(ee) ? ee.slice() : je && "object" === typeof ee ? {
-       ...ee
-     } : null : ee.clone(Qe) : null;
-     class ae {
-       static DeepCopy(ee, Qe, je, ae) {
-         let Re = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
-         const ne = function(ee) {
-           const Qe = [];
-           do {
- ... (26 more removed lines; see GitHub link above)
+       equals(tt) {
+         return tt && this.r === tt.r && this.g === tt.g && this.b === tt.b
```

#### 31. `bundles/bloxd.io/chunks/js/305.js` (Changed code · before: `L288-L331` → after: `L114-L147`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8eR114) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8e) · [After (L114-L147)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/305.js#L114-L147) · [Before (L288-L331)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/305.js#L288-L331)

```diff
-     }
-   },
-   41789: (ee, Qe, je) => {
-     function le() {
-       return "xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx".replace(/[xy]/g, (ee => {
-         const Qe = 16 * Math.random() | 0;
-         return ("x" === ee ? Qe : 3 & Qe | 8).toString(16)
-       }))
-     }
-     je.d(Qe, {
-       d: () => le
-     })
-   },
-   42668: (ee, Qe, je) => {
-     je.d(Qe, {
-       d: () => le
- ... (28 more removed lines; see GitHub link above)
+       equalsFloats(tt, pt, ht) {
+         return this.Jkt(tt, pt, ht)
+       }
+       Jkt(tt, pt, ht) {
+         return this.r === tt && this.g === pt && this.b === ht
+       }
+       equalsWithEpsilon(tt) {
+         let pt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Rt.d;
+         return (0, At.WithinEpsilon)(this.r, tt.r, pt) && (0, At.WithinEpsilon)(this.g, tt.g, pt) && (0, At.WithinEpsilon)(this.b, tt.b, pt)
+       }
+       Of() {
+         throw new ReferenceError("Can not negate a color")
+       }
+       negateInPlace() {
+         throw new ReferenceError("Can not negate a color")
+       }
+ ... (18 more added lines; see GitHub link above)
```

#### 32. `bundles/bloxd.io/chunks/js/305.js` (Changed code · before: `L333-L355` → after: `L149`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8eR149) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8e) · [After (L149)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/305.js#L149) · [Before (L333-L355)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/305.js#L333-L355)

```diff
-         const Me = Array.isArray(Qe) ? Qe[0] : Qe;
-         if (void 0 !== je && !le._CheckLimit(Me, je)) return;
-         const ae = le._FormatMessage(Me),
-           Re = this._Levels[ee],
-           ne = Array.isArray(Qe) ? Qe.slice(1) : [];
-         Re.logFunc && Re.logFunc("BJS - " + ae, ...ne);
-         const Ye = `<div style='color:${Re.color}'>${ae}</div><br>`;
-         le._AddLogEntry(Ye), le._GenerateLimitMessage(Me, ee)
-       }
-       static get LogCache() {
-         return le._LogCache
-       }
-       static ClearLogCache() {
-         le._LogCache = "", le._LogLimitOutputs = {}, le.errorsCount = 0
-       }
-       static set LogLevels(ee) {
- ... (7 more removed lines; see GitHub link above)
+         return ht.r = (0, At.Clamp)(this.r, tt, pt), ht.g = (0, At.Clamp)(this.g, tt, pt), ht.b = (0, At.Clamp)(this.b, tt, pt), ht
```

#### 33. `bundles/bloxd.io/chunks/js/305.js` (Changed code · before: `L357-L412` → after: `L151-L152`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8eR151) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8e) · [After (L151-L152)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/305.js#L151-L152) · [Before (L357-L412)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/305.js#L357-L412)

```diff
-     }
-     le.NoneLogLevel = 0, le.MessageLogLevel = 1, le.WarningLogLevel = 2, le.ErrorLogLevel = 4, le.AllLogLevel = 7, le.MessageLimitReached = "Too many %TYPE%s (%LIMIT%), no more %TYPE%s will be reported for this message.", le._LogCache = "", le._LogLimitOutputs = {}, le._Levels =  … [truncated]
-       color: "white",
-       logFunc: console.log,
-       name: "Log"
-     }, {
-       color: "orange",
-       logFunc: console.warn,
-       name: "Warn"
-     }, {}, {
-       color: "red",
-       logFunc: console.error,
-       name: "Error"
-     }], le.errorsCount = 0, le.Log = le._LogEnabled.bind(le, le.MessageLogLevel), le.Warn = le._LogEnabled.bind(le, le.WarningLogLevel), le.Error = le._LogEnabled.bind(le, le.ErrorLogLevel)
-   },
-   68143: (ee, Qe, je) => {
- ... (40 more removed lines; see GitHub link above)
+       add(tt) {
+         return new mt(this.r + tt.r, this.g + tt.g, this.b + tt.b)
```

#### 34. `bundles/bloxd.io/chunks/js/305.js` (Changed code · before: `L414-L416` → after: `L154-L155`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8eR154) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8e) · [After (L154-L155)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/305.js#L154-L155) · [Before (L414-L416)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/305.js#L414-L416)

```diff
-       bind() {
-         let ee = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
-         super.bind(ee), this._drawWrapper.effect.setFloat2("texelSize", this.texelSize.x, this.texelSize.y)
+       addInPlace(tt) {
+         return this.r += tt.r, this.g += tt.g, this.b += tt.b, this
```

#### 35. `bundles/bloxd.io/chunks/js/305.js` (Changed code · before: `L418-L445` → after: `L157-L158`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8eR157) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8e) · [After (L157-L158)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/305.js#L157-L158) · [Before (L418-L445)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/305.js#L418-L445)

```diff
-     }
-     oe.VertexUrl = "fxaa", oe.FragmentUrl = "fxaa", oe.Uniforms = ["texelSize"];
-     class Ke extends ae.e {
-       getClassName() {
-         return "FxaaPostProcess"
-       }
-       constructor(ee, Qe) {
-         let je = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null,
-           Me = arguments.length > 3 ? arguments[3] : void 0,
-           ae = arguments.length > 4 ? arguments[4] : void 0,
-           Re = arguments.length > 5 ? arguments[5] : void 0,
-           ne = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : 0;
-         const Ye = {
-           uniforms: oe.Uniforms,
-           size: "number" === typeof Qe ? Qe : void 0,
-           camera: je,
- ... (12 more removed lines; see GitHub link above)
+       addInPlaceFromFloats(tt, pt, ht) {
+         return this.r += tt, this.g += pt, this.b += ht, this
```

#### 36. `bundles/bloxd.io/chunks/js/305.js` (Changed code · before: `L447-L448` → after: `L160-L161`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8eR160) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8e) · [After (L160-L161)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/305.js#L160-L161) · [Before (L447-L448)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/305.js#L447-L448)

```diff
-       static _Parse(ee, Qe, je, le) {
-         return Re.c.Parse((() => new Ke(ee.name, ee.options, Qe, ee.renderTargetSamplingMode, je.Dw(), ee.reusable)), ee, je, le)
+       addToRef(tt, pt) {
+         return pt.r = this.r + tt.r, pt.g = this.g + tt.g, pt.b = this.b + tt.b, pt
```

#### 37. `bundles/bloxd.io/chunks/js/305.js` (Changed code · before: `L450-L459` → after: `L163-L164`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8eR163) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8e) · [After (L163-L164)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/305.js#L163-L164) · [Before (L450-L459)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/305.js#L450-L459)

```diff
-     }
-     var ie = je(42668),
-       Ae = je(44522),
-       we = je(57636),
-       fe = je(57622),
-       Ne = je(44319);
-     const Pe = 0;
-     class me {
-       constructor(ee, Qe, je) {
-         this.name = ee, this._parentTask = Qe, this._context = je, this.disabled = !1
+       subtract(tt) {
+         return new mt(this.r - tt.r, this.g - tt.g, this.b - tt.b)
```

#### 38. `bundles/bloxd.io/chunks/js/305.js` (Changed code · before: `L461-L462` → after: `L166-L167`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8eR166) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8e) · [After (L166-L167)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/305.js#L166-L167) · [Before (L461-L462)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/305.js#L461-L462)

```diff
-       setInitializeFunc(ee) {
-         this._initFunc = ee
+       subtractToRef(tt, pt) {
+         return pt.r = this.r - tt.r, pt.g = this.g - tt.g, pt.b = this.b - tt.b, pt
```

#### 39. `bundles/bloxd.io/chunks/js/305.js` (Changed code · before: `L464-L465` → after: `L169-L170`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8eR169) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8e) · [After (L169-L170)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/305.js#L169-L170) · [Before (L464-L465)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/305.js#L464-L465)

```diff
-       setExecuteFunc(ee) {
-         this._executeFunc = ee
+       Ikt(tt) {
+         return this.r -= tt.r, this.g -= tt.g, this.b -= tt.b, this
```

#### 40. `bundles/bloxd.io/chunks/js/305.js` (Changed code · before: `L467-L468` → after: `L172-L173`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8eR172) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8e) · [After (L172-L173)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/305.js#L172-L173) · [Before (L467-L468)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/305.js#L467-L468)

```diff
-       _execute() {
-         this.disabled || this._executeFunc(this._context)
+       subtractFromFloats(tt, pt, ht) {
+         return new mt(this.r - tt, this.g - pt, this.b - ht)
```

#### 41. `bundles/bloxd.io/chunks/js/305.js` (Changed code · before: `L470-L471` → after: `L175-L176`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8eR175) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8e) · [After (L175-L176)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/305.js#L175-L176) · [Before (L470-L471)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/305.js#L470-L471)

```diff
-       _initialize() {
-         this._initFunc?.(this._context)
+       subtractFromFloatsToRef(tt, pt, ht, Lt) {
+         return Lt.r = this.r - tt, Lt.g = this.g - pt, Lt.b = this.b - ht, Lt
```

#### 42. `bundles/bloxd.io/chunks/js/305.js` (Changed code · before: `L473-L474` → after: `L178-L179`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8eR178) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8e) · [After (L178-L179)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/305.js#L178-L179) · [Before (L473-L474)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/305.js#L473-L474)

```diff
-       _isValid() {
-         return void 0 !== this._executeFunc ? null : "Execute function is not set (call setExecuteFunc to set it)"
+       clone() {
+         return new mt(this.r, this.g, this.b)
```

#### 43. `bundles/bloxd.io/chunks/js/305.js` (Changed code · before: `L476-L480` → after: `L181-L182`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8eR181) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8e) · [After (L181-L182)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/305.js#L181-L182) · [Before (L476-L480)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/305.js#L476-L480)

```diff
-       _dispose() {}
-     }
-     class pe extends me {
-       static IsObjectListPass(ee) {
-         return void 0 !== ee.setObjectList
+       Jw(tt) {
+         return this.r = tt.r, this.g = tt.g, this.b = tt.b, this
```

#### 44. `bundles/bloxd.io/chunks/js/305.js` (Changed code · before: `L482-L483` → after: `L184-L185`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8eR184) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8e) · [After (L184-L185)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/305.js#L184-L185) · [Before (L482-L483)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/305.js#L482-L483)

```diff
-       get objectList() {
-         return this._objectList
+       MLt(tt, pt, ht) {
+         return this.r = tt, this.g = pt, this.b = ht, this
```

#### 45. `bundles/bloxd.io/chunks/js/305.js` (Changed code · before: `L485-L486` → after: `L187-L188`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8eR187) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8e) · [After (L187-L188)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/305.js#L187-L188) · [Before (L485-L486)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/305.js#L485-L486)

```diff
-       setObjectList(ee) {
-         this._objectList = ee
+       set(tt, pt, ht) {
+         return this.MLt(tt, pt, ht)
```

#### 46. `bundles/bloxd.io/chunks/js/305.js` (Changed code · before: `L488-L489` → after: `L190-L191`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8eR190) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8e) · [After (L190-L191)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/305.js#L190-L191) · [Before (L488-L489)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/305.js#L488-L489)

```diff
-       constructor(ee, Qe, je, le) {
-         super(ee, Qe, je), this._engine = le
+       Eht(tt) {
+         return this.r = this.g = this.b = tt, this
```

#### 47. `bundles/bloxd.io/chunks/js/305.js` (Changed code · before: `L491-L493` → after: `L193-L197`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8eR193) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8e) · [After (L193-L197)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/305.js#L193-L197) · [Before (L491-L493)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/305.js#L491-L493)

```diff
-       _isValid() {
-         const ee = super._isValid();
-         return ee || (void 0 !== this._objectList ? null : "Object list is not set (call setObjectList to set it)")
+       toHexString() {
+         const tt = Math.round(255 * this.r),
+           pt = Math.round(255 * this.g),
+           ht = Math.round(255 * this.b);
+         return "#" + (0, At.ToHex)(tt) + (0, At.ToHex)(pt) + (0, At.ToHex)(ht)
```

#### 48. `bundles/bloxd.io/chunks/js/305.js` (Changed code · before: `L495-L498` → after: `L199-L268`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8eR199) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8e) · [After (L199-L268)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/305.js#L199-L268) · [Before (L495-L498)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/305.js#L495-L498)

```diff
-     }
-     class ce extends me {
-       static IsRenderPass(ee) {
-         return void 0 !== ee.setRenderTarget
+       fromHexString(tt) {
+         return "#" !== tt.substring(0, 1) || 7 !== tt.length || (this.r = parseInt(tt.substring(1, 3), 16) / 255, this.g = parseInt(tt.substring(3, 5), 16) / 255, this.b = parseInt(tt.substring(5, 7), 16) / 255), this
+       }
+       toHSV() {
+         return this.toHSVToRef(new mt)
+       }
+       toHSVToRef(tt) {
+         const pt = this.r,
+           ht = this.g,
+           Lt = this.b,
+           Rt = Math.max(pt, ht, Lt),
+           At = Math.min(pt, ht, Lt);
+         let bt = 0,
+           Ut = 0;
+         const Gt = Rt,
+           et = Rt - At;
+ ... (54 more added lines; see GitHub link above)
```

#### 49. `bundles/bloxd.io/chunks/js/305.js` (Changed code · before: `L500-L501` → after: `L270-L288`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8eR270) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8e) · [After (L270-L288)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/305.js#L270-L288) · [Before (L500-L501)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/305.js#L500-L501)

```diff
-       get renderTarget() {
-         return this._renderTarget
+       static Hermite(tt, pt, ht, Lt, Rt) {
+         const At = Rt * Rt,
+           bt = Rt * At,
+           Ut = 2 * bt - 3 * At + 1,
+           Gt = -2 * bt + 3 * At,
+           et = bt - 2 * At + Rt,
+           kt = bt - At,
+           Tt = tt.r * Ut + ht.r * Gt + pt.r * et + Lt.r * kt,
+           Ot = tt.g * Ut + ht.g * Gt + pt.g * et + Lt.g * kt,
+           rt = tt.b * Ut + ht.b * Gt + pt.b * et + Lt.b * kt;
+         return new mt(Tt, Ot, rt)
+       }
+       static Hermite1stDerivative(tt, pt, ht, Lt, Rt) {
+         const At = mt.Black();
+         return this.Hermite1stDerivativeToRef(tt, pt, ht, Lt, Rt, At), At
+       }
+ ... (3 more added lines; see GitHub link above)
```

#### 50. `bundles/bloxd.io/chunks/js/305.js` (Changed code · before: `L503-L504` → after: `L290-L291`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8eR290) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8e) · [After (L290-L291)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/305.js#L290-L291) · [Before (L503-L504)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/305.js#L503-L504)

```diff
-       get renderTargetDepth() {
-         return this._renderTargetDepth
+       static Red() {
+         return new mt(1, 0, 0)
```

#### 51. `bundles/bloxd.io/chunks/js/305.js` (Changed code · before: `L506-L507` → after: `L293-L294`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8eR293) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8e) · [After (L293-L294)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/305.js#L293-L294) · [Before (L506-L507)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/305.js#L506-L507)

```diff
-       get frameGraphRenderTarget() {
-         return this._frameGraphRenderTarget
+       static Green() {
+         return new mt(0, 1, 0)
```

#### 52. `bundles/bloxd.io/chunks/js/305.js` (Changed code · before: `L509-L510` → after: `L296-L297`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8eR296) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8e) · [After (L296-L297)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/305.js#L296-L297) · [Before (L509-L510)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/305.js#L509-L510)

```diff
-       constructor(ee, Qe, je, le) {
-         super(ee, Qe, je), this._dependencies = new Set, this.depthReadOnly = !1, this.stencilReadOnly = !1, this._engine = le
+       static Blue() {
+         return new mt(0, 0, 1)
```

#### 53. `bundles/bloxd.io/chunks/js/305.js` (Changed code · before: `L512-L513` → after: `L299-L300`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8eR299) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8e) · [After (L299-L300)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/305.js#L299-L300) · [Before (L512-L513)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/305.js#L512-L513)

```diff
-       setRenderTarget(ee) {
-         this._renderTarget = ee
+       static Black() {
+         return new mt(0, 0, 0)
```

#### 54. `bundles/bloxd.io/chunks/js/305.js` (Changed code · before: `L515-L516` → after: `L302-L303`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8eR302) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8e) · [After (L302-L303)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/305.js#L302-L303) · [Before (L515-L516)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/305.js#L515-L516)

```diff
-       setRenderTargetDepth(ee) {
-         this._renderTargetDepth = ee
+       static get BlackReadOnly() {
+         return mt._BlackReadOnly
```

#### 55. `bundles/bloxd.io/chunks/js/305.js` (Changed code · before: `L518-L522` → after: `L305-L306`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8eR305) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8e) · [After (L305-L306)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/305.js#L305-L306) · [Before (L518-L522)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/305.js#L518-L522)

```diff
-       addDependencies(ee) {
-         if (void 0 !== ee)
-           if (Array.isArray(ee))
-             for (const Qe of ee) this._dependencies.add(Qe);
-           else this._dependencies.add(ee)
+       static White() {
+         return new mt(1, 1, 1)
```

#### 56. `bundles/bloxd.io/chunks/js/305.js` (Changed code · before: `L524-L531` → after: `L308-L309`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8eR308) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8e) · [After (L308-L309)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/305.js#L308-L309) · [Before (L524-L531)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/305.js#L524-L531)

```diff
-       collectDependencies(ee) {
-         const Qe = this._dependencies.keys();
-         for (let je = Qe.next(); !0 !== je.done; je = Qe.next()) ee.add(je.value);
-         if (void 0 !== this._renderTarget)
-           if (Array.isArray(this._renderTarget))
-             for (const je of this._renderTarget) void 0 !== je && ee.add(je);
-           else ee.add(this._renderTarget);
-         void 0 !== this._renderTargetDepth && ee.add(this._renderTargetDepth)
+       static Purple() {
+         return new mt(.5, 0, .5)
```

#### 57. `bundles/bloxd.io/chunks/js/305.js` (Changed code · before: `L533-L536` → after: `L311-L312`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8eR311) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8e) · [After (L311-L312)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/305.js#L311-L312) · [Before (L533-L536)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/305.js#L533-L536)

```diff
-       setOutputLayerAndFaceIndices(ee) {
-         const Qe = this.frameGraphRenderTarget.renderTargetWrapper;
-         if (Qe)
-           for (const je of ee) Qe.setLayerAndFaceIndex(je.targetIndex, je.layerIndex, je.faceIndex)
+       static Magenta() {
+         return new mt(1, 0, 1)
```

#### 58. `bundles/bloxd.io/chunks/js/305.js` (Changed code · before: `L538-L539` → after: `L314-L315`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8eR314) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8e) · [After (L314-L315)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/305.js#L314-L315) · [Before (L538-L539)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/305.js#L538-L539)

```diff
-       _initialize() {
-         this._frameGraphRenderTarget = this._context.createRenderTarget(this.name, this._renderTarget, this._renderTargetDepth, this.depthReadOnly, this.stencilReadOnly), super._initialize()
+       static Yellow() {
+         return new mt(1, 1, 0)
```

#### 59. `bundles/bloxd.io/chunks/js/305.js` (Changed code · before: `L541-L542` → after: `L317-L318`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8eR317) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8e) · [After (L317-L318)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/305.js#L317-L318) · [Before (L541-L542)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/305.js#L541-L542)

```diff
-       _execute() {
-         this._context.bindRenderTarget(this._frameGraphRenderTarget), super._execute(), this._context.restoreDefaultFramebuffer()
+       static Gray() {
+         return new mt(.5, .5, .5)
```

#### 60. `bundles/bloxd.io/chunks/js/305.js` (Changed code · before: `L544-L546` → after: `L320-L321`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8eR320) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8e) · [After (L320-L321)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/305.js#L320-L321) · [Before (L544-L546)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/305.js#L544-L546)

```diff
-       _isValid() {
-         const ee = super._isValid();
-         return ee || (void 0 !== this._renderTarget || void 0 !== this.renderTargetDepth ? null : "Render target and render target depth cannot both be undefined.")
+       static Teal() {
+         return new mt(0, 1, 1)
```

#### 61. `bundles/bloxd.io/chunks/js/305.js` (Changed code · before: `L548-L549` → after: `L323-L324`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8eR323) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8e) · [After (L323-L324)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/305.js#L323-L324) · [Before (L548-L549)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/305.js#L548-L549)

```diff
-       _dispose() {
-         this._frameGraphRenderTarget?.dispose()
+       static Random() {
+         return new mt(Math.random(), Math.random(), Math.random())
```

#### 62. `bundles/bloxd.io/chunks/js/305.js` (Changed code · before: `L552` → after: `L327`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8eR327) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8e) · [After (L327)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/305.js#L327) · [Before (L552)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/305.js#L552)

```diff
-     var ve = je(40942);
+     mt._V8PerformanceHack = new mt(.5, .5, .5), mt._BlackReadOnly = mt.Black();
```

#### 63. `bundles/bloxd.io/chunks/js/305.js` (Changed code · before: `L554-L555` → after: `L329-L334`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8eR329) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8e) · [After (L329-L334)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/305.js#L329-L334) · [Before (L554-L555)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/305.js#L554-L555)

```diff
-       get name() {
-         return this._name
+       constructor() {
+         let tt = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
+           pt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
+           ht = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
+           Lt = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 1;
+         this.r = tt, this.g = pt, this.b = ht, this.a = Lt
```

#### 64. `bundles/bloxd.io/chunks/js/305.js` (Changed code · before: `L557-L558` → after: `L336-L337`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8eR336) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8e) · [After (L336-L337)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/305.js#L336-L337) · [Before (L557-L558)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/305.js#L557-L558)

```diff
-       set name(ee) {
-         this._name = ee
+       bUt() {
+         return [this.r, this.g, this.b, this.a]
```

#### 65. `bundles/bloxd.io/chunks/js/305.js` (Changed code · before: `L560-L561` → after: `L339-L341`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8eR339) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8e) · [After (L339-L341)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/305.js#L339-L341) · [Before (L560-L561)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/305.js#L560-L561)

```diff
-       get disabled() {
-         return this._disabled
+       toArray(tt) {
+         let pt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
+         return tt[pt] = this.r, tt[pt + 1] = this.g, tt[pt + 2] = this.b, tt[pt + 3] = this.a, this
```

#### 66. `bundles/bloxd.io/chunks/js/305.js` (Changed code · before: `L563-L564` → after: `L343-L345`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8eR343) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8e) · [After (L343-L345)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/305.js#L343-L345) · [Before (L563-L564)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/305.js#L563-L564)

```diff
-       set disabled(ee) {
-         this._disabled = ee
+       Gm(tt) {
+         let pt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
+         return this.r = tt[pt], this.g = tt[pt + 1], this.b = tt[pt + 2], this.a = tt[pt + 3], this
```

#### 67. `bundles/bloxd.io/chunks/js/305.js` (Changed code · before: `L566-L567` → after: `L347-L348`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8eR347) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8e) · [After (L347-L348)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/305.js#L347-L348) · [Before (L566-L567)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/305.js#L566-L567)

```diff
-       get passes() {
-         return this._passes
+       equals(tt) {
+         return tt && this.r === tt.r && this.g === tt.g && this.b === tt.b && this.a === tt.a
```

#### 68. `bundles/bloxd.io/chunks/js/305.js` (Changed code · before: `L569-L570` → after: `L350-L351`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8eR350) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8e) · [After (L350-L351)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/305.js#L350-L351) · [Before (L569-L570)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/305.js#L569-L570)

```diff
-       get passesDisabled() {
-         return this._passesDisabled
+       add(tt) {
+         return new Tt(this.r + tt.r, this.g + tt.g, this.b + tt.b, this.a + tt.a)
```

#### 69. `bundles/bloxd.io/chunks/js/305.js` (Changed code · before: `L572-L632` → after: `L353-L354`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8eR353) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8e) · [After (L353-L354)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/305.js#L353-L354) · [Before (L572-L632)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/305.js#L572-L632)

```diff
-       getClassName() {
-         return "FrameGraphTask"
-       }
-       initAsync() {
-         return Promise.resolve()
-       }
-       isReady() {
-         return !0
-       }
-       dispose() {
-         this._reset(), this.onTexturesAllocatedObservable.clear(), this.onBeforeTaskExecute.clear(), this.onAfterTaskExecute.clear()
-       }
-       constructor(ee, Qe) {
-         this._passes = [], this._passesDisabled = [], this._disabled = !1, this.onTexturesAllocatedObservable = new ve.e, this.onBeforeTaskExecute = new ve.e, this.onAfterTaskExecute = new ve.e, this.name = ee, this._frameGraph = Qe, this._reset()
-       }
-       _reset() {
- ... (45 more removed lines; see GitHub link above)
+       addToRef(tt, pt) {
+         return pt.r = this.r + tt.r, pt.g = this.g + tt.g, pt.b = this.b + tt.b, pt.a = this.a + tt.a, pt
```

#### 70. `bundles/bloxd.io/chunks/js/305.js` (Changed code · before: `L634-L651` → after: `L356-L357`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8eR356) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8e) · [After (L356-L357)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/305.js#L356-L357) · [Before (L634-L651)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/305.js#L634-L651)

```diff
-       _execute() {
-         const ee = this._disabled && this._passesDisabled.length > 0 ? this._passesDisabled : this._passes;
-         this.onBeforeTaskExecute.notifyObservers(this), this._frameGraph.engine._debugPushGroup?.(`${this.getClassName()} (${this.name})`);
-         try {
-           for (const Qe of ee) Qe._execute()
-         } finally {
-           this._frameGraph.engine._debugPopGroup?.()
-         }
-         this.onAfterTaskExecute.notifyObservers(this)
-       }
-       _initializePasses() {
-         this._frameGraph.engine._debugPushGroup?.(`${this.getClassName()} (${this.name})`);
-         try {
-           for (const ee of this._passes) ee._initialize();
-           for (const ee of this._passesDisabled) ee._initialize()
-         } finally {
- ... (2 more removed lines; see GitHub link above)
+       addInPlace(tt) {
+         return this.r += tt.r, this.g += tt.g, this.b += tt.b, this.a += tt.a, this
```

#### 71. `bundles/bloxd.io/chunks/js/305.js` (Changed code · before: `L653-L658` → after: `L359-L360`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8eR359) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8e) · [After (L359-L360)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/305.js#L359-L360) · [Before (L653-L658)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/305.js#L653-L658)

```diff
-       _checkSameRenderTarget(ee, Qe) {
-         if (null === ee || null === Qe) return ee === Qe;
-         if (ee.length !== Qe.length) return !1;
-         for (let je = 0; je < ee.length; je++)
-           if (ee[je] !== Qe[je]) return !1;
-         return !0
+       addInPlaceFromFloats(tt, pt, ht, Lt) {
+         return this.r += tt, this.g += pt, this.b += ht, this.a += Lt, this
```

#### 72. `bundles/bloxd.io/chunks/js/305.js` (Changed code · before: `L660-L663` → after: `L362-L363`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8eR362) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8e) · [After (L362-L363)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/305.js#L362-L363) · [Before (L660-L663)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/305.js#L660-L663)

```diff
-     }
-     class he extends Se {
-       get alphaMode() {
-         return this.postProcess.alphaMode
+       subtract(tt) {
+         return new Tt(this.r - tt.r, this.g - tt.g, this.b - tt.b, this.a - tt.a)
```

#### 73. `bundles/bloxd.io/chunks/js/305.js` (Changed code · before: `L665-L666` → after: `L365-L366`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8eR365) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8e) · [After (L365-L366)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/305.js#L365-L366) · [Before (L665-L666)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/305.js#L665-L666)

```diff
-       set alphaMode(ee) {
-         this.postProcess.alphaMode = ee
+       subtractToRef(tt, pt) {
+         return pt.r = this.r - tt.r, pt.g = this.g - tt.g, pt.b = this.b - tt.b, pt.a = this.a - tt.a, pt
```

#### 74. `bundles/bloxd.io/chunks/js/305.js` (Changed code · before: `L668-L669` → after: `L368-L369`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8eR368) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8e) · [After (L368-L369)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/305.js#L368-L369) · [Before (L668-L669)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/305.js#L668-L669)

```diff
-       get drawWrapper() {
-         return this._postProcessDrawWrapper
+       Ikt(tt) {
+         return this.r -= tt.r, this.g -= tt.g, this.b -= tt.b, this.a -= tt.a, this
```

#### 75. `bundles/bloxd.io/chunks/js/305.js` (Changed code · before: `L671-L672` → after: `L371-L372`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8eR371) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8e) · [After (L371-L372)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/305.js#L371-L372) · [Before (L671-L672)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/305.js#L671-L672)

```diff
-       constructor(ee, Qe, je) {
-         super(ee, Qe), this.sourceSamplingMode = 2, this.depthReadOnly = !1, this.stencilReadOnly = !1, this.disableColorWrite = !1, this.drawBackFace = !1, this.depthTest = !0, this.postProcess = je, this._postProcessDrawWrapper = this.postProcess.drawWrapper, this.outputTexture … [truncated]
+       subtractFromFloats(tt, pt, ht, Lt) {
+         return new Tt(this.r - tt, this.g - pt, this.b - ht, this.a - Lt)
```

#### 76. `bundles/bloxd.io/chunks/js/305.js` (Changed code · before: `L674-L675` → after: `L374-L375`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8eR374) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8e) · [After (L374-L375)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/305.js#L374-L375) · [Before (L674-L675)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/305.js#L674-L675)

```diff
-       isReady() {
-         return this.postProcess.isReady()
+       subtractFromFloatsToRef(tt, pt, ht, Lt, Rt) {
+         return Rt.r = this.r - tt, Rt.g = this.g - pt, Rt.b = this.b - ht, Rt.a = this.a - Lt, Rt
```

#### 77. `bundles/bloxd.io/chunks/js/305.js` (Changed code · before: `L677-L678` → after: `L377-L381`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8eR377) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8e) · [After (L377-L381)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/305.js#L377-L381) · [Before (L677-L678)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/305.js#L677-L678)

```diff
-       getClassName() {
-         return "FrameGraphPostProcessTask"
+       scale(tt) {
+         return new Tt(this.r * tt, this.g * tt, this.b * tt, this.a * tt)
+       }
+       scaleInPlace(tt) {
+         return this.r *= tt, this.g *= tt, this.b *= tt, this.a *= tt, this
```

#### 78. `bundles/bloxd.io/chunks/js/305.js` (Changed code · before: `L680-L682` → after: `L383-L391`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8eR383) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8e) · [After (L383-L391)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/305.js#L383-L391) · [Before (L680-L682)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/305.js#L680-L682)

```diff
-       record() {
-         let ee = arguments.length > 0 && void 0 !== arguments[0] && arguments[0],
-           Qe = arguments.length > 1 ? arguments[1] : void 0,
+       scaleToRef(tt, pt) {
+         return pt.r = this.r * tt, pt.g = this.g * tt, pt.b = this.b * tt, pt.a = this.a * tt, pt
+       }
+       scaleAndAddToRef(tt, pt) {
+         return pt.r += this.r * tt, pt.g += this.g * tt, pt.b += this.b * tt, pt.a += this.a * tt, pt
+       }
+       clampToRef() {
+         let tt = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
+           pt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1,
```

#### 79. `bundles/bloxd.io/chunks/js/305.js` (Changed code · before: `L684-L703` → after: `L393`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8eR393) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8e) · [After (L393)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/305.js#L393) · [Before (L684-L703)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/305.js#L684-L703)

```diff
-         if (void 0 === this.sourceTexture && void 0 === this.targetTexture) throw new Error(`FrameGraphPostProcessTask "${this.name}": sourceTexture or targetTexture is required`);
-         const le = void 0 !== this.sourceTexture ? this._frameGraph.textureManager.getTextureCreationOptions(this.sourceTexture) : void 0;
-         if (le && (le.options.samples = 1), this._frameGraph.textureManager.resolveDanglingHandle(this.outputTexture, this.targetTexture, this.name, le), void 0 !== this.depthAttachmentTexture && this._frameGraph.textureManager.resolveDanglingHandle(this.outputDepthAttachmentText … [truncated]
-           const ee = this._frameGraph.textureManager.getTextureAbsoluteDimensions(le);
-           this._sourceWidth = ee.width, this._sourceHeight = ee.height
-         }
-         const Me = this._frameGraph.textureManager.getTextureDescription(this.outputTexture);
-         this._outputWidth = Me.size.width, this._outputHeight = Me.size.height;
-         const ae = this._frameGraph.addRenderPass(this.name);
-         if (ae.depthReadOnly = this.depthReadOnly, ae.stencilReadOnly = this.stencilReadOnly, ae.addDependencies(this.sourceTexture), ae.setRenderTarget(this.outputTexture), ae.setRenderTargetDepth(this.depthAttachmentTexture), ae.setExecuteFunc((ee => {
-             ee.pushDebugGroup(`Apply post-process (${this.name})`), void 0 !== this.sourceTexture && ee.setTextureSamplingMode(this.sourceTexture, this.sourceSamplingMode), Qe?.(ee), this.viewport && ee.setViewport(this.viewport), ee.applyFullScreenEffect(this._postProcessDrawWra … [truncated]
-               void 0 !== this.sourceTexture && ee.bindTextureHandle(this._postProcessDrawWrapper.effect, "textureSampler", this.sourceTexture), je?.(ee), this.postProcess.bind()
-             }), this.stencilState, this.disableColorWrite, this.drawBackFace, this.depthTest, void 0 !== this.viewport), ee.restoreDefaultFramebuffer(), ee.popDebugGroup()
-           })), !ee) {
-           const ee = this._frameGraph.addRenderPass(this.name + "_disabled", !0);
-           ee.depthReadOnly = this.depthReadOnly, ee.stencilReadOnly = this.stencilReadOnly, ee.addDependencies(this.sourceTexture), ee.setRenderTarget(this.outputTexture), ee.setRenderTargetDepth(this.depthAttachmentTexture), ee.setExecuteFunc((ee => {
- ... (4 more removed lines; see GitHub link above)
+         return ht.r = (0, At.Clamp)(this.r, tt, pt), ht.g = (0, At.Clamp)(this.g, tt, pt), ht.b = (0, At.Clamp)(this.b, tt, pt), ht.a = (0, At.Clamp)(this.a, tt, pt), ht
```

#### 80. `bundles/bloxd.io/chunks/js/305.js` (Changed code · before: `L705-L706` → after: `L395-L396`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8eR395) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8e) · [After (L395-L396)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/305.js#L395-L396) · [Before (L705-L706)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/305.js#L705-L706)

```diff
-       dispose() {
-         this.postProcess.dispose(), super.dispose()
+       multiply(tt) {
+         return new Tt(this.r * tt.r, this.g * tt.g, this.b * tt.b, this.a * tt.a)
```

#### 81. `bundles/bloxd.io/chunks/js/305.js` (Changed code · before: `L708-L711` → after: `L398-L399`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8eR398) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8e) · [After (L398-L399)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/305.js#L398-L399) · [Before (L708-L711)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/305.js#L708-L711)

```diff
-     }
-     class Ge extends he {
-       constructor(ee, Qe, je) {
-         super(ee, Qe, je || new oe(ee, Qe.engine))
+       multiplyToRef(tt, pt) {
+         return pt.r = this.r * tt.r, pt.g = this.g * tt.g, pt.b = this.b * tt.b, pt.a = this.a * tt.a, pt
```

#### 82. `bundles/bloxd.io/chunks/js/305.js` (Changed code · before: `L713-L714` → after: `L401-L402`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8eR401) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8e) · [After (L401-L402)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/305.js#L401-L402) · [Before (L713-L714)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/305.js#L713-L714)

```diff
-       getClassName() {
-         return "FrameGraphFXAATask"
+       multiplyInPlace(tt) {
+         return this.r *= tt.r, this.g *= tt.g, this.b *= tt.b, this.a *= tt.a, this
```

#### 83. `bundles/bloxd.io/chunks/js/305.js` (Changed code · before: `L716-L721` → after: `L404-L405`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8eR404) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8e) · [After (L404-L405)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/305.js#L404-L405) · [Before (L716-L721)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/305.js#L716-L721)

```diff
-       record() {
-         let ee = arguments.length > 0 && void 0 !== arguments[0] && arguments[0],
-           Qe = arguments.length > 1 ? arguments[1] : void 0,
-           je = arguments.length > 2 ? arguments[2] : void 0;
-         const le = super.record(ee, Qe, je);
-         return this.postProcess.texelSize.x = 1 / this._sourceWidth, this.postProcess.texelSize.y = 1 / this._sourceHeight, le
+       multiplyByFloats(tt, pt, ht, Lt) {
+         return new Tt(this.r * tt, this.g * pt, this.b * ht, this.a * Lt)
```

#### 84. `bundles/bloxd.io/chunks/js/305.js` (Changed code · before: `L723-L727` → after: `L407-L457`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8eR407) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8e) · [After (L407-L457)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/305.js#L407-L457) · [Before (L723-L727)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/305.js#L723-L727)

```diff
-     }
-     var Fe = je(57634);
-     class ge extends he {
-       constructor(ee, Qe, je) {
-         super(ee, Qe, je || new Fe.e(ee, Qe.engine))
+       divide(tt) {
+         throw new ReferenceError("Can not divide a color")
+       }
+       divideToRef(tt, pt) {
+         throw new ReferenceError("Can not divide a color")
+       }
+       divideInPlace(tt) {
+         throw new ReferenceError("Can not divide a color")
+       }
+       minimizeInPlace(tt) {
+         return this.r = Math.min(this.r, tt.r), this.g = Math.min(this.g, tt.g), this.b = Math.min(this.b, tt.b), this.a = Math.min(this.a, tt.a), this
+       }
+       maximizeInPlace(tt) {
+         return this.r = Math.max(this.r, tt.r), this.g = Math.max(this.g, tt.g), this.b = Math.max(this.b, tt.b), this.a = Math.max(this.a, tt.a), this
+       }
+       minimizeInPlaceFromFloats(tt, pt, ht, Lt) {
+ ... (35 more added lines; see GitHub link above)
```

#### 85. `bundles/bloxd.io/chunks/js/305.js` (Changed code · before: `L730` → after: `L460`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8eR460) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8e) · [After (L460)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/305.js#L460) · [Before (L730)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/305.js#L730)

```diff
-         return "FrameGraphPassTask"
+         return "Color4"
```

#### 86. `bundles/bloxd.io/chunks/js/305.js` (Changed code · before: `L732-L744` → after: `L462-L464`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8eR462) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8e) · [After (L462-L464)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/305.js#L462-L464) · [Before (L732-L744)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/305.js#L732-L744)

```diff
-     }
-     var te = je(44513),
-       Be = je(44594),
-       ze = je(44554),
-       Le = je(44675),
-       Te = je(41046);
-     class Ue {
-       getRenderCamera(ee) {
-         if (this._renderCamera) return this._renderCamera;
-         {
-           let Qe;
-           return Qe = this.originalScene.activeCameras && this.originalScene.activeCameras.length > 1 ? this.originalScene.activeCameras[this.originalScene.activeCameras.length - 1] : this.originalScene.activeCamera, ee && Qe && Qe.isRigCamera ? Qe.rigParent : Qe
-         }
+       getHashCode() {
+         let tt = 255 * this.r | 0;
+         return tt = 397 * tt ^ 255 * this.g, tt = 397 * tt ^ 255 * this.b, tt = 397 * tt ^ 255 * this.a, tt
```

#### 87. `bundles/bloxd.io/chunks/js/305.js` (Changed code · before: `L746-L813` → after: `L466-L537`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8eR466) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8e) · [After (L466-L537)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/305.js#L466-L537) · [Before (L746-L813)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/305.js#L746-L813)

```diff
-       setRenderCamera(ee) {
-         this._renderCamera = ee
-       }
-       _getSharedGizmoLight() {
-         return this._sharedGizmoLight || (this._sharedGizmoLight = new Le.c("shared gizmo light", new re.q(0, 1, 0), this.utilityLayerScene), this._sharedGizmoLight.intensity = 2, this._sharedGizmoLight.groundColor = Te.d.Gray()), this._sharedGizmoLight
-       }
-       static get DefaultUtilityLayer() {
-         return null == Ue._DefaultUtilityLayer ? Ue._CreateDefaultUtilityLayerFromScene(Ye.b.LastCreatedScene) : Ue._DefaultUtilityLayer
-       }
-       static _CreateDefaultUtilityLayerFromScene(ee) {
-         return Ue._DefaultUtilityLayer = new Ue(ee), Ue._DefaultUtilityLayer.originalScene.sE.addOnce((() => {
-           Ue._DefaultUtilityLayer = null
-         })), Ue._DefaultUtilityLayer
-       }
-       static get DefaultKeepDepthUtilityLayer() {
-         return null == Ue._DefaultKeepDepthUtilityLayer ? Ue._CreateDefaultKeepUtilityLayerFromScene(Ye.b.LastCreatedScene) : Ue._DefaultKeepDepthUtilityLayer
- ... (52 more removed lines; see GitHub link above)
+       clone() {
+         return (new Tt).Jw(this)
+       }
+       Jw(tt) {
+         return this.r = tt.r, this.g = tt.g, this.b = tt.b, this.a = tt.a, this
+       }
+       MLt(tt, pt, ht, Lt) {
+         return this.r = tt, this.g = pt, this.b = ht, this.a = Lt, this
+       }
+       set(tt, pt, ht, Lt) {
+         return this.MLt(tt, pt, ht, Lt)
+       }
+       Eht(tt) {
+         return this.r = this.g = this.b = this.a = tt, this
+       }
+       toHexString() {
+ ... (56 more added lines; see GitHub link above)
```

#### 88. `bundles/bloxd.io/chunks/js/305.js` (Changed code · before: `L815-L816` → after: `L539-L550`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8eR539) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8e) · [After (L539-L550)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/305.js#L539-L550) · [Before (L815-L816)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/305.js#L815-L816)

```diff
-       dispose() {
-         this.onPointerOutObservable.clear(), this._afterRenderObserver && this.originalScene.onAfterRenderCameraObservable.remove(this._afterRenderObserver), this._sceneDisposeObserver && this.originalScene.sE.remove(this._sceneDisposeObserver), this._originalPointerObserver && t … [truncated]
+       static FromColor3(tt) {
+         let pt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
+         return new Tt(tt.r, tt.g, tt.b, pt)
+       }
+       static FromArray(tt) {
+         let pt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
+         return new Tt(tt[pt], tt[pt + 1], tt[pt + 2], tt[pt + 3])
+       }
+       static FromArrayToRef(tt) {
+         let pt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
+           ht = arguments.length > 2 ? arguments[2] : void 0;
+         ht.r = tt[pt], ht.g = tt[pt + 1], ht.b = tt[pt + 2], ht.a = tt[pt + 3]
```

#### 89. `bundles/bloxd.io/chunks/js/305.js` (Changed code · before: `L818-L819` → after: `L552-L564`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8eR552) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8e) · [After (L552-L564)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/305.js#L552-L564) · [Before (L818-L819)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/305.js#L818-L819)

```diff
-       _updateCamera() {
-         this.utilityLayerScene.cameraToUseForPointers = this.getRenderCamera(), this.utilityLayerScene.activeCamera = this.getRenderCamera()
+       static FromInts(tt, pt, ht, Lt) {
+         return new Tt(tt / 255, pt / 255, ht / 255, Lt / 255)
+       }
+       static CheckColors4(tt, pt) {
+         if (tt.length === 3 * pt) {
+           const pt = [];
+           for (let ht = 0; ht < tt.length; ht += 3) {
+             const Lt = ht / 3 * 4;
+             pt[Lt] = tt[ht], pt[Lt + 1] = tt[ht + 1], pt[Lt + 2] = tt[ht + 2], pt[Lt + 3] = 1
+           }
+           return pt
+         }
+         return tt
```

#### 90. `bundles/bloxd.io/chunks/js/305.js` (Changed code · before: `L822-L845` → after: `L567-L570`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8eR567) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8e) · [After (L567-L570)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/305.js#L567-L570) · [Before (L822-L845)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/305.js#L822-L845)

```diff
-     Ue._DefaultUtilityLayer = null, Ue._DefaultKeepDepthUtilityLayer = null;
-     const qe = {
-       FindMainCamera: function(ee) {
-         return ee.findMainCamera()
-       },
-       FindMainObjectRenderer: function(ee) {
-         return ee.findMainObjectRenderer()
-       },
-       CreateUtilityLayerRenderer: function(ee) {
-         let Qe = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
-         const je = ee.KN,
-           le = new Ue(je, Qe, !0);
-         le.utilityLayerScene.activeCamera = je.activeCamera;
-         let Me = qe.FindMainCamera(je.frameGraph);
-         !Me && je.cameras.length > 0 && (Me = je.cameras[0]), Me && (le.setRenderCamera(Me), le.utilityLayerScene.activeCamera = Me);
-         const ae = je.onAfterRenderObservable.add((() => {
- ... (8 more removed lines; see GitHub link above)
+     Tt._V8PerformanceHack = new Tt(.5, .5, .5, .5);
+     class Ot {}
+     Ot.Color3 = (0, Lt.c)(3, mt.Black), Ot.Color4 = (0, Lt.c)(3, (() => new Tt(0, 0, 0, 0)));
+     let rt = !1;
```

#### 91. `bundles/bloxd.io/chunks/js/305.js` (Changed code · before: `L847-L886` → after: `L572-L587`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8eR572) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8e) · [After (L572-L587)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/305.js#L572-L587) · [Before (L847-L886)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/305.js#L847-L886)

```diff
-     function We(ee, Qe, je, le) {
-       let Me = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : "image/png",
-         ae = arguments.length > 5 && void 0 !== arguments[5] && arguments[5],
-         Re = arguments.length > 6 ? arguments[6] : void 0,
-         ne = arguments.length > 7 && void 0 !== arguments[7] && arguments[7],
-         Ye = arguments.length > 8 && void 0 !== arguments[8] && arguments[8];
-       const {
-         height: re,
-         width: oe
-       } = be(ee, Qe, je);
-       if (!re || !oe) return void ie.d.Error("Invalid 'size' parameter !");
-       const Ke = Qe.yE();
-       let we = Ke.activeCamera !== Qe;
-       if (Ke.frameGraph) {
-         const ee = qe.FindMainObjectRenderer(Ke.frameGraph);
-         ee && (we = ee.camera !== Qe)
- ... (24 more removed lines; see GitHub link above)
+     function ft() {
+       rt || (rt = !0, Object.defineProperties(mt.prototype, {
+         dimension: {
+           value: [3]
+         },
+         rank: {
+           value: 1
+         }
+       }), Object.defineProperties(Tt.prototype, {
+         dimension: {
+           value: [4]
+         },
+         rank: {
+           value: 1
+         }
+       }), (0, bt.e)("BABYLON.Color3", mt), (0, bt.e)("BABYLON.Color4", Tt))
```

#### 92. `bundles/bloxd.io/chunks/js/305.js` (Changed code · before: `L888-L898` → after: `L589-L603`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8eR589) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8e) · [After (L589-L603)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/305.js#L589-L603) · [Before (L888-L898)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/305.js#L888-L898)

```diff
-     async function Ce(ee, Qe, je) {
-       let le = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : "image/png",
-         Me = arguments.length > 4 ? arguments[4] : void 0,
-         ae = arguments.length > 5 && void 0 !== arguments[5] && arguments[5],
-         Re = arguments.length > 6 && void 0 !== arguments[6] && arguments[6],
-         ne = arguments.length > 7 && void 0 !== arguments[7] && arguments[7];
-       return await new Promise(((Ye, re) => {
-         We(ee, Qe, je, (ee => {
-           "undefined" !== typeof ee ? Ye(ee) : re(new Error("Data is undefined"))
-         }), le, ne, Me, ae, Re)
-       }))
+   },
+   41232: (tt, pt, ht) => {
+     ht.d(pt, {
+       d: () => At,
+       e: () => Lt,
+       i: () => Rt
+     });
+     const Lt = 1 / 2.2,
+       Rt = 2.2;
+     Math.sqrt(5);
+     let At = .001
+   },
+   41267: (tt, pt, ht) => {
+     function Lt(tt) {
+       return parseInt(tt.toString().replace(/\W/g, ""))
```

#### 93. `bundles/bloxd.io/chunks/js/305.js` (Changed code · before: `L900-L911` → after: `L605-L608`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8eR605) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8e) · [After (L605-L608)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/305.js#L605-L608) · [Before (L900-L911)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/305.js#L900-L911)

```diff
-     async function ye(ee, Qe, je, le) {
-       let Me = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : "image/png",
-         ae = arguments.length > 5 ? arguments[5] : void 0,
-         Re = arguments.length > 6 && void 0 !== arguments[6] && arguments[6];
-       return await new Promise((ne => {
-         We(ee, Qe, {
-           width: je,
-           height: le
-         }, (() => {
-           ne()
-         }), Me, !0, ae, Re)
-       }))
+ 
+     function Rt(tt, pt) {
+       let ht = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1401298e-51;
+       return Math.abs(tt - pt) <= ht
```

#### 94. `bundles/bloxd.io/chunks/js/305.js` (Changed code · before: `L914-L986` → after: `L611-L613`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8eR611) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8e) · [After (L611-L613)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/305.js#L611-L613) · [Before (L914-L986)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/305.js#L914-L986)

```diff
-     function Ie(ee, Qe, ae, Re) {
-       let ne = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : "image/png",
-         Ye = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : 1,
-         re = arguments.length > 6 && void 0 !== arguments[6] && arguments[6],
-         oe = arguments.length > 7 ? arguments[7] : void 0,
-         Ae = arguments.length > 8 && void 0 !== arguments[8] && arguments[8],
-         Pe = arguments.length > 9 && void 0 !== arguments[9] && arguments[9],
-         me = !(arguments.length > 10 && void 0 !== arguments[10]) || arguments[10],
-         pe = arguments.length > 11 ? arguments[11] : void 0,
-         ce = arguments.length > 12 ? arguments[12] : void 0,
-         ve = arguments.length > 13 ? arguments[13] : void 0,
-         Se = arguments.length > 14 && void 0 !== arguments[14] ? arguments[14] : 3e4,
-         he = arguments.length > 15 ? arguments[15] : void 0;
-       const Ge = Qe.yE();
-       if (Ge.frameGraph) return void se(Ge.frameGraph, Qe, ae, ne, Ye, re, oe, pe, ve, !Re).then((ee => {
-         Re && Re(ee)
- ... (57 more removed lines; see GitHub link above)
+     function At(tt, pt, ht) {
+       let Lt = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 1401298e-51;
+       return tt < pt - Lt || tt > ht + Lt
```

#### 95. `bundles/bloxd.io/chunks/js/305.js` (Changed code · before: `L988-L1003` → after: `L615-L617`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8eR615) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8e) · [After (L615-L617)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/305.js#L615-L617) · [Before (L988-L1003)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/305.js#L988-L1003)

```diff
-     async function He(ee, Qe, je) {
-       let le = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : "image/png",
-         Me = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 1,
-         ae = arguments.length > 5 && void 0 !== arguments[5] && arguments[5],
-         Re = arguments.length > 6 ? arguments[6] : void 0,
-         ne = arguments.length > 7 && void 0 !== arguments[7] && arguments[7],
-         Ye = arguments.length > 8 && void 0 !== arguments[8] && arguments[8],
-         re = !(arguments.length > 9 && void 0 !== arguments[9]) || arguments[9],
-         oe = arguments.length > 10 ? arguments[10] : void 0,
-         Ke = arguments.length > 11 ? arguments[11] : void 0,
-         ie = arguments.length > 12 ? arguments[12] : void 0;
-       return await new Promise(((Ae, we) => {
-         Ie(ee, Qe, je, (ee => {
-           "undefined" !== typeof ee ? Ae(ee) : we(new Error("Data is undefined"))
-         }), le, Me, ae, Re, ne, Ye, re, oe, Ke, ie)
-       }))
+ 
+     function bt(tt, pt) {
+       return tt === pt ? tt : Math.random() * (pt - tt) + tt
```

#### 96. `bundles/bloxd.io/chunks/js/305.js` (Changed code · before: `L1005-L1092` → after: `L619-L621`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8eR619) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8e) · [After (L619-L621)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/305.js#L619-L621) · [Before (L1005-L1092)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/305.js#L1005-L1092)

```diff
-     async function se(ee, Qe, je) {
-       let le = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : "image/png",
-         Me = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 1,
-         ae = arguments.length > 5 && void 0 !== arguments[5] && arguments[5],
-         Re = arguments.length > 6 ? arguments[6] : void 0,
-         ne = arguments.length > 7 ? arguments[7] : void 0,
-         Ye = arguments.length > 8 ? arguments[8] : void 0,
-         re = arguments.length > 9 && void 0 !== arguments[9] && arguments[9],
-         oe = arguments.length > 10 ? arguments[10] : void 0;
-       const Ke = ee.engine,
-         ie = ee.textureManager,
-         {
-           height: Ae,
-           width: fe,
-           finalWidth: Ne,
-           finalHeight: me
- ... (72 more removed lines; see GitHub link above)
+ 
+     function Ut(tt, pt, ht) {
+       return tt + (pt - tt) * ht
```

#### 97. `bundles/bloxd.io/chunks/js/305.js` (Changed code · before: `L1096-L1108` → after: `L625-L784`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8eR625) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8e) · [After (L625-L784)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/305.js#L625-L784) · [Before (L1096-L1108)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/305.js#L1096-L1108)

```diff
-       let le = 0,
-         Me = 0,
-         ae = 0,
-         Re = 0;
-       if ("object" === typeof je) {
-         const ne = je.precision ? Math.abs(je.precision) : 1;
-         je.width && je.height ? (le = je.height * ne, Me = je.width * ne) : je.width && !je.height ? (Me = je.width * ne, le = Math.round(Me / ee.getAspectRatio(Qe))) : je.height && !je.width ? (le = je.height * ne, Me = Math.round(le * ee.getAspectRatio(Qe))) : (Me = Math.round( … [truncated]
-       } else isNaN(je) || (le = je, Me = je, ae = je, Re = je);
-       return Me && (Me = Math.floor(Me)), le && (le = Math.floor(le)), ae && (ae = Math.floor(ae)), Re && (Re = Math.floor(Re)), {
-         height: 0 | le,
-         width: 0 | Me,
-         finalWidth: 0 | ae,
-         finalHeight: 0 | Re
+       let Lt = Kt(pt - tt, 360);
+       return Lt > 180 && (Lt -= 360), tt + Lt * Tt(ht)
+     }
+ 
+     function et(tt, pt, ht) {
+       let Lt;
+       return Lt = tt != pt ? Tt((ht - tt) / (pt - tt)) : 0, Lt
+     }
+ 
+     function kt(tt, pt, ht, Lt, Rt) {
+       const At = Rt * Rt,
+         bt = Rt * At;
+       return tt * (2 * bt - 3 * At + 1) + ht * (-2 * bt + 3 * At) + pt * (bt - 2 * At + Rt) + Lt * (bt - At)
+     }
+ 
+     function mt(tt, pt, ht, Lt, Rt) {
+ ... (144 more added lines; see GitHub link above)
```

#### 98. `bundles/bloxd.io/chunks/js/305.js` (Changed code · before: `L1111-L1119` → after: `L787-L793`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8eR787) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8e) · [After (L787-L793)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/305.js#L787-L793) · [Before (L1111-L1119)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/305.js#L1111-L1119)

```diff
-     const de = {
-       CreateScreenshot: We,
-       CreateScreenshotAsync: Ce,
-       CreateScreenshotWithResizeAsync: ye,
-       CreateScreenshotUsingRenderTarget: Ie,
-       CreateScreenshotUsingRenderTargetAsync: He,
-       CreateScreenshotForFrameGraphAsync: se
-     };
-     let ke = !1;
+   },
+   41278: (tt, pt, ht) => {
+     ht.d(pt, {
+       d: () => At,
+       e: () => Rt
+     });
+     const Lt = {};
```

#### 99. `bundles/bloxd.io/chunks/js/305.js` (Changed code · before: `L1121-L1124` → after: `L795-L800`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8eR795) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8e) · [After (L795-L800)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/305.js#L795-L800) · [Before (L1121-L1124)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/305.js#L1121-L1124)

```diff
-     function Oe() {
-       if (ke) return;
-       ke = !0;
-       Ae.f.CreateScreenshot = We, Ae.f.CreateScreenshotAsync = Ce, Ae.f.CreateScreenshotUsingRenderTarget = Ie, Ae.f.CreateScreenshotUsingRenderTargetAsync = He
+     function Rt(tt, pt) {
+       Lt[tt] = pt
+     }
+ 
+     function At(tt) {
+       return Lt[tt]
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/306.js` (pj3onf.6e808522 → 8wx45.6e265ffb)

- **File**: `bundles/bloxd.io/chunks/js/306.js` (8 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-71736d497ce32d7bb3a2705e47e9ddbffc5e462ab5d31b17ade2e653233d75f2)

#### 1. `bundles/bloxd.io/chunks/js/306.js` (Changed code · before: `L4-L138` → after: `L4-L23`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-71736d497ce32d7bb3a2705e47e9ddbffc5e462ab5d31b17ade2e653233d75f2R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-71736d497ce32d7bb3a2705e47e9ddbffc5e462ab5d31b17ade2e653233d75f2) · [After (L4-L23)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/306.js#L4-L23) · [Before (L4-L138)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/306.js#L4-L138)

```diff
-   41610: (ee, Qe, je) => {
-     je.d(Qe, {
-       e: () => Me
-     });
-     var le = je(41618);
-     class Me {
-       static GetPlanes(ee) {
-         const Qe = [];
-         for (let je = 0; je < 6; je++) Qe.push(new le.c(0, 0, 0, 0));
-         return Me.GetPlanesToRef(ee, Qe), Qe
-       }
-       static GetNearPlaneToRef(ee, Qe) {
-         const je = ee.m;
-         Qe.normal.x = je[3] + je[2], Qe.normal.y = je[7] + je[6], Qe.normal.z = je[11] + je[10], Qe.d = je[15] + je[14], Qe.normalize()
-       }
-       static GetFarPlaneToRef(ee, Qe) {
- ... (119 more removed lines; see GitHub link above)
+   41251: (tt, pt, ht) => {
+     ht.d(pt, {
+       d: () => Rt
+     });
+     var Lt = ht(41258);
+     class Rt {
+       static get LastCreatedEngine() {
+         return 0 === this.Instances.length ? null : this.Instances[this.Instances.length - 1]
+       }
+       static get LastCreatedScene() {
+         return this._LastCreatedScene
+       }
+     }
+     Rt.Instances = [], Rt.OnEnginesDisposedObservable = new Lt.c, Rt._LastCreatedScene = null, Rt.UseFallbackTexture = !0, Rt.FallbackTexture = ""
+   },
+   42956: (tt, pt, ht) => {
+ ... (4 more added lines; see GitHub link above)
```

#### 2. `bundles/bloxd.io/chunks/js/306.js` (Changed code · before: `L171` → after: `L56`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-71736d497ce32d7bb3a2705e47e9ddbffc5e462ab5d31b17ade2e653233d75f2R56) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-71736d497ce32d7bb3a2705e47e9ddbffc5e462ab5d31b17ade2e653233d75f2) · [After (L56)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/306.js#L56) · [Before (L171)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/306.js#L171)

```diff
-             le.d.Warn(Ye.message)
+             Lt.c.Warn(Gt.message)
```

#### 3. `bundles/bloxd.io/chunks/js/306.js` (Changed code · before: `L177` → after: `L62`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-71736d497ce32d7bb3a2705e47e9ddbffc5e462ab5d31b17ade2e653233d75f2R62) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-71736d497ce32d7bb3a2705e47e9ddbffc5e462ab5d31b17ade2e653233d75f2) · [After (L62)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/306.js#L62) · [Before (L177)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/306.js#L177)

```diff
-   41789: (ee, Qe, je) => {
+   42119: (tt, pt, ht) => {
```

#### 4. `bundles/bloxd.io/chunks/js/306.js` (Changed code · before: `L181` → after: `L66`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-71736d497ce32d7bb3a2705e47e9ddbffc5e462ab5d31b17ade2e653233d75f2R66) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-71736d497ce32d7bb3a2705e47e9ddbffc5e462ab5d31b17ade2e653233d75f2) · [After (L66)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/306.js#L66) · [Before (L181)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/306.js#L181)

```diff
-         return ("x" === ee ? Qe : 3 & Qe | 8).toString(16)
+         return ("x" === tt ? pt : 3 & pt | 8).toString(16)
```

#### 5. `bundles/bloxd.io/chunks/js/306.js` (Changed code · before: `L185` → after: `L70`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-71736d497ce32d7bb3a2705e47e9ddbffc5e462ab5d31b17ade2e653233d75f2R70) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-71736d497ce32d7bb3a2705e47e9ddbffc5e462ab5d31b17ade2e653233d75f2) · [After (L70)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/306.js#L70) · [Before (L185)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/306.js#L185)

```diff
-       d: () => le
+       e: () => Lt
```

#### 6. `bundles/bloxd.io/chunks/js/306.js` (Changed code · before: `L188-L190` → after: `L73-L75`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-71736d497ce32d7bb3a2705e47e9ddbffc5e462ab5d31b17ade2e653233d75f2R73) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-71736d497ce32d7bb3a2705e47e9ddbffc5e462ab5d31b17ade2e653233d75f2) · [After (L73-L75)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/306.js#L73-L75) · [Before (L188-L190)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/306.js#L188-L190)

```diff
-   42668: (ee, Qe, je) => {
-     je.d(Qe, {
-       d: () => le
+   42964: (tt, pt, ht) => {
+     ht.d(pt, {
+       c: () => Lt
```

#### 7. `bundles/bloxd.io/chunks/js/306.js` (Changed code · before: `L211` → after: `L96`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-71736d497ce32d7bb3a2705e47e9ddbffc5e462ab5d31b17ade2e653233d75f2R96) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-71736d497ce32d7bb3a2705e47e9ddbffc5e462ab5d31b17ade2e653233d75f2) · [After (L96)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/306.js#L96) · [Before (L211)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/306.js#L211)

```diff
-         const Qe = ee => ee < 10 ? "0" + ee : "" + ee,
+         const pt = tt => tt < 10 ? "0" + tt : "" + tt,
```

#### 8. `bundles/bloxd.io/chunks/js/306.js` (Changed code · before: `L226` → after: `L111`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-71736d497ce32d7bb3a2705e47e9ddbffc5e462ab5d31b17ade2e653233d75f2R111) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-71736d497ce32d7bb3a2705e47e9ddbffc5e462ab5d31b17ade2e653233d75f2) · [After (L111)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/306.js#L111) · [Before (L226)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/306.js#L226)

```diff
-         const Ye = `<div style='color:${Re.color}'>${ae}</div><br>`;
+         const Gt = `<div style='color:${bt.color}'>${At}</div><br>`;
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/307.js` (pj3onf.6e808522 → 8wx45.6e265ffb)

- **File**: `bundles/bloxd.io/chunks/js/307.js` (3 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07a)

#### 1. `bundles/bloxd.io/chunks/js/307.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07aR2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07a) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/307.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/307.js#L2)

```diff
- export const ids = [306, 307];
+ export const ids = [307];
```

#### 2. `bundles/bloxd.io/chunks/js/307.js` (Changed code · before: `L4-L11` → after: `L4-L7`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07aR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07a) · [After (L4-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/307.js#L4-L7) · [Before (L4-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/307.js#L4-L11)

```diff
-   68149: (ee, Qe, je) => {
-     je.r(Qe), je.d(Qe, {
-       RegisterShaderMaterial: () => le.e,
-       ShaderMaterial: () => le.t,
-       ShaderMaterialCreateFromSnippetAsync: () => le.h,
-       ShaderMaterialParse: () => le.p,
-       ShaderMaterialParseFromFileAsync: () => le.i,
-       ShaderMaterialParseFromSnippetAsync: () => le.m
+   41327: (tt, pt, ht) => {
+     ht.d(pt, {
+       Color3: () => Lt.c,
+       d: () => Lt.e
```

#### 3. `bundles/bloxd.io/chunks/js/307.js` (Changed code · before: `L13-L269` → after: `L9-L10`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07aR9) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07a) · [After (L9-L10)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/307.js#L9-L10) · [Before (L13-L269)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/307.js#L13-L269)

```diff
-     var le = je(44909);
-     (0, le.e)()
-   },
-   41610: (ee, Qe, je) => {
-     je.d(Qe, {
-       e: () => Me
-     });
-     var le = je(41618);
-     class Me {
-       static GetPlanes(ee) {
-         const Qe = [];
-         for (let je = 0; je < 6; je++) Qe.push(new le.c(0, 0, 0, 0));
-         return Me.GetPlanesToRef(ee, Qe), Qe
-       }
-       static GetNearPlaneToRef(ee, Qe) {
-         const je = ee.m;
- ... (241 more removed lines; see GitHub link above)
+     var Lt = ht(41329);
+     (0, Lt.g)()
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/308.js` (pj3onf.6e808522 → 8wx45.6e265ffb)

- **File**: `bundles/bloxd.io/chunks/js/308.js` (8 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e)

#### 1. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L4` → after: `L4-L40`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L4-L40)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/308.js#L4-L40) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/308.js#L4)

```diff
-   45250: (ee, Qe, je) => {
+   68422: (tt, pt, ht) => {
+     ht.r(pt), ht.d(pt, {
+       DEVTOOLS_SHADERS: () => At,
+       registerDevtoolsShader: () => bt
+     });
+     var Lt = ht(44701),
+       Rt = ht(41342);
+     const At = {
+       devtoolsNormal: function(tt) {
+         return {
+           vertex: `\n\t\t\t${(0,Rt.d)(tt,"position","vec3")}\n\t\t\t${(0,Rt.d)(tt,"normal","vec3")}\n\t\t\t${(0,Rt.ub)(tt,"worldViewProjection","mat4")}\n\t\t\t${(0,Rt.ub)(tt,"world","mat4")}\n\t\t\t${(0,Rt.Bb)(tt,"vNormal","vec3","mediump")}\n\n\t\t\t${(0,Rt.Eb)(tt,`\n\t\t\t\t${ … [truncated]
+           fragment: `\n\t\t\t${(0,Rt.Bb)(tt,"vNormal","vec3","mediump")}\n\n\t\t\t${(0,Rt.I)(tt,`\n\t\t\t\t\n\t\t\t\t${(0,Rt.s)(tt,"vec3","normalColor",`abs(${(0,Rt.L)(tt,"vNormal")})`)}\n\t\t\t\t${(0,Rt.C)(tt)} = ${(0,Rt.h)(tt,"vec4","normalColor","1.0")};\n\t\t\t`)}\n\t\t`
+         }
+       },
+       devtoolsWhite: function(tt) {
+         return {
+ ... (21 more added lines; see GitHub link above)
```

#### 2. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L6-L96` → after: `L42-L58`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR42) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L42-L58)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/308.js#L42-L58) · [Before (L6-L96)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/308.js#L6-L96)

```diff
-       b: () => Re,
-       c: () => ae
-     });
-     var le = je(2740),
-       Me = je(746);
- 
-     function ae(ee, Qe) {
-       return null !== ee.gameSource && (0, le.l)(Qe, ee.gameSource)
-     }
- 
-     function Re(ee, Qe) {
-       if (null === ee.gameSource || "" === ee.gameSource || null === Qe) return !0;
-       const je = (0, Me.j)(Qe) ? (0, Me.p)(Qe) : null;
-       return null !== je && ae(ee, je)
-     }
-   },
- ... (75 more removed lines; see GitHub link above)
+       $: () => Nt,
+       A: () => At,
+       Bb: () => Kt,
+       C: () => Pt,
+       Eb: () => ot,
+       F: () => ut,
+       I: () => It,
+       Ib: () => Ct,
+       Jb: () => jt,
+       L: () => lt,
+       N: () => st,
+       R: () => nt,
+       V: () => Rt,
+       W: () => Wt,
+       X: () => Zt,
+       c: () => Lt,
+ ... (1 more added lines; see GitHub link above)
```

#### 3. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L98-L367` → after: `L60-L63`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR60) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L60-L63)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/308.js#L60-L63) · [Before (L98-L367)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/308.js#L98-L367)

```diff
-       h: () => Ne,
-       k: () => oe,
-       m: () => Ke,
-       p: () => fe
-     });
-     var le = je(39786),
-       Me = je(45227),
-       ae = je(45229);
-     const Re = 396,
-       ne = 1,
-       Ye = 2,
-       re = 3,
-       oe = {
-         Glb: 1,
-         LifeformAtlas: 2,
-         ArmourAtlas: 3,
- ... (254 more removed lines; see GitHub link above)
+       db: () => Yt,
+       f: () => Mt,
+       fb: () => yt,
+       g: () => qt,
```

#### 4. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L370-L566` → after: `L66-L67`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR66) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L66-L67)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/308.js#L66-L67) · [Before (L370-L566)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/308.js#L370-L566)

```diff
-       j: () => Re
-     });
-     var le = je(45225),
-       Me = je(39786);
-     const ae = new class {
-       constructor() {
-         this.page = null, this.session = void 0, this.follower = null, this.isWanted = !1, this.listeners = new Set, this.pageListeners = new Set, this.wantedListeners = new Set
-       }
-       get current() {
-         return void 0 === this.session ? this.page : this.session
-       }
-       setPageFiles(ee) {
-         this.change((() => {
-           this.page = ee
-         }))
-       }
- ... (181 more removed lines; see GitHub link above)
+       jb: () => wt,
+       kb: () => vt,
```

#### 5. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L568-L701` → after: `L69-L71`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR69) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L69-L71)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/308.js#L69-L71) · [Before (L568-L701)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/308.js#L568-L701)

```diff
-       q: () => ce,
-       t: () => he
-     });
-     var le = je(846),
-       Me = je(20),
-       ae = je(28),
-       Re = je(5110),
-       ne = je(1532),
-       Ye = je(37012),
-       re = je(938),
-       oe = je(117),
-       Ke = je(839);
- 
-     function ie() {
-       var ee;
-       const Qe = (0, Re.J)(),
- ... (118 more removed lines; see GitHub link above)
+       n: () => Tt,
+       o: () => Ot,
+       ob: () => Qt,
```

#### 6. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L703-L887` → after: `L73-L78`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR73) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L73-L78)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/308.js#L73-L78) · [Before (L703-L887)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/308.js#L703-L887)

```diff
-       r: () => ge
-     });
-     var le = je(3003);
-     const Me = 8388608,
-       ae = 1e3,
-       Re = 3e4;
-     class ne extends Error {
-       constructor(ee, Qe, je) {
-         super(`${"fetch"===ee?"fetching":"decoding"} ${Qe} failed`, je), this.stage = ee, this.source = Qe, this.name = "ShellImageError"
-       }
-     }
-     async function Ye(ee) {
-       let Qe = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : le.H,
-         je = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "none";
-       return oe(await re(ee, Qe), "string" === typeof ee ? ee : null, je)
-     }
- ... (169 more removed lines; see GitHub link above)
+       s: () => kt,
+       sb: () => et,
+       ub: () => it,
+       v: () => Dt,
+       x: () => dt,
+       xb: () => Xt
```

#### 7. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L890-L893` → after: `L81-L82`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR81) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L81-L82)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/308.js#L81-L82) · [Before (L890-L893)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/308.js#L890-L893)

```diff
-       name: "bloxd_wasm_workers",
-       url: function() {
-         return new je.U(je(45133))
-       }
+       GLSL: 0,
+       WGSL: 1
```

#### 8. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L895-L900` → after: `L84-L280`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR84) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L84-L280)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/308.js#L84-L280) · [Before (L895-L900)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/308.js#L895-L900)

```diff
-     const Me = {
-       name: "bloxd_wasm_models",
-       url: function() {
-         return new je.U(je(45138))
-       }
-     }
+ 
+     function Rt(tt) {
+       return tt === Lt.WGSL
+     }
+ 
+     function At(tt, pt, ht) {
+       return Rt(tt) ? ht : pt
+     }
+     const bt = new Map([
+       ["int", "i32"],
+       ["float", "f32"],
+       ["vec2", "vec2f"],
+       ["vec3", "vec3f"],
+       ["vec4", "vec4f"],
+       ["mat2", "mat2x2f"],
+       ["mat3", "mat3x3f"],
+ ... (181 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/309.js` (pj3onf.6e808522 → 8wx45.6e265ffb)

- **File**: `bundles/bloxd.io/chunks/js/309.js` (40 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-09bdf769a507feb3e5f148f970d708a4e6215e82ff66aaea6a87e8958dbb2868)

#### 1. `bundles/bloxd.io/chunks/js/309.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-09bdf769a507feb3e5f148f970d708a4e6215e82ff66aaea6a87e8958dbb2868R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-09bdf769a507feb3e5f148f970d708a4e6215e82ff66aaea6a87e8958dbb2868) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/309.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/309.js#L4)

```diff
-   42416: (ee, Qe, je) => {
+   45848: (tt, pt, ht) => {
```

#### 2. `bundles/bloxd.io/chunks/js/309.js` (Changed code · before: `L6-L16543` → after: `L6-L12`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-09bdf769a507feb3e5f148f970d708a4e6215e82ff66aaea6a87e8958dbb2868R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-09bdf769a507feb3e5f148f970d708a4e6215e82ff66aaea6a87e8958dbb2868) · [After (L6-L12)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/309.js#L6-L12) · [Before (L6-L16543)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/309.js#L6-L16543)

```diff
-       b: () => Ye,
-       d: () => Re,
-       e: () => ne,
-       h: () => re,
-       j: () => Ke,
-       m: () => ie,
-       p: () => oe
-     });
-     const le = [1, -1, 1, -1, -1, 1, -1, 1, 1, 1, 1, 1, 1, 1, -1, -1, 1, -1, -1, -1, -1, 1, -1, -1, 1, 1, -1, 1, -1, -1, 1, -1, 1, 1, 1, 1, -1, 1, 1, -1, -1, 1, -1, -1, -1, -1, 1, -1, -1, 1, 1, -1, 1, -1, 1, 1, -1, 1, 1, 1, 1, -1, 1, 1, -1, -1, -1, -1, -1, -1, -1, 1],
-       Me = [0, 1, 2, 0, 2, 3],
-       ae = [4, 5];
- 
-     function Re(ee, Qe, je, le, Me) {
-       for (let Re = 0; Re < 6; Re++) ae.includes(Re) === Me && Ae(ee, Qe, je, le, Re)
-     }
- 
- ... (16522 more removed lines; see GitHub link above)
+       noaDevTools: () => mt
+     });
+     var Lt = ht(41615),
+       Rt = ht(41595),
+       At = ht(3028),
+       bt = ht(2169),
+       Ut = ht(45648);
```

#### 3. `bundles/bloxd.io/chunks/js/309.js` (Changed code · before: `L16546-L16580` → after: `L15-L36`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-09bdf769a507feb3e5f148f970d708a4e6215e82ff66aaea6a87e8958dbb2868R15) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-09bdf769a507feb3e5f148f970d708a4e6215e82ff66aaea6a87e8958dbb2868) · [After (L15-L36)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/309.js#L15-L36) · [Before (L16546-L16580)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/309.js#L16546-L16580)

```diff
-       return tj("reactor", ee) && !pP(ee) && (ee.startsWith("Reactor Glass") || ee.startsWith("Reactor Port"))
-     }
-     const vP = "baf2Goal";
-     class SP {
-       constructor() {
-         this.goal = null, this.open = null, this.checkedAt = -1 / 0, this.subs = [PM.i.subscribe("setDirectionArrow", (ee => {
-           let {
-             id: Qe,
-             position: je
-           } = ee;
-           Qe === vP && (this.goal = je, this.checkedAt = -1 / 0)
-         })), PM.i.subscribe("clearDirectionArrow", (ee => {
-           let {
-             id: Qe
-           } = ee;
-           null !== Qe && Qe !== vP || (this.goal = null, this.open = null)
- ... (19 more removed lines; see GitHub link above)
+       const {
+         Wm: pt
+       } = tt, ht = pt.engine, Lt = {
+         width: ht.getRenderWidth(),
+         height: ht.getRenderHeight()
+       };
+       return {
+         canvas: ht.getRenderingCanvas(),
+         maxTextureSize: ht.getCaps().maxTextureSize,
+         lm: () => !tt.um,
+         resize: (tt, pt) => {
+           ht.setSize(tt, pt)
+         },
+         restoreSize: () => {
+           ht.setSize(Lt.width, Lt.height), pt.resize()
+         },
+ ... (6 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/309.js` (Changed code · before: `L16776` → after: `L41`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-09bdf769a507feb3e5f148f970d708a4e6215e82ff66aaea6a87e8958dbb2868R41) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-09bdf769a507feb3e5f148f970d708a4e6215e82ff66aaea6a87e8958dbb2868) · [After (L41)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/309.js#L41) · [Before (L16776)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/309.js#L16776)

```diff
-     const GP = "Baf2ArrowText";
+     var et = ht(37269);
```

#### 5. `bundles/bloxd.io/chunks/js/309.js` (Changed code · before: `L16779-L16780` → after: `L44-L229`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-09bdf769a507feb3e5f148f970d708a4e6215e82ff66aaea6a87e8958dbb2868R44) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-09bdf769a507feb3e5f148f970d708a4e6215e82ff66aaea6a87e8958dbb2868) · [After (L44-L229)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/309.js#L44-L229) · [Before (L16779-L16780)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/309.js#L16779-L16780)

```diff
-       const je = ee.rows.find((ee => ee.current));
-       return ze(ee.tutorial) && null !== je && void 0 !== je && je.item && BM(je) && Fe(je.item).includes(Qe) ? je.item : null
+       let {
+         width: et,
+         height: kt,
+         colouring: mt
+       } = pt;
+       const Tt = "normals" === mt,
+         Ot = "depth" === mt;
+       return new Promise((pt => {
+         try {
+           const rt = (0, At.d)();
+           if (rt.Wm.ff) return "screenshot" !== tt || null !== mt ? (console.warn("GLB downloads and coloured screenshots need WebGPU off in Graphics settings"), void pt()) : void(0, Ut.c)(Gt(rt), et, kt).finally(pt);
+           const ft = rt.Wm.engine,
+             Kt = rt.Wm.bJ(),
+             it = et,
+             qt = kt;
+           Promise.all([Promise.all([ht.e(328), ht.e(329), ht.e(306)]).then((() => ht(68398))), Promise.all([ht.e(305), ht.e(304), ht.e(328), ht.e(329), ht.e(326), ht.e(330), ht.e(333), ht.e(677), ht.e(310)]).then((() => ht(68400))), Promise.all([ht.e(305), ht.e(304), ht.e(328), h … [truncated]
+ ... (170 more added lines; see GitHub link above)
```

#### 6. `bundles/bloxd.io/chunks/js/309.js` (Changed code · before: `L16783-L16784` → after: `L232-L233`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-09bdf769a507feb3e5f148f970d708a4e6215e82ff66aaea6a87e8958dbb2868R232) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-09bdf769a507feb3e5f148f970d708a4e6215e82ff66aaea6a87e8958dbb2868) · [After (L232-L233)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/309.js#L232-L233) · [Before (L16783-L16784)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/309.js#L16783-L16784)

```diff
-       constructor(ee) {
-         this.select = ee, this.picks = new Map
+       constructor() {
+         this.tools = et.ALL_DEV_TOOLS
```

#### 7. `bundles/bloxd.io/chunks/js/309.js` (Changed code · before: `L16786-L16788` → after: `L235-L236`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-09bdf769a507feb3e5f148f970d708a4e6215e82ff66aaea6a87e8958dbb2868R235) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-09bdf769a507feb3e5f148f970d708a4e6215e82ff66aaea6a87e8958dbb2868) · [After (L235-L236)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/309.js#L235-L236) · [Before (L16786-L16788)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/309.js#L16786-L16788)

```diff
-       open(ee, Qe, je) {
-         const le = FP(Qe, ee);
-         null !== le && this.UA(ee, le, je)
+       downloadScene(tt, pt) {
+         return kt(tt, pt)
```

#### 8. `bundles/bloxd.io/chunks/js/309.js` (Changed code · before: `L16790-L16798` → after: `L238-L242`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-09bdf769a507feb3e5f148f970d708a4e6215e82ff66aaea6a87e8958dbb2868R238) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-09bdf769a507feb3e5f148f970d708a4e6215e82ff66aaea6a87e8958dbb2868) · [After (L238-L242)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/309.js#L238-L242) · [Before (L16790-L16798)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/309.js#L16790-L16798)

```diff
-       follow(ee, Qe) {
-         if (ne())
-           for (const [je, {
-               item: le,
-               had: Me
-             }] of this.picks) {
-             const ae = FP(ee, je);
-             ae !== le && (null !== ae && Qe(le) > Me ? this.UA(je, ae, Qe) : this.picks.delete(je))
-           } else this.picks.clear()
+       async setAmbientLightIntensity(tt) {
+         const {
+           Color3: pt
+         } = await Promise.all([ht.e(305), ht.e(307)]).then((() => ht(41327)));
+         (0, At.d)().Wm.bJ().ambientColor = pt.FromArray([tt, tt, tt])
```

#### 9. `bundles/bloxd.io/chunks/js/309.js` (Changed code · before: `L16800-L16801` → after: `L244-L247`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-09bdf769a507feb3e5f148f970d708a4e6215e82ff66aaea6a87e8958dbb2868R244) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-09bdf769a507feb3e5f148f970d708a4e6215e82ff66aaea6a87e8958dbb2868) · [After (L244-L247)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/309.js#L244-L247) · [Before (L16800-L16801)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/309.js#L16800-L16801)

```diff
-       clear() {
-         this.picks.clear()
+       capturePhoto(tt, pt, ht) {
+         return function(tt, pt, ht, Lt) {
+           return (0, Ut.b)(Gt(tt), pt, ht, Lt)
+         }((0, At.d)(), tt, pt, ht)
```

#### 10. `bundles/bloxd.io/chunks/js/309.js` (Changed code · before: `L16803-L16807` → after: `L249-L250`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-09bdf769a507feb3e5f148f970d708a4e6215e82ff66aaea6a87e8958dbb2868R249) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-09bdf769a507feb3e5f148f970d708a4e6215e82ff66aaea6a87e8958dbb2868) · [After (L249-L250)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/309.js#L249-L250) · [Before (L16803-L16807)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/309.js#L16803-L16807)

```diff
-       UA(ee, Qe, je) {
-         this.picks.set(ee, {
-           item: Qe,
-           had: je(Qe)
-         }), this.select(ee, Qe)
+       snapshotNextFrame() {
+         return (0, Ut.g)(Gt((0, At.d)()))
```

#### 11. `bundles/bloxd.io/chunks/js/309.js` (Changed code · before: `L16809` → after: `L252-L331`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-09bdf769a507feb3e5f148f970d708a4e6215e82ff66aaea6a87e8958dbb2868R252) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-09bdf769a507feb3e5f148f970d708a4e6215e82ff66aaea6a87e8958dbb2868) · [After (L252-L331)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/309.js#L252-L331) · [Before (L16809)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/309.js#L16809)

```diff
-     }(mM.k);
+     }
+   },
+   45648: (tt, pt, ht) => {
+     ht.d(pt, {
+       b: () => Ut,
+       c: () => et,
+       g: () => Gt
+     });
+     var Lt = ht(2187);
+     const Rt = 33177600,
+       At = 3e4;
+     let bt = !1;
+ 
+     function Ut(tt, pt, ht) {
+       let Lt = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {};
+       const {
+ ... (64 more added lines; see GitHub link above)
```

#### 12. `bundles/bloxd.io/chunks/js/309.js` (Changed code · before: `L16812-L16815` → after: `L334-L349`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-09bdf769a507feb3e5f148f970d708a4e6215e82ff66aaea6a87e8958dbb2868R334) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-09bdf769a507feb3e5f148f970d708a4e6215e82ff66aaea6a87e8958dbb2868) · [After (L334-L349)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/309.js#L334-L349) · [Before (L16812-L16815)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/309.js#L16812-L16815)

```diff
-       return Qe => {
-         let je = 0;
-         for (const le of ee.getInventoryItems())(null === le || void 0 === le ? void 0 : le.name) === Qe && (je += null === le.amount ? 1 : Math.max(le.amount, 0));
-         return je
+       return tt.lm() ? new Promise(((pt, ht) => {
+         let Lt;
+         const Rt = tt.onFrameDrawn((() => {
+           Rt(), clearTimeout(Lt), createImageBitmap(tt.canvas).then(pt, ht)
+         }));
+         Lt = setTimeout((() => {
+           Rt(), ht(new Error("No frame was drawn to take"))
+         }), At)
+       })) : Promise.reject(new Error("No game is drawing"))
+     }
+     async function et(tt, pt, ht) {
+       try {
+         const Rt = await Ut(tt, pt, ht);
+         (0, Lt.b)(Rt.blob, `bloxd-screenshot-${Rt.width}x${Rt.height}-${Date.now()}.png`)
+       } catch (Rt) {
+         console.error("Error taking screenshot:", Rt)
```

#### 13. `bundles/bloxd.io/chunks/js/309.js` (Changed code · before: `L16819-L16820` → after: `L363-L367`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-09bdf769a507feb3e5f148f970d708a4e6215e82ff66aaea6a87e8958dbb2868R363) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-09bdf769a507feb3e5f148f970d708a4e6215e82ff66aaea6a87e8958dbb2868) · [After (L363-L367)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/309.js#L363-L367) · [Before (L16819-L16820)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/309.js#L16819-L16820)

```diff
-     function BP(ee, Qe, je, le) {
-       ee.getClientOption(Qe, "canCraft") && "inventory" !== MM.d.get("openInGameMenuName") && (gP.open(je, le.get(), tP(ee)), PM.i.iK("toggleMenu", `inventory|${je}`))
+     function bt(tt, pt) {
+       const ht = tt;
+       ht._noaFaceGroups = null !== pt && void 0 !== pt ? pt : null, ht._noaFaceEpoch = -1, ht._noaFaceMask = -1, ht._noaFaceCount = -1, ht._noaFaceMaterial = null;
+       const Lt = tt.FX;
+       Lt && 1 === Lt.length && (Lt[0].indexStart = 0, Lt[0].indexCount = tt.getTotalIndices())
```

#### 14. `bundles/bloxd.io/chunks/js/309.js` (Changed code · before: `L16825-L16835` → after: `L370-L375`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-09bdf769a507feb3e5f148f970d708a4e6215e82ff66aaea6a87e8958dbb2868R370) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-09bdf769a507feb3e5f148f970d708a4e6215e82ff66aaea6a87e8958dbb2868) · [After (L370-L375)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/309.js#L370-L375) · [Before (L16825-L16835)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/309.js#L16825-L16835)

```diff
-     function TP(ee) {
-       const Qe = (0, Ma.c)();
-       ee === zP && Qe === LP || (zP = ee, LP = Qe, (0, mM.n)(function(ee, Qe) {
-         const je = new Map;
-         for (let le = ee + 1; le <= Me.length; le++) {
-           const Me = Ga(le, ee, Qe);
-           if (Me)
-             for (const Qe of Pe(le).unlocks) je.set(Qe, {
-               ...Me,
-               stepsAway: le - ee
-             })
+     function Ut(tt, pt) {
+       if (pt) {
+         At++;
+         for (const pt of tt) {
+           const tt = pt._noaFaceGroups;
+           tt && bt(pt, tt)
```

#### 15. `bundles/bloxd.io/chunks/js/309.js` (Changed code · before: `L16837-L16844` → after: `L377`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-09bdf769a507feb3e5f148f970d708a4e6215e82ff66aaea6a87e8958dbb2868R377) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-09bdf769a507feb3e5f148f970d708a4e6215e82ff66aaea6a87e8958dbb2868) · [After (L377)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/309.js#L377) · [Before (L16837-L16844)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/309.js#L16837-L16844)

```diff
-         return je
-       }(ee, Qe)))
-     }
- 
-     function UP() {
-       return (0, mM.r)(ha(Object.keys(Ge), ma)), () => {
-         (0, mM.r)([])
-       }
+       } else At = Math.max(0, At - 1)
```

#### 16. `bundles/bloxd.io/chunks/js/309.js` (Changed code · before: `L16848-L16884` → after: `L381-L386`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-09bdf769a507feb3e5f148f970d708a4e6215e82ff66aaea6a87e8958dbb2868R381) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-09bdf769a507feb3e5f148f970d708a4e6215e82ff66aaea6a87e8958dbb2868) · [After (L381-L386)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/309.js#L381-L386) · [Before (L16848-L16884)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/309.js#L16848-L16884)

```diff
-       var le, Me;
-       const ae = ee.getTargetedBlock();
-       if (!ae || ! function(ee, Qe, je) {
-           if ("Chest" !== Qe) return !1;
-           const le = ee.split("|")[0];
-           if (!DQ(le) || 0 === hQ[le].outputSlots.length) return !1;
-           const Me = Df(ee);
-           return je[0] === Me[0] && je[1] === Me[1] && je[2] === Me[2]
-         }(je, null === (le = ee.wae(Qe)) || void 0 === le ? void 0 : le.name, ae.normal)) return !1;
-       const [Re, ne, Ye] = ae.gN, re = ee.getBlockId(Re, ne, Ye);
-       return 0 === re || !0 === (null === (Me = te.l[re]) || void 0 === Me ? void 0 : Me.canBePlacedOver)
-     }
-     var JP = je(39981);
-     const WP = new Set(aj.b);
-     class CP {
-       constructor(ee) {
- ... (21 more removed lines; see GitHub link above)
+       let Rt = -1,
+         At = 0;
+       for (let bt = 0; bt < Lt.d; bt++) {
+         const ht = tt[bt],
+           Ut = tt[bt + 1];
+         Ut > ht && pt & 1 << Lt.c[bt] && (Rt < 0 && (Rt = ht), At = Ut)
```

#### 17. `bundles/bloxd.io/chunks/js/309.js` (Changed code · before: `L16888-L16889` → after: `L391-L392`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-09bdf769a507feb3e5f148f970d708a4e6215e82ff66aaea6a87e8958dbb2868R391) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-09bdf769a507feb3e5f148f970d708a4e6215e82ff66aaea6a87e8958dbb2868) · [After (L391-L392)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/309.js#L391-L392) · [Before (L16888-L16889)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/309.js#L16888-L16889)

```diff
-       constructor(ee) {
-         this.show = ee, this.started = null, this.gatedThisHold = new Set, this.hintedAt = new Map
+       constructor(tt, pt) {
+         this.Bm = tt, this.engine = pt, this.epoch = 0, this.eyeX = NaN, this.eyeY = NaN, this.eyeZ = NaN, this.focalPx = NaN, this.culling = !1, this.range = new Int32Array(2)
```

#### 18. `bundles/bloxd.io/chunks/js/309.js` (Changed code · before: `L16891-L16906` → after: `L394-L436`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-09bdf769a507feb3e5f148f970d708a4e6215e82ff66aaea6a87e8958dbb2868R394) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-09bdf769a507feb3e5f148f970d708a4e6215e82ff66aaea6a87e8958dbb2868) · [After (L394-L436)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/309.js#L394-L436) · [Before (L16891-L16906)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/309.js#L16891-L16906)

```diff
-       onMining(ee, Qe, je) {
-         var le;
-         if (!Qe) return this.started = null, void this.gatedThisHold.clear();
-         if (!ee) return void(this.started = null);
-         const Me = `${ee.x},${ee.y},${ee.z},${ee.held}`;
-         if (Me === this.started) return;
-         this.started = Me;
-         const ae = Gl(ee.y) ? qN(ee.block, ee.held, ee.level) : null;
-         if (null === ae || this.gatedThisHold.has(Me)) return;
-         this.gatedThisHold.add(Me);
-         const Re = ee.block.split("|")[0];
-         je - (null !== (le = this.hintedAt.get(Re)) && void 0 !== le ? le : -1 / 0) < 5e3 || (this.hintedAt.set(Re, je), this.show({
-           baf2ToastText: JN(ae, ee.block),
-           baf2ToastMs: 2500,
-           baf2ToastStyle: "baf2ToastWarn"
-         }))
+       apply(tt, pt) {
+         if (!pt) return;
+         const ht = pt.getProjectionMatrix().m,
+           bt = 0 === At && 0 === ht[15],
+           Ut = pt.globalPosition,
+           {
+             engine: et
+           } = this,
+           kt = bt ? (0, Rt.c)(ht, et.getRenderWidth(), et.getRenderHeight()) : 0;
+         Ut.x === this.eyeX && Ut.y === this.eyeY && Ut.z === this.eyeZ && kt === this.focalPx && bt === this.culling || (this.epoch++, this.eyeX = Ut.x, this.eyeY = Ut.y, this.eyeZ = Ut.z, this.focalPx = kt, this.culling = bt);
+         const {
+           epoch: mt,
+           range: Tt
+         } = this, Ot = this.Bm / 2, rt = Ot * Math.sqrt(3), ft = tt.data, Kt = tt.length;
+         let it = 0;
+         for (let At = 0; At < Kt; At++) {
+ ... (27 more added lines; see GitHub link above)
```

#### 19. `bundles/bloxd.io/chunks/js/309.js` (Changed code · before: `L16909` → after: `L439-L447`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-09bdf769a507feb3e5f148f970d708a4e6215e82ff66aaea6a87e8958dbb2868R439) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-09bdf769a507feb3e5f148f970d708a4e6215e82ff66aaea6a87e8958dbb2868) · [After (L439-L447)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/309.js#L439-L447) · [Before (L16909)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/309.js#L16909)

```diff
-     var IP = je(42);
+   },
+   41595: (tt, pt, ht) => {
+     ht.d(pt, {
+       c: () => Gt,
+       g: () => Ut
+     });
+     const Lt = new WeakSet;
+     let Rt = 0;
+     const At = new Set;
```

#### 20. `bundles/bloxd.io/chunks/js/309.js` (Changed code · before: `L16912-L16933` → after: `L450`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-09bdf769a507feb3e5f148f970d708a4e6215e82ff66aaea6a87e8958dbb2868R450) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-09bdf769a507feb3e5f148f970d708a4e6215e82ff66aaea6a87e8958dbb2868) · [After (L450)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/309.js#L450) · [Before (L16912-L16933)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/309.js#L16912-L16933)

```diff
-       const je = [...ee.baf2CoreBankPaused];
-       for (const [Me] of ee.baf2CoreBanked) je.push(Me);
-       for (const Re of Me) {
-         for (const {
-             item: ee
-           }
-           of Re.cost) je.push(ee);
-         for (const ee of Re.newDeposits) je.push(ee.block);
-         for (const ee of Re.unlocks) je.push(ee, ge(ee));
-         Re.reward && je.push(Re.reward);
-         for (const {
-             item: ee
-           }
-           of null !== (le = null === (ae = Re.charge) || void 0 === ae ? void 0 : ae.items) && void 0 !== le ? le : []) {
-           var le, ae;
-           je.push(ee)
- ... (6 more removed lines; see GitHub link above)
+       tt._data = pt
```

#### 21. `bundles/bloxd.io/chunks/js/309.js` (Changed code · before: `L17062-L17083` → after: `L453-L456`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-09bdf769a507feb3e5f148f970d708a4e6215e82ff66aaea6a87e8958dbb2868R453) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-09bdf769a507feb3e5f148f970d708a4e6215e82ff66aaea6a87e8958dbb2868) · [After (L453-L456)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/309.js#L453-L456) · [Before (L17062-L17083)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/309.js#L17062-L17083)

```diff
-       function gQ(ee) {
-         var Qe, je, le, Me, ae, Re, Ye;
-         "core" === (null === (Qe = ne.get()) || void 0 === Qe ? void 0 : Qe.kind) && "core" !== (null === ee || void 0 === ee ? void 0 : ee.kind) && Pe.send(pe, {
-           baf2CoreAction: "close"
-         }), "power" === (null === (je = ne.get()) || void 0 === je ? void 0 : je.kind) && "power" !== (null === ee || void 0 === ee ? void 0 : ee.kind) && Pe.send("baf2PowerClose", null), "water" === (null === (le = ne.get()) || void 0 === le ? void 0 : le.kind) && "water" !== (n … [truncated]
-           baf2WaterAction: "close"
-         }), "terminal" === (null === (Me = ne.get()) || void 0 === Me ? void 0 : Me.kind) && "terminal" !== (null === ee || void 0 === ee ? void 0 : ee.kind) && Pe.send(RQ, {
-           baf2TerminalAction: "close"
-         }), "islands" === (null === (ae = ne.get()) || void 0 === ae ? void 0 : ae.kind) && "islands" !== (null === ee || void 0 === ee ? void 0 : ee.kind) && GQ();
-         const re = jQ.getStatus();
-         "collider" === (null === (Re = ne.get()) || void 0 === Re ? void 0 : Re.kind) && "collider" !== (null === ee || void 0 === ee ? void 0 : ee.kind) && re && Pe.send(KQ, {
-           baf2ColAt: re.baf2ColAt,
-           baf2ColAction: "close"
-         });
-         const oe = ee => "reactor" === ee || "battery" === ee;
-         if (oe(null === (Ye = ne.get()) || void 0 === Ye ? void 0 : Ye.kind) && !oe(null === ee || void 0 === ee ? void 0 : ee.kind)) {
- ... (6 more removed lines; see GitHub link above)
+     function Ut(tt) {
+       var pt, ht;
+       (null !== (pt = null === (ht = tt.getBuffer()) || void 0 === ht ? void 0 : ht.capacity) && void 0 !== pt ? pt : 0) > 0 && (Lt.add(tt), 0 === Rt ? bt(tt, null) : At.add(tt))
+     }
```

#### 22. `bundles/bloxd.io/chunks/js/309.js` (Changed code · before: `L17085-L17096` → after: `L458-L461`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-09bdf769a507feb3e5f148f970d708a4e6215e82ff66aaea6a87e8958dbb2868R458) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-09bdf769a507feb3e5f148f970d708a4e6215e82ff66aaea6a87e8958dbb2868) · [After (L458-L461)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/309.js#L458-L461) · [Before (L17085-L17096)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/309.js#L17085-L17096)

```diff
-       function tQ() {
-         (0, lM.r)(), gQ(null)
-       }
-       let BQ = new Set,
-         zQ = !1;
-       const LQ = {
-         onCreate: ee => {
-           Ne = ee, Ne.setGroundArrowStyle({
-             width: .6,
-             alpha: .5,
-             endAtSolidFace: !0
-           });
+     function Gt(tt) {
+       Rt++;
+       for (const ht of function(tt) {
+           const pt = new Set;
```

#### 23. `bundles/bloxd.io/chunks/js/309.js` (Changed code · before: `L17098-L17173` → after: `L463-L464`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-09bdf769a507feb3e5f148f970d708a4e6215e82ff66aaea6a87e8958dbb2868R463) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-09bdf769a507feb3e5f148f970d708a4e6215e82ff66aaea6a87e8958dbb2868) · [After (L463-L464)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/309.js#L463-L464) · [Before (L17098-L17173)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/309.js#L17098-L17173)

```diff
-             const ee = hQ[Qe].inputSlots ? nn(Re) : Mn(Qe, Re, Je, Pe);
-             FQ.push((0, QM.f)(Qe, ee))
-           }
-           FQ.push((0, lM.T)((0, le.createElement)(le.Fragment, null, (0, le.createElement)(xi, {
-             controller: Ae
-           }), (0, le.createElement)(IA, {
-             store: Ue
-           }), (0, le.createElement)(xN, {
-             store: YQ
-           }), (0, le.createElement)(pA, {
-             store: he
-           }), (0, le.createElement)(GA, {
-             store: Ge
-           }), (0, le.createElement)(tA, {
-             store: ge
-           }), (0, le.createElement)(TA, {
- ... (60 more removed lines; see GitHub link above)
+             const tt = Rt.geometry;
+             for (const Rt of Object.values(null !== (ht = null === tt || void 0 === tt ? void 0 : tt.getVertexBuffers()) && void 0 !== ht ? ht : {})) {
```

#### 24. `bundles/bloxd.io/chunks/js/309.js` (Changed code · before: `L17175-L17242` → after: `L466-L467`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-09bdf769a507feb3e5f148f970d708a4e6215e82ff66aaea6a87e8958dbb2868R466) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-09bdf769a507feb3e5f148f970d708a4e6215e82ff66aaea6a87e8958dbb2868) · [After (L466-L467)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/309.js#L466-L467) · [Before (L17175-L17242)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/309.js#L17175-L17242)

```diff
-               let {
-                 tutorial: ae,
-                 tutorialKnown: Re
-               } = Qe;
-               (null === (Me = je) || void 0 === Me ? void 0 : Me.tutorial) === ae && je.tutorialKnown === Re || (je = {
-                 tutorial: ae,
-                 tutorialKnown: Re
-               }, le = (0, jM.u)({
-                 id: "baf2Tutorial",
-                 order: -1,
-                 labelKey: Zr[ae],
-                 icon: {
-                   kind: "icon",
-                   name: ur[ae]
-                 },
-                 iconOnly: !0,
- ... (52 more removed lines; see GitHub link above)
+               const tt = Rt.getWrapperBuffer();
+               Lt.has(tt) && pt.add(tt)
```

#### 25. `bundles/bloxd.io/chunks/js/309.js` (Changed code · before: `L17267-L17512` → after: `L470-L476`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-09bdf769a507feb3e5f148f970d708a4e6215e82ff66aaea6a87e8958dbb2868R470) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-09bdf769a507feb3e5f148f970d708a4e6215e82ff66aaea6a87e8958dbb2868) · [After (L470-L476)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/309.js#L470-L476) · [Before (L17267-L17512)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/309.js#L17267-L17512)

```diff
-           zQ || (zQ = !0, Pe.send("baf2ClientReady", null));
-           const Re = Ne.getPositionView(ae);
-           Ae.onAfterRender(Qe, Re, ie), Ue.onAfterRender(Qe, Re, ie, we), oe.run(ie), rQ.onAfterRender(Ne, Re), oQ.onAfterRender(Ne, Re), qe.onAfterRender(Ne, Re), Ie.onAfterRender(Ne, Re), He.onAfterRender(Ne, ae, Re), Ee.onAfterRender(Ne, ae, Re), De.onAfterRender(Ne, ae), eQ.o … [truncated]
-           const Ye = Ne.getTargetedBlock();
-           YQ.onAfterRender(Ne, ae, null !== (je = null === Ye || void 0 === Ye ? void 0 : Ye.kQe) && void 0 !== je ? je : 0, null !== (le = null === Ye || void 0 === Ye ? void 0 : Ye.position) && void 0 !== le ? le : null), NQ.onAfterRender(Ne, Qe), ze.onMining(function(ee, Qe) {
-             var je, le;
-             const Me = ee.getMiningBlock();
-             if (!Me) return null;
-             const ae = (0, te.i)(ee.getBlockId(Me[0], Me[1], Me[2])),
-               Re = null !== (je = null === (le = ee.wae(Qe)) || void 0 === le ? void 0 : le.name) && void 0 !== je ? je : null,
-               ne = ee.getItemStat(Qe, ae.split("|")[0], "harvestLevel");
-             return {
-               block: ae,
-               x: Me[0],
-               y: Me[1],
-               z: Me[2],
- ... (230 more removed lines; see GitHub link above)
+           return pt
+         }(tt)) ht.getData() || et(ht), At.add(ht);
+       let pt = !0;
+       return () => {
+         if (pt && (pt = !1, Rt--, 0 === Rt)) {
+           for (const tt of At) bt(tt, null);
+           At.clear()
```

#### 26. `bundles/bloxd.io/chunks/js/309.js` (Changed code · before: `L17514-L17515` → after: `L478`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-09bdf769a507feb3e5f148f970d708a4e6215e82ff66aaea6a87e8958dbb2868R478) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-09bdf769a507feb3e5f148f970d708a4e6215e82ff66aaea6a87e8958dbb2868) · [After (L478)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/309.js#L478) · [Before (L17514-L17515)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/309.js#L17514-L17515)

```diff
-       };
-       return LQ
+       }
```

#### 27. `bundles/bloxd.io/chunks/js/309.js` (Changed code · before: `L17528-L17569` → after: `L482-L486`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-09bdf769a507feb3e5f148f970d708a4e6215e82ff66aaea6a87e8958dbb2868R482) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-09bdf769a507feb3e5f148f970d708a4e6215e82ff66aaea6a87e8958dbb2868) · [After (L482-L486)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/309.js#L482-L486) · [Before (L17528-L17569)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/309.js#L17528-L17569)

```diff
-       const Qe = (0, ae.b)(ee);
-       return (0, le.hc)(ee, void 0 === Qe ? void 0 : (0, Me.displayNameOf)(Qe))
-     }
- 
-     function ne(ee, Qe) {
-       return ee(Re(Qe))
-     }
-   },
-   42412: (ee, Qe, je) => {
-     function le(ee, Qe, je) {
-       const le = new Set,
-         Me = new ResizeObserver(je),
-         ae = () => {
-           const Qe = new Set(document.querySelectorAll(ee));
-           let ae = !1;
-           for (const ee of le) Qe.has(ee) || (Me.unobserve(ee), le.delete(ee), ae = !0);
- ... (26 more removed lines; see GitHub link above)
+       const pt = tt.getBuffer();
+       if (!pt || !(pt.capacity > 0)) return;
+       const ht = tt._engine,
+         Lt = new Uint8Array(pt.capacity);
+       ht.bindArrayBuffer(pt), ht._gl.getBufferSubData(ht._gl.ARRAY_BUFFER, 0, Lt), ht._resetVertexBufferBinding(), bt(tt, Lt)
```

#### 28. `bundles/bloxd.io/chunks/js/309.js` (Changed code · before: `L17575` → after: `L489`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-09bdf769a507feb3e5f148f970d708a4e6215e82ff66aaea6a87e8958dbb2868R489) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-09bdf769a507feb3e5f148f970d708a4e6215e82ff66aaea6a87e8958dbb2868) · [After (L489)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/309.js#L489) · [Before (L17575)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/309.js#L17575)

```diff
-   42397: (ee, Qe, je) => {
+   41607: (tt, pt, ht) => {
```

#### 29. `bundles/bloxd.io/chunks/js/309.js` (Changed code · before: `L17577` → after: `L491-L497`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-09bdf769a507feb3e5f148f970d708a4e6215e82ff66aaea6a87e8958dbb2868R491) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-09bdf769a507feb3e5f148f970d708a4e6215e82ff66aaea6a87e8958dbb2868) · [After (L491-L497)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/309.js#L491-L497) · [Before (L17577)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/309.js#L17577)

```diff
-       c: () => ne
+       c: () => bt,
+       d: () => At,
+       g: () => Gt,
+       i: () => Lt,
+       j: () => Ut,
+       l: () => Rt,
+       o: () => et
```

#### 30. `bundles/bloxd.io/chunks/js/309.js` (Changed code · before: `L17579-L17586` → after: `L499-L510`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-09bdf769a507feb3e5f148f970d708a4e6215e82ff66aaea6a87e8958dbb2868R499) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-09bdf769a507feb3e5f148f970d708a4e6215e82ff66aaea6a87e8958dbb2868) · [After (L499-L510)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/309.js#L499-L510) · [Before (L17579-L17586)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/309.js#L17579-L17586)

```diff
-     var le = je(42391);
-     const Me = 5,
-       ae = [0, 0, 0],
-       Re = {
-         x: 0,
-         y: 0,
-         distSq: 0
-       };
+     const Lt = 6,
+       Rt = [0, 2, 4, 1, 3, 5, 0, 2],
+       At = 6,
+       bt = [1, 0, 3, 2, 5, 4];
+     for (let kt = At; kt < Rt.length; kt++)
+       if (Rt[kt] !== Rt[kt - At]) throw new Error("FACE_LAYOUT must repeat a prefix of its base groups");
+     const Ut = Rt.length + 1,
+       Gt = (() => {
+         const tt = [];
+         for (let pt = 0; pt < At; pt++) tt[Rt[pt]] = pt;
+         return tt
+       })();
```

#### 31. `bundles/bloxd.io/chunks/js/309.js` (Changed code · before: `L17588-L17594` → after: `L512-L513`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-09bdf769a507feb3e5f148f970d708a4e6215e82ff66aaea6a87e8958dbb2868R512) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-09bdf769a507feb3e5f148f970d708a4e6215e82ff66aaea6a87e8958dbb2868) · [After (L512-L513)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/309.js#L512-L513) · [Before (L17588-L17594)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/309.js#L17588-L17594)

```diff
-     function ne(ee, Qe, je, ne, Ye, re) {
-       let [oe, Ke, ie] = ne;
-       const Ae = (oe + .5 - je[0]) ** 2 + (Ke - je[1]) ** 2 + (ie + .5 - je[2]) ** 2;
-       let we = null;
-       Ae <= re ** 2 && (ae[0] = oe + .5, ae[1] = Ke + Ye, ae[2] = ie + .5, we = Qe.projectWorldPosToViewport(ae));
-       const fe = null !== we && we.x > -Me && we.x < 100 + Me && we.y > -Me && we.y < 100 + Me;
-       return (0, le.e)(ee, !fe), fe ? (Re.x = we.x, Re.y = we.y, Re.distSq = Ae, Re) : null
+     function et(tt) {
+       return !!tt && tt.backFaceCulling && (0 === tt.transparencyMode || 1 === tt.transparencyMode)
```

#### 32. `bundles/bloxd.io/chunks/js/309.js` (Changed code · before: `L17597` → after: `L516`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-09bdf769a507feb3e5f148f970d708a4e6215e82ff66aaea6a87e8958dbb2868R516) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-09bdf769a507feb3e5f148f970d708a4e6215e82ff66aaea6a87e8958dbb2868) · [After (L516)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/309.js#L516) · [Before (L17597)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/309.js#L17597)

```diff
-   42388: (ee, Qe, je) => {
+   41621: (tt, pt, ht) => {
```

#### 33. `bundles/bloxd.io/chunks/js/309.js` (Changed code · before: `L17600-L17601` → after: `L519-L522`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-09bdf769a507feb3e5f148f970d708a4e6215e82ff66aaea6a87e8958dbb2868R519) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-09bdf769a507feb3e5f148f970d708a4e6215e82ff66aaea6a87e8958dbb2868) · [After (L519-L522)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/309.js#L519-L522) · [Before (L17600-L17601)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/309.js#L17600-L17601)

```diff
-       g: () => ne,
-       h: () => Re
+       e: () => Gt,
+       h: () => kt,
+       k: () => et,
+       m: () => rt
```

#### 34. `bundles/bloxd.io/chunks/js/309.js` (Changed code · before: `L17603-L17604` → after: `L524-L528`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-09bdf769a507feb3e5f148f970d708a4e6215e82ff66aaea6a87e8958dbb2868R524) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-09bdf769a507feb3e5f148f970d708a4e6215e82ff66aaea6a87e8958dbb2868) · [After (L524-L528)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/309.js#L524-L528) · [Before (L17603-L17604)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/309.js#L17603-L17604)

```diff
-     var le = je(1187);
-     const Me = "(max-height: 420px), (max-width: 650px)";
+     var Lt = ht(41607);
+     const Rt = 1 / 16,
+       At = 1 / 64,
+       bt = 2048;
+     Lt.i;
```

#### 35. `bundles/bloxd.io/chunks/js/309.js` (Changed code · before: `L17606-L17607` → after: `L530-L531`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-09bdf769a507feb3e5f148f970d708a4e6215e82ff66aaea6a87e8958dbb2868R530) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-09bdf769a507feb3e5f148f970d708a4e6215e82ff66aaea6a87e8958dbb2868) · [After (L530-L531)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/309.js#L530-L531) · [Before (L17606-L17607)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/309.js#L17606-L17607)

```diff
-     function ae() {
-       return (0, le.c)(Me)
+     function Ut(tt, pt, ht) {
+       return Math.min(Math.abs(tt[0] * pt), Math.abs(tt[5] * ht)) / 2
```

#### 36. `bundles/bloxd.io/chunks/js/309.js` (Changed code · before: `L17610-L17611` → after: `L534-L535`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-09bdf769a507feb3e5f148f970d708a4e6215e82ff66aaea6a87e8958dbb2868R534) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-09bdf769a507feb3e5f148f970d708a4e6215e82ff66aaea6a87e8958dbb2868) · [After (L534-L535)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/309.js#L534-L535) · [Before (L17610-L17611)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/309.js#L17610-L17611)

```diff
-     function Re(ee) {
-       return (0, le.f)(Me, ee)
+     function Gt(tt, pt) {
+       return Rt + At * tt * tt / pt
```

#### 37. `bundles/bloxd.io/chunks/js/309.js` (Changed code · before: `L17614-L17615` → after: `L538-L540`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-09bdf769a507feb3e5f148f970d708a4e6215e82ff66aaea6a87e8958dbb2868R538) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-09bdf769a507feb3e5f148f970d708a4e6215e82ff66aaea6a87e8958dbb2868) · [After (L538-L540)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/309.js#L538-L540) · [Before (L17614-L17615)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/309.js#L17614-L17615)

```diff
-     function ne() {
-       return (0, le.e)(Me)
+     function et(tt, pt, ht, Rt, At) {
+       const bt = Lt.j;
+       return kt(tt[bt], tt[bt + 1], tt[bt + 2], tt[bt + 3], tt[bt + 4], tt[bt + 5], pt, ht, Rt, At)
```

#### 38. `bundles/bloxd.io/chunks/js/309.js` (Changed code · before: `L17625-L17631` → after: `L543-L544`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-09bdf769a507feb3e5f148f970d708a4e6215e82ff66aaea6a87e8958dbb2868R543) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-09bdf769a507feb3e5f148f970d708a4e6215e82ff66aaea6a87e8958dbb2868) · [After (L543-L544)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/309.js#L543-L544) · [Before (L17625-L17631)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/309.js#L17625-L17631)

```diff
-     function Me(ee) {
-       let Qe = le.get(ee);
-       return Qe || (Qe = {
-         hidden: ee.hidden,
-         x: NaN,
-         y: NaN
-       }, le.set(ee, Qe)), Qe
+     function kt(tt, pt, ht, Lt, Rt, At, bt, Ut, Gt, et) {
+       return (bt <= tt - et ? 0 : 1) | (bt >= pt + et ? 0 : 2) | (Ut <= ht - et ? 0 : 4) | (Ut >= Lt + et ? 0 : 8) | (Gt <= Rt - et ? 0 : 16) | (Gt >= At + et ? 0 : 32)
```

#### 39. `bundles/bloxd.io/chunks/js/309.js` (Changed code · before: `L17635-L17636` → after: `L565-L566`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-09bdf769a507feb3e5f148f970d708a4e6215e82ff66aaea6a87e8958dbb2868R565) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-09bdf769a507feb3e5f148f970d708a4e6215e82ff66aaea6a87e8958dbb2868) · [After (L565-L566)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/309.js#L565-L566) · [Before (L17635-L17636)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/309.js#L17635-L17636)

```diff
-       const je = Me(ee);
-       je.hidden !== Qe && (je.hidden = Qe, ee.hidden = Qe)
+       const ht = Lt.g[pt];
+       return tt[ht + 1] - tt[ht]
```

#### 40. `bundles/bloxd.io/chunks/js/309.js` (Changed code · before: `L17640-L17641` → after: `L570-L603`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-09bdf769a507feb3e5f148f970d708a4e6215e82ff66aaea6a87e8958dbb2868R570) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-09bdf769a507feb3e5f148f970d708a4e6215e82ff66aaea6a87e8958dbb2868) · [After (L570-L603)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/309.js#L570-L603) · [Before (L17640-L17641)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/309.js#L17640-L17641)

```diff
-       const le = Me(ee);
-       le.x === Qe && le.y === je || (le.x = Qe, le.y = je, ee.style.translate = `${Qe}vw ${je}vh`)
+       let Rt = 0;
+       for (let bt = 0; bt < Lt.i; bt++) Ot(tt, bt) > 0 && (Rt |= 1 << bt);
+       if (0 === (pt &= Rt)) return 0;
+       if (pt === Rt) return ht[0] = 0, ht[1] = tt[Lt.d], 1;
+       let At = null,
+         Ut = 1 / 0;
+       for (const et of function(tt) {
+           let pt = Tt[tt];
+           if (pt) return pt;
+           const ht = new Map,
+             Lt = (tt, pt) => {
+               const Lt = 4 * tt + pt.length / 2;
+               ht.has(Lt) || ht.set(Lt, {
+                 Yh: tt,
+                 windows: pt
+               })
+ ... (18 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/310.js` (pj3onf.6e808522 → 8wx45.6e265ffb)

- **File**: `bundles/bloxd.io/chunks/js/310.js` (15 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7d)

#### 1. `bundles/bloxd.io/chunks/js/310.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7dR2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7d) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/310.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/310.js#L2)

```diff
- export const ids = [310];
+ export const ids = [310, 311];
```

#### 2. `bundles/bloxd.io/chunks/js/310.js` (Changed code · before: `L4-L6` → after: `L4-L7`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7dR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7d) · [After (L4-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/310.js#L4-L7) · [Before (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/310.js#L4-L6)

```diff
-   56926: (ee, Qe, je) => {
-     je.r(Qe), je.d(Qe, {
-       PostMatchWinners: () => we
+   45082: (tt, pt, ht) => {
+     ht.d(pt, {
+       b: () => kt,
+       c: () => Tt
```

#### 3. `bundles/bloxd.io/chunks/js/310.js` (Changed code · before: `L8-L51` → after: `L9-L88`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7dR9) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7d) · [After (L9-L88)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/310.js#L9-L88) · [Before (L8-L51)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/310.js#L8-L51)

```diff
-     var le = je(69),
-       Me = je(1315),
-       ae = je.n(Me),
-       Re = je(37179),
-       ne = je(56928),
-       Ye = je(56931),
-       re = je(2434),
-       oe = je(40447),
-       Ke = je(40463),
-       ie = je(1515);
- 
-     function Ae(ee) {
-       return Re.f.openMobLineup(ee)
-     }
-     const we = (0, le.memo)((function(ee) {
-       var Qe, je;
- ... (28 more removed lines; see GitHub link above)
+     var Lt = ht(44827),
+       Rt = ht(44835),
+       At = ht(41225),
+       bt = ht(41329),
+       Ut = ht(45084),
+       Gt = ht(45047),
+       et = ht(41278);
+     let kt = (() => {
+         var tt;
+         let pt, ht, Gt = Ut.d,
+           et = [],
+           kt = [],
+           mt = [],
+           Tt = [];
+         return tt = class extends Gt {
+           constructor(tt, pt, ht, Rt) {
+ ... (64 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/310.js` (Changed code · before: `L53-L71` → after: `L90-L245`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7dR90) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7d) · [After (L90-L245)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/310.js#L90-L245) · [Before (L53-L71)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/310.js#L53-L71)

```diff
-         }), (0, ie.jsx)("div", {
-           className: "PostMatchWinnersNames",
-           children: fe.map((ee => (0, ie.jsxs)("div", {
-             className: ae()("PostMatchWinnersName", {
-               IsLocal: ee.isLocal
-             }),
-             children: [(0, ie.jsx)("span", {
-               className: "PostMatchWinnersNameText SmallTextBold",
-               children: ee.name
-             }), (0, ie.jsx)(Ke.b, {
-               row: ee
-             })]
-           }, ee.index)))
-         }), Ne > 0 && (0, ie.jsxs)("div", {
-           className: "PostMatchWinnersMore SmallTextBold",
-           children: ["+", Ne]
- ... (3 more removed lines; see GitHub link above)
+         })(), tt
+       })(),
+       mt = !1;
+ 
+     function Tt() {
+       mt || (mt = !0, Gt.c.AddNodeConstructor("Light_Type_3", ((tt, pt) => () => new kt(tt, At.s.Zero(), pt))), (0, et.e)("BABYLON.HemisphericLight", kt))
+     }
+   },
+   41955: (tt, pt, ht) => {
+     ht.d(pt, {
+       c: () => Rt
+     });
+     var Lt = ht(41957);
+     class Rt {
+       static GetPlanes(tt) {
+         const pt = [];
+ ... (140 more added lines; see GitHub link above)
```

#### 5. `bundles/bloxd.io/chunks/js/310.js` (Changed code · before: `L73` → after: `L247`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7dR247) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7d) · [After (L247)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/310.js#L247) · [Before (L73)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/310.js#L73)

```diff
-   56931: (ee, Qe, je) => {
+   42956: (tt, pt, ht) => {
```

#### 6. `bundles/bloxd.io/chunks/js/310.js` (Changed code · before: `L77-L89` → after: `L251-L285`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7dR251) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7d) · [After (L251-L285)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/310.js#L251-L285) · [Before (L77-L89)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/310.js#L77-L89)

```diff
-     var le = je(69),
-       Me = je(4941);
- 
-     function ae(ee, Qe, je) {
-       const ae = (0, le.useRef)(null),
-         {
-           width: Re,
-           height: ne
-         } = (0, Me.e)(ee);
-       (0, le.useEffect)((() => {
-         const je = Qe(ee.current);
-         return ae.current = je, () => {
-           je.close(), ae.current = null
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
+ ... (19 more added lines; see GitHub link above)
```

#### 7. `bundles/bloxd.io/chunks/js/310.js` (Changed code · before: `L91-L95` → after: `L287-L295`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7dR287) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7d) · [After (L287-L295)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/310.js#L287-L295) · [Before (L91-L95)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/310.js#L91-L95)

```diff
-       }), [ee, Qe]), (0, le.useEffect)((() => {
-         Re <= 0 || ne <= 0 || ae.current.resize(Re, ne)
-       }), [Re, ne]), (0, le.useEffect)((() => {
-         ae.current.show(je)
-       }), [je])
+       }
+     }
+   },
+   42119: (tt, pt, ht) => {
+     function Lt() {
+       return "xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx".replace(/[xy]/g, (tt => {
+         const pt = 16 * Math.random() | 0;
+         return ("x" === tt ? pt : 3 & pt | 8).toString(16)
+       }))
```

#### 8. `bundles/bloxd.io/chunks/js/310.js` (Changed code · before: `L98` → after: `L301`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7dR301) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7d) · [After (L301)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/310.js#L301) · [Before (L98)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/310.js#L98)

```diff
-   56928: (ee, Qe, je) => {
+   42964: (tt, pt, ht) => {
```

#### 9. `bundles/bloxd.io/chunks/js/310.js` (Changed code · before: `L100-L102` → after: `L303`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7dR303) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7d) · [After (L303)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/310.js#L303) · [Before (L100-L102)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/310.js#L100-L102)

```diff
-       c: () => ie,
-       f: () => Ke,
-       h: () => Ye
+       c: () => Lt
```

#### 10. `bundles/bloxd.io/chunks/js/310.js` (Changed code · before: `L104-L113` → after: `L305-L619`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7dR305) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7d) · [After (L305-L619)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/310.js#L305-L619) · [Before (L104-L113)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/310.js#L104-L113)

```diff
-     var le = je(40982),
-       Me = je(42615);
- 
-     function ae(ee, Qe) {
-       let [je, le, Me] = ee;
-       return [0, .5, 1].map((ee => ({
-         timeFraction: ee,
-         rotation: {
-           Le: "catmull-rom-spline",
-           point: [je, le, Me + (.5 === ee ? Qe : 0)]
+     class Lt {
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
+ ... (299 more added lines; see GitHub link above)
```

#### 11. `bundles/bloxd.io/chunks/js/310.js` (Changed code · before: `L115` → after: `L621-L659`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7dR621) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7d) · [After (L621-L659)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/310.js#L621-L659) · [Before (L115)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/310.js#L115)

```diff
-       })))
+         if (this._passesDisabled.length > 0) {
+           if (!this._checkSameRenderTarget(pt, Rt)) {
+             let tt = !0;
+             for (const pt of At)
+               if (void 0 !== pt && !this._frameGraph.textureManager.isHistoryTexture(pt)) {
+                 tt = !1;
+                 break
+               } if (!tt) throw new Error(`The output texture of the task "${this.name}" is different when it is enabled or disabled.`)
+           }
+           if (ht !== bt && null !== bt) throw new Error(`The output depth texture of the task "${this.name}" is different when it is enabled or disabled.`);
+           if (tt !== Lt && null !== Lt) throw new Error(`The output object list of the task "${this.name}" is different when it is enabled or disabled.`)
+         }
+       }
+       _execute() {
+         const tt = this._disabled && this._passesDisabled.length > 0 ? this._passesDisabled : this._passes;
+         this.onBeforeTaskExecute.notifyObservers(this), this._frameGraph.engine._debugPushGroup?.(`${this.getClassName()} (${this.name})`);
+ ... (23 more added lines; see GitHub link above)
```

#### 12. `bundles/bloxd.io/chunks/js/310.js` (Changed code · before: `L117-L137` → after: `L661-L787`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7dR661) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7d) · [After (L661-L787)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/310.js#L661-L787) · [Before (L117-L137)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/310.js#L117-L137)

```diff
- 
-     function Re(ee, Qe, je) {
-       return {
-         Fe: 3200,
-         loop: !0,
-         te: {
-           Root: {
-             timeline: [0, .5, 1].map((ee => ({
-               timeFraction: ee,
-               position: {
-                 Le: "catmull-rom-spline",
-                 point: [0, .5 === ee ? .18 : 0, 0]
-               }
-             })))
-           },
-           HeadMesh: {
- ... (5 more removed lines; see GitHub link above)
+     class Bt extends Yt {
+       get alphaMode() {
+         return this.postProcess.alphaMode
+       }
+       set alphaMode(tt) {
+         this.postProcess.alphaMode = tt
+       }
+       get drawWrapper() {
+         return this._postProcessDrawWrapper
+       }
+       constructor(tt, pt, ht) {
+         super(tt, pt), this.sourceSamplingMode = 2, this.depthReadOnly = !1, this.stencilReadOnly = !1, this.disableColorWrite = !1, this.drawBackFace = !1, this.depthTest = !0, this.postProcess = ht, this._postProcessDrawWrapper = this.postProcess.drawWrapper, this.outputTexture … [truncated]
+       }
+       isReady() {
+         return this.postProcess.isReady()
+       }
+ ... (111 more added lines; see GitHub link above)
```

#### 13. `bundles/bloxd.io/chunks/js/310.js` (Changed code · before: `L139-L145` → after: `L789-L797`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7dR789) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7d) · [After (L789-L797)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/310.js#L789-L797) · [Before (L139-L145)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/310.js#L139-L145)

```diff
-             })))
-           },
-           ArmLeftMesh: {
-             timeline: ae(ee, je)
-           },
-           ArmRightMesh: {
-             timeline: ae(Qe, -je)
+               return Lt
+             },
+             Rt = Lt(this.utilityLayerScene);
+           if (!pt.ray && Rt && (pt.ray = Rt.ray), pt.originalPickingInfo?.aimTransform && Rt && (Rt.aimTransform = pt.originalPickingInfo.aimTransform, Rt.gripTransform = pt.originalPickingInfo.gripTransform), this.utilityLayerScene.onPrePointerObservable.notifyObservers(pt), thi … [truncated]
+           if (this.utilityLayerScene.autoClearDepthAndStencil || this.pickUtilitySceneFirst) Rt && Rt.hit && (pt.skipOnPointerObservable || this.utilityLayerScene.onPointerObservable.notifyObservers(new lt.f(pt.type, pt.event, Rt), pt.type), pt.skipOnPointerObservable = !0);
+           else {
+             const ht = Lt(tt),
+               At = pt.event;
+             ht && Rt && (0 === Rt.LO && ht.pickedMesh ? this.mainSceneTrackerPredicate && this.mainSceneTrackerPredicate(ht.pickedMesh) ? (this._notifyObservers(pt, ht, At), pt.skipOnPointerObservable = !0) : pt.type === lt.b.POINTERDOWN ? (this._pointerCaptures[At.pointerId] = ! … [truncated]
```

#### 14. `bundles/bloxd.io/chunks/js/310.js` (Changed code · before: `L164-L165` → after: `L1095-L1109`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7dR1095) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7d) · [After (L1095-L1109)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/310.js#L1095-L1109) · [Before (L164-L165)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/310.js#L164-L165)

```diff
-     function Me(ee, Qe) {
-       return le.set(ee, Qe), ee
+     function Nt(tt, pt, ht) {
+       let Lt = 0,
+         Rt = 0,
+         At = 0,
+         bt = 0;
+       if ("object" === typeof ht) {
+         const Ut = ht.precision ? Math.abs(ht.precision) : 1;
+         ht.width && ht.height ? (Lt = ht.height * Ut, Rt = ht.width * Ut) : ht.width && !ht.height ? (Rt = ht.width * Ut, Lt = Math.round(Rt / tt.getAspectRatio(pt))) : ht.height && !ht.width ? (Lt = ht.height * Ut, Rt = Math.round(Lt * tt.getAspectRatio(pt))) : (Rt = Math.round( … [truncated]
+       } else isNaN(ht) || (Lt = ht, Rt = ht, At = ht, bt = ht);
+       return Rt && (Rt = Math.floor(Rt)), Lt && (Lt = Math.floor(Lt)), At && (At = Math.floor(At)), bt && (bt = Math.floor(bt)), {
+         height: 0 | Lt,
+         width: 0 | Rt,
+         finalWidth: 0 | At,
+         finalHeight: 0 | bt
+       }
```
