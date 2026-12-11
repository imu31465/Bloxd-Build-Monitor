# Changed — Bundle Modifications Report (Part 076 / 118)

- **Updated at**: `2026-12-12T01:22 JST`
- **Part**: `76 / 118` (**429** changed item(s) on this page)
- **Navigation**: [Index (`changes/changed.md`)](../changed.md) · [← Part 075](part-075.md) · [Part 077 →](part-077.md)

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/controller.js` (u5xdw.1043d2f9 → bvbs3a.145410a6 · continued)

- **File**: `bundles/preprod.bloxd.io/chunks/js/controller.js` (857 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a)

#### 698. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L7447` → after: `L7396`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR7396) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L7396)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/controller.js#L7396) · [Before (L7447)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/controller.js#L7447)

```diff
-             return "undefined" !== typeof navigator && window.isSecureContext && null !== (rr = navigator.hid) && void 0 !== rr ? rr : null
+             return "undefined" !== typeof navigator && window.isSecureContext && null !== (xx = navigator.hid) && void 0 !== xx ? xx : null
```

#### 699. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L7456-L7458` → after: `L7405-L7407`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR7405) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L7405-L7407)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/controller.js#L7405-L7407) · [Before (L7456-L7458)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/controller.js#L7456-L7458)

```diff
-         }), this.publishStatus) : null, xr.l.subscribe(gr.d, this.syncWithSettings), dr.f.onConnectedPadsChanged((() => {
-           this.syncWithSettings((0, gr.h)()), this.publishStatus()
-         })), this.syncWithSettings((0, gr.h)())
+         }), this.publishStatus) : null, rx.l.subscribe(cx.f, this.syncWithSettings), ox.g.onConnectedPadsChanged((() => {
+           this.syncWithSettings((0, cx.g)()), this.publishStatus()
+         })), this.syncWithSettings((0, cx.g)())
```

#### 700. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L7470-L7472` → after: `L7419-L7421`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR7419) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L7419-L7421)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/controller.js#L7419-L7421) · [Before (L7470-L7472)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/controller.js#L7470-L7472)

```diff
-           controllers: null !== (rr = null === (Wr = this.hid) || void 0 === Wr ? void 0 : Wr.getConnectedKinds()) && void 0 !== rr ? rr : [],
-           phoneMotion: null !== (or = null === (mr = this.phone) || void 0 === mr ? void 0 : mr.getState()) && void 0 !== or ? or : "off",
-           padConnected: dr.f.hasConnectedPad()
+           controllers: null !== (xx = null === (Ex = this.hid) || void 0 === Ex ? void 0 : Ex.getConnectedKinds()) && void 0 !== xx ? xx : [],
+           phoneMotion: null !== (Hx = null === (Kx = this.phone) || void 0 === Kx ? void 0 : Kx.getState()) && void 0 !== Hx ? Hx : "off",
+           padConnected: ox.g.hasConnectedPad()
```

#### 701. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L7493` → after: `L7442`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR7442) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L7442)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/controller.js#L7442) · [Before (L7493)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/controller.js#L7493)

```diff
-         const or = (0, gr.h)();
+         const Hx = (0, cx.g)();
```

#### 702. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L7501` → after: `L7450`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR7450) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L7450)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/controller.js#L7450) · [Before (L7501)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/controller.js#L7501)

```diff
-           return "always" === Wr || or("aiming" === Wr ? mr : xr)
+           return "always" === Ex || Hx("aiming" === Ex ? Kx : rx)
```

#### 703. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L7504-L7505` → after: `L7453-L7454`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR7453) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L7453-L7454)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/controller.js#L7453-L7454) · [Before (L7504-L7505)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/controller.js#L7504-L7505)

```diff
-           isHeld: rr => Rr.b.isButtonHeld(rr),
-           useButton: (0, Zr.h)("use"),
+           isHeld: xx => fx.e.isButtonHeld(xx),
+           useButton: (0, Bx.j)("use"),
```

#### 704. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L7508-L7509` → after: `L7457-L7458`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR7457) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L7457-L7458)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/controller.js#L7457-L7458) · [Before (L7508-L7509)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/controller.js#L7508-L7509)

```diff
-           mJ: -rr.yawDeg * Wr * nr,
-           RJ: -rr.pitchDeg * Wr * nr
+           Sy: -xx.yawDeg * Ex * px,
+           Fy: -xx.pitchDeg * Ex * px
```

#### 705. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L7531` → after: `L7480`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR7480) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L7480)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/controller.js#L7480) · [Before (L7531)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/controller.js#L7531)

```diff
-         return (0, Vr.e)(hr, Wr), (0, mr.useEffect)((() => {
+         return (0, vx.g)(qx, Ex), (0, Kx.useEffect)((() => {
```

#### 706. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L7536` → after: `L7485`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR7485) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L7485)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/controller.js#L7485) · [Before (L7536)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/controller.js#L7536)

```diff
-   11395: (rr, Wr, or) => {
+   11581: (xx, Ex, Hx) => {
```

#### 707. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L7540` → after: `L7490-L7492`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR7490) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L7490-L7492)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/controller.js#L7490-L7492) · [Before (L7540)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/controller.js#L7540)

```diff
-       i: () => mr,
+       h: () => Kx,
+       j: () => ox,
+       k: () => cx,
```

#### 708. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L7544-L7548` → after: `L7495-L7497`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR7495) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L7495-L7497)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/controller.js#L7495-L7497) · [Before (L7544-L7548)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/controller.js#L7544-L7548)

```diff
-       q: () => Dr,
-       s: () => Ur,
-       w: () => Qr,
-       y: () => lr,
-       z: () => pr
+       r: () => Yx,
+       v: () => tx,
+       x: () => Rx
```

#### 709. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L7598` → after: `L7547`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR7547) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L7547)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/controller.js#L7547) · [Before (L7598)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/controller.js#L7598)

```diff
-         return null !== (or = null === (mr = Zr.find((or => or.vendorId === rr && or.productId === Wr))) || void 0 === mr ? void 0 : mr.kind) && void 0 !== or ? or : null
+         return null !== (Hx = null === (Kx = Bx.find((Hx => Hx.vendorId === xx && Hx.productId === Ex))) || void 0 === Kx ? void 0 : Kx.kind) && void 0 !== Hx ? Hx : null
```

#### 710. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L7681` → after: `L7630`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR7630) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L7630)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/controller.js#L7630) · [Before (L7681)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/controller.js#L7681)

```diff
-   10695: (rr, Wr, or) => {
+   10879: (xx, Ex, Hx) => {
```

#### 711. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L7685-L7686` → after: `L7633-L7637`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR7633) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L7633-L7637)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/controller.js#L7633-L7637) · [Before (L7685-L7686)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/controller.js#L7685-L7686)

```diff
-       g: () => lr,
-       k: () => Er.k,
+       f: () => ex,
+       h: () => Rx,
+       l: () => Px.k,
+       m: () => Ux,
+       n: () => yx,
```

#### 712. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L7688-L7695` → after: `L7639-L7644`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR7639) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L7639-L7644)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/controller.js#L7639-L7644) · [Before (L7688-L7695)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/controller.js#L7688-L7695)

```diff
-       q: () => er,
-       t: () => Qr,
-       w: () => vr,
-       y: () => Er.r,
-       A: () => Er.v,
-       D: () => Hr,
-       H: () => Er.A,
-       J: () => kr
+       r: () => kx,
+       v: () => Px.u,
+       x: () => Px.z,
+       z: () => mx,
+       B: () => Px.E,
+       C: () => Xx
```

#### 713. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L7697-L7698` → after: `L7646`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR7646) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L7646)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/controller.js#L7646) · [Before (L7697-L7698)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/controller.js#L7697-L7698)

```diff
-     var mr = or(68),
-       xr = or(20),
+     var Kx = Hx(76),
```

#### 714. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L7700-L7711` → after: `L7648-L7660`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR7648) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L7648-L7660)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/controller.js#L7648-L7660) · [Before (L7700-L7711)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/controller.js#L7700-L7711)

```diff
-       Zr = or(1725),
-       dr = or(1432),
-       Rr = or(10671),
-       gr = or(10697),
-       Xr = or(10637),
-       nr = or(10627),
-       Sr = or(10705),
-       Er = or(1667),
-       Br = or(10631),
-       Nr = or(11166),
-       Ur = or(6149),
-       zr = or(742);
+       vx = Hx(30),
+       Bx = Hx(1766),
+       ox = Hx(1513),
+       fx = Hx(10859),
+       cx = Hx(10887),
+       Tx = Hx(10830),
+       px = Hx(10817),
+       hx = Hx(10895),
+       Px = Hx(1722),
+       Zx = Hx(10825),
+       jx = Hx(11303),
+       Yx = Hx(6268),
+       Sx = Hx(771);
```

#### 715. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L7722` → after: `L7671`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR7671) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L7671)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/controller.js#L7671) · [Before (L7722)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/controller.js#L7722)

```diff
-     const pr = rr => rr.values.flatMap(((rr, Wr) => rr >= Br.O ? [String(Wr)] : [])).join(",") || "none",
+     const Gx = xx => xx.values.flatMap(((xx, Ex) => xx >= Zx.J ? [String(Ex)] : [])).join(",") || "none",
```

#### 716. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L7728` → after: `L7677`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR7677) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L7677)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/controller.js#L7677) · [Before (L7728)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/controller.js#L7728)

```diff
-         Promise.all([Promise.resolve().then((() => or(5303))), Promise.resolve().then((() => or(1452))), Promise.resolve().then((() => or(773)))]).then((or => {
+         Promise.all([Promise.resolve().then((() => Hx(5417))), Promise.resolve().then((() => Hx(1524))), Promise.resolve().then((() => Hx(799)))]).then((Hx => {
```

#### 717. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L7744` → after: `L7693`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR7693) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L7693)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/controller.js#L7693) · [Before (L7744)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/controller.js#L7744)

```diff
-           pad_mapping: null !== (Rr = null === or || void 0 === or ? void 0 : or.mapping) && void 0 !== Rr ? Rr : "unread",
+           pad_mapping: null !== (fx = null === Hx || void 0 === Hx ? void 0 : Hx.mapping) && void 0 !== fx ? fx : "unread",
```

#### 718. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L7755` → after: `L7704`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR7704) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L7704)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/controller.js#L7704) · [Before (L7755)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/controller.js#L7755)

```diff
-     const lr = rr => !rr.repeat && !(0, Nr.d)(rr.key),
+     const Rx = xx => !xx.repeat && !(0, jx.c)(xx.key),
```

#### 719. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L7769` → after: `L7718`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR7718) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L7718)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/controller.js#L7718) · [Before (L7769)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/controller.js#L7769)

```diff
-             const xr = rr >= (this.buttonsDown[mr] ? Br.R : Br.O);
+             const rx = xx >= (this.buttonsDown[Kx] ? Zx.N : Zx.J);
```

#### 720. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L7774` → after: `L7723`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR7723) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L7723)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/controller.js#L7723) · [Before (L7774)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/controller.js#L7774)

```diff
-             Math.hypot(rr.x, rr.y) < (xr ? Br.R : .3) ? this.stickAnchors[mr] = null : (!xr || Math.hypot(rr.x - xr.x, rr.y - xr.y) >= .3) && (this.stickAnchors[mr] = {
+             Math.hypot(xx.x, xx.y) < (rx ? Zx.N : .3) ? this.stickAnchors[Kx] = null : (!rx || Math.hypot(xx.x - rx.x, xx.y - rx.y) >= .3) && (this.stickAnchors[Kx] = {
```

#### 721. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L7793` → after: `L7742`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR7742) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L7742)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/controller.js#L7742) · [Before (L7793)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/controller.js#L7793)

```diff
-       Ar = (fr = () => nr.f.getActiveGamepad(), new Dr({
+       nx = (wx = () => px.g.getActiveGamepad(), new dx({
```

#### 722. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L7795` → after: `L7744`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR7744) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L7744)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/controller.js#L7744) · [Before (L7795)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/controller.js#L7795)

```diff
-         setMayHide: Er.t,
+         setMayHide: Px.y,
```

#### 723. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L7819` → after: `L7768`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR7768) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L7768)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/controller.js#L7768) · [Before (L7819)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/controller.js#L7819)

```diff
-         } : null), cr = !1, (0, Er.r)("gamepad"), ar(!0), (0, Sr.k)((0, Rr.l)()), or
+         } : null), gx = !1, (0, Px.u)("gamepad"), bx(!0), (0, hx.p)((0, fx.i)()), Hx
```

#### 724. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L7827` → after: `L7776`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR7776) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L7776)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/controller.js#L7776) · [Before (L7827)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/controller.js#L7827)

```diff
-           Wr = "gamepad" === rr ? nr.f.getActivePad() : null;
+           Ex = "gamepad" === xx ? px.g.getActivePad() : null;
```

#### 725. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L7830-L7831` → after: `L7779-L7780`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR7779) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L7779-L7780)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/controller.js#L7779-L7780) · [Before (L7830-L7831)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/controller.js#L7830-L7831)

```diff
-           inGame: (0, dr.x)(),
-           padMovesMouse: null !== Wr && (0, Xr.f)(Wr.id)
+           inGame: (0, ox.r)(),
+           padMovesMouse: null !== Ex && (0, Tx.e)(Ex.id)
```

#### 726. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L7841` → after: `L7790`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR7790) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L7790)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/controller.js#L7790) · [Before (L7841)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/controller.js#L7841)

```diff
-         const rr = new Ur.d,
+         const xx = new Yx.c,
```

#### 727. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L7843` → after: `L7792`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR7792) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L7792)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/controller.js#L7792) · [Before (L7843)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/controller.js#L7843)

```diff
-             rr.reset(), tr = !1, (0, Er.r)(Wr)
+             xx.reset(), lx = !1, (0, Px.u)(Ex)
```

#### 728. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L7848` → after: `L7797`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR7797) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L7797)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/controller.js#L7797) · [Before (L7848)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/controller.js#L7848)

```diff
-                 if ((0, Er.o)(rr), !lr(rr)) return;
+                 if ((0, Px.s)(xx), !Rx(xx)) return;
```

#### 729. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L7887` → after: `L7836`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR7836) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L7836)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/controller.js#L7836) · [Before (L7887)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/controller.js#L7887)

```diff
-                 inGame: dr.inGame && (0, gr.g)(),
+                 inGame: ox.inGame && (0, cx.h)(),
```

#### 730. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L7906-L7910` → after: `L7855-L7859`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR7855) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L7855-L7859)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/controller.js#L7855-L7859) · [Before (L7906-L7910)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/controller.js#L7906-L7910)

```diff
-         const [rr, Wr] = (0, mr.useState)(Rr.l);
-         return (0, Zr.e)(Rr.b, (() => {
-           Wr((0, Rr.l)())
-         })), (0, Zr.e)(nr.d, (() => {
-           Wr((0, Rr.l)())
+         const [xx, Ex] = (0, Kx.useState)(fx.i);
+         return (0, Bx.g)(fx.c, (() => {
+           Ex((0, fx.i)())
+         })), (0, Bx.g)(px.e, (() => {
+           Ex((0, fx.i)())
```

#### 731. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L7914` → after: `L7863`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR7863) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L7863)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/controller.js#L7863) · [Before (L7914)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/controller.js#L7914)

```diff
-   10674: (rr, Wr, or) => {
+   10861: (xx, Ex, Hx) => {
```

#### 732. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L7916-L7917` → after: `L7865-L7866`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR7865) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L7865-L7866)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/controller.js#L7865-L7866) · [Before (L7916-L7917)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/controller.js#L7916-L7917)

```diff
-       d: () => mr,
-       f: () => xr
+       b: () => Kx,
+       e: () => rx
```

#### 733. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L7922` → after: `L7871`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR7871) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L7871)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/controller.js#L7871) · [Before (L7922)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/controller.js#L7922)

```diff
-   10697: (rr, Wr, or) => {
+   10887: (xx, Ex, Hx) => {
```

#### 734. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L7924-L7927` → after: `L7873-L7876`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR7873) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L7873-L7876)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/controller.js#L7873-L7876) · [Before (L7924-L7927)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/controller.js#L7924-L7927)

```diff
-       c: () => gr,
-       g: () => Xr,
-       i: () => Rr,
-       l: () => dr
+       d: () => cx,
+       h: () => Tx,
+       l: () => fx,
+       n: () => ox
```

#### 735. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L7929-L7931` → after: `L7878-L7880`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR7878) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L7878-L7880)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/controller.js#L7878-L7880) · [Before (L7929-L7931)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/controller.js#L7929-L7931)

```diff
-     var mr = or(20),
-       xr = or(1920),
-       Vr = or(2088);
+     var Kx = Hx(25),
+       rx = Hx(1987),
+       vx = Hx(2192);
```

#### 736. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L7933` → after: `L7882`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR7882) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L7882)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/controller.js#L7882) · [Before (L7933)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/controller.js#L7933)

```diff
-       dr = (rr, Wr) => (Zr.has(rr) && console.warn(`Gameplay blocker "${rr}" registered twice; the newer one replaces it.`), Zr.set(rr, Wr), () => {
+       ox = (xx, Ex) => (Bx.has(xx) && console.warn(`Gameplay blocker "${xx}" registered twice; the newer one replaces it.`), Bx.set(xx, Ex), () => {
```

#### 737. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L7936` → after: `L7885`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR7885) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L7885)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/controller.js#L7885) · [Before (L7936)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/controller.js#L7936)

```diff
-       Rr = () => (0, Vr.e)(document.activeElement),
+       fx = () => (0, vx.d)(document.activeElement),
```

#### 738. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L7945` → after: `L7894`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR7894) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L7894)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/controller.js#L7894) · [Before (L7945)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/controller.js#L7945)

```diff
-         return "inGame" === mr.d.get("gameState") && (!(0, xr.p)() && (!Rr() && null === gr(rr)))
+         return "inGame" === Kx.d.get("gameState") && (!(0, rx.r)() && (!fx() && null === cx(xx)))
```

#### 739. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L7948` → after: `L7897`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR7897) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L7897)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/controller.js#L7897) · [Before (L7948)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/controller.js#L7948)

```diff
-   10631: (rr, Wr, or) => {
+   10825: (xx, Ex, Hx) => {
```

#### 740. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L7950` → after: `L7899`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR7899) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L7899)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/controller.js#L7899) · [Before (L7950)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/controller.js#L7950)

```diff
-       C: () => pr,
+       B: () => Dx,
```

#### 741. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L7952-L7956` → after: `L7901-L7905`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR7901) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L7901-L7905)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/controller.js#L7901-L7905) · [Before (L7952-L7956)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/controller.js#L7952-L7956)

```diff
-       F: () => Kr,
-       G: () => zr,
-       K: () => Ur,
-       L: () => gr,
-       O: () => Sr,
+       E: () => Sx,
+       H: () => Yx,
+       I: () => cx,
+       J: () => hx,
+       N: () => Px,
```

#### 742. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L7958-L7960` → after: `L7907-L7908`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR7907) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L7907-L7908)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/controller.js#L7907-L7908) · [Before (L7958-L7960)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/controller.js#L7958-L7960)

```diff
-       T: () => xr,
-       X: () => mr,
-       Y: () => lr,
+       V: () => Kx,
+       Z: () => Rx,
```

#### 743. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L7965-L7966` → after: `L7912-L7915`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR7912) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L7912-L7915)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/controller.js#L7912-L7915) · [Before (L7965-L7966)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/controller.js#L7965-L7966)

```diff
-       fb: () => Lr,
-       h: () => Xr,
+       g: () => wx,
+       i: () => Tx,
+       ib: () => ax,
+       k: () => fx,
```

#### 744. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L7968` → after: `L7917`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR7917) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L7917)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/controller.js#L7917) · [Before (L7968)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/controller.js#L7968)

```diff
-       m: () => dr,
+       n: () => Ax,
```

#### 745. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L7970` → after: `L7919`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR7919) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L7919)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/controller.js#L7919) · [Before (L7970)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/controller.js#L7970)

```diff
-       q: () => Dr,
+       p: () => tx,
```

#### 746. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L7972-L7973` → after: `L7921-L7922`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR7921) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L7921-L7922)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/controller.js#L7921-L7922) · [Before (L7972-L7973)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/controller.js#L7972-L7973)

```diff
-       v: () => Vr,
-       y: () => nr
+       u: () => px,
+       x: () => Gx
```

#### 747. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L8016` → after: `L7965`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR7965) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L7965)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/controller.js#L7965) · [Before (L8016)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/controller.js#L8016)

```diff
-           return "linear" === Wr ? or : or * or
+           return "linear" === Ex ? Hx : Hx * Hx
```

#### 748. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L8060` → after: `L8009`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR8009) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L8009)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/controller.js#L8009) · [Before (L8060)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/controller.js#L8060)

```diff
-         return rr ? this.held ? !!(this.timing && Wr >= this.nextFireMs) && (this.nextFireMs = Wr + this.timing.intervalMs, !0) : (this.held = !0, this.timing = this.readTiming(), this.nextFireMs = Wr + (null !== (or = null === (mr = this.timing) || void 0 === mr ? void 0 : mr.in … [truncated]
+         return xx ? this.held ? !!(this.timing && Ex >= this.nextFireMs) && (this.nextFireMs = Ex + this.timing.intervalMs, !0) : (this.held = !0, this.timing = this.readTiming(), this.nextFireMs = Ex + (null !== (Hx = null === (Kx = this.timing) || void 0 === Kx ? void 0 : Kx.in … [truncated]
```

#### 749. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L8080` → after: `L8029`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR8029) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L8029)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/controller.js#L8029) · [Before (L8080)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/controller.js#L8080)

```diff
-         return rr !== this.direction && (this.timer.reset(), this.direction = rr), this.timer.update(null !== rr, Wr) ? rr : null
+         return xx !== this.direction && (this.timer.reset(), this.direction = xx), this.timer.update(null !== xx, Ex) ? xx : null
```

#### 750. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L8087` → after: `L8036`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR8036) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L8036)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/controller.js#L8036) · [Before (L8087)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/controller.js#L8087)

```diff
-   11214: (rr, Wr, or) => {
+   11360: (xx, Ex, Hx) => {
```

#### 751. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L8089-L8090` → after: `L8038-L8039`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR8038) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L8038-L8039)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/controller.js#L8038-L8039) · [Before (L8089-L8090)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/controller.js#L8089-L8090)

```diff
-       c: () => xr,
-       f: () => Vr
+       b: () => rx,
+       e: () => vx
```

#### 752. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L8098` → after: `L8047`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR8047) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L8047)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/controller.js#L8047) · [Before (L8098)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/controller.js#L8098)

```diff
-   11173: (rr, Wr, or) => {
+   11310: (xx, Ex, Hx) => {
```

#### 753. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L8100-L8101` → after: `L8049-L8050`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR8049) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L8049-L8050)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/controller.js#L8049-L8050) · [Before (L8100-L8101)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/controller.js#L8100-L8101)

```diff
-       c: () => Zr,
-       g: () => Vr
+       e: () => Bx,
+       f: () => vx
```

#### 754. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L8103-L8106` → after: `L8052-L8055`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR8052) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L8052-L8055)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/controller.js#L8052-L8055) · [Before (L8103-L8106)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/controller.js#L8103-L8106)

```diff
-     var mr = or(10671),
-       xr = or(10631);
-     const Vr = rr => (0, xr.ab)(rr, (0, mr.h)().buttonRepeat),
-       Zr = rr => new xr.d((() => Vr(rr)))
+     var Kx = Hx(10859),
+       rx = Hx(10825);
+     const vx = xx => (0, rx.ab)(xx, (0, Kx.g)().buttonRepeat),
+       Bx = xx => new rx.g((() => vx(xx)))
```

#### 755. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L8108` → after: `L8057`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR8057) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L8057)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/controller.js#L8057) · [Before (L8108)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/controller.js#L8108)

```diff
-   10684: (rr, Wr, or) => {
+   10873: (xx, Ex, Hx) => {
```

#### 756. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L8111-L8112` → after: `L8061`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR8061) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L8061)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/controller.js#L8061) · [Before (L8111-L8112)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/controller.js#L8111-L8112)

```diff
-       f: () => Vr,
-       h: () => dr
+       f: () => ox
```

#### 757. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L8114-L8116` → after: `L8063-L8065`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR8063) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L8063-L8065)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/controller.js#L8063-L8065) · [Before (L8114-L8116)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/controller.js#L8114-L8116)

```diff
-     var mr = or(25),
-       xr = or(10671);
-     const Vr = (rr, Wr) => "OpenShop" === rr ? "shop" === Wr : "OpenLobbyLeaderboard" !== rr || "leaderboard" === Wr;
+     var Kx = Hx(30),
+       rx = Hx(10859);
+     const vx = (xx, Ex) => "OpenShop" === xx ? "shop" === Ex : "OpenLobbyLeaderboard" !== xx || "leaderboard" === Ex;
```

#### 758. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L8119` → after: `L8068`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR8068) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L8068)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/controller.js#L8068) · [Before (L8119)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/controller.js#L8119)

```diff
-         rr !== Zr && (Zr = rr, mr.l.Un(xr.b, (0, xr.h)()))
+         xx !== Bx && (Bx = xx, Kx.l.ap(rx.c, (0, rx.g)()))
```

#### 759. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L8121` → after: `L8070`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR8070) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L8070)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/controller.js#L8070) · [Before (L8121)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/controller.js#L8121)

```diff
-       Rr = () => ((rr, Wr) => "shop" === rr && Wr ? "shop" : "leaderboard")((0, xr.h)().leaderboardButton, Zr)
+       fx = () => ((xx, Ex) => "shop" === xx && Ex ? "shop" : "leaderboard")((0, rx.g)().leaderboardButton, Bx)
```

#### 760. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L8123` → after: `L8072`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR8072) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L8072)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/controller.js#L8072) · [Before (L8123)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/controller.js#L8123)

```diff
-   10681: (rr, Wr, or) => {
+   10865: (xx, Ex, Hx) => {
```

#### 761. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L8125-L8126` → after: `L8074-L8075`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR8074) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L8074-L8075)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/controller.js#L8074-L8075) · [Before (L8125-L8126)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/controller.js#L8125-L8126)

```diff
-       B: () => Rr,
-       Cb: () => lr,
+       Ab: () => Ax,
+       D: () => fx,
```

#### 762. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L8128-L8132` → after: `L8077-L8078`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR8077) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L8077-L8078)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/controller.js#L8077-L8078) · [Before (L8128-L8132)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/controller.js#L8128-L8132)

```diff
-       F: () => Lr,
-       Fb: () => br,
-       H: () => Sr,
-       Hb: () => Fr,
-       K: () => Er,
+       I: () => ax,
+       M: () => hx,
```

#### 763. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L8134` → after: `L8080`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR8080) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L8080)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/controller.js#L8080) · [Before (L8134)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/controller.js#L8134)

```diff
-       R: () => Kr,
+       Q: () => px,
```

#### 764. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L8138` → after: `L8085-L8086`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR8085) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L8085-L8086)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/controller.js#L8085-L8086) · [Before (L8138)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/controller.js#L8138)

```diff
-       cb: () => pr,
+       bb: () => Gx,
+       db: () => jx,
```

#### 765. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L8140-L8143` → after: `L8088-L8093`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR8088) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L8088-L8093)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/controller.js#L8088-L8093) · [Before (L8140-L8143)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/controller.js#L8140-L8143)

```diff
-       fb: () => Nr,
-       i: () => Gr,
-       jb: () => Ur,
-       l: () => Ar,
+       gb: () => Yx,
+       h: () => Ix,
+       ib: () => Zx,
+       j: () => nx,
+       m: () => Bx,
+       mb: () => dx,
```

#### 766. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L8146-L8147` → after: `L8096-L8097`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR8096) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L8096-L8097)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/controller.js#L8096-L8097) · [Before (L8146-L8147)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/controller.js#L8146-L8147)

```diff
-       rb: () => Dr,
-       s: () => ar,
+       qb: () => vx,
+       sb: () => Rx,
```

#### 767. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L8149-L8153` → after: `L8099-L8102`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR8099) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L8099-L8102)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/controller.js#L8099-L8102) · [Before (L8149-L8153)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/controller.js#L8149-L8153)

```diff
-       v: () => kr,
-       vb: () => Or,
-       x: () => hr,
-       y: () => Xr,
-       yb: () => Vr
+       u: () => Xx,
+       w: () => qx,
+       wb: () => Vx,
+       z: () => Tx
```

#### 768. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L8155-L8156` → after: `L8104-L8105`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR8104) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L8104-L8105)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/controller.js#L8104-L8105) · [Before (L8155-L8156)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/controller.js#L8155-L8156)

```diff
-     var mr = or(10662),
-       xr = or(10631);
+     var Kx = Hx(10854),
+       rx = Hx(10825);
```

#### 769. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L8188` → after: `L8137`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR8137) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L8137)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/controller.js#L8137) · [Before (L8188)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/controller.js#L8188)

```diff
-       nr = rr => `${Math.round(rr)}%`,
+       px = xx => `${Math.round(xx)}%`,
```

#### 770. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L8190` → after: `L8139`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR8139) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L8139)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/controller.js#L8139) · [Before (L8190)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/controller.js#L8190)

```diff
-       Er = rr => `${rr.toFixed(1)}\xd7`,
+       Px = xx => `${xx.toFixed(1)}\xd7`,
```

#### 771. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L8370` → after: `L8319`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR8319) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L8319)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/controller.js#L8319) · [Before (L8370)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/controller.js#L8370)

```diff
-       Or = mr.c.map((rr => {
+       Fx = Kx.g.map((xx => {
```

#### 772. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L8384` → after: `L8333`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR8333) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L8333)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/controller.js#L8333) · [Before (L8384)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/controller.js#L8384)

```diff
-       kr = xr.X.filter((rr => "Home" !== rr)),
+       Xx = rx.V.filter((xx => "Home" !== xx)),
```

#### 773. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L8395` → after: `L8344`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR8344) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L8344)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/controller.js#L8344) · [Before (L8395)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/controller.js#L8395)

```diff
-         const mr = Wr - (null !== (or = this.startMs) && void 0 !== or ? or : Wr) >= 250;
+         const Kx = Ex - (null !== (Hx = this.startMs) && void 0 !== Hx ? Hx : Ex) >= 250;
```

#### 774. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L8448` → after: `L8397-L8469`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR8397) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L8397-L8469)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/controller.js#L8397-L8469) · [Before (L8448)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/controller.js#L8448)

```diff
-   11352: (rr, Wr, or) => {
+   11386: (xx, Ex, Hx) => {
+     Hx.d(Ex, {
+       d: () => Px,
+       f: () => hx,
+       i: () => rx.j,
+       m: () => rx.l,
+       p: () => rx.p,
+       s: () => rx.t
+     });
+     var Kx = Hx(2922),
+       rx = Hx(1497);
+     const vx = xx => {
+         const Ex = [];
+         let Hx = xx;
+         for (; Hx && Hx !== document.body;) {
+           const xx = getComputedStyle(Hx).zIndex;
+ ... (57 more added lines; see GitHub link above)
```

#### 775. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L8457` → after: `L8478`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR8478) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L8478)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/controller.js#L8478) · [Before (L8457)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/controller.js#L8457)

```diff
-       d: () => xr,
+       c: () => rx,
```

#### 776. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L8461` → after: `L8482`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR8482) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L8482)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/controller.js#L8482) · [Before (L8461)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/controller.js#L8461)

```diff
-   11247: (rr, Wr, or) => {
+   11399: (xx, Ex, Hx) => {
```

#### 777. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L8463-L8464` → after: `L8484-L8485`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR8484) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L8484-L8485)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/controller.js#L8484-L8485) · [Before (L8463-L8464)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/controller.js#L8463-L8464)

```diff
-       c: () => Vr,
-       d: () => xr
+       b: () => vx,
+       e: () => rx
```

#### 778. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L8466` → after: `L8487`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR8487) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L8487)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/controller.js#L8487) · [Before (L8466)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/controller.js#L8466)

```diff
-     var mr = or(25);
+     var Kx = Hx(30);
```

#### 779. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L8472` → after: `L8493`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR8493) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L8493)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/controller.js#L8493) · [Before (L8472)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/controller.js#L8472)

```diff
-           "Air" === dr && mr.l.Un(xr)
+           "Air" === ox && Kx.l.ap(rx)
```

#### 780. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L8477` → after: `L8498`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR8498) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L8498)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/controller.js#L8498) · [Before (L8477)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/controller.js#L8477)

```diff
-   11235: (rr, Wr, or) => {
+   11380: (xx, Ex, Hx) => {
```

#### 781. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L8481` → after: `L8502`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR8502) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L8502)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/controller.js#L8502) · [Before (L8481)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/controller.js#L8481)

```diff
-     var mr = or(1388);
+     var Kx = Hx(1443);
```

#### 782. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L8496` → after: `L8517`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR8517) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L8517)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/controller.js#L8517) · [Before (L8496)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/controller.js#L8496)

```diff
-   10712: (rr, Wr, or) => {
+   10904: (xx, Ex, Hx) => {
```

#### 783. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L8499` → after: `L8520`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR8520) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L8520)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/controller.js#L8520) · [Before (L8499)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/controller.js#L8499)

```diff
-   10717: (rr, Wr, or) => {
+   10909: (xx, Ex, Hx) => {
```

#### 784. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L8502` → after: `L8523`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR8523) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L8523)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/controller.js#L8523) · [Before (L8502)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/controller.js#L8502)

```diff
-   10724: (rr, Wr, or) => {
+   10911: (xx, Ex, Hx) => {
```

#### 785. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L8505` → after: `L8526`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR8526) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L8526)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/controller.js#L8526) · [Before (L8505)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/controller.js#L8505)

```diff
-   10731: (rr, Wr, or) => {
+   10915: (xx, Ex, Hx) => {
```

#### 786. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L8508` → after: `L8529`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR8529) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L8529)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/controller.js#L8529) · [Before (L8508)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/controller.js#L8508)

```diff
-   10734: (rr, Wr, or) => {
+   10919: (xx, Ex, Hx) => {
```

#### 787. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L8511` → after: `L8532`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR8532) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L8532)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/controller.js#L8532) · [Before (L8511)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/controller.js#L8511)

```diff
-   10737: (rr, Wr, or) => {
+   10928: (xx, Ex, Hx) => {
```

#### 788. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L8514` → after: `L8535`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR8535) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L8535)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/controller.js#L8535) · [Before (L8514)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/controller.js#L8514)

```diff
-   10742: (rr, Wr, or) => {
+   10930: (xx, Ex, Hx) => {
```

#### 789. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L8517` → after: `L8538`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR8538) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L8538)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/controller.js#L8538) · [Before (L8517)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/controller.js#L8517)

```diff
-   10748: (rr, Wr, or) => {
+   10932: (xx, Ex, Hx) => {
```

#### 790. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L8520` → after: `L8541`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR8541) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L8541)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/controller.js#L8541) · [Before (L8520)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/controller.js#L8520)

```diff
-   10756: (rr, Wr, or) => {
+   10935: (xx, Ex, Hx) => {
```

#### 791. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L8523` → after: `L8544`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR8544) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L8544)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/controller.js#L8544) · [Before (L8523)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/controller.js#L8523)

```diff
-   10764: (rr, Wr, or) => {
+   10944: (xx, Ex, Hx) => {
```

#### 792. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L8526` → after: `L8547`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR8547) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L8547)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/controller.js#L8547) · [Before (L8526)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/controller.js#L8526)

```diff
-   10769: (rr, Wr, or) => {
+   10950: (xx, Ex, Hx) => {
```

#### 793. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L8529` → after: `L8550`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR8550) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L8550)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/controller.js#L8550) · [Before (L8529)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/controller.js#L8529)

```diff
-   10774: (rr, Wr, or) => {
+   10955: (xx, Ex, Hx) => {
```

#### 794. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L8532` → after: `L8553`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR8553) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L8553)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/controller.js#L8553) · [Before (L8532)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/controller.js#L8532)

```diff
-   10777: (rr, Wr, or) => {
+   10963: (xx, Ex, Hx) => {
```

#### 795. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L8535` → after: `L8556`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR8556) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L8556)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/controller.js#L8556) · [Before (L8535)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/controller.js#L8535)

```diff
-   10784: (rr, Wr, or) => {
+   10969: (xx, Ex, Hx) => {
```

#### 796. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L8538` → after: `L8559`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR8559) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L8559)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/controller.js#L8559) · [Before (L8538)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/controller.js#L8538)

```diff
-   10788: (rr, Wr, or) => {
+   10973: (xx, Ex, Hx) => {
```

#### 797. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L8541` → after: `L8562`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR8562) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L8562)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/controller.js#L8562) · [Before (L8541)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/controller.js#L8541)

```diff
-   10794: (rr, Wr, or) => {
+   10975: (xx, Ex, Hx) => {
```

#### 798. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L8544` → after: `L8565`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR8565) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L8565)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/controller.js#L8565) · [Before (L8544)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/controller.js#L8544)

```diff
-   10803: (rr, Wr, or) => {
+   10981: (xx, Ex, Hx) => {
```

#### 799. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L8547` → after: `L8568`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR8568) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L8568)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/controller.js#L8568) · [Before (L8547)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/controller.js#L8547)

```diff
-   10809: (rr, Wr, or) => {
+   10984: (xx, Ex, Hx) => {
```

#### 800. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L8550` → after: `L8571`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR8571) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L8571)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/controller.js#L8571) · [Before (L8550)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/controller.js#L8550)

```diff
-   10817: (rr, Wr, or) => {
+   10990: (xx, Ex, Hx) => {
```

#### 801. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L8553` → after: `L8574`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR8574) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L8574)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/controller.js#L8574) · [Before (L8553)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/controller.js#L8553)

```diff
-   10820: (rr, Wr, or) => {
+   10998: (xx, Ex, Hx) => {
```

#### 802. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L8556` → after: `L8577`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR8577) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L8577)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/controller.js#L8577) · [Before (L8556)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/controller.js#L8556)

```diff
-   10822: (rr, Wr, or) => {
+   11002: (xx, Ex, Hx) => {
```

#### 803. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L8559` → after: `L8580`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR8580) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L8580)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/controller.js#L8580) · [Before (L8559)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/controller.js#L8559)

```diff
-   10830: (rr, Wr, or) => {
+   11008: (xx, Ex, Hx) => {
```

#### 804. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L8562` → after: `L8583`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR8583) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L8583)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/controller.js#L8583) · [Before (L8562)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/controller.js#L8562)

```diff
-   10837: (rr, Wr, or) => {
+   11015: (xx, Ex, Hx) => {
```

#### 805. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L8565` → after: `L8586`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR8586) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L8586)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/controller.js#L8586) · [Before (L8565)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/controller.js#L8565)

```diff
-   10846: (rr, Wr, or) => {
+   11021: (xx, Ex, Hx) => {
```

#### 806. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L8568` → after: `L8589`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR8589) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L8589)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/controller.js#L8589) · [Before (L8568)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/controller.js#L8568)

```diff
-   10849: (rr, Wr, or) => {
+   11024: (xx, Ex, Hx) => {
```

#### 807. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L8571` → after: `L8592`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR8592) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L8592)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/controller.js#L8592) · [Before (L8571)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/controller.js#L8571)

```diff
-   10852: (rr, Wr, or) => {
+   11029: (xx, Ex, Hx) => {
```

#### 808. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L8574` → after: `L8595`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR8595) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L8595)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/controller.js#L8595) · [Before (L8574)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/controller.js#L8574)

```diff
-   10860: (rr, Wr, or) => {
+   11035: (xx, Ex, Hx) => {
```

#### 809. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L8577` → after: `L8598`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR8598) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L8598)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/controller.js#L8598) · [Before (L8577)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/controller.js#L8577)

```diff
-   10865: (rr, Wr, or) => {
+   11037: (xx, Ex, Hx) => {
```

#### 810. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L8580` → after: `L8601`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR8601) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L8601)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/controller.js#L8601) · [Before (L8580)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/controller.js#L8580)

```diff
-   10873: (rr, Wr, or) => {
+   11043: (xx, Ex, Hx) => {
```

#### 811. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L8583` → after: `L8604`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR8604) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L8604)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/controller.js#L8604) · [Before (L8583)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/controller.js#L8583)

```diff
-   10877: (rr, Wr, or) => {
+   11048: (xx, Ex, Hx) => {
```

#### 812. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L8586` → after: `L8607`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR8607) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L8607)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/controller.js#L8607) · [Before (L8586)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/controller.js#L8586)

```diff
-   10880: (rr, Wr, or) => {
+   11054: (xx, Ex, Hx) => {
```

#### 813. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L8589` → after: `L8610`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR8610) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L8610)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/controller.js#L8610) · [Before (L8589)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/controller.js#L8589)

```diff
-   10888: (rr, Wr, or) => {
+   11057: (xx, Ex, Hx) => {
```

#### 814. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L8592` → after: `L8613`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR8613) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L8613)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/controller.js#L8613) · [Before (L8592)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/controller.js#L8592)

```diff
-   10897: (rr, Wr, or) => {
+   11060: (xx, Ex, Hx) => {
```

#### 815. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L8595` → after: `L8616`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR8616) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L8616)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/controller.js#L8616) · [Before (L8595)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/controller.js#L8595)

```diff
-   10906: (rr, Wr, or) => {
+   11062: (xx, Ex, Hx) => {
```

#### 816. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L8598` → after: `L8619`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR8619) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L8619)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/controller.js#L8619) · [Before (L8598)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/controller.js#L8598)

```diff
-   10915: (rr, Wr, or) => {
+   11064: (xx, Ex, Hx) => {
```

#### 817. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L8601` → after: `L8622`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR8622) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L8622)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/controller.js#L8622) · [Before (L8601)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/controller.js#L8601)

```diff
-   10921: (rr, Wr, or) => {
+   11066: (xx, Ex, Hx) => {
```

#### 818. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L8604` → after: `L8625`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR8625) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L8625)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/controller.js#L8625) · [Before (L8604)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/controller.js#L8604)

```diff
-   10923: (rr, Wr, or) => {
+   11073: (xx, Ex, Hx) => {
```

#### 819. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L8607` → after: `L8628`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR8628) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L8628)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/controller.js#L8628) · [Before (L8607)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/controller.js#L8607)

```diff
-   10929: (rr, Wr, or) => {
+   11079: (xx, Ex, Hx) => {
```

#### 820. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L8610` → after: `L8631`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR8631) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L8631)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/controller.js#L8631) · [Before (L8610)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/controller.js#L8610)

```diff
-   10938: (rr, Wr, or) => {
+   11084: (xx, Ex, Hx) => {
```

#### 821. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L8613` → after: `L8634`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR8634) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L8634)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/controller.js#L8634) · [Before (L8613)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/controller.js#L8613)

```diff
-   10947: (rr, Wr, or) => {
+   11091: (xx, Ex, Hx) => {
```

#### 822. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L8616` → after: `L8637`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR8637) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L8637)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/controller.js#L8637) · [Before (L8616)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/controller.js#L8616)

```diff
-   10949: (rr, Wr, or) => {
+   11094: (xx, Ex, Hx) => {
```

#### 823. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L8619` → after: `L8640`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR8640) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L8640)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/controller.js#L8640) · [Before (L8619)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/controller.js#L8619)

```diff
-   10958: (rr, Wr, or) => {
+   11102: (xx, Ex, Hx) => {
```

#### 824. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L8622` → after: `L8643`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR8643) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L8643)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/controller.js#L8643) · [Before (L8622)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/controller.js#L8622)

```diff
-   10961: (rr, Wr, or) => {
+   11106: (xx, Ex, Hx) => {
```

#### 825. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L8625` → after: `L8646`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR8646) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L8646)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/controller.js#L8646) · [Before (L8625)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/controller.js#L8625)

```diff
-   10970: (rr, Wr, or) => {
+   11109: (xx, Ex, Hx) => {
```

#### 826. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L8628` → after: `L8649`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR8649) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L8649)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/controller.js#L8649) · [Before (L8628)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/controller.js#L8628)

```diff
-   10979: (rr, Wr, or) => {
+   11114: (xx, Ex, Hx) => {
```

#### 827. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L8631` → after: `L8652`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR8652) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L8652)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/controller.js#L8652) · [Before (L8631)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/controller.js#L8631)

```diff
-   10986: (rr, Wr, or) => {
+   11121: (xx, Ex, Hx) => {
```

#### 828. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L8634` → after: `L8655`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR8655) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L8655)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/controller.js#L8655) · [Before (L8634)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/controller.js#L8634)

```diff
-   10995: (rr, Wr, or) => {
+   11129: (xx, Ex, Hx) => {
```

#### 829. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L8637` → after: `L8658`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR8658) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L8658)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/controller.js#L8658) · [Before (L8637)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/controller.js#L8637)

```diff
-   10999: (rr, Wr, or) => {
+   11137: (xx, Ex, Hx) => {
```

#### 830. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L8640` → after: `L8661`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR8661) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L8661)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/controller.js#L8661) · [Before (L8640)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/controller.js#L8640)

```diff
-   11003: (rr, Wr, or) => {
+   11143: (xx, Ex, Hx) => {
```

#### 831. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L8643` → after: `L8664`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR8664) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L8664)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/controller.js#L8664) · [Before (L8643)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/controller.js#L8643)

```diff
-   11012: (rr, Wr, or) => {
+   11145: (xx, Ex, Hx) => {
```

#### 832. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L8646` → after: `L8667`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR8667) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L8667)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/controller.js#L8667) · [Before (L8646)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/controller.js#L8646)

```diff
-   11016: (rr, Wr, or) => {
+   11149: (xx, Ex, Hx) => {
```

#### 833. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L8649` → after: `L8670`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR8670) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L8670)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/controller.js#L8670) · [Before (L8649)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/controller.js#L8649)

```diff
-   11024: (rr, Wr, or) => {
+   11151: (xx, Ex, Hx) => {
```

#### 834. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L8652` → after: `L8673`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR8673) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L8673)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/controller.js#L8673) · [Before (L8652)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/controller.js#L8652)

```diff
-   11031: (rr, Wr, or) => {
+   11159: (xx, Ex, Hx) => {
```

#### 835. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L8655` → after: `L8676`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR8676) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L8676)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/controller.js#L8676) · [Before (L8655)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/controller.js#L8655)

```diff
-   11034: (rr, Wr, or) => {
+   11165: (xx, Ex, Hx) => {
```

#### 836. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L8658` → after: `L8679`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR8679) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L8679)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/controller.js#L8679) · [Before (L8658)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/controller.js#L8658)

```diff
-   11041: (rr, Wr, or) => {
+   11169: (xx, Ex, Hx) => {
```

#### 837. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L8661` → after: `L8682`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR8682) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L8682)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/controller.js#L8682) · [Before (L8661)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/controller.js#L8661)

```diff
-   11050: (rr, Wr, or) => {
+   11177: (xx, Ex, Hx) => {
```

#### 838. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L8664` → after: `L8685`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR8685) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L8685)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/controller.js#L8685) · [Before (L8664)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/controller.js#L8664)

```diff
-   11059: (rr, Wr, or) => {
+   11183: (xx, Ex, Hx) => {
```

#### 839. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L8667` → after: `L8688`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR8688) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L8688)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/controller.js#L8688) · [Before (L8667)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/controller.js#L8667)

```diff
-   11067: (rr, Wr, or) => {
+   11189: (xx, Ex, Hx) => {
```

#### 840. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L8670` → after: `L8691`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR8691) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L8691)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/controller.js#L8691) · [Before (L8670)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/controller.js#L8670)

```diff
-   11073: (rr, Wr, or) => {
+   11197: (xx, Ex, Hx) => {
```

#### 841. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L8673` → after: `L8694`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR8694) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L8694)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/controller.js#L8694) · [Before (L8673)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/controller.js#L8673)

```diff
-   11082: (rr, Wr, or) => {
+   11204: (xx, Ex, Hx) => {
```

#### 842. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L8676` → after: `L8697`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR8697) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L8697)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/controller.js#L8697) · [Before (L8676)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/controller.js#L8676)

```diff
-   11084: (rr, Wr, or) => {
+   11213: (xx, Ex, Hx) => {
```

#### 843. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L8679` → after: `L8700`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR8700) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L8700)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/controller.js#L8700) · [Before (L8679)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/controller.js#L8679)

```diff
-   11091: (rr, Wr, or) => {
+   11217: (xx, Ex, Hx) => {
```

#### 844. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L8682` → after: `L8703`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR8703) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L8703)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/controller.js#L8703) · [Before (L8682)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/controller.js#L8682)

```diff
-   11099: (rr, Wr, or) => {
+   11219: (xx, Ex, Hx) => {
```

#### 845. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L8685` → after: `L8706`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR8706) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L8706)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/controller.js#L8706) · [Before (L8685)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/controller.js#L8685)

```diff
-   11103: (rr, Wr, or) => {
+   11228: (xx, Ex, Hx) => {
```

#### 846. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L8688` → after: `L8709`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR8709) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L8709)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/controller.js#L8709) · [Before (L8688)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/controller.js#L8688)

```diff
-   11105: (rr, Wr, or) => {
+   11232: (xx, Ex, Hx) => {
```

#### 847. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L8691` → after: `L8712`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR8712) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L8712)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/controller.js#L8712) · [Before (L8691)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/controller.js#L8691)

```diff
-   11109: (rr, Wr, or) => {
+   11234: (xx, Ex, Hx) => {
```

#### 848. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L8694` → after: `L8715`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR8715) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L8715)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/controller.js#L8715) · [Before (L8694)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/controller.js#L8694)

```diff
-   11116: (rr, Wr, or) => {
+   11242: (xx, Ex, Hx) => {
```

#### 849. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L8697` → after: `L8718`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR8718) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L8718)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/controller.js#L8718) · [Before (L8697)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/controller.js#L8697)

```diff
-   11125: (rr, Wr, or) => {
+   11251: (xx, Ex, Hx) => {
```

#### 850. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L8700` → after: `L8721`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR8721) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L8721)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/controller.js#L8721) · [Before (L8700)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/controller.js#L8700)

```diff
-   11130: (rr, Wr, or) => {
+   11258: (xx, Ex, Hx) => {
```

#### 851. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L8703` → after: `L8724`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR8724) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L8724)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/controller.js#L8724) · [Before (L8703)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/controller.js#L8703)

```diff
-   11138: (rr, Wr, or) => {
+   11263: (xx, Ex, Hx) => {
```

#### 852. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L8706` → after: `L8727`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR8727) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L8727)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/controller.js#L8727) · [Before (L8706)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/controller.js#L8706)

```diff
-   11142: (rr, Wr, or) => {
+   11267: (xx, Ex, Hx) => {
```

#### 853. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L8709` → after: `L8730`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR8730) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L8730)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/controller.js#L8730) · [Before (L8709)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/controller.js#L8709)

```diff
-   11145: (rr, Wr, or) => {
+   11269: (xx, Ex, Hx) => {
```

#### 854. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L8712` → after: `L8733`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR8733) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L8733)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/controller.js#L8733) · [Before (L8712)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/controller.js#L8712)

```diff
-   11149: (rr, Wr, or) => {
+   11275: (xx, Ex, Hx) => {
```

#### 855. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L8715` → after: `L8736`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR8736) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L8736)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/controller.js#L8736) · [Before (L8715)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/controller.js#L8715)

```diff
-   11151: (rr, Wr, or) => {
+   11279: (xx, Ex, Hx) => {
```

#### 856. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L8718` → after: `L8739`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR8739) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L8739)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/controller.js#L8739) · [Before (L8718)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/controller.js#L8718)

```diff
-   11153: (rr, Wr, or) => {
+   11286: (xx, Ex, Hx) => {
```

#### 857. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L8721` → after: `L8742`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR8742) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L8742)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/controller.js#L8742) · [Before (L8721)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/controller.js#L8721)

```diff
-   11159: (rr, Wr, or) => {
+   11294: (xx, Ex, Hx) => {
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/debugDeviceHeader.js` (u5xdw.1043d2f9 → bvbs3a.145410a6)

- **File**: `bundles/preprod.bloxd.io/chunks/js/debugDeviceHeader.js` (14 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-ceec8f60519c2fbffa8b6dd246c10b8316922105e12b01629b63ee19286022fc)

#### 1. `bundles/preprod.bloxd.io/chunks/js/debugDeviceHeader.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-ceec8f60519c2fbffa8b6dd246c10b8316922105e12b01629b63ee19286022fcR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-ceec8f60519c2fbffa8b6dd246c10b8316922105e12b01629b63ee19286022fc) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/debugDeviceHeader.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/debugDeviceHeader.js#L4)

```diff
-   37090: (rr, Wr, or) => {
+   37191: (xx, Ex, Hx) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/debugDeviceHeader.js` (Changed code · before: `L9-L14` → after: `L9-L14`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-ceec8f60519c2fbffa8b6dd246c10b8316922105e12b01629b63ee19286022fcR9) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-ceec8f60519c2fbffa8b6dd246c10b8316922105e12b01629b63ee19286022fc) · [After (L9-L14)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/debugDeviceHeader.js#L9-L14) · [Before (L9-L14)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/debugDeviceHeader.js#L9-L14)

```diff
-     var mr = or(2181),
-       xr = or(103),
-       Vr = or(773),
-       Zr = or(765),
-       dr = or(1014),
-       Rr = or(1005);
+     var Kx = Hx(2275),
+       rx = Hx(113),
+       vx = Hx(799),
+       Bx = Hx(792),
+       ox = Hx(1037),
+       fx = Hx(1026);
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/debugDeviceHeader.js` (Changed code · before: `L19` → after: `L19`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-ceec8f60519c2fbffa8b6dd246c10b8316922105e12b01629b63ee19286022fcR19) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-ceec8f60519c2fbffa8b6dd246c10b8316922105e12b01629b63ee19286022fc) · [After (L19)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/debugDeviceHeader.js#L19) · [Before (L19)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/debugDeviceHeader.js#L19)

```diff
-         if (null !== rr.appIosVersion) return `${rr.appIosVersion} (the iOS app's)`;
+         if (null !== xx.appIosVersion) return `${xx.appIosVersion} (the iOS app's)`;
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/debugDeviceHeader.js` (Changed code · before: `L21` → after: `L21`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-ceec8f60519c2fbffa8b6dd246c10b8316922105e12b01629b63ee19286022fcR21) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-ceec8f60519c2fbffa8b6dd246c10b8316922105e12b01629b63ee19286022fc) · [After (L21)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/debugDeviceHeader.js#L21) · [Before (L21)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/debugDeviceHeader.js#L21)

```diff
-         if (null !== Wr) return `${Wr} (the in-app browser's iOS token)`;
+         if (null !== Ex) return `${Ex} (the in-app browser's iOS token)`;
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/debugDeviceHeader.js` (Changed code · before: `L26` → after: `L26`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-ceec8f60519c2fbffa8b6dd246c10b8316922105e12b01629b63ee19286022fcR26) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-ceec8f60519c2fbffa8b6dd246c10b8316922105e12b01629b63ee19286022fc) · [After (L26)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/debugDeviceHeader.js#L26) · [Before (L26)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/debugDeviceHeader.js#L26)

```diff
-         if ("Safari" === or.name && or.version) return `${or.version} (Safari's version, which follows iOS)`;
+         if ("Safari" === Hx.name && Hx.version) return `${Hx.version} (Safari's version, which follows iOS)`;
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/debugDeviceHeader.js` (Changed code · before: `L30` → after: `L30`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-ceec8f60519c2fbffa8b6dd246c10b8316922105e12b01629b63ee19286022fcR30) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-ceec8f60519c2fbffa8b6dd246c10b8316922105e12b01629b63ee19286022fc) · [After (L30)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/debugDeviceHeader.js#L30) · [Before (L30)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/debugDeviceHeader.js#L30)

```diff
-         return Vr < 18 || 18 === Vr && Zr < 6 ? `${xr} (user agent)` : `? (the user agent says ${xr}, frozen from iOS 26)`
+         return vx < 18 || 18 === vx && Bx < 6 ? `${rx} (user agent)` : `? (the user agent says ${rx}, frozen from iOS 26)`
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/debugDeviceHeader.js` (Changed code · before: `L33` → after: `L33`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-ceec8f60519c2fbffa8b6dd246c10b8316922105e12b01629b63ee19286022fcR33) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-ceec8f60519c2fbffa8b6dd246c10b8316922105e12b01629b63ee19286022fc) · [After (L33)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/debugDeviceHeader.js#L33) · [Before (L33)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/debugDeviceHeader.js#L33)

```diff
-       if (Wr) return "windows" === rr.os ? `${Wr} (${function(rr){const Wr=parseInt(rr,10);if(Wr>=13)return"Windows 11";return Wr>=1?"Windows 10":"Windows 8.1 or older"}(Wr)}, client hints)` : `${Wr} (client hints)`;
+       if (Ex) return "windows" === xx.os ? `${Ex} (${function(xx){const Ex=parseInt(xx,10);if(Ex>=13)return"Windows 11";return Ex>=1?"Windows 10":"Windows 8.1 or older"}(Ex)}, client hints)` : `${Ex} (client hints)`;
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/debugDeviceHeader.js` (Changed code · before: `L35` → after: `L35`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-ceec8f60519c2fbffa8b6dd246c10b8316922105e12b01629b63ee19286022fcR35) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-ceec8f60519c2fbffa8b6dd246c10b8316922105e12b01629b63ee19286022fc) · [After (L35)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/debugDeviceHeader.js#L35) · [Before (L35)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/debugDeviceHeader.js#L35)

```diff
-       return or ? gr.has(or) ? `${or} (user agent, which may be frozen)` : `${or} (user agent)` : "?"
+       return Hx ? cx.has(Hx) ? `${Hx} (user agent, which may be frozen)` : `${Hx} (user agent)` : "?"
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/debugDeviceHeader.js` (Changed code · before: `L40` → after: `L40`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-ceec8f60519c2fbffa8b6dd246c10b8316922105e12b01629b63ee19286022fcR40) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-ceec8f60519c2fbffa8b6dd246c10b8316922105e12b01629b63ee19286022fc) · [After (L40)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/debugDeviceHeader.js#L40) · [Before (L40)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/debugDeviceHeader.js#L40)

```diff
-       const or = (null !== (Wr = rr.fullVersionList) && void 0 !== Wr ? Wr : []).filter((rr => {
+       const Hx = (null !== (Ex = xx.fullVersionList) && void 0 !== Ex ? Ex : []).filter((xx => {
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/debugDeviceHeader.js` (Changed code · before: `L50` → after: `L50`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-ceec8f60519c2fbffa8b6dd246c10b8316922105e12b01629b63ee19286022fcR50) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-ceec8f60519c2fbffa8b6dd246c10b8316922105e12b01629b63ee19286022fc) · [After (L50)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/debugDeviceHeader.js#L50) · [Before (L50)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/debugDeviceHeader.js#L50)

```diff
-         return `${Wr} ${or}`
+         return `${Ex} ${Hx}`
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/debugDeviceHeader.js` (Changed code · before: `L52` → after: `L52`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-ceec8f60519c2fbffa8b6dd246c10b8316922105e12b01629b63ee19286022fcR52) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-ceec8f60519c2fbffa8b6dd246c10b8316922105e12b01629b63ee19286022fc) · [After (L52)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/debugDeviceHeader.js#L52) · [Before (L52)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/debugDeviceHeader.js#L52)

```diff
-       return `${rr.platform} ${rr.platformVersion||"?"}, ${or.join(", ")||"?"}, ${rr.architecture||"?"} ${rr.bitness||"?"}-bit, model ${rr.model||"?"}, mobile ${rr.mobile}`
+       return `${xx.platform} ${xx.platformVersion||"?"}, ${Hx.join(", ")||"?"}, ${xx.architecture||"?"} ${xx.bitness||"?"}-bit, model ${xx.model||"?"}, mobile ${xx.mobile}`
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/debugDeviceHeader.js` (Changed code · before: `L60` → after: `L60`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-ceec8f60519c2fbffa8b6dd246c10b8316922105e12b01629b63ee19286022fcR60) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-ceec8f60519c2fbffa8b6dd246c10b8316922105e12b01629b63ee19286022fc) · [After (L60)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/debugDeviceHeader.js#L60) · [Before (L60)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/debugDeviceHeader.js#L60)

```diff
-       Sr = `failed (${String(rr)})`
+       hx = `failed (${String(xx)})`
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/debugDeviceHeader.js` (Changed code · before: `L64-L67` → after: `L64-L67`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-ceec8f60519c2fbffa8b6dd246c10b8316922105e12b01629b63ee19286022fcR64) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-ceec8f60519c2fbffa8b6dd246c10b8316922105e12b01629b63ee19286022fc) · [After (L64-L67)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/debugDeviceHeader.js#L64-L67) · [Before (L64-L67)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/debugDeviceHeader.js#L64-L67)

```diff
-       const rr = (0, Zr.z)(),
-         Wr = null !== rr && void 0 !== rr ? rr : (0, Zr.n)(),
-         or = (0, Zr.j)();
-       return [Wr ? `webgl ${Wr.vendor} / ${Wr.renderer} (${rr?"the renderer's context":"a probe"})` : "webgl ?", or ? `webgpu adapter ${or.vendor||"?"}/${or.architecture||"?"}` : "webgpu adapter ?"].join("; ")
+       const xx = (0, Bx.t)(),
+         Ex = null !== xx && void 0 !== xx ? xx : (0, Bx.k)(),
+         Hx = (0, Bx.i)();
+       return [Ex ? `webgl ${Ex.vendor} / ${Ex.renderer} (${xx?"the renderer's context":"a probe"})` : "webgl ?", Hx ? `webgpu adapter ${Hx.vendor||"?"}/${Hx.architecture||"?"}` : "webgpu adapter ?"].join("; ")
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/debugDeviceHeader.js` (Changed code · before: `L81-L82` → after: `L81-L82`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-ceec8f60519c2fbffa8b6dd246c10b8316922105e12b01629b63ee19286022fcR81) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-ceec8f60519c2fbffa8b6dd246c10b8316922105e12b01629b63ee19286022fc) · [After (L81-L82)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/debugDeviceHeader.js#L81-L82) · [Before (L81-L82)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/debugDeviceHeader.js#L81-L82)

```diff
-         zr = (0, mr.r)(navigator.platform, navigator.maxTouchPoints, Vr.siteUsed, (0, xr.getWebGpuSupported)());
-       return [`os ${Br} ${Ur}; user agent's ${null!==(rr=Er.os.name)&&void 0!==rr?rr:"?"} ${null!==(Wr=Er.os.version)&&void 0!==Wr?Wr:"?"}, platform ${navigator.platform}, touch points ${navigator.maxTouchPoints}, ${(0,xr.getPlatformType)()}`, `browser ${null!==(or=Er.browser.nam … [truncated]
+         Sx = (0, Kx.y)(navigator.platform, navigator.maxTouchPoints, vx.siteUsed, (0, rx.getWebGpuSupported)());
+       return [`os ${Zx} ${Yx}; user agent's ${null!==(xx=Px.os.name)&&void 0!==xx?xx:"?"} ${null!==(Ex=Px.os.version)&&void 0!==Ex?Ex:"?"}, platform ${navigator.platform}, touch points ${navigator.maxTouchPoints}, ${(0,rx.getPlatformType)()}`, `browser ${null!==(Hx=Px.browser.nam … [truncated]
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/defaultTexturePack.js` (u5xdw.1043d2f9 → bvbs3a.145410a6)

- **File**: `bundles/preprod.bloxd.io/chunks/js/defaultTexturePack.js` (4062 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-82c2363443e70ebc326d8ec65656bfb5eb3779b5c4b77a24965097eb04f4c8f7)

#### 1. `bundles/preprod.bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-82c2363443e70ebc326d8ec65656bfb5eb3779b5c4b77a24965097eb04f4c8f7R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-82c2363443e70ebc326d8ec65656bfb5eb3779b5c4b77a24965097eb04f4c8f7) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/defaultTexturePack.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/defaultTexturePack.js#L4)

```diff
-   31548: (rr, Wr, or) => {
+   31748: (xx, Ex, Hx) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L6-L132` → after: `L6-L132`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-82c2363443e70ebc326d8ec65656bfb5eb3779b5c4b77a24965097eb04f4c8f7R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-82c2363443e70ebc326d8ec65656bfb5eb3779b5c4b77a24965097eb04f4c8f7) · [After (L6-L132)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/defaultTexturePack.js#L6-L132) · [Before (L6-L132)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/defaultTexturePack.js#L6-L132)

```diff
-       "./Player_Atlas.png": 30458,
-       "./astro_set_1_attachable.png": 30466,
-       "./astro_set_2_attachable.png": 30468,
-       "./astro_set_3_attachable.png": 30476,
-       "./astro_set_4_attachable.png": 30482,
-       "./beaver_lumberjack.png": 30490,
-       "./bee_set_1_attachable.png": 30495,
-       "./bee_set_2_attachable.png": 30504,
-       "./bee_set_3_attachable_blue.png": 30510,
-       "./bee_set_3_attachable_green.png": 30519,
-       "./bee_set_3_attachable_red.png": 30524,
-       "./bee_set_4_attachable.png": 30528,
-       "./bubbles_attachables.png": 30536,
-       "./bubbles_leg.png": 30542,
-       "./bubbles_tail.png": 30544,
-       "./capeTextures/cape_cow_cream.png": 30550,
- ... (111 more removed lines; see GitHub link above)
+       "./Player_Atlas.png": 30657,
+       "./astro_set_1_attachable.png": 30661,
+       "./astro_set_2_attachable.png": 30668,
+       "./astro_set_3_attachable.png": 30671,
+       "./astro_set_4_attachable.png": 30673,
+       "./beaver_lumberjack.png": 30679,
+       "./bee_set_1_attachable.png": 30684,
+       "./bee_set_2_attachable.png": 30689,
+       "./bee_set_3_attachable_blue.png": 30695,
+       "./bee_set_3_attachable_green.png": 30704,
+       "./bee_set_3_attachable_red.png": 30712,
+       "./bee_set_4_attachable.png": 30719,
+       "./bubbles_attachables.png": 30722,
+       "./bubbles_leg.png": 30725,
+       "./bubbles_tail.png": 30727,
+       "./capeTextures/cape_cow_cream.png": 30732,
+ ... (111 more added lines; see GitHub link above)
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L149` → after: `L149`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-82c2363443e70ebc326d8ec65656bfb5eb3779b5c4b77a24965097eb04f4c8f7R149) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-82c2363443e70ebc326d8ec65656bfb5eb3779b5c4b77a24965097eb04f4c8f7) · [After (L149)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/defaultTexturePack.js#L149) · [Before (L149)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/defaultTexturePack.js#L149)

```diff
-     }, xr.resolve = Vr, rr.exports = xr, xr.id = 31548
+     }, rx.resolve = vx, xx.exports = rx, rx.id = 31748
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L151` → after: `L151`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-82c2363443e70ebc326d8ec65656bfb5eb3779b5c4b77a24965097eb04f4c8f7R151) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-82c2363443e70ebc326d8ec65656bfb5eb3779b5c4b77a24965097eb04f4c8f7) · [After (L151)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/defaultTexturePack.js#L151) · [Before (L151)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/defaultTexturePack.js#L151)

```diff
-   36090: (rr, Wr, or) => {
+   36244: (xx, Ex, Hx) => {
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L153-L319` → after: `L153-L319`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-82c2363443e70ebc326d8ec65656bfb5eb3779b5c4b77a24965097eb04f4c8f7R153) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-82c2363443e70ebc326d8ec65656bfb5eb3779b5c4b77a24965097eb04f4c8f7) · [After (L153-L319)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/defaultTexturePack.js#L153-L319) · [Before (L153-L319)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/defaultTexturePack.js#L153-L319)

```diff
-       "./67/67_Model.glb": 36094,
-       "./67/67_Reconstructed.glb": 36102,
-       "./Armour Collector/Armour Collector_Model.glb": 36108,
-       "./Armour Collector/Armour Collector_Reconstructed.glb": 36115,
-       "./Bear/Bear_Model.glb": 36119,
-       "./Bobino Musculino/Bobino Musculino_Model.glb": 36124,
-       "./Bobino Musculino/Bobino Musculino_Reconstructed.glb": 36126,
-       "./Camel/Camel_Model.glb": 36134,
-       "./Capitano Explovissimo/Capitano Explovissimo_Model.glb": 36140,
-       "./Capitano Explovissimo/Capitano Explovissimo_Reconstructed.glb": 36146,
-       "./Cave Golem/Cave Golem_Model.glb": 36151,
-       "./Cow/Cow_Model.glb": 36155,
-       "./Crone/Crone_Model.glb": 36162,
-       "./Deer/Deer_Model.glb": 36164,
-       "./Desert Fennec/Desert Fennec_Model.glb": 36169,
-       "./Diamond Guardian/Diamond Guardian_Model.glb": 36174,
- ... (151 more removed lines; see GitHub link above)
+       "./67/67_Model.glb": 36247,
+       "./67/67_Reconstructed.glb": 36253,
+       "./Armour Collector/Armour Collector_Model.glb": 36256,
+       "./Armour Collector/Armour Collector_Reconstructed.glb": 36259,
+       "./Bear/Bear_Model.glb": 36266,
+       "./Bobino Musculino/Bobino Musculino_Model.glb": 36271,
+       "./Bobino Musculino/Bobino Musculino_Reconstructed.glb": 36276,
+       "./Camel/Camel_Model.glb": 36280,
+       "./Capitano Explovissimo/Capitano Explovissimo_Model.glb": 36287,
+       "./Capitano Explovissimo/Capitano Explovissimo_Reconstructed.glb": 36289,
+       "./Cave Golem/Cave Golem_Model.glb": 36291,
+       "./Cow/Cow_Model.glb": 36297,
+       "./Crone/Crone_Model.glb": 36301,
+       "./Deer/Deer_Model.glb": 36309,
+       "./Desert Fennec/Desert Fennec_Model.glb": 36317,
+       "./Diamond Guardian/Diamond Guardian_Model.glb": 36324,
+ ... (151 more added lines; see GitHub link above)
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L336` → after: `L336`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-82c2363443e70ebc326d8ec65656bfb5eb3779b5c4b77a24965097eb04f4c8f7R336) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-82c2363443e70ebc326d8ec65656bfb5eb3779b5c4b77a24965097eb04f4c8f7) · [After (L336)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/defaultTexturePack.js#L336) · [Before (L336)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/defaultTexturePack.js#L336)

```diff
-     }, xr.resolve = Vr, rr.exports = xr, xr.id = 36090
+     }, rx.resolve = vx, xx.exports = rx, rx.id = 36244
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L338` → after: `L338`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-82c2363443e70ebc326d8ec65656bfb5eb3779b5c4b77a24965097eb04f4c8f7R338) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-82c2363443e70ebc326d8ec65656bfb5eb3779b5c4b77a24965097eb04f4c8f7) · [After (L338)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/defaultTexturePack.js#L338) · [Before (L338)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/defaultTexturePack.js#L338)

```diff
-   29719: (rr, Wr, or) => {
+   29892: (xx, Ex, Hx) => {
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L340-L673` → after: `L340-L673`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-82c2363443e70ebc326d8ec65656bfb5eb3779b5c4b77a24965097eb04f4c8f7R340) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-82c2363443e70ebc326d8ec65656bfb5eb3779b5c4b77a24965097eb04f4c8f7) · [After (L340-L673)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/defaultTexturePack.js#L340-L673) · [Before (L340-L673)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/defaultTexturePack.js#L340-L673)

```diff
-       "./67/67_Atlas.png": 29721,
-       "./67/variations/0_67_default.png": 29726,
-       "./Armour Collector/Armour Collector_Atlas.png": 29728,
-       "./Armour Collector/variations/0_armour collector_default.png": 29734,
-       "./Bear/BearSaddle_Atlas.png": 29743,
-       "./Bear/Bear_Atlas.png": 29745,
-       "./Bear/variations/0_bear_default.png": 29748,
-       "./Bobino Musculino/Bobino Musculino_Atlas.png": 29750,
-       "./Bobino Musculino/variations/0_bobino musculino_default.png": 29752,
-       "./Camel/CamelSaddle_Atlas.png": 29756,
-       "./Camel/Camel_Armour.png": 29765,
-       "./Camel/Camel_Atlas.png": 29767,
-       "./Camel/variations/0_camel_default.png": 29774,
-       "./Camel/variations/1_camel_brown.png": 29782,
-       "./Capitano Explovissimo/Capitano Explovissimo_Atlas.png": 29790,
-       "./Capitano Explovissimo/variations/0_capitano explovissimo_default.png": 29793,
- ... (318 more removed lines; see GitHub link above)
+       "./67/67_Atlas.png": 29901,
+       "./67/variations/0_67_default.png": 29909,
+       "./Armour Collector/Armour Collector_Atlas.png": 29915,
+       "./Armour Collector/variations/0_armour collector_default.png": 29922,
+       "./Bear/BearSaddle_Atlas.png": 29925,
+       "./Bear/Bear_Atlas.png": 29931,
+       "./Bear/variations/0_bear_default.png": 29933,
+       "./Bobino Musculino/Bobino Musculino_Atlas.png": 29941,
+       "./Bobino Musculino/variations/0_bobino musculino_default.png": 29949,
+       "./Camel/CamelSaddle_Atlas.png": 29955,
+       "./Camel/Camel_Armour.png": 29963,
+       "./Camel/Camel_Atlas.png": 29968,
+       "./Camel/variations/0_camel_default.png": 29976,
+       "./Camel/variations/1_camel_brown.png": 29980,
+       "./Capitano Explovissimo/Capitano Explovissimo_Atlas.png": 29987,
+       "./Capitano Explovissimo/variations/0_capitano explovissimo_default.png": 29990,
+ ... (318 more added lines; see GitHub link above)
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L690` → after: `L690`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-82c2363443e70ebc326d8ec65656bfb5eb3779b5c4b77a24965097eb04f4c8f7R690) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-82c2363443e70ebc326d8ec65656bfb5eb3779b5c4b77a24965097eb04f4c8f7) · [After (L690)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/defaultTexturePack.js#L690) · [Before (L690)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/defaultTexturePack.js#L690)

```diff
-     }, xr.resolve = Vr, rr.exports = xr, xr.id = 29719
+     }, rx.resolve = vx, xx.exports = rx, rx.id = 29892
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L692` → after: `L692`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-82c2363443e70ebc326d8ec65656bfb5eb3779b5c4b77a24965097eb04f4c8f7R692) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-82c2363443e70ebc326d8ec65656bfb5eb3779b5c4b77a24965097eb04f4c8f7) · [After (L692)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/defaultTexturePack.js#L692) · [Before (L692)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/defaultTexturePack.js#L692)

```diff
-   31551: (rr, Wr, or) => {
+   31756: (xx, Ex, Hx) => {
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L694-L1501` → after: `L694-L1501`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-82c2363443e70ebc326d8ec65656bfb5eb3779b5c4b77a24965097eb04f4c8f7R694) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-82c2363443e70ebc326d8ec65656bfb5eb3779b5c4b77a24965097eb04f4c8f7) · [After (L694-L1501)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/defaultTexturePack.js#L694-L1501) · [Before (L694-L1501)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/defaultTexturePack.js#L694-L1501)

```diff
-       "./2_block.glb": 31554,
-       "./67.glb": 31558,
-       "./Artisan Bench.glb": 31566,
-       "./Aspen Door.glb": 31574,
-       "./Aspen Item Pedestal.glb": 31580,
-       "./Aspen Ladder.glb": 31588,
-       "./Aspen Trapdoor.glb": 31590,
-       "./Black Banner.glb": 31592,
-       "./Black Bed.glb": 31597,
-       "./Black Directional Arrow.glb": 31606,
-       "./Black Strongbed.glb": 31611,
-       "./Blue Banner.glb": 31614,
-       "./Blue Bed.glb": 31622,
-       "./Blue Directional Arrow.glb": 31628,
-       "./Blue Present.glb": 31636,
-       "./Blue Strongbed.glb": 31641,
- ... (792 more removed lines; see GitHub link above)
+       "./2_block.glb": 31758,
+       "./67.glb": 31766,
+       "./Artisan Bench.glb": 31769,
+       "./Aspen Door.glb": 31775,
+       "./Aspen Item Pedestal.glb": 31783,
+       "./Aspen Ladder.glb": 31791,
+       "./Aspen Trapdoor.glb": 31800,
+       "./Black Banner.glb": 31803,
+       "./Black Bed.glb": 31807,
+       "./Black Directional Arrow.glb": 31815,
+       "./Black Strongbed.glb": 31824,
+       "./Blue Banner.glb": 31833,
+       "./Blue Bed.glb": 31840,
+       "./Blue Directional Arrow.glb": 31843,
+       "./Blue Present.glb": 31848,
+       "./Blue Strongbed.glb": 31853,
+ ... (792 more added lines; see GitHub link above)
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L1518` → after: `L1518`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-82c2363443e70ebc326d8ec65656bfb5eb3779b5c4b77a24965097eb04f4c8f7R1518) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-82c2363443e70ebc326d8ec65656bfb5eb3779b5c4b77a24965097eb04f4c8f7) · [After (L1518)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/defaultTexturePack.js#L1518) · [Before (L1518)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/defaultTexturePack.js#L1518)

```diff
-     }, xr.resolve = Vr, rr.exports = xr, xr.id = 31551
+     }, rx.resolve = vx, xx.exports = rx, rx.id = 31756
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L1520` → after: `L1520`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-82c2363443e70ebc326d8ec65656bfb5eb3779b5c4b77a24965097eb04f4c8f7R1520) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-82c2363443e70ebc326d8ec65656bfb5eb3779b5c4b77a24965097eb04f4c8f7) · [After (L1520)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/defaultTexturePack.js#L1520) · [Before (L1520)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/defaultTexturePack.js#L1520)

```diff
-   11992: (rr, Wr, or) => {
+   12204: (xx, Ex, Hx) => {
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L1522-L2947` → after: `L1522-L2947`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-82c2363443e70ebc326d8ec65656bfb5eb3779b5c4b77a24965097eb04f4c8f7R1522) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-82c2363443e70ebc326d8ec65656bfb5eb3779b5c4b77a24965097eb04f4c8f7) · [After (L1522-L2947)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/defaultTexturePack.js#L1522-L2947) · [Before (L1522-L2947)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/defaultTexturePack.js#L1522-L2947)

```diff
-       "./allium.png": 11997,
-       "./alloy_kiln_back.png": 11999,
-       "./alloy_kiln_front.png": 12002,
-       "./alloy_kiln_side.png": 12009,
-       "./alloy_kiln_side_running0.png": 12015,
-       "./alloy_kiln_side_running1.png": 12022,
-       "./alloy_kiln_side_running2.png": 12031,
-       "./alloy_kiln_side_running3.png": 12039,
-       "./alloy_kiln_top.png": 12046,
-       "./andesite_brick.png": 12055,
-       "./apple_block_bottom.png": 12057,
-       "./apple_block_side.png": 12059,
-       "./apple_block_top.png": 12061,
-       "./armour_lucky_block.png": 12067,
-       "./armour_lucky_block_rare.png": 12069,
-       "./armour_lucky_block_super.png": 12076,
- ... (1410 more removed lines; see GitHub link above)
+       "./allium.png": 12207,
+       "./alloy_kiln_back.png": 12210,
+       "./alloy_kiln_front.png": 12213,
+       "./alloy_kiln_side.png": 12215,
+       "./alloy_kiln_side_running0.png": 12219,
+       "./alloy_kiln_side_running1.png": 12228,
+       "./alloy_kiln_side_running2.png": 12237,
+       "./alloy_kiln_side_running3.png": 12246,
+       "./alloy_kiln_top.png": 12254,
+       "./andesite_brick.png": 12257,
+       "./apple_block_bottom.png": 12266,
+       "./apple_block_side.png": 12274,
+       "./apple_block_top.png": 12281,
+       "./armour_lucky_block.png": 12286,
+       "./armour_lucky_block_rare.png": 12293,
+       "./armour_lucky_block_super.png": 12300,
+ ... (1410 more added lines; see GitHub link above)
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L2964` → after: `L2964`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-82c2363443e70ebc326d8ec65656bfb5eb3779b5c4b77a24965097eb04f4c8f7R2964) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-82c2363443e70ebc326d8ec65656bfb5eb3779b5c4b77a24965097eb04f4c8f7) · [After (L2964)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/defaultTexturePack.js#L2964) · [Before (L2964)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/defaultTexturePack.js#L2964)

```diff
-     }, xr.resolve = Vr, rr.exports = xr, xr.id = 11992
+     }, rx.resolve = vx, xx.exports = rx, rx.id = 12204
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L2966` → after: `L2966`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-82c2363443e70ebc326d8ec65656bfb5eb3779b5c4b77a24965097eb04f4c8f7R2966) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-82c2363443e70ebc326d8ec65656bfb5eb3779b5c4b77a24965097eb04f4c8f7) · [After (L2966)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/defaultTexturePack.js#L2966) · [Before (L2966)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/defaultTexturePack.js#L2966)

```diff
-   29225: (rr, Wr, or) => {
+   29360: (xx, Ex, Hx) => {
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L2968-L3063` → after: `L2968-L3063`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-82c2363443e70ebc326d8ec65656bfb5eb3779b5c4b77a24965097eb04f4c8f7R2968) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-82c2363443e70ebc326d8ec65656bfb5eb3779b5c4b77a24965097eb04f4c8f7) · [After (L2968-L3063)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/defaultTexturePack.js#L2968-L3063) · [Before (L2968-L3063)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/defaultTexturePack.js#L2968-L3063)

```diff
-       "./Air Walk.png": 29229,
-       "./Antlers Bonus.png": 29238,
-       "./Arrow Damage Enchantment.png": 29242,
-       "./Arrow Speed Enchantment.png": 29249,
-       "./Attack Speed Enchantment.png": 29255,
-       "./Blindness.png": 29260,
-       "./Boating.png": 29263,
-       "./Bounciness.png": 29267,
-       "./Brain Rot.png": 29271,
-       "./Break Speed Enchantment.png": 29279,
-       "./Bunny Hop.png": 29287,
-       "./Critical Damage Enchantment.png": 29291,
-       "./Cross.png": 29294,
-       "./Damage Enchantment.png": 29296,
-       "./Damage Reduction.png": 29305,
-       "./Damage.png": 29311,
- ... (80 more removed lines; see GitHub link above)
+       "./Air Walk.png": 29363,
+       "./Antlers Bonus.png": 29367,
+       "./Arrow Damage Enchantment.png": 29374,
+       "./Arrow Speed Enchantment.png": 29378,
+       "./Attack Speed Enchantment.png": 29387,
+       "./Blindness.png": 29389,
+       "./Boating.png": 29394,
+       "./Bounciness.png": 29402,
+       "./Brain Rot.png": 29408,
+       "./Break Speed Enchantment.png": 29410,
+       "./Bunny Hop.png": 29416,
+       "./Critical Damage Enchantment.png": 29418,
+       "./Cross.png": 29422,
+       "./Damage Enchantment.png": 29430,
+       "./Damage Reduction.png": 29437,
+       "./Damage.png": 29444,
+ ... (80 more added lines; see GitHub link above)
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L3080` → after: `L3080`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-82c2363443e70ebc326d8ec65656bfb5eb3779b5c4b77a24965097eb04f4c8f7R3080) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-82c2363443e70ebc326d8ec65656bfb5eb3779b5c4b77a24965097eb04f4c8f7) · [After (L3080)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/defaultTexturePack.js#L3080) · [Before (L3080)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/defaultTexturePack.js#L3080)

```diff
-     }, xr.resolve = Vr, rr.exports = xr, xr.id = 29225
+     }, rx.resolve = vx, xx.exports = rx, rx.id = 29360
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L3082` → after: `L3082`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-82c2363443e70ebc326d8ec65656bfb5eb3779b5c4b77a24965097eb04f4c8f7R3082) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-82c2363443e70ebc326d8ec65656bfb5eb3779b5c4b77a24965097eb04f4c8f7) · [After (L3082)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/defaultTexturePack.js#L3082) · [Before (L3082)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/defaultTexturePack.js#L3082)

```diff
-   19645: (rr, Wr, or) => {
+   19822: (xx, Ex, Hx) => {
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L3084-L3518` → after: `L3084-L3518`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-82c2363443e70ebc326d8ec65656bfb5eb3779b5c4b77a24965097eb04f4c8f7R3084) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-82c2363443e70ebc326d8ec65656bfb5eb3779b5c4b77a24965097eb04f4c8f7) · [After (L3084-L3518)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/defaultTexturePack.js#L3084-L3518) · [Before (L3084-L3518)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/defaultTexturePack.js#L3084-L3518)

```diff
-       "./67.png": 19653,
-       "./67_projectile_base.png": 19658,
-       "./67_projectile_boosted.png": 19666,
-       "./AK-47.png": 19670,
-       "./AWP.png": 19672,
-       "./Block-19.png": 19681,
-       "./DMR.png": 19687,
-       "./Deagle.png": 19695,
-       "./Double-barreled.png": 19704,
-       "./FMR.png": 19706,
-       "./GPMG.png": 19708,
-       "./M16.png": 19713,
-       "./M1911.png": 19717,
-       "./MP40.png": 19724,
-       "./Mini Izu.png": 19733,
-       "./Minigun.png": 19742,
- ... (419 more removed lines; see GitHub link above)
+       "./67.png": 19827,
+       "./67_projectile_base.png": 19835,
+       "./67_projectile_boosted.png": 19838,
+       "./AK-47.png": 19842,
+       "./AWP.png": 19844,
+       "./Block-19.png": 19849,
+       "./DMR.png": 19852,
+       "./Deagle.png": 19857,
+       "./Double-barreled.png": 19864,
+       "./FMR.png": 19866,
+       "./GPMG.png": 19869,
+       "./M16.png": 19875,
+       "./M1911.png": 19881,
+       "./MP40.png": 19884,
+       "./Mini Izu.png": 19891,
+       "./Minigun.png": 19896,
+ ... (419 more added lines; see GitHub link above)
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L3520-L3544` → after: `L3520-L3544`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-82c2363443e70ebc326d8ec65656bfb5eb3779b5c4b77a24965097eb04f4c8f7R3520) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-82c2363443e70ebc326d8ec65656bfb5eb3779b5c4b77a24965097eb04f4c8f7) · [After (L3520-L3544)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/defaultTexturePack.js#L3520-L3544) · [Before (L3520-L3544)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/defaultTexturePack.js#L3520-L3544)

```diff
-       "./cursemetal_armour_2.png": 22165,
-       "./cursemetal_boots.png": 22167,
-       "./cursemetal_chestplate.png": 22173,
-       "./cursemetal_gauntlets.png": 22181,
-       "./cursemetal_helmet.png": 22190,
-       "./cursemetal_leggings.png": 22196,
-       "./cyan_balloon.png": 22200,
-       "./cyan_bed.png": 22207,
-       "./cyan_directional_arrow.png": 22209,
-       "./cyan_heavy_paintball_gun.png": 22212,
-       "./cyan_kart.png": 22217,
-       "./cyan_paint_bow.png": 22223,
-       "./cyan_paint_bow_charging_2.png": 22230,
-       "./cyan_paint_bow_charging_3.png": 22239,
-       "./cyan_paint_bow_charging_4.png": 22244,
-       "./cyan_paintball.png": 22246,
- ... (9 more removed lines; see GitHub link above)
+       "./cursemetal_armour_2.png": 22169,
+       "./cursemetal_boots.png": 22174,
+       "./cursemetal_chestplate.png": 22183,
+       "./cursemetal_gauntlets.png": 22189,
+       "./cursemetal_helmet.png": 22195,
+       "./cursemetal_leggings.png": 22204,
+       "./cyan_balloon.png": 22213,
+       "./cyan_bed.png": 22220,
+       "./cyan_directional_arrow.png": 22228,
+       "./cyan_heavy_paintball_gun.png": 22231,
+       "./cyan_kart.png": 22237,
+       "./cyan_paint_bow.png": 22239,
+       "./cyan_paint_bow_charging_2.png": 22243,
+       "./cyan_paint_bow_charging_3.png": 22247,
+       "./cyan_paint_bow_charging_4.png": 22249,
+       "./cyan_paintball.png": 22254,
+ ... (9 more added lines; see GitHub link above)
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L3546-L3557` → after: `L3546-L3557`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-82c2363443e70ebc326d8ec65656bfb5eb3779b5c4b77a24965097eb04f4c8f7R3546) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-82c2363443e70ebc326d8ec65656bfb5eb3779b5c4b77a24965097eb04f4c8f7) · [After (L3546-L3557)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/defaultTexturePack.js#L3546-L3557) · [Before (L3546-L3557)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/defaultTexturePack.js#L3546-L3557)

```diff
-       "./dates.png": 22320,
-       "./dates_option2.png": 22325,
-       "./dead_bush.png": 22331,
-       "./deep_sea_rod.png": 22333,
-       "./deepbite_drill_tip.png": 22338,
-       "./deepwater_lanternfish.png": 22344,
-       "./deer_painting.png": 22351,
-       "./deer_spawn_orb.png": 22358,
-       "./deer_spawner_block_icon.png": 22365,
-       "./defense_arrow.png": 22374,
-       "./defense_potion.png": 22379,
-       "./deposit_seed_coal.png": 22383,
+       "./dates.png": 22323,
+       "./dates_option2.png": 22332,
+       "./dead_bush.png": 22339,
+       "./deep_sea_rod.png": 22341,
+       "./deepbite_drill_tip.png": 22350,
+       "./deepwater_lanternfish.png": 22359,
+       "./deer_painting.png": 22361,
+       "./deer_spawn_orb.png": 22368,
+       "./deer_spawner_block_icon.png": 22371,
+       "./defense_arrow.png": 22376,
+       "./defense_potion.png": 22385,
+       "./deposit_seed_coal.png": 22387,
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L3559-L3560` → after: `L3559-L3560`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-82c2363443e70ebc326d8ec65656bfb5eb3779b5c4b77a24965097eb04f4c8f7R3559) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-82c2363443e70ebc326d8ec65656bfb5eb3779b5c4b77a24965097eb04f4c8f7) · [After (L3559-L3560)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/defaultTexturePack.js#L3559-L3560) · [Before (L3559-L3560)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/defaultTexturePack.js#L3559-L3560)

```diff
-       "./deposit_seed_gold.png": 22399,
-       "./deposit_seed_iron.png": 22403,
+       "./deposit_seed_gold.png": 22395,
+       "./deposit_seed_iron.png": 22402,
```

#### 24. `bundles/preprod.bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L3563-L3582` → after: `L3563-L3582`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-82c2363443e70ebc326d8ec65656bfb5eb3779b5c4b77a24965097eb04f4c8f7R3563) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-82c2363443e70ebc326d8ec65656bfb5eb3779b5c4b77a24965097eb04f4c8f7) · [After (L3563-L3582)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/defaultTexturePack.js#L3563-L3582) · [Before (L3563-L3582)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/defaultTexturePack.js#L3563-L3582)

```diff
-       "./deposit_seed_voltite.png": 22423,
-       "./diamond.png": 8630,
-       "./diamond_armour_2.png": 22425,
-       "./diamond_axe.png": 22433,
-       "./diamond_blade.png": 22435,
-       "./diamond_boomerang.png": 22438,
-       "./diamond_boots.png": 22446,
-       "./diamond_bow.png": 22450,
-       "./diamond_bow_charging_2.png": 22457,
-       "./diamond_bow_charging_3.png": 22464,
-       "./diamond_bow_charging_4.png": 22470,
-       "./diamond_chestplate.png": 22476,
-       "./diamond_club.png": 22483,
-       "./diamond_crossbow.png": 22487,
-       "./diamond_crossbow_charged.png": 22495,
-       "./diamond_crossbow_charging_2.png": 22501,
- ... (4 more removed lines; see GitHub link above)
+       "./deposit_seed_voltite.png": 22418,
+       "./diamond.png": 8790,
+       "./diamond_armour_2.png": 22426,
+       "./diamond_axe.png": 22430,
+       "./diamond_blade.png": 22437,
+       "./diamond_boomerang.png": 22444,
+       "./diamond_boots.png": 22453,
+       "./diamond_bow.png": 22456,
+       "./diamond_bow_charging_2.png": 22465,
+       "./diamond_bow_charging_3.png": 22468,
+       "./diamond_bow_charging_4.png": 22475,
+       "./diamond_chestplate.png": 22479,
+       "./diamond_club.png": 22482,
+       "./diamond_crossbow.png": 22484,
+       "./diamond_crossbow_charged.png": 22487,
+       "./diamond_crossbow_charging_2.png": 22490,
+ ... (4 more added lines; see GitHub link above)
```

#### 25. `bundles/preprod.bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L3585-L3603` → after: `L3585-L3603`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-82c2363443e70ebc326d8ec65656bfb5eb3779b5c4b77a24965097eb04f4c8f7R3585) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-82c2363443e70ebc326d8ec65656bfb5eb3779b5c4b77a24965097eb04f4c8f7) · [After (L3585-L3603)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/defaultTexturePack.js#L3585-L3603) · [Before (L3585-L3603)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/defaultTexturePack.js#L3585-L3603)

```diff
-       "./diamond_goofy_golem_spawn_orb.png": 22536,
-       "./diamond_goofy_golem_spawner_block_icon.png": 22540,
-       "./diamond_guard.png": 22548,
-       "./diamond_guardian_spawn_orb.png": 22553,
-       "./diamond_guardian_spawner_block_icon.png": 22556,
-       "./diamond_handle.png": 22565,
-       "./diamond_helmet.png": 22570,
-       "./diamond_hoe.png": 22578,
-       "./diamond_key.png": 22586,
-       "./diamond_leggings.png": 22594,
-       "./diamond_mace.png": 22599,
-       "./diamond_pickaxe.png": 22604,
-       "./diamond_shovel.png": 22610,
-       "./diamond_spear.png": 22613,
-       "./diamond_sword.png": 22616,
-       "./diamond_trophy.png": 22625,
- ... (3 more removed lines; see GitHub link above)
+       "./diamond_goofy_golem_spawn_orb.png": 22541,
+       "./diamond_goofy_golem_spawner_block_icon.png": 22549,
+       "./diamond_guard.png": 22557,
+       "./diamond_guardian_spawn_orb.png": 22559,
+       "./diamond_guardian_spawner_block_icon.png": 22561,
+       "./diamond_handle.png": 22568,
+       "./diamond_helmet.png": 22577,
+       "./diamond_hoe.png": 22581,
+       "./diamond_key.png": 22584,
+       "./diamond_leggings.png": 22589,
+       "./diamond_mace.png": 22593,
+       "./diamond_pickaxe.png": 22601,
+       "./diamond_shovel.png": 22608,
+       "./diamond_spear.png": 22615,
+       "./diamond_sword.png": 22619,
+       "./diamond_trophy.png": 22626,
+ ... (3 more added lines; see GitHub link above)
```

#### 26. `bundles/preprod.bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L3605-L4822` → after: `L3605-L4822`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-82c2363443e70ebc326d8ec65656bfb5eb3779b5c4b77a24965097eb04f4c8f7R3605) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-82c2363443e70ebc326d8ec65656bfb5eb3779b5c4b77a24965097eb04f4c8f7) · [After (L3605-L4822)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/defaultTexturePack.js#L3605-L4822) · [Before (L3605-L4822)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/defaultTexturePack.js#L3605-L4822)

```diff
-       "./double_jump_potion.png": 22654,
-       "./draugr_huntress_spawn_orb.png": 22661,
-       "./draugr_huntress_spawner_block_icon.png": 22665,
-       "./draugr_knight_spawn_orb.png": 22671,
-       "./draugr_knight_spawner_block_icon.png": 22676,
-       "./draugr_reaver_spawn_orb.png": 22684,
-       "./draugr_reaver_spawner_block_icon.png": 22691,
-       "./draugr_rod.png": 22694,
-       "./draugr_skeleton_spawn_orb.png": 22696,
-       "./draugr_skeleton_spawner_block_icon.png": 22701,
-       "./draugr_warper_spawn_orb.png": 22708,
-       "./draugr_warper_spawner_block_icon.png": 22712,
-       "./draugr_zombie_spawn_orb.png": 22716,
-       "./draugr_zombie_spawner_block_icon.png": 22721,
-       "./driftice_capelin.png": 22725,
-       "./driftwood_catfish.png": 22731,
- ... (1202 more removed lines; see GitHub link above)
+       "./double_jump_potion.png": 22658,
+       "./draugr_huntress_spawn_orb.png": 22667,
+       "./draugr_huntress_spawner_block_icon.png": 22673,
+       "./draugr_knight_spawn_orb.png": 22679,
+       "./draugr_knight_spawner_block_icon.png": 22685,
+       "./draugr_reaver_spawn_orb.png": 22694,
+       "./draugr_reaver_spawner_block_icon.png": 22696,
+       "./draugr_rod.png": 22703,
+       "./draugr_skeleton_spawn_orb.png": 22708,
+       "./draugr_skeleton_spawner_block_icon.png": 22710,
+       "./draugr_warper_spawn_orb.png": 22717,
+       "./draugr_warper_spawner_block_icon.png": 22720,
+       "./draugr_zombie_spawn_orb.png": 22728,
+       "./draugr_zombie_spawner_block_icon.png": 22732,
+       "./driftice_capelin.png": 22736,
+       "./driftwood_catfish.png": 22741,
+ ... (1202 more added lines; see GitHub link above)
```

#### 27. `bundles/preprod.bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L4839` → after: `L4839`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-82c2363443e70ebc326d8ec65656bfb5eb3779b5c4b77a24965097eb04f4c8f7R4839) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-82c2363443e70ebc326d8ec65656bfb5eb3779b5c4b77a24965097eb04f4c8f7) · [After (L4839)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/defaultTexturePack.js#L4839) · [Before (L4839)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/defaultTexturePack.js#L4839)

```diff
-     }, xr.resolve = Vr, rr.exports = xr, xr.id = 19645
+     }, rx.resolve = vx, xx.exports = rx, rx.id = 19822
```

#### 28. `bundles/preprod.bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L4841` → after: `L4841`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-82c2363443e70ebc326d8ec65656bfb5eb3779b5c4b77a24965097eb04f4c8f7R4841) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-82c2363443e70ebc326d8ec65656bfb5eb3779b5c4b77a24965097eb04f4c8f7) · [After (L4841)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/defaultTexturePack.js#L4841) · [Before (L4841)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/defaultTexturePack.js#L4841)

```diff
-   11841: (rr, Wr, or) => {
+   12044: (xx, Ex, Hx) => {
```

#### 29. `bundles/preprod.bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L4843` → after: `L4843`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-82c2363443e70ebc326d8ec65656bfb5eb3779b5c4b77a24965097eb04f4c8f7R4843) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-82c2363443e70ebc326d8ec65656bfb5eb3779b5c4b77a24965097eb04f4c8f7) · [After (L4843)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/defaultTexturePack.js#L4843) · [Before (L4843)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/defaultTexturePack.js#L4843)

```diff
-       blockMetadata: () => Zr.g,
+       blockMetadata: () => Bx.h,
```

#### 30. `bundles/preprod.bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L4847` → after: `L4847`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-82c2363443e70ebc326d8ec65656bfb5eb3779b5c4b77a24965097eb04f4c8f7R4847) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-82c2363443e70ebc326d8ec65656bfb5eb3779b5c4b77a24965097eb04f4c8f7) · [After (L4847)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/defaultTexturePack.js#L4847) · [Before (L4847)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/defaultTexturePack.js#L4847)

```diff
-       textureNameToIndex: () => Zr.t
+       textureNameToIndex: () => Bx.x
```

#### 31. `bundles/preprod.bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L4849-L4853` → after: `L4849-L4853`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-82c2363443e70ebc326d8ec65656bfb5eb3779b5c4b77a24965097eb04f4c8f7R4849) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-82c2363443e70ebc326d8ec65656bfb5eb3779b5c4b77a24965097eb04f4c8f7) · [After (L4849-L4853)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/defaultTexturePack.js#L4849-L4853) · [Before (L4849-L4853)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/defaultTexturePack.js#L4849-L4853)

```diff
-     var mr = or(5520),
-       xr = or(37065),
-       Vr = or(1343),
-       Zr = or(11845),
-       dr = or(697);
+     var Kx = Hx(5629),
+       rx = Hx(37162),
+       vx = Hx(1404),
+       Bx = Hx(12047),
+       ox = Hx(732);
```

#### 32. `bundles/preprod.bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L4855-L4856` → after: `L4855-L4856`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-82c2363443e70ebc326d8ec65656bfb5eb3779b5c4b77a24965097eb04f4c8f7R4855) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-82c2363443e70ebc326d8ec65656bfb5eb3779b5c4b77a24965097eb04f4c8f7) · [After (L4855-L4856)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/defaultTexturePack.js#L4855-L4856) · [Before (L4855-L4856)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/defaultTexturePack.js#L4855-L4856)

```diff
-       block: rr => or(11992)(`./${rr}.png`),
-       item: rr => or(19645)(`./${rr}.png`)
+       block: xx => Hx(12204)(`./${xx}.png`),
+       item: xx => Hx(19822)(`./${xx}.png`)
```

#### 33. `bundles/preprod.bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L4862-L4863` → after: `L4862-L4863`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-82c2363443e70ebc326d8ec65656bfb5eb3779b5c4b77a24965097eb04f4c8f7R4862) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-82c2363443e70ebc326d8ec65656bfb5eb3779b5c4b77a24965097eb04f4c8f7) · [After (L4862-L4863)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/defaultTexturePack.js#L4862-L4863) · [Before (L4862-L4863)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/defaultTexturePack.js#L4862-L4863)

```diff
-         if (Wr === mr.f.BLOCK) xr = {
-           type: mr.i.BASE64,
+         if (Ex === Kx.g.BLOCK) rx = {
+           type: Kx.j.BASE64,
```

#### 34. `bundles/preprod.bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L4866-L4867` → after: `L4866-L4867`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-82c2363443e70ebc326d8ec65656bfb5eb3779b5c4b77a24965097eb04f4c8f7R4866) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-82c2363443e70ebc326d8ec65656bfb5eb3779b5c4b77a24965097eb04f4c8f7) · [After (L4866-L4867)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/defaultTexturePack.js#L4866-L4867) · [Before (L4866-L4867)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/defaultTexturePack.js#L4866-L4867)

```diff
-         else if (Wr === mr.f.ITEM) xr = {
-           type: mr.i.BASE64,
+         else if (Ex === Kx.g.ITEM) rx = {
+           type: Kx.j.BASE64,
```

#### 35. `bundles/preprod.bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L4870-L4872` → after: `L4870-L4872`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-82c2363443e70ebc326d8ec65656bfb5eb3779b5c4b77a24965097eb04f4c8f7R4870) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-82c2363443e70ebc326d8ec65656bfb5eb3779b5c4b77a24965097eb04f4c8f7) · [After (L4870-L4872)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/defaultTexturePack.js#L4870-L4872) · [Before (L4870-L4872)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/defaultTexturePack.js#L4870-L4872)

```diff
-         else if (Wr === mr.f.ICON) xr = {
-           type: mr.i.BASE64,
-           url: or(29225)(`./${rr}.png`)
+         else if (Ex === Kx.g.ICON) rx = {
+           type: Kx.j.BASE64,
+           url: Hx(29360)(`./${xx}.png`)
```

#### 36. `bundles/preprod.bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L4874` → after: `L4874`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-82c2363443e70ebc326d8ec65656bfb5eb3779b5c4b77a24965097eb04f4c8f7R4874) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-82c2363443e70ebc326d8ec65656bfb5eb3779b5c4b77a24965097eb04f4c8f7) · [After (L4874)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/defaultTexturePack.js#L4874) · [Before (L4874)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/defaultTexturePack.js#L4874)

```diff
-         else if (Wr === mr.f.LIFEFORM_ATLAS) {
+         else if (Ex === Kx.g.LIFEFORM_ATLAS) {
```

#### 37. `bundles/preprod.bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L4876` → after: `L4876`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-82c2363443e70ebc326d8ec65656bfb5eb3779b5c4b77a24965097eb04f4c8f7R4876) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-82c2363443e70ebc326d8ec65656bfb5eb3779b5c4b77a24965097eb04f4c8f7) · [After (L4876)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/defaultTexturePack.js#L4876) · [Before (L4876)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/defaultTexturePack.js#L4876)

```diff
-           for (const or of dr.m)
+           for (const Hx of ox.n)
```

#### 38. `bundles/preprod.bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L4881-L4882` → after: `L4881-L4882`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-82c2363443e70ebc326d8ec65656bfb5eb3779b5c4b77a24965097eb04f4c8f7R4881) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-82c2363443e70ebc326d8ec65656bfb5eb3779b5c4b77a24965097eb04f4c8f7) · [After (L4881-L4882)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/defaultTexturePack.js#L4881-L4882) · [Before (L4881-L4882)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/defaultTexturePack.js#L4881-L4882)

```diff
-             type: mr.i.BASE64,
-             url: or(29719)(`./${Wr}/${rr}.png`)
+             type: Kx.j.BASE64,
+             url: Hx(29892)(`./${Ex}/${xx}.png`)
```

#### 39. `bundles/preprod.bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L4884-L4886` → after: `L4884-L4886`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-82c2363443e70ebc326d8ec65656bfb5eb3779b5c4b77a24965097eb04f4c8f7R4884) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-82c2363443e70ebc326d8ec65656bfb5eb3779b5c4b77a24965097eb04f4c8f7) · [After (L4884-L4886)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/defaultTexturePack.js#L4884-L4886) · [Before (L4884-L4886)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/defaultTexturePack.js#L4884-L4886)

```diff
-         } else Wr === mr.f.PLAYER_ASSET && (xr = {
-           type: mr.i.BASE64,
-           url: or(31548)(`./${rr}.png`)
+         } else Ex === Kx.g.PLAYER_ASSET && (rx = {
+           type: Kx.j.BASE64,
+           url: Hx(31748)(`./${xx}.png`)
```

#### 40. `bundles/preprod.bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L4889` → after: `L4889`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-82c2363443e70ebc326d8ec65656bfb5eb3779b5c4b77a24965097eb04f4c8f7R4889) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-82c2363443e70ebc326d8ec65656bfb5eb3779b5c4b77a24965097eb04f4c8f7) · [After (L4889)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/defaultTexturePack.js#L4889) · [Before (L4889)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/defaultTexturePack.js#L4889)

```diff
-         throw new Error(`Default texture for ${rr} not found`)
+         throw new Error(`Default texture for ${xx} not found`)
```

#### 41. `bundles/preprod.bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L4897-L4898` → after: `L4897-L4898`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-82c2363443e70ebc326d8ec65656bfb5eb3779b5c4b77a24965097eb04f4c8f7R4897) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-82c2363443e70ebc326d8ec65656bfb5eb3779b5c4b77a24965097eb04f4c8f7) · [After (L4897-L4898)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/defaultTexturePack.js#L4897-L4898) · [Before (L4897-L4898)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/defaultTexturePack.js#L4897-L4898)

```diff
-         if (Wr === mr.b.BLOCK) {
-           const Wr = or(31551)(`./${rr}.glb`);
+         if (Ex === Kx.c.BLOCK) {
+           const Ex = Hx(31756)(`./${xx}.glb`);
```

#### 42. `bundles/preprod.bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L4900` → after: `L4900`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-82c2363443e70ebc326d8ec65656bfb5eb3779b5c4b77a24965097eb04f4c8f7R4900) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-82c2363443e70ebc326d8ec65656bfb5eb3779b5c4b77a24965097eb04f4c8f7) · [After (L4900)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/defaultTexturePack.js#L4900) · [Before (L4900)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/defaultTexturePack.js#L4900)

```diff
-             type: mr.i.BASE64,
+             type: Kx.j.BASE64,
```

#### 43. `bundles/preprod.bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L4903-L4905` → after: `L4903-L4905`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-82c2363443e70ebc326d8ec65656bfb5eb3779b5c4b77a24965097eb04f4c8f7R4903) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-82c2363443e70ebc326d8ec65656bfb5eb3779b5c4b77a24965097eb04f4c8f7) · [After (L4903-L4905)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/defaultTexturePack.js#L4903-L4905) · [Before (L4903-L4905)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/defaultTexturePack.js#L4903-L4905)

```diff
-         } else if (Wr === mr.b.ITEM) xr = {
-           type: mr.i.HTTP,
-           url: `${Vr.clientSideServerUrls.staticUrl}/models/${rr}.glb`
+         } else if (Ex === Kx.c.ITEM) rx = {
+           type: Kx.j.HTTP,
+           url: `${vx.clientSideServerUrls.staticUrl}/models/${xx}.glb`
```

#### 44. `bundles/preprod.bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L4907-L4908` → after: `L4907-L4908`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-82c2363443e70ebc326d8ec65656bfb5eb3779b5c4b77a24965097eb04f4c8f7R4907) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-82c2363443e70ebc326d8ec65656bfb5eb3779b5c4b77a24965097eb04f4c8f7) · [After (L4907-L4908)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/defaultTexturePack.js#L4907-L4908) · [Before (L4907-L4908)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/defaultTexturePack.js#L4907-L4908)

```diff
-         else if (Wr === mr.b.LIFEFORM) {
-           const Wr = or(36090)(`./${rr}.glb`);
+         else if (Ex === Kx.c.LIFEFORM) {
+           const Ex = Hx(36244)(`./${xx}.glb`);
```

#### 45. `bundles/preprod.bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L4910` → after: `L4910`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-82c2363443e70ebc326d8ec65656bfb5eb3779b5c4b77a24965097eb04f4c8f7R4910) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-82c2363443e70ebc326d8ec65656bfb5eb3779b5c4b77a24965097eb04f4c8f7) · [After (L4910)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/defaultTexturePack.js#L4910) · [Before (L4910)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/defaultTexturePack.js#L4910)

```diff
-             type: mr.i.BASE64,
+             type: Kx.j.BASE64,
```

#### 46. `bundles/preprod.bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L4915` → after: `L4915`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-82c2363443e70ebc326d8ec65656bfb5eb3779b5c4b77a24965097eb04f4c8f7R4915) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-82c2363443e70ebc326d8ec65656bfb5eb3779b5c4b77a24965097eb04f4c8f7) · [After (L4915)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/defaultTexturePack.js#L4915) · [Before (L4915)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/defaultTexturePack.js#L4915)

```diff
-         throw new Error(`Default model for ${rr} not found`)
+         throw new Error(`Default model for ${xx} not found`)
```

#### 47. `bundles/preprod.bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L4921` → after: `L4921`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-82c2363443e70ebc326d8ec65656bfb5eb3779b5c4b77a24965097eb04f4c8f7R4921) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-82c2363443e70ebc326d8ec65656bfb5eb3779b5c4b77a24965097eb04f4c8f7) · [After (L4921)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/defaultTexturePack.js#L4921) · [Before (L4921)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/defaultTexturePack.js#L4921)

```diff
-       return xr.m[rr]
+       return rx.i[xx]
```

#### 48. `bundles/preprod.bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L4924` → after: `L4924`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-82c2363443e70ebc326d8ec65656bfb5eb3779b5c4b77a24965097eb04f4c8f7R4924) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-82c2363443e70ebc326d8ec65656bfb5eb3779b5c4b77a24965097eb04f4c8f7) · [After (L4924)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/defaultTexturePack.js#L4924) · [Before (L4924)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/defaultTexturePack.js#L4924)

```diff
-   37065: (rr, Wr, or) => {
+   37162: (xx, Ex, Hx) => {
```

#### 49. `bundles/preprod.bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L4927-L4930` → after: `L4927-L4930`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-82c2363443e70ebc326d8ec65656bfb5eb3779b5c4b77a24965097eb04f4c8f7R4927) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-82c2363443e70ebc326d8ec65656bfb5eb3779b5c4b77a24965097eb04f4c8f7) · [After (L4927-L4930)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/defaultTexturePack.js#L4927-L4930) · [Before (L4927-L4930)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/defaultTexturePack.js#L4927-L4930)

```diff
-       f: () => dr,
-       j: () => Zr,
-       l: () => xr,
-       m: () => mr
+       c: () => ox,
+       g: () => Bx,
+       h: () => rx,
+       i: () => Kx
```

#### 50. `bundles/preprod.bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L5024` → after: `L5024`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-82c2363443e70ebc326d8ec65656bfb5eb3779b5c4b77a24965097eb04f4c8f7R5024) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-82c2363443e70ebc326d8ec65656bfb5eb3779b5c4b77a24965097eb04f4c8f7) · [After (L5024)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/defaultTexturePack.js#L5024) · [Before (L5024)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/defaultTexturePack.js#L5024)

```diff
-   31554: rr => {
+   31758: xx => {
```

#### 51. `bundles/preprod.bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L5027` → after: `L5027`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-82c2363443e70ebc326d8ec65656bfb5eb3779b5c4b77a24965097eb04f4c8f7R5027) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-82c2363443e70ebc326d8ec65656bfb5eb3779b5c4b77a24965097eb04f4c8f7) · [After (L5027)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/defaultTexturePack.js#L5027) · [Before (L5027)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/defaultTexturePack.js#L5027)

```diff
-   31558: rr => {
+   31766: xx => {
```

#### 52. `bundles/preprod.bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L5030` → after: `L5030`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-82c2363443e70ebc326d8ec65656bfb5eb3779b5c4b77a24965097eb04f4c8f7R5030) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-82c2363443e70ebc326d8ec65656bfb5eb3779b5c4b77a24965097eb04f4c8f7) · [After (L5030)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/defaultTexturePack.js#L5030) · [Before (L5030)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/defaultTexturePack.js#L5030)

```diff
-   31566: rr => {
+   31769: xx => {
```

#### 53. `bundles/preprod.bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L5033` → after: `L5033`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-82c2363443e70ebc326d8ec65656bfb5eb3779b5c4b77a24965097eb04f4c8f7R5033) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-82c2363443e70ebc326d8ec65656bfb5eb3779b5c4b77a24965097eb04f4c8f7) · [After (L5033)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/defaultTexturePack.js#L5033) · [Before (L5033)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/defaultTexturePack.js#L5033)

```diff
-   31574: rr => {
+   31775: xx => {
```

#### 54. `bundles/preprod.bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L5036` → after: `L5036`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-82c2363443e70ebc326d8ec65656bfb5eb3779b5c4b77a24965097eb04f4c8f7R5036) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-82c2363443e70ebc326d8ec65656bfb5eb3779b5c4b77a24965097eb04f4c8f7) · [After (L5036)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/defaultTexturePack.js#L5036) · [Before (L5036)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/defaultTexturePack.js#L5036)

```diff
-   31580: rr => {
+   31783: xx => {
```

#### 55. `bundles/preprod.bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L5039` → after: `L5039`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-82c2363443e70ebc326d8ec65656bfb5eb3779b5c4b77a24965097eb04f4c8f7R5039) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-82c2363443e70ebc326d8ec65656bfb5eb3779b5c4b77a24965097eb04f4c8f7) · [After (L5039)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/defaultTexturePack.js#L5039) · [Before (L5039)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/defaultTexturePack.js#L5039)

```diff
-   31588: rr => {
+   31791: xx => {
```

#### 56. `bundles/preprod.bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L5042` → after: `L5042`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-82c2363443e70ebc326d8ec65656bfb5eb3779b5c4b77a24965097eb04f4c8f7R5042) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-82c2363443e70ebc326d8ec65656bfb5eb3779b5c4b77a24965097eb04f4c8f7) · [After (L5042)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/defaultTexturePack.js#L5042) · [Before (L5042)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/defaultTexturePack.js#L5042)

```diff
-   31590: rr => {
+   31800: xx => {
```

#### 57. `bundles/preprod.bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L5045` → after: `L5045`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-82c2363443e70ebc326d8ec65656bfb5eb3779b5c4b77a24965097eb04f4c8f7R5045) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-82c2363443e70ebc326d8ec65656bfb5eb3779b5c4b77a24965097eb04f4c8f7) · [After (L5045)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/defaultTexturePack.js#L5045) · [Before (L5045)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/defaultTexturePack.js#L5045)

```diff
-   31592: rr => {
+   31803: xx => {
```

#### 58. `bundles/preprod.bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L5048` → after: `L5048`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-82c2363443e70ebc326d8ec65656bfb5eb3779b5c4b77a24965097eb04f4c8f7R5048) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-82c2363443e70ebc326d8ec65656bfb5eb3779b5c4b77a24965097eb04f4c8f7) · [After (L5048)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/defaultTexturePack.js#L5048) · [Before (L5048)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/defaultTexturePack.js#L5048)

```diff
-   31597: rr => {
+   31807: xx => {
```

#### 59. `bundles/preprod.bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L5051` → after: `L5051`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-82c2363443e70ebc326d8ec65656bfb5eb3779b5c4b77a24965097eb04f4c8f7R5051) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-82c2363443e70ebc326d8ec65656bfb5eb3779b5c4b77a24965097eb04f4c8f7) · [After (L5051)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/defaultTexturePack.js#L5051) · [Before (L5051)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/defaultTexturePack.js#L5051)

```diff
-   31606: rr => {
+   31815: xx => {
```

#### 60. `bundles/preprod.bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L5054` → after: `L5054`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-82c2363443e70ebc326d8ec65656bfb5eb3779b5c4b77a24965097eb04f4c8f7R5054) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-82c2363443e70ebc326d8ec65656bfb5eb3779b5c4b77a24965097eb04f4c8f7) · [After (L5054)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/defaultTexturePack.js#L5054) · [Before (L5054)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/defaultTexturePack.js#L5054)

```diff
-   31611: rr => {
+   31824: xx => {
```

#### 61. `bundles/preprod.bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L5057` → after: `L5057`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-82c2363443e70ebc326d8ec65656bfb5eb3779b5c4b77a24965097eb04f4c8f7R5057) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-82c2363443e70ebc326d8ec65656bfb5eb3779b5c4b77a24965097eb04f4c8f7) · [After (L5057)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/defaultTexturePack.js#L5057) · [Before (L5057)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/defaultTexturePack.js#L5057)

```diff
-   31614: rr => {
+   31833: xx => {
```

#### 62. `bundles/preprod.bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L5060` → after: `L5060`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-82c2363443e70ebc326d8ec65656bfb5eb3779b5c4b77a24965097eb04f4c8f7R5060) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-82c2363443e70ebc326d8ec65656bfb5eb3779b5c4b77a24965097eb04f4c8f7) · [After (L5060)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/defaultTexturePack.js#L5060) · [Before (L5060)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/defaultTexturePack.js#L5060)

```diff
-   31622: rr => {
+   31840: xx => {
```

#### 63. `bundles/preprod.bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L5063` → after: `L5063`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-82c2363443e70ebc326d8ec65656bfb5eb3779b5c4b77a24965097eb04f4c8f7R5063) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-82c2363443e70ebc326d8ec65656bfb5eb3779b5c4b77a24965097eb04f4c8f7) · [After (L5063)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/defaultTexturePack.js#L5063) · [Before (L5063)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/defaultTexturePack.js#L5063)

```diff
-   31628: rr => {
+   31843: xx => {
```

#### 64. `bundles/preprod.bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L5066` → after: `L5066`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-82c2363443e70ebc326d8ec65656bfb5eb3779b5c4b77a24965097eb04f4c8f7R5066) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-82c2363443e70ebc326d8ec65656bfb5eb3779b5c4b77a24965097eb04f4c8f7) · [After (L5066)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/defaultTexturePack.js#L5066) · [Before (L5066)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/defaultTexturePack.js#L5066)

```diff
-   31636: rr => {
+   31848: xx => {
```

#### 65. `bundles/preprod.bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L5069` → after: `L5069`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-82c2363443e70ebc326d8ec65656bfb5eb3779b5c4b77a24965097eb04f4c8f7R5069) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-82c2363443e70ebc326d8ec65656bfb5eb3779b5c4b77a24965097eb04f4c8f7) · [After (L5069)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/defaultTexturePack.js#L5069) · [Before (L5069)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/defaultTexturePack.js#L5069)

```diff
-   31641: rr => {
+   31853: xx => {
```

#### 66. `bundles/preprod.bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L5072` → after: `L5072`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-82c2363443e70ebc326d8ec65656bfb5eb3779b5c4b77a24965097eb04f4c8f7R5072) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-82c2363443e70ebc326d8ec65656bfb5eb3779b5c4b77a24965097eb04f4c8f7) · [After (L5072)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/defaultTexturePack.js#L5072) · [Before (L5072)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/defaultTexturePack.js#L5072)

```diff
-   31646: rr => {
+   31855: xx => {
```

#### 67. `bundles/preprod.bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L5075` → after: `L5075`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-82c2363443e70ebc326d8ec65656bfb5eb3779b5c4b77a24965097eb04f4c8f7R5075) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-82c2363443e70ebc326d8ec65656bfb5eb3779b5c4b77a24965097eb04f4c8f7) · [After (L5075)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/defaultTexturePack.js#L5075) · [Before (L5075)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/defaultTexturePack.js#L5075)

```diff
-   31650: rr => {
+   31859: xx => {
```

#### 68. `bundles/preprod.bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L5078` → after: `L5078`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-82c2363443e70ebc326d8ec65656bfb5eb3779b5c4b77a24965097eb04f4c8f7R5078) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-82c2363443e70ebc326d8ec65656bfb5eb3779b5c4b77a24965097eb04f4c8f7) · [After (L5078)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/defaultTexturePack.js#L5078) · [Before (L5078)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/defaultTexturePack.js#L5078)

```diff
-   31655: rr => {
+   31865: xx => {
```

#### 69. `bundles/preprod.bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L5081` → after: `L5081`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-82c2363443e70ebc326d8ec65656bfb5eb3779b5c4b77a24965097eb04f4c8f7R5081) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-82c2363443e70ebc326d8ec65656bfb5eb3779b5c4b77a24965097eb04f4c8f7) · [After (L5081)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/defaultTexturePack.js#L5081) · [Before (L5081)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/defaultTexturePack.js#L5081)

```diff
-   31659: rr => {
+   31871: xx => {
```

#### 70. `bundles/preprod.bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L5084` → after: `L5084`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-82c2363443e70ebc326d8ec65656bfb5eb3779b5c4b77a24965097eb04f4c8f7R5084) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-82c2363443e70ebc326d8ec65656bfb5eb3779b5c4b77a24965097eb04f4c8f7) · [After (L5084)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/defaultTexturePack.js#L5084) · [Before (L5084)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/defaultTexturePack.js#L5084)

```diff
-   31663: rr => {
+   31876: xx => {
```

#### 71. `bundles/preprod.bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L5087` → after: `L5087`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-82c2363443e70ebc326d8ec65656bfb5eb3779b5c4b77a24965097eb04f4c8f7R5087) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-82c2363443e70ebc326d8ec65656bfb5eb3779b5c4b77a24965097eb04f4c8f7) · [After (L5087)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/defaultTexturePack.js#L5087) · [Before (L5087)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/defaultTexturePack.js#L5087)

```diff
-   31665: rr => {
+   31883: xx => {
```

#### 72. `bundles/preprod.bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L5090` → after: `L5090`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-82c2363443e70ebc326d8ec65656bfb5eb3779b5c4b77a24965097eb04f4c8f7R5090) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-82c2363443e70ebc326d8ec65656bfb5eb3779b5c4b77a24965097eb04f4c8f7) · [After (L5090)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/defaultTexturePack.js#L5090) · [Before (L5090)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/defaultTexturePack.js#L5090)

```diff
-   31669: rr => {
+   31886: xx => {
```

#### 73. `bundles/preprod.bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L5093` → after: `L5093`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-82c2363443e70ebc326d8ec65656bfb5eb3779b5c4b77a24965097eb04f4c8f7R5093) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-82c2363443e70ebc326d8ec65656bfb5eb3779b5c4b77a24965097eb04f4c8f7) · [After (L5093)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/defaultTexturePack.js#L5093) · [Before (L5093)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/defaultTexturePack.js#L5093)

```diff
-   31674: rr => {
+   31893: xx => {
```

#### 74. `bundles/preprod.bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L5096` → after: `L5096`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-82c2363443e70ebc326d8ec65656bfb5eb3779b5c4b77a24965097eb04f4c8f7R5096) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-82c2363443e70ebc326d8ec65656bfb5eb3779b5c4b77a24965097eb04f4c8f7) · [After (L5096)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/defaultTexturePack.js#L5096) · [Before (L5096)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/defaultTexturePack.js#L5096)

```diff
-   31680: rr => {
+   31901: xx => {
```

#### 75. `bundles/preprod.bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L5099` → after: `L5099`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-82c2363443e70ebc326d8ec65656bfb5eb3779b5c4b77a24965097eb04f4c8f7R5099) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-82c2363443e70ebc326d8ec65656bfb5eb3779b5c4b77a24965097eb04f4c8f7) · [After (L5099)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/defaultTexturePack.js#L5099) · [Before (L5099)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/defaultTexturePack.js#L5099)

```diff
-   31688: rr => {
+   31904: xx => {
```

#### 76. `bundles/preprod.bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L5102` → after: `L5102`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-82c2363443e70ebc326d8ec65656bfb5eb3779b5c4b77a24965097eb04f4c8f7R5102) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-82c2363443e70ebc326d8ec65656bfb5eb3779b5c4b77a24965097eb04f4c8f7) · [After (L5102)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/defaultTexturePack.js#L5102) · [Before (L5102)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/defaultTexturePack.js#L5102)

```diff
-   31692: rr => {
+   31910: xx => {
```

#### 77. `bundles/preprod.bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L5105` → after: `L5105`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-82c2363443e70ebc326d8ec65656bfb5eb3779b5c4b77a24965097eb04f4c8f7R5105) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-82c2363443e70ebc326d8ec65656bfb5eb3779b5c4b77a24965097eb04f4c8f7) · [After (L5105)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/defaultTexturePack.js#L5105) · [Before (L5105)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/defaultTexturePack.js#L5105)

```diff
-   31695: rr => {
+   31912: xx => {
```

#### 78. `bundles/preprod.bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L5108` → after: `L5108`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-82c2363443e70ebc326d8ec65656bfb5eb3779b5c4b77a24965097eb04f4c8f7R5108) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-82c2363443e70ebc326d8ec65656bfb5eb3779b5c4b77a24965097eb04f4c8f7) · [After (L5108)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/defaultTexturePack.js#L5108) · [Before (L5108)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/defaultTexturePack.js#L5108)

```diff
-   31704: rr => {
+   31916: xx => {
```

#### 79. `bundles/preprod.bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L5111` → after: `L5111`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-82c2363443e70ebc326d8ec65656bfb5eb3779b5c4b77a24965097eb04f4c8f7R5111) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-82c2363443e70ebc326d8ec65656bfb5eb3779b5c4b77a24965097eb04f4c8f7) · [After (L5111)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/defaultTexturePack.js#L5111) · [Before (L5111)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/defaultTexturePack.js#L5111)

```diff
-   31710: rr => {
+   31925: xx => {
```

#### 80. `bundles/preprod.bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L5114` → after: `L5114`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-82c2363443e70ebc326d8ec65656bfb5eb3779b5c4b77a24965097eb04f4c8f7R5114) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-82c2363443e70ebc326d8ec65656bfb5eb3779b5c4b77a24965097eb04f4c8f7) · [After (L5114)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/defaultTexturePack.js#L5114) · [Before (L5114)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/defaultTexturePack.js#L5114)

```diff
-   31716: rr => {
+   31928: xx => {
```

#### 81. `bundles/preprod.bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L5117` → after: `L5117`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-82c2363443e70ebc326d8ec65656bfb5eb3779b5c4b77a24965097eb04f4c8f7R5117) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-82c2363443e70ebc326d8ec65656bfb5eb3779b5c4b77a24965097eb04f4c8f7) · [After (L5117)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/defaultTexturePack.js#L5117) · [Before (L5117)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/defaultTexturePack.js#L5117)

```diff
-   31719: rr => {
+   31936: xx => {
```

#### 82. `bundles/preprod.bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L5120` → after: `L5120`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-82c2363443e70ebc326d8ec65656bfb5eb3779b5c4b77a24965097eb04f4c8f7R5120) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-82c2363443e70ebc326d8ec65656bfb5eb3779b5c4b77a24965097eb04f4c8f7) · [After (L5120)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/defaultTexturePack.js#L5120) · [Before (L5120)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/defaultTexturePack.js#L5120)

```diff
-   31725: rr => {
+   31941: xx => {
```

#### 83. `bundles/preprod.bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L5123` → after: `L5123`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-82c2363443e70ebc326d8ec65656bfb5eb3779b5c4b77a24965097eb04f4c8f7R5123) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-82c2363443e70ebc326d8ec65656bfb5eb3779b5c4b77a24965097eb04f4c8f7) · [After (L5123)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/defaultTexturePack.js#L5123) · [Before (L5123)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/defaultTexturePack.js#L5123)

```diff
-   31733: rr => {
+   31947: xx => {
```

#### 84. `bundles/preprod.bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L5126` → after: `L5126`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-82c2363443e70ebc326d8ec65656bfb5eb3779b5c4b77a24965097eb04f4c8f7R5126) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-82c2363443e70ebc326d8ec65656bfb5eb3779b5c4b77a24965097eb04f4c8f7) · [After (L5126)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/defaultTexturePack.js#L5126) · [Before (L5126)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/defaultTexturePack.js#L5126)

```diff
-   31740: rr => {
+   31954: xx => {
```

#### 85. `bundles/preprod.bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L5129` → after: `L5129`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-82c2363443e70ebc326d8ec65656bfb5eb3779b5c4b77a24965097eb04f4c8f7R5129) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-82c2363443e70ebc326d8ec65656bfb5eb3779b5c4b77a24965097eb04f4c8f7) · [After (L5129)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/defaultTexturePack.js#L5129) · [Before (L5129)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/defaultTexturePack.js#L5129)

```diff
-   31749: rr => {
+   31956: xx => {
```

#### 86. `bundles/preprod.bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L5132` → after: `L5132`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-82c2363443e70ebc326d8ec65656bfb5eb3779b5c4b77a24965097eb04f4c8f7R5132) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-82c2363443e70ebc326d8ec65656bfb5eb3779b5c4b77a24965097eb04f4c8f7) · [After (L5132)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/defaultTexturePack.js#L5132) · [Before (L5132)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/defaultTexturePack.js#L5132)

```diff
-   31758: rr => {
+   31964: xx => {
```

#### 87. `bundles/preprod.bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L5135` → after: `L5135`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-82c2363443e70ebc326d8ec65656bfb5eb3779b5c4b77a24965097eb04f4c8f7R5135) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-82c2363443e70ebc326d8ec65656bfb5eb3779b5c4b77a24965097eb04f4c8f7) · [After (L5135)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/defaultTexturePack.js#L5135) · [Before (L5135)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/defaultTexturePack.js#L5135)

```diff
-   31765: rr => {
+   31967: xx => {
```

#### 88. `bundles/preprod.bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L5138` → after: `L5138`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-82c2363443e70ebc326d8ec65656bfb5eb3779b5c4b77a24965097eb04f4c8f7R5138) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-82c2363443e70ebc326d8ec65656bfb5eb3779b5c4b77a24965097eb04f4c8f7) · [After (L5138)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/defaultTexturePack.js#L5138) · [Before (L5138)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/defaultTexturePack.js#L5138)

```diff
-   31774: rr => {
+   31970: xx => {
```

#### 89. `bundles/preprod.bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L5141` → after: `L5141`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-82c2363443e70ebc326d8ec65656bfb5eb3779b5c4b77a24965097eb04f4c8f7R5141) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-82c2363443e70ebc326d8ec65656bfb5eb3779b5c4b77a24965097eb04f4c8f7) · [After (L5141)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/defaultTexturePack.js#L5141) · [Before (L5141)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/defaultTexturePack.js#L5141)

```diff
-   31782: rr => {
+   31973: xx => {
```

#### 90. `bundles/preprod.bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L5144` → after: `L5144`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-82c2363443e70ebc326d8ec65656bfb5eb3779b5c4b77a24965097eb04f4c8f7R5144) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-82c2363443e70ebc326d8ec65656bfb5eb3779b5c4b77a24965097eb04f4c8f7) · [After (L5144)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/defaultTexturePack.js#L5144) · [Before (L5144)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/defaultTexturePack.js#L5144)

```diff
-   31791: rr => {
+   31980: xx => {
```

#### 91. `bundles/preprod.bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L5147` → after: `L5147`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-82c2363443e70ebc326d8ec65656bfb5eb3779b5c4b77a24965097eb04f4c8f7R5147) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-82c2363443e70ebc326d8ec65656bfb5eb3779b5c4b77a24965097eb04f4c8f7) · [After (L5147)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/defaultTexturePack.js#L5147) · [Before (L5147)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/defaultTexturePack.js#L5147)

```diff
-   31798: rr => {
+   31982: xx => {
```

#### 92. `bundles/preprod.bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L5150` → after: `L5150`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-82c2363443e70ebc326d8ec65656bfb5eb3779b5c4b77a24965097eb04f4c8f7R5150) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-82c2363443e70ebc326d8ec65656bfb5eb3779b5c4b77a24965097eb04f4c8f7) · [After (L5150)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/defaultTexturePack.js#L5150) · [Before (L5150)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/defaultTexturePack.js#L5150)

```diff
-   31802: rr => {
+   31990: xx => {
```

#### 93. `bundles/preprod.bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L5153` → after: `L5153`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-82c2363443e70ebc326d8ec65656bfb5eb3779b5c4b77a24965097eb04f4c8f7R5153) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-82c2363443e70ebc326d8ec65656bfb5eb3779b5c4b77a24965097eb04f4c8f7) · [After (L5153)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/defaultTexturePack.js#L5153) · [Before (L5153)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/defaultTexturePack.js#L5153)

```diff
-   31805: rr => {
+   31999: xx => {
```

#### 94. `bundles/preprod.bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L5156` → after: `L5156`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-82c2363443e70ebc326d8ec65656bfb5eb3779b5c4b77a24965097eb04f4c8f7R5156) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-82c2363443e70ebc326d8ec65656bfb5eb3779b5c4b77a24965097eb04f4c8f7) · [After (L5156)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/defaultTexturePack.js#L5156) · [Before (L5156)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/defaultTexturePack.js#L5156)

```diff
-   31809: rr => {
+   32004: xx => {
```

#### 95. `bundles/preprod.bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L5159` → after: `L5159`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-82c2363443e70ebc326d8ec65656bfb5eb3779b5c4b77a24965097eb04f4c8f7R5159) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-82c2363443e70ebc326d8ec65656bfb5eb3779b5c4b77a24965097eb04f4c8f7) · [After (L5159)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/defaultTexturePack.js#L5159) · [Before (L5159)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/defaultTexturePack.js#L5159)

```diff
-   31812: rr => {
+   32007: xx => {
```

#### 96. `bundles/preprod.bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L5162` → after: `L5162`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-82c2363443e70ebc326d8ec65656bfb5eb3779b5c4b77a24965097eb04f4c8f7R5162) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-82c2363443e70ebc326d8ec65656bfb5eb3779b5c4b77a24965097eb04f4c8f7) · [After (L5162)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/defaultTexturePack.js#L5162) · [Before (L5162)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/defaultTexturePack.js#L5162)

```diff
-   31821: rr => {
+   32015: xx => {
```

#### 97. `bundles/preprod.bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L5165` → after: `L5165`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-82c2363443e70ebc326d8ec65656bfb5eb3779b5c4b77a24965097eb04f4c8f7R5165) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-82c2363443e70ebc326d8ec65656bfb5eb3779b5c4b77a24965097eb04f4c8f7) · [After (L5165)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/defaultTexturePack.js#L5165) · [Before (L5165)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/defaultTexturePack.js#L5165)

```diff
-   31829: rr => {
+   32017: xx => {
```

#### 98. `bundles/preprod.bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L5168` → after: `L5168`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-82c2363443e70ebc326d8ec65656bfb5eb3779b5c4b77a24965097eb04f4c8f7R5168) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-82c2363443e70ebc326d8ec65656bfb5eb3779b5c4b77a24965097eb04f4c8f7) · [After (L5168)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/defaultTexturePack.js#L5168) · [Before (L5168)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/defaultTexturePack.js#L5168)

```diff
-   31837: rr => {
+   32024: xx => {
```

#### 99. `bundles/preprod.bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L5171` → after: `L5171`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-82c2363443e70ebc326d8ec65656bfb5eb3779b5c4b77a24965097eb04f4c8f7R5171) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-82c2363443e70ebc326d8ec65656bfb5eb3779b5c4b77a24965097eb04f4c8f7) · [After (L5171)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/defaultTexturePack.js#L5171) · [Before (L5171)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/defaultTexturePack.js#L5171)

```diff
-   31846: rr => {
+   32029: xx => {
```

#### 100. `bundles/preprod.bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L5174` → after: `L5174`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-82c2363443e70ebc326d8ec65656bfb5eb3779b5c4b77a24965097eb04f4c8f7R5174) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-82c2363443e70ebc326d8ec65656bfb5eb3779b5c4b77a24965097eb04f4c8f7) · [After (L5174)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/defaultTexturePack.js#L5174) · [Before (L5174)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/defaultTexturePack.js#L5174)

```diff
-   31851: rr => {
+   32035: xx => {
```

#### 101. `bundles/preprod.bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L5177` → after: `L5177`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-82c2363443e70ebc326d8ec65656bfb5eb3779b5c4b77a24965097eb04f4c8f7R5177) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-82c2363443e70ebc326d8ec65656bfb5eb3779b5c4b77a24965097eb04f4c8f7) · [After (L5177)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/defaultTexturePack.js#L5177) · [Before (L5177)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/defaultTexturePack.js#L5177)

```diff
-   31857: rr => {
+   32040: xx => {
```

#### 102. `bundles/preprod.bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L5180` → after: `L5180`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-82c2363443e70ebc326d8ec65656bfb5eb3779b5c4b77a24965097eb04f4c8f7R5180) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-82c2363443e70ebc326d8ec65656bfb5eb3779b5c4b77a24965097eb04f4c8f7) · [After (L5180)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/defaultTexturePack.js#L5180) · [Before (L5180)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/defaultTexturePack.js#L5180)

```diff
-   31862: rr => {
+   32045: xx => {
```

#### 103. `bundles/preprod.bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L5183` → after: `L5183`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-82c2363443e70ebc326d8ec65656bfb5eb3779b5c4b77a24965097eb04f4c8f7R5183) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-82c2363443e70ebc326d8ec65656bfb5eb3779b5c4b77a24965097eb04f4c8f7) · [After (L5183)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/defaultTexturePack.js#L5183) · [Before (L5183)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/defaultTexturePack.js#L5183)

```diff
-   31865: rr => {
+   32047: xx => {
```

#### 104. `bundles/preprod.bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L5186` → after: `L5186`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-82c2363443e70ebc326d8ec65656bfb5eb3779b5c4b77a24965097eb04f4c8f7R5186) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-82c2363443e70ebc326d8ec65656bfb5eb3779b5c4b77a24965097eb04f4c8f7) · [After (L5186)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/defaultTexturePack.js#L5186) · [Before (L5186)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/defaultTexturePack.js#L5186)

```diff
-   31872: rr => {
+   32054: xx => {
```

#### 105. `bundles/preprod.bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L5189` → after: `L5189`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-82c2363443e70ebc326d8ec65656bfb5eb3779b5c4b77a24965097eb04f4c8f7R5189) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-82c2363443e70ebc326d8ec65656bfb5eb3779b5c4b77a24965097eb04f4c8f7) · [After (L5189)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/defaultTexturePack.js#L5189) · [Before (L5189)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/defaultTexturePack.js#L5189)

```diff
-   31879: rr => {
+   32060: xx => {
```

#### 106. `bundles/preprod.bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L5192` → after: `L5192`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-82c2363443e70ebc326d8ec65656bfb5eb3779b5c4b77a24965097eb04f4c8f7R5192) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-82c2363443e70ebc326d8ec65656bfb5eb3779b5c4b77a24965097eb04f4c8f7) · [After (L5192)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/defaultTexturePack.js#L5192) · [Before (L5192)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/defaultTexturePack.js#L5192)

```diff
-   31888: rr => {
+   32067: xx => {
```

#### 107. `bundles/preprod.bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L5195` → after: `L5195`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-82c2363443e70ebc326d8ec65656bfb5eb3779b5c4b77a24965097eb04f4c8f7R5195) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-82c2363443e70ebc326d8ec65656bfb5eb3779b5c4b77a24965097eb04f4c8f7) · [After (L5195)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/defaultTexturePack.js#L5195) · [Before (L5195)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/defaultTexturePack.js#L5195)

```diff
-   31891: rr => {
+   32070: xx => {
```

#### 108. `bundles/preprod.bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L5198` → after: `L5198`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-82c2363443e70ebc326d8ec65656bfb5eb3779b5c4b77a24965097eb04f4c8f7R5198) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-82c2363443e70ebc326d8ec65656bfb5eb3779b5c4b77a24965097eb04f4c8f7) · [After (L5198)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/defaultTexturePack.js#L5198) · [Before (L5198)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/defaultTexturePack.js#L5198)

```diff
-   31899: rr => {
+   32075: xx => {
```

#### 109. `bundles/preprod.bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L5201` → after: `L5201`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-82c2363443e70ebc326d8ec65656bfb5eb3779b5c4b77a24965097eb04f4c8f7R5201) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-82c2363443e70ebc326d8ec65656bfb5eb3779b5c4b77a24965097eb04f4c8f7) · [After (L5201)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/defaultTexturePack.js#L5201) · [Before (L5201)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/defaultTexturePack.js#L5201)

```diff
-   31904: rr => {
+   32081: xx => {
```

#### 110. `bundles/preprod.bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L5204` → after: `L5204`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-82c2363443e70ebc326d8ec65656bfb5eb3779b5c4b77a24965097eb04f4c8f7R5204) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-82c2363443e70ebc326d8ec65656bfb5eb3779b5c4b77a24965097eb04f4c8f7) · [After (L5204)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/defaultTexturePack.js#L5204) · [Before (L5204)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/defaultTexturePack.js#L5204)

```diff
-   31913: rr => {
+   32086: xx => {
```

#### 111. `bundles/preprod.bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L5207` → after: `L5207`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-82c2363443e70ebc326d8ec65656bfb5eb3779b5c4b77a24965097eb04f4c8f7R5207) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-82c2363443e70ebc326d8ec65656bfb5eb3779b5c4b77a24965097eb04f4c8f7) · [After (L5207)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/defaultTexturePack.js#L5207) · [Before (L5207)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/defaultTexturePack.js#L5207)

```diff
-   31920: rr => {
+   32090: xx => {
```

#### 112. `bundles/preprod.bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L5210` → after: `L5210`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-82c2363443e70ebc326d8ec65656bfb5eb3779b5c4b77a24965097eb04f4c8f7R5210) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-82c2363443e70ebc326d8ec65656bfb5eb3779b5c4b77a24965097eb04f4c8f7) · [After (L5210)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/defaultTexturePack.js#L5210) · [Before (L5210)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/defaultTexturePack.js#L5210)

```diff
-   31926: rr => {
+   32099: xx => {
```

#### 113. `bundles/preprod.bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L5213` → after: `L5213`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-82c2363443e70ebc326d8ec65656bfb5eb3779b5c4b77a24965097eb04f4c8f7R5213) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-82c2363443e70ebc326d8ec65656bfb5eb3779b5c4b77a24965097eb04f4c8f7) · [After (L5213)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/defaultTexturePack.js#L5213) · [Before (L5213)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/defaultTexturePack.js#L5213)

```diff
-   31931: rr => {
+   32108: xx => {
```

#### 114. `bundles/preprod.bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L5216` → after: `L5216`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-82c2363443e70ebc326d8ec65656bfb5eb3779b5c4b77a24965097eb04f4c8f7R5216) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-82c2363443e70ebc326d8ec65656bfb5eb3779b5c4b77a24965097eb04f4c8f7) · [After (L5216)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/defaultTexturePack.js#L5216) · [Before (L5216)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/defaultTexturePack.js#L5216)

```diff
-   31938: rr => {
+   32116: xx => {
```

#### 115. `bundles/preprod.bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L5219` → after: `L5219`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-82c2363443e70ebc326d8ec65656bfb5eb3779b5c4b77a24965097eb04f4c8f7R5219) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-82c2363443e70ebc326d8ec65656bfb5eb3779b5c4b77a24965097eb04f4c8f7) · [After (L5219)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/defaultTexturePack.js#L5219) · [Before (L5219)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/defaultTexturePack.js#L5219)

```diff
-   31942: rr => {
+   32124: xx => {
```

#### 116. `bundles/preprod.bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L5222` → after: `L5222`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-82c2363443e70ebc326d8ec65656bfb5eb3779b5c4b77a24965097eb04f4c8f7R5222) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-82c2363443e70ebc326d8ec65656bfb5eb3779b5c4b77a24965097eb04f4c8f7) · [After (L5222)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/defaultTexturePack.js#L5222) · [Before (L5222)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/defaultTexturePack.js#L5222)

```diff
-   31944: rr => {
+   32128: xx => {
```

#### 117. `bundles/preprod.bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L5225` → after: `L5225`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-82c2363443e70ebc326d8ec65656bfb5eb3779b5c4b77a24965097eb04f4c8f7R5225) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-82c2363443e70ebc326d8ec65656bfb5eb3779b5c4b77a24965097eb04f4c8f7) · [After (L5225)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/defaultTexturePack.js#L5225) · [Before (L5225)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/defaultTexturePack.js#L5225)

```diff
-   31950: rr => {
+   32132: xx => {
```

#### 118. `bundles/preprod.bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L5228` → after: `L5228`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-82c2363443e70ebc326d8ec65656bfb5eb3779b5c4b77a24965097eb04f4c8f7R5228) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-82c2363443e70ebc326d8ec65656bfb5eb3779b5c4b77a24965097eb04f4c8f7) · [After (L5228)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/defaultTexturePack.js#L5228) · [Before (L5228)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/defaultTexturePack.js#L5228)

```diff
-   31952: rr => {
+   32139: xx => {
```

#### 119. `bundles/preprod.bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L5231` → after: `L5231`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-82c2363443e70ebc326d8ec65656bfb5eb3779b5c4b77a24965097eb04f4c8f7R5231) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-82c2363443e70ebc326d8ec65656bfb5eb3779b5c4b77a24965097eb04f4c8f7) · [After (L5231)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/defaultTexturePack.js#L5231) · [Before (L5231)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/defaultTexturePack.js#L5231)

```diff
-   31960: rr => {
+   32146: xx => {
```

#### 120. `bundles/preprod.bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L5234` → after: `L5234`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-82c2363443e70ebc326d8ec65656bfb5eb3779b5c4b77a24965097eb04f4c8f7R5234) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-82c2363443e70ebc326d8ec65656bfb5eb3779b5c4b77a24965097eb04f4c8f7) · [After (L5234)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/defaultTexturePack.js#L5234) · [Before (L5234)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/defaultTexturePack.js#L5234)

```diff
-   31966: rr => {
+   32155: xx => {
```

#### 121. `bundles/preprod.bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L5237` → after: `L5237`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-82c2363443e70ebc326d8ec65656bfb5eb3779b5c4b77a24965097eb04f4c8f7R5237) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-82c2363443e70ebc326d8ec65656bfb5eb3779b5c4b77a24965097eb04f4c8f7) · [After (L5237)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/defaultTexturePack.js#L5237) · [Before (L5237)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/defaultTexturePack.js#L5237)

```diff
-   31975: rr => {
+   32159: xx => {
```

#### 122. `bundles/preprod.bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L5240` → after: `L5240`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-82c2363443e70ebc326d8ec65656bfb5eb3779b5c4b77a24965097eb04f4c8f7R5240) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-82c2363443e70ebc326d8ec65656bfb5eb3779b5c4b77a24965097eb04f4c8f7) · [After (L5240)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/defaultTexturePack.js#L5240) · [Before (L5240)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/defaultTexturePack.js#L5240)

```diff
-   31978: rr => {
+   32162: xx => {
```

#### 123. `bundles/preprod.bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L5243` → after: `L5243`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-82c2363443e70ebc326d8ec65656bfb5eb3779b5c4b77a24965097eb04f4c8f7R5243) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-82c2363443e70ebc326d8ec65656bfb5eb3779b5c4b77a24965097eb04f4c8f7) · [After (L5243)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/defaultTexturePack.js#L5243) · [Before (L5243)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/defaultTexturePack.js#L5243)

```diff
-   31982: rr => {
+   32168: xx => {
```

#### 124. `bundles/preprod.bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L5246` → after: `L5246`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-82c2363443e70ebc326d8ec65656bfb5eb3779b5c4b77a24965097eb04f4c8f7R5246) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-82c2363443e70ebc326d8ec65656bfb5eb3779b5c4b77a24965097eb04f4c8f7) · [After (L5246)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/defaultTexturePack.js#L5246) · [Before (L5246)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/defaultTexturePack.js#L5246)

```diff
-   31990: rr => {
+   32173: xx => {
```

#### 125. `bundles/preprod.bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L5249` → after: `L5249`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-82c2363443e70ebc326d8ec65656bfb5eb3779b5c4b77a24965097eb04f4c8f7R5249) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-82c2363443e70ebc326d8ec65656bfb5eb3779b5c4b77a24965097eb04f4c8f7) · [After (L5249)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/defaultTexturePack.js#L5249) · [Before (L5249)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/defaultTexturePack.js#L5249)

```diff
-   31997: rr => {
+   32178: xx => {
```

#### 126. `bundles/preprod.bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L5252` → after: `L5252`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-82c2363443e70ebc326d8ec65656bfb5eb3779b5c4b77a24965097eb04f4c8f7R5252) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-82c2363443e70ebc326d8ec65656bfb5eb3779b5c4b77a24965097eb04f4c8f7) · [After (L5252)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/defaultTexturePack.js#L5252) · [Before (L5252)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/defaultTexturePack.js#L5252)

```diff
-   32005: rr => {
+   32183: xx => {
```

#### 127. `bundles/preprod.bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L5255` → after: `L5255`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-82c2363443e70ebc326d8ec65656bfb5eb3779b5c4b77a24965097eb04f4c8f7R5255) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-82c2363443e70ebc326d8ec65656bfb5eb3779b5c4b77a24965097eb04f4c8f7) · [After (L5255)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/defaultTexturePack.js#L5255) · [Before (L5255)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/defaultTexturePack.js#L5255)

```diff
-   32007: rr => {
+   32186: xx => {
```

#### 128. `bundles/preprod.bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L5258` → after: `L5258`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-82c2363443e70ebc326d8ec65656bfb5eb3779b5c4b77a24965097eb04f4c8f7R5258) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-82c2363443e70ebc326d8ec65656bfb5eb3779b5c4b77a24965097eb04f4c8f7) · [After (L5258)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/defaultTexturePack.js#L5258) · [Before (L5258)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/defaultTexturePack.js#L5258)

```diff
-   32015: rr => {
+   32190: xx => {
```

#### 129. `bundles/preprod.bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L5261` → after: `L5261`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-82c2363443e70ebc326d8ec65656bfb5eb3779b5c4b77a24965097eb04f4c8f7R5261) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-82c2363443e70ebc326d8ec65656bfb5eb3779b5c4b77a24965097eb04f4c8f7) · [After (L5261)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/defaultTexturePack.js#L5261) · [Before (L5261)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/defaultTexturePack.js#L5261)

```diff
-   32019: rr => {
+   32194: xx => {
```

#### 130. `bundles/preprod.bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L5264` → after: `L5264`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-82c2363443e70ebc326d8ec65656bfb5eb3779b5c4b77a24965097eb04f4c8f7R5264) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-82c2363443e70ebc326d8ec65656bfb5eb3779b5c4b77a24965097eb04f4c8f7) · [After (L5264)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/defaultTexturePack.js#L5264) · [Before (L5264)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/defaultTexturePack.js#L5264)

```diff
-   32023: rr => {
+   32203: xx => {
```

#### 131. `bundles/preprod.bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L5267` → after: `L5267`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-82c2363443e70ebc326d8ec65656bfb5eb3779b5c4b77a24965097eb04f4c8f7R5267) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-82c2363443e70ebc326d8ec65656bfb5eb3779b5c4b77a24965097eb04f4c8f7) · [After (L5267)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/defaultTexturePack.js#L5267) · [Before (L5267)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/defaultTexturePack.js#L5267)

```diff
-   32030: rr => {
+   32210: xx => {
```

#### 132. `bundles/preprod.bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L5270` → after: `L5270`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-82c2363443e70ebc326d8ec65656bfb5eb3779b5c4b77a24965097eb04f4c8f7R5270) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-82c2363443e70ebc326d8ec65656bfb5eb3779b5c4b77a24965097eb04f4c8f7) · [After (L5270)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/defaultTexturePack.js#L5270) · [Before (L5270)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/defaultTexturePack.js#L5270)

```diff
-   32034: rr => {
+   32215: xx => {
```

#### 133. `bundles/preprod.bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L5273` → after: `L5273`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-82c2363443e70ebc326d8ec65656bfb5eb3779b5c4b77a24965097eb04f4c8f7R5273) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-82c2363443e70ebc326d8ec65656bfb5eb3779b5c4b77a24965097eb04f4c8f7) · [After (L5273)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/defaultTexturePack.js#L5273) · [Before (L5273)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/defaultTexturePack.js#L5273)

```diff
-   32041: rr => {
+   32217: xx => {
```

#### 134. `bundles/preprod.bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L5276` → after: `L5276`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-82c2363443e70ebc326d8ec65656bfb5eb3779b5c4b77a24965097eb04f4c8f7R5276) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-82c2363443e70ebc326d8ec65656bfb5eb3779b5c4b77a24965097eb04f4c8f7) · [After (L5276)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/defaultTexturePack.js#L5276) · [Before (L5276)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/defaultTexturePack.js#L5276)

```diff
-   32043: rr => {
+   32223: xx => {
```

#### 135. `bundles/preprod.bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L5279` → after: `L5279`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-82c2363443e70ebc326d8ec65656bfb5eb3779b5c4b77a24965097eb04f4c8f7R5279) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-82c2363443e70ebc326d8ec65656bfb5eb3779b5c4b77a24965097eb04f4c8f7) · [After (L5279)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/defaultTexturePack.js#L5279) · [Before (L5279)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/defaultTexturePack.js#L5279)

```diff
-   32052: rr => {
+   32225: xx => {
```

#### 136. `bundles/preprod.bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L5282` → after: `L5282`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-82c2363443e70ebc326d8ec65656bfb5eb3779b5c4b77a24965097eb04f4c8f7R5282) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-82c2363443e70ebc326d8ec65656bfb5eb3779b5c4b77a24965097eb04f4c8f7) · [After (L5282)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/defaultTexturePack.js#L5282) · [Before (L5282)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/defaultTexturePack.js#L5282)

```diff
-   32057: rr => {
+   32231: xx => {
```

#### 137. `bundles/preprod.bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L5285` → after: `L5285`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-82c2363443e70ebc326d8ec65656bfb5eb3779b5c4b77a24965097eb04f4c8f7R5285) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-82c2363443e70ebc326d8ec65656bfb5eb3779b5c4b77a24965097eb04f4c8f7) · [After (L5285)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/defaultTexturePack.js#L5285) · [Before (L5285)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/defaultTexturePack.js#L5285)

```diff
-   32065: rr => {
+   32235: xx => {
```

#### 138. `bundles/preprod.bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L5288` → after: `L5288`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-82c2363443e70ebc326d8ec65656bfb5eb3779b5c4b77a24965097eb04f4c8f7R5288) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-82c2363443e70ebc326d8ec65656bfb5eb3779b5c4b77a24965097eb04f4c8f7) · [After (L5288)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/defaultTexturePack.js#L5288) · [Before (L5288)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/defaultTexturePack.js#L5288)

```diff
-   32067: rr => {
+   32242: xx => {
```

#### 139. `bundles/preprod.bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L5291` → after: `L5291`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-82c2363443e70ebc326d8ec65656bfb5eb3779b5c4b77a24965097eb04f4c8f7R5291) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-82c2363443e70ebc326d8ec65656bfb5eb3779b5c4b77a24965097eb04f4c8f7) · [After (L5291)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/defaultTexturePack.js#L5291) · [Before (L5291)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/defaultTexturePack.js#L5291)

```diff
-   32069: rr => {
+   32245: xx => {
```

#### 140. `bundles/preprod.bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L5294` → after: `L5294`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-82c2363443e70ebc326d8ec65656bfb5eb3779b5c4b77a24965097eb04f4c8f7R5294) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-82c2363443e70ebc326d8ec65656bfb5eb3779b5c4b77a24965097eb04f4c8f7) · [After (L5294)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/defaultTexturePack.js#L5294) · [Before (L5294)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/defaultTexturePack.js#L5294)

```diff
-   32073: rr => {
+   32251: xx => {
```

#### 141. `bundles/preprod.bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L5297` → after: `L5297`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-82c2363443e70ebc326d8ec65656bfb5eb3779b5c4b77a24965097eb04f4c8f7R5297) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-82c2363443e70ebc326d8ec65656bfb5eb3779b5c4b77a24965097eb04f4c8f7) · [After (L5297)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/defaultTexturePack.js#L5297) · [Before (L5297)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/defaultTexturePack.js#L5297)

```diff
-   32081: rr => {
+   32255: xx => {
```

#### 142. `bundles/preprod.bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L5300` → after: `L5300`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-82c2363443e70ebc326d8ec65656bfb5eb3779b5c4b77a24965097eb04f4c8f7R5300) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-82c2363443e70ebc326d8ec65656bfb5eb3779b5c4b77a24965097eb04f4c8f7) · [After (L5300)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/defaultTexturePack.js#L5300) · [Before (L5300)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/defaultTexturePack.js#L5300)

```diff
-   32090: rr => {
+   32262: xx => {
```

#### 143. `bundles/preprod.bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L5303` → after: `L5303`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-82c2363443e70ebc326d8ec65656bfb5eb3779b5c4b77a24965097eb04f4c8f7R5303) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-82c2363443e70ebc326d8ec65656bfb5eb3779b5c4b77a24965097eb04f4c8f7) · [After (L5303)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/defaultTexturePack.js#L5303) · [Before (L5303)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/defaultTexturePack.js#L5303)

```diff
-   32093: rr => {
+   32265: xx => {
```

#### 144. `bundles/preprod.bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L5306` → after: `L5306`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-82c2363443e70ebc326d8ec65656bfb5eb3779b5c4b77a24965097eb04f4c8f7R5306) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-82c2363443e70ebc326d8ec65656bfb5eb3779b5c4b77a24965097eb04f4c8f7) · [After (L5306)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/defaultTexturePack.js#L5306) · [Before (L5306)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/defaultTexturePack.js#L5306)

```diff
-   32097: rr => {
+   32273: xx => {
```

#### 145. `bundles/preprod.bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L5309` → after: `L5309`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-82c2363443e70ebc326d8ec65656bfb5eb3779b5c4b77a24965097eb04f4c8f7R5309) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-82c2363443e70ebc326d8ec65656bfb5eb3779b5c4b77a24965097eb04f4c8f7) · [After (L5309)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/defaultTexturePack.js#L5309) · [Before (L5309)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/defaultTexturePack.js#L5309)

```diff
-   32104: rr => {
+   32282: xx => {
```

#### 146. `bundles/preprod.bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L5312` → after: `L5312`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-82c2363443e70ebc326d8ec65656bfb5eb3779b5c4b77a24965097eb04f4c8f7R5312) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-82c2363443e70ebc326d8ec65656bfb5eb3779b5c4b77a24965097eb04f4c8f7) · [After (L5312)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/defaultTexturePack.js#L5312) · [Before (L5312)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/defaultTexturePack.js#L5312)

```diff
-   32110: rr => {
+   32289: xx => {
```

#### 147. `bundles/preprod.bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L5315` → after: `L5315`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-82c2363443e70ebc326d8ec65656bfb5eb3779b5c4b77a24965097eb04f4c8f7R5315) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-82c2363443e70ebc326d8ec65656bfb5eb3779b5c4b77a24965097eb04f4c8f7) · [After (L5315)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/defaultTexturePack.js#L5315) · [Before (L5315)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/defaultTexturePack.js#L5315)

```diff
-   32117: rr => {
+   32298: xx => {
```

#### 148. `bundles/preprod.bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L5318` → after: `L5318`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-82c2363443e70ebc326d8ec65656bfb5eb3779b5c4b77a24965097eb04f4c8f7R5318) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-82c2363443e70ebc326d8ec65656bfb5eb3779b5c4b77a24965097eb04f4c8f7) · [After (L5318)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/defaultTexturePack.js#L5318) · [Before (L5318)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/defaultTexturePack.js#L5318)

```diff
-   32119: rr => {
+   32306: xx => {
```

#### 149. `bundles/preprod.bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L5321` → after: `L5321`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-82c2363443e70ebc326d8ec65656bfb5eb3779b5c4b77a24965097eb04f4c8f7R5321) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-82c2363443e70ebc326d8ec65656bfb5eb3779b5c4b77a24965097eb04f4c8f7) · [After (L5321)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/defaultTexturePack.js#L5321) · [Before (L5321)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/defaultTexturePack.js#L5321)

```diff
-   32128: rr => {
+   32315: xx => {
```

#### 150. `bundles/preprod.bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L5324` → after: `L5324`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-82c2363443e70ebc326d8ec65656bfb5eb3779b5c4b77a24965097eb04f4c8f7R5324) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-82c2363443e70ebc326d8ec65656bfb5eb3779b5c4b77a24965097eb04f4c8f7) · [After (L5324)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/defaultTexturePack.js#L5324) · [Before (L5324)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/defaultTexturePack.js#L5324)

```diff
-   32130: rr => {
+   32319: xx => {
```

#### 151. `bundles/preprod.bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L5327` → after: `L5327`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-82c2363443e70ebc326d8ec65656bfb5eb3779b5c4b77a24965097eb04f4c8f7R5327) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-82c2363443e70ebc326d8ec65656bfb5eb3779b5c4b77a24965097eb04f4c8f7) · [After (L5327)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/defaultTexturePack.js#L5327) · [Before (L5327)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/defaultTexturePack.js#L5327)

```diff
-   32136: rr => {
+   32325: xx => {
```

#### 152. `bundles/preprod.bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L5330` → after: `L5330`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-82c2363443e70ebc326d8ec65656bfb5eb3779b5c4b77a24965097eb04f4c8f7R5330) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-82c2363443e70ebc326d8ec65656bfb5eb3779b5c4b77a24965097eb04f4c8f7) · [After (L5330)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/defaultTexturePack.js#L5330) · [Before (L5330)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/defaultTexturePack.js#L5330)

```diff
-   32142: rr => {
+   32329: xx => {
```

#### 153. `bundles/preprod.bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L5333` → after: `L5333`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-82c2363443e70ebc326d8ec65656bfb5eb3779b5c4b77a24965097eb04f4c8f7R5333) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-82c2363443e70ebc326d8ec65656bfb5eb3779b5c4b77a24965097eb04f4c8f7) · [After (L5333)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/defaultTexturePack.js#L5333) · [Before (L5333)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/defaultTexturePack.js#L5333)

```diff
-   32144: rr => {
+   32338: xx => {
```

#### 154. `bundles/preprod.bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L5336` → after: `L5336`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-82c2363443e70ebc326d8ec65656bfb5eb3779b5c4b77a24965097eb04f4c8f7R5336) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-82c2363443e70ebc326d8ec65656bfb5eb3779b5c4b77a24965097eb04f4c8f7) · [After (L5336)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/defaultTexturePack.js#L5336) · [Before (L5336)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/defaultTexturePack.js#L5336)

```diff
-   32151: rr => {
+   32346: xx => {
```

#### 155. `bundles/preprod.bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L5339` → after: `L5339`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-82c2363443e70ebc326d8ec65656bfb5eb3779b5c4b77a24965097eb04f4c8f7R5339) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-82c2363443e70ebc326d8ec65656bfb5eb3779b5c4b77a24965097eb04f4c8f7) · [After (L5339)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/defaultTexturePack.js#L5339) · [Before (L5339)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/defaultTexturePack.js#L5339)

```diff
-   32155: rr => {
+   32354: xx => {
```

#### 156. `bundles/preprod.bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L5342` → after: `L5342`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-82c2363443e70ebc326d8ec65656bfb5eb3779b5c4b77a24965097eb04f4c8f7R5342) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-82c2363443e70ebc326d8ec65656bfb5eb3779b5c4b77a24965097eb04f4c8f7) · [After (L5342)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/defaultTexturePack.js#L5342) · [Before (L5342)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/defaultTexturePack.js#L5342)

```diff
-   32161: rr => {
+   32363: xx => {
```

#### 157. `bundles/preprod.bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L5345` → after: `L5345`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-82c2363443e70ebc326d8ec65656bfb5eb3779b5c4b77a24965097eb04f4c8f7R5345) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-82c2363443e70ebc326d8ec65656bfb5eb3779b5c4b77a24965097eb04f4c8f7) · [After (L5345)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/defaultTexturePack.js#L5345) · [Before (L5345)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/defaultTexturePack.js#L5345)

```diff
-   32166: rr => {
+   32372: xx => {
```

#### 158. `bundles/preprod.bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L5348` → after: `L5348`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-82c2363443e70ebc326d8ec65656bfb5eb3779b5c4b77a24965097eb04f4c8f7R5348) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-82c2363443e70ebc326d8ec65656bfb5eb3779b5c4b77a24965097eb04f4c8f7) · [After (L5348)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/defaultTexturePack.js#L5348) · [Before (L5348)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/defaultTexturePack.js#L5348)

```diff
-   32170: rr => {
+   32381: xx => {
```

#### 159. `bundles/preprod.bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L5351` → after: `L5351`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-82c2363443e70ebc326d8ec65656bfb5eb3779b5c4b77a24965097eb04f4c8f7R5351) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-82c2363443e70ebc326d8ec65656bfb5eb3779b5c4b77a24965097eb04f4c8f7) · [After (L5351)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/defaultTexturePack.js#L5351) · [Before (L5351)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/defaultTexturePack.js#L5351)

```diff
-   32172: rr => {
+   32388: xx => {
```

#### 160. `bundles/preprod.bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L5354` → after: `L5354`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-82c2363443e70ebc326d8ec65656bfb5eb3779b5c4b77a24965097eb04f4c8f7R5354) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-82c2363443e70ebc326d8ec65656bfb5eb3779b5c4b77a24965097eb04f4c8f7) · [After (L5354)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/defaultTexturePack.js#L5354) · [Before (L5354)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/defaultTexturePack.js#L5354)

```diff
-   32174: rr => {
+   32390: xx => {
```

#### 161. `bundles/preprod.bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L5357` → after: `L5357`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-82c2363443e70ebc326d8ec65656bfb5eb3779b5c4b77a24965097eb04f4c8f7R5357) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-82c2363443e70ebc326d8ec65656bfb5eb3779b5c4b77a24965097eb04f4c8f7) · [After (L5357)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/defaultTexturePack.js#L5357) · [Before (L5357)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/defaultTexturePack.js#L5357)

```diff
-   32182: rr => {
+   32395: xx => {
```

#### 162. `bundles/preprod.bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L5360` → after: `L5360`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-82c2363443e70ebc326d8ec65656bfb5eb3779b5c4b77a24965097eb04f4c8f7R5360) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-82c2363443e70ebc326d8ec65656bfb5eb3779b5c4b77a24965097eb04f4c8f7) · [After (L5360)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/defaultTexturePack.js#L5360) · [Before (L5360)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/defaultTexturePack.js#L5360)

```diff
-   32184: rr => {
+   32403: xx => {
```

#### 163. `bundles/preprod.bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L5363` → after: `L5363`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-82c2363443e70ebc326d8ec65656bfb5eb3779b5c4b77a24965097eb04f4c8f7R5363) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-82c2363443e70ebc326d8ec65656bfb5eb3779b5c4b77a24965097eb04f4c8f7) · [After (L5363)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/defaultTexturePack.js#L5363) · [Before (L5363)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/defaultTexturePack.js#L5363)

```diff
-   32186: rr => {
+   32405: xx => {
```

#### 164. `bundles/preprod.bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L5366` → after: `L5366`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-82c2363443e70ebc326d8ec65656bfb5eb3779b5c4b77a24965097eb04f4c8f7R5366) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-82c2363443e70ebc326d8ec65656bfb5eb3779b5c4b77a24965097eb04f4c8f7) · [After (L5366)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/defaultTexturePack.js#L5366) · [Before (L5366)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/defaultTexturePack.js#L5366)

```diff
-   32193: rr => {
+   32411: xx => {
```

#### 165. `bundles/preprod.bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L5369` → after: `L5369`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-82c2363443e70ebc326d8ec65656bfb5eb3779b5c4b77a24965097eb04f4c8f7R5369) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-82c2363443e70ebc326d8ec65656bfb5eb3779b5c4b77a24965097eb04f4c8f7) · [After (L5369)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/defaultTexturePack.js#L5369) · [Before (L5369)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/defaultTexturePack.js#L5369)

```diff
-   32195: rr => {
+   32413: xx => {
```

#### 166. `bundles/preprod.bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L5372` → after: `L5372`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-82c2363443e70ebc326d8ec65656bfb5eb3779b5c4b77a24965097eb04f4c8f7R5372) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-82c2363443e70ebc326d8ec65656bfb5eb3779b5c4b77a24965097eb04f4c8f7) · [After (L5372)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/defaultTexturePack.js#L5372) · [Before (L5372)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/defaultTexturePack.js#L5372)

```diff
-   32200: rr => {
+   32415: xx => {
```

#### 167. `bundles/preprod.bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L5375` → after: `L5375`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-82c2363443e70ebc326d8ec65656bfb5eb3779b5c4b77a24965097eb04f4c8f7R5375) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-82c2363443e70ebc326d8ec65656bfb5eb3779b5c4b77a24965097eb04f4c8f7) · [After (L5375)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/defaultTexturePack.js#L5375) · [Before (L5375)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/defaultTexturePack.js#L5375)

```diff
-   32202: rr => {
+   32421: xx => {
```

#### 168. `bundles/preprod.bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L5378` → after: `L5378`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-82c2363443e70ebc326d8ec65656bfb5eb3779b5c4b77a24965097eb04f4c8f7R5378) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-82c2363443e70ebc326d8ec65656bfb5eb3779b5c4b77a24965097eb04f4c8f7) · [After (L5378)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/defaultTexturePack.js#L5378) · [Before (L5378)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/defaultTexturePack.js#L5378)

```diff
-   32208: rr => {
+   32424: xx => {
```

#### 169. `bundles/preprod.bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L5381` → after: `L5381`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-82c2363443e70ebc326d8ec65656bfb5eb3779b5c4b77a24965097eb04f4c8f7R5381) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-82c2363443e70ebc326d8ec65656bfb5eb3779b5c4b77a24965097eb04f4c8f7) · [After (L5381)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/defaultTexturePack.js#L5381) · [Before (L5381)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/defaultTexturePack.js#L5381)

```diff
-   32216: rr => {
+   32428: xx => {
```

#### 170. `bundles/preprod.bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L5384` → after: `L5384`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-82c2363443e70ebc326d8ec65656bfb5eb3779b5c4b77a24965097eb04f4c8f7R5384) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-82c2363443e70ebc326d8ec65656bfb5eb3779b5c4b77a24965097eb04f4c8f7) · [After (L5384)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/defaultTexturePack.js#L5384) · [Before (L5384)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/defaultTexturePack.js#L5384)

```diff
-   32221: rr => {
+   32434: xx => {
```

#### 171. `bundles/preprod.bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L5387` → after: `L5387`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-82c2363443e70ebc326d8ec65656bfb5eb3779b5c4b77a24965097eb04f4c8f7R5387) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-82c2363443e70ebc326d8ec65656bfb5eb3779b5c4b77a24965097eb04f4c8f7) · [After (L5387)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/defaultTexturePack.js#L5387) · [Before (L5387)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/defaultTexturePack.js#L5387)

```diff
-   32224: rr => {
+   32437: xx => {
```

#### 172. `bundles/preprod.bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L5390` → after: `L5390`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-82c2363443e70ebc326d8ec65656bfb5eb3779b5c4b77a24965097eb04f4c8f7R5390) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-82c2363443e70ebc326d8ec65656bfb5eb3779b5c4b77a24965097eb04f4c8f7) · [After (L5390)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/defaultTexturePack.js#L5390) · [Before (L5390)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/defaultTexturePack.js#L5390)

```diff
-   32231: rr => {
+   32443: xx => {
```

#### 173. `bundles/preprod.bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L5393` → after: `L5393`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-82c2363443e70ebc326d8ec65656bfb5eb3779b5c4b77a24965097eb04f4c8f7R5393) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-82c2363443e70ebc326d8ec65656bfb5eb3779b5c4b77a24965097eb04f4c8f7) · [After (L5393)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/defaultTexturePack.js#L5393) · [Before (L5393)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/defaultTexturePack.js#L5393)

```diff
-   32235: rr => {
+   32450: xx => {
```

#### 174. `bundles/preprod.bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L5396` → after: `L5396`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-82c2363443e70ebc326d8ec65656bfb5eb3779b5c4b77a24965097eb04f4c8f7R5396) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-82c2363443e70ebc326d8ec65656bfb5eb3779b5c4b77a24965097eb04f4c8f7) · [After (L5396)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/defaultTexturePack.js#L5396) · [Before (L5396)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/defaultTexturePack.js#L5396)

```diff
-   32244: rr => {
+   32456: xx => {
```

#### 175. `bundles/preprod.bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L5399` → after: `L5399`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-82c2363443e70ebc326d8ec65656bfb5eb3779b5c4b77a24965097eb04f4c8f7R5399) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-82c2363443e70ebc326d8ec65656bfb5eb3779b5c4b77a24965097eb04f4c8f7) · [After (L5399)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/defaultTexturePack.js#L5399) · [Before (L5399)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/defaultTexturePack.js#L5399)

```diff
-   32251: rr => {
+   32464: xx => {
```

#### 176. `bundles/preprod.bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L5402` → after: `L5402`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-82c2363443e70ebc326d8ec65656bfb5eb3779b5c4b77a24965097eb04f4c8f7R5402) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-82c2363443e70ebc326d8ec65656bfb5eb3779b5c4b77a24965097eb04f4c8f7) · [After (L5402)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/defaultTexturePack.js#L5402) · [Before (L5402)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/defaultTexturePack.js#L5402)

```diff
-   32253: rr => {
+   32470: xx => {
```

#### 177. `bundles/preprod.bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L5405` → after: `L5405`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-82c2363443e70ebc326d8ec65656bfb5eb3779b5c4b77a24965097eb04f4c8f7R5405) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-82c2363443e70ebc326d8ec65656bfb5eb3779b5c4b77a24965097eb04f4c8f7) · [After (L5405)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/defaultTexturePack.js#L5405) · [Before (L5405)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/defaultTexturePack.js#L5405)

```diff
-   32256: rr => {
+   32478: xx => {
```

#### 178. `bundles/preprod.bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L5408` → after: `L5408`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-82c2363443e70ebc326d8ec65656bfb5eb3779b5c4b77a24965097eb04f4c8f7R5408) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-82c2363443e70ebc326d8ec65656bfb5eb3779b5c4b77a24965097eb04f4c8f7) · [After (L5408)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/defaultTexturePack.js#L5408) · [Before (L5408)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/defaultTexturePack.js#L5408)

```diff
-   32264: rr => {
+   32485: xx => {
```

#### 179. `bundles/preprod.bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L5411` → after: `L5411`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-82c2363443e70ebc326d8ec65656bfb5eb3779b5c4b77a24965097eb04f4c8f7R5411) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-82c2363443e70ebc326d8ec65656bfb5eb3779b5c4b77a24965097eb04f4c8f7) · [After (L5411)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/defaultTexturePack.js#L5411) · [Before (L5411)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/defaultTexturePack.js#L5411)

```diff
-   32272: rr => {
+   32494: xx => {
```

#### 180. `bundles/preprod.bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L5414` → after: `L5414`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-82c2363443e70ebc326d8ec65656bfb5eb3779b5c4b77a24965097eb04f4c8f7R5414) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-82c2363443e70ebc326d8ec65656bfb5eb3779b5c4b77a24965097eb04f4c8f7) · [After (L5414)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/defaultTexturePack.js#L5414) · [Before (L5414)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/defaultTexturePack.js#L5414)

```diff
-   32277: rr => {
+   32501: xx => {
```

#### 181. `bundles/preprod.bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L5417` → after: `L5417`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-82c2363443e70ebc326d8ec65656bfb5eb3779b5c4b77a24965097eb04f4c8f7R5417) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-82c2363443e70ebc326d8ec65656bfb5eb3779b5c4b77a24965097eb04f4c8f7) · [After (L5417)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/defaultTexturePack.js#L5417) · [Before (L5417)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/defaultTexturePack.js#L5417)

```diff
-   32286: rr => {
+   32509: xx => {
```

#### 182. `bundles/preprod.bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L5420` → after: `L5420`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-82c2363443e70ebc326d8ec65656bfb5eb3779b5c4b77a24965097eb04f4c8f7R5420) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-82c2363443e70ebc326d8ec65656bfb5eb3779b5c4b77a24965097eb04f4c8f7) · [After (L5420)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/defaultTexturePack.js#L5420) · [Before (L5420)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/defaultTexturePack.js#L5420)

```diff
-   32294: rr => {
+   32517: xx => {
```

#### 183. `bundles/preprod.bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L5423` → after: `L5423`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-82c2363443e70ebc326d8ec65656bfb5eb3779b5c4b77a24965097eb04f4c8f7R5423) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-82c2363443e70ebc326d8ec65656bfb5eb3779b5c4b77a24965097eb04f4c8f7) · [After (L5423)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/defaultTexturePack.js#L5423) · [Before (L5423)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/defaultTexturePack.js#L5423)

```diff
-   32296: rr => {
+   32523: xx => {
```

#### 184. `bundles/preprod.bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L5426` → after: `L5426`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-82c2363443e70ebc326d8ec65656bfb5eb3779b5c4b77a24965097eb04f4c8f7R5426) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-82c2363443e70ebc326d8ec65656bfb5eb3779b5c4b77a24965097eb04f4c8f7) · [After (L5426)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/defaultTexturePack.js#L5426) · [Before (L5426)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/defaultTexturePack.js#L5426)

```diff
-   32305: rr => {
+   32525: xx => {
```

#### 185. `bundles/preprod.bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L5429` → after: `L5429`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-82c2363443e70ebc326d8ec65656bfb5eb3779b5c4b77a24965097eb04f4c8f7R5429) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-82c2363443e70ebc326d8ec65656bfb5eb3779b5c4b77a24965097eb04f4c8f7) · [After (L5429)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/defaultTexturePack.js#L5429) · [Before (L5429)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/defaultTexturePack.js#L5429)

```diff
-   32313: rr => {
+   32530: xx => {
```

#### 186. `bundles/preprod.bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L5432` → after: `L5432`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-82c2363443e70ebc326d8ec65656bfb5eb3779b5c4b77a24965097eb04f4c8f7R5432) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-82c2363443e70ebc326d8ec65656bfb5eb3779b5c4b77a24965097eb04f4c8f7) · [After (L5432)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/defaultTexturePack.js#L5432) · [Before (L5432)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/defaultTexturePack.js#L5432)

```diff
-   32315: rr => {
+   32532: xx => {
```

#### 187. `bundles/preprod.bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L5435` → after: `L5435`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-82c2363443e70ebc326d8ec65656bfb5eb3779b5c4b77a24965097eb04f4c8f7R5435) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-82c2363443e70ebc326d8ec65656bfb5eb3779b5c4b77a24965097eb04f4c8f7) · [After (L5435)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/defaultTexturePack.js#L5435) · [Before (L5435)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/defaultTexturePack.js#L5435)

```diff
-   32324: rr => {
+   32540: xx => {
```

#### 188. `bundles/preprod.bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L5438` → after: `L5438`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-82c2363443e70ebc326d8ec65656bfb5eb3779b5c4b77a24965097eb04f4c8f7R5438) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-82c2363443e70ebc326d8ec65656bfb5eb3779b5c4b77a24965097eb04f4c8f7) · [After (L5438)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/defaultTexturePack.js#L5438) · [Before (L5438)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/defaultTexturePack.js#L5438)

```diff
-   32331: rr => {
+   32543: xx => {
```

#### 189. `bundles/preprod.bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L5441` → after: `L5441`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-82c2363443e70ebc326d8ec65656bfb5eb3779b5c4b77a24965097eb04f4c8f7R5441) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-82c2363443e70ebc326d8ec65656bfb5eb3779b5c4b77a24965097eb04f4c8f7) · [After (L5441)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/defaultTexturePack.js#L5441) · [Before (L5441)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/defaultTexturePack.js#L5441)

```diff
-   32335: rr => {
+   32546: xx => {
```

#### 190. `bundles/preprod.bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L5444` → after: `L5444`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-82c2363443e70ebc326d8ec65656bfb5eb3779b5c4b77a24965097eb04f4c8f7R5444) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-82c2363443e70ebc326d8ec65656bfb5eb3779b5c4b77a24965097eb04f4c8f7) · [After (L5444)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/defaultTexturePack.js#L5444) · [Before (L5444)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/defaultTexturePack.js#L5444)

```diff
-   32341: rr => {
+   32555: xx => {
```

#### 191. `bundles/preprod.bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L5447` → after: `L5447`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-82c2363443e70ebc326d8ec65656bfb5eb3779b5c4b77a24965097eb04f4c8f7R5447) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-82c2363443e70ebc326d8ec65656bfb5eb3779b5c4b77a24965097eb04f4c8f7) · [After (L5447)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/defaultTexturePack.js#L5447) · [Before (L5447)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/defaultTexturePack.js#L5447)

```diff
-   32347: rr => {
+   32558: xx => {
```

#### 192. `bundles/preprod.bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L5450` → after: `L5450`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-82c2363443e70ebc326d8ec65656bfb5eb3779b5c4b77a24965097eb04f4c8f7R5450) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-82c2363443e70ebc326d8ec65656bfb5eb3779b5c4b77a24965097eb04f4c8f7) · [After (L5450)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/defaultTexturePack.js#L5450) · [Before (L5450)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/defaultTexturePack.js#L5450)

```diff
-   32354: rr => {
+   32565: xx => {
```

#### 193. `bundles/preprod.bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L5453` → after: `L5453`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-82c2363443e70ebc326d8ec65656bfb5eb3779b5c4b77a24965097eb04f4c8f7R5453) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-82c2363443e70ebc326d8ec65656bfb5eb3779b5c4b77a24965097eb04f4c8f7) · [After (L5453)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/defaultTexturePack.js#L5453) · [Before (L5453)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/defaultTexturePack.js#L5453)

```diff
-   32361: rr => {
+   32568: xx => {
```

#### 194. `bundles/preprod.bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L5456` → after: `L5456`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-82c2363443e70ebc326d8ec65656bfb5eb3779b5c4b77a24965097eb04f4c8f7R5456) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-82c2363443e70ebc326d8ec65656bfb5eb3779b5c4b77a24965097eb04f4c8f7) · [After (L5456)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/defaultTexturePack.js#L5456) · [Before (L5456)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/defaultTexturePack.js#L5456)

```diff
-   32365: rr => {
+   32571: xx => {
```

#### 195. `bundles/preprod.bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L5459` → after: `L5459`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-82c2363443e70ebc326d8ec65656bfb5eb3779b5c4b77a24965097eb04f4c8f7R5459) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-82c2363443e70ebc326d8ec65656bfb5eb3779b5c4b77a24965097eb04f4c8f7) · [After (L5459)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/defaultTexturePack.js#L5459) · [Before (L5459)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/defaultTexturePack.js#L5459)

```diff
-   32370: rr => {
+   32575: xx => {
```

#### 196. `bundles/preprod.bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L5462` → after: `L5462`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-82c2363443e70ebc326d8ec65656bfb5eb3779b5c4b77a24965097eb04f4c8f7R5462) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-82c2363443e70ebc326d8ec65656bfb5eb3779b5c4b77a24965097eb04f4c8f7) · [After (L5462)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/defaultTexturePack.js#L5462) · [Before (L5462)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/defaultTexturePack.js#L5462)

```diff
-   32378: rr => {
+   32580: xx => {
```

#### 197. `bundles/preprod.bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L5465` → after: `L5465`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-82c2363443e70ebc326d8ec65656bfb5eb3779b5c4b77a24965097eb04f4c8f7R5465) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-82c2363443e70ebc326d8ec65656bfb5eb3779b5c4b77a24965097eb04f4c8f7) · [After (L5465)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/defaultTexturePack.js#L5465) · [Before (L5465)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/defaultTexturePack.js#L5465)

```diff
-   32381: rr => {
+   32587: xx => {
```

#### 198. `bundles/preprod.bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L5468` → after: `L5468`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-82c2363443e70ebc326d8ec65656bfb5eb3779b5c4b77a24965097eb04f4c8f7R5468) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-82c2363443e70ebc326d8ec65656bfb5eb3779b5c4b77a24965097eb04f4c8f7) · [After (L5468)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/defaultTexturePack.js#L5468) · [Before (L5468)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/defaultTexturePack.js#L5468)

```diff
-   32388: rr => {
+   32590: xx => {
```

#### 199. `bundles/preprod.bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L5471` → after: `L5471`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-82c2363443e70ebc326d8ec65656bfb5eb3779b5c4b77a24965097eb04f4c8f7R5471) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-82c2363443e70ebc326d8ec65656bfb5eb3779b5c4b77a24965097eb04f4c8f7) · [After (L5471)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/defaultTexturePack.js#L5471) · [Before (L5471)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/defaultTexturePack.js#L5471)

```diff
-   32390: rr => {
+   32597: xx => {
```

#### 200. `bundles/preprod.bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L5474` → after: `L5474`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-82c2363443e70ebc326d8ec65656bfb5eb3779b5c4b77a24965097eb04f4c8f7R5474) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-82c2363443e70ebc326d8ec65656bfb5eb3779b5c4b77a24965097eb04f4c8f7) · [After (L5474)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/defaultTexturePack.js#L5474) · [Before (L5474)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/defaultTexturePack.js#L5474)

```diff
-   32392: rr => {
+   32600: xx => {
```

#### 201. `bundles/preprod.bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L5477` → after: `L5477`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-82c2363443e70ebc326d8ec65656bfb5eb3779b5c4b77a24965097eb04f4c8f7R5477) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-82c2363443e70ebc326d8ec65656bfb5eb3779b5c4b77a24965097eb04f4c8f7) · [After (L5477)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/defaultTexturePack.js#L5477) · [Before (L5477)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/defaultTexturePack.js#L5477)

```diff
-   32396: rr => {
+   32608: xx => {
```

#### 202. `bundles/preprod.bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L5480` → after: `L5480`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-82c2363443e70ebc326d8ec65656bfb5eb3779b5c4b77a24965097eb04f4c8f7R5480) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-82c2363443e70ebc326d8ec65656bfb5eb3779b5c4b77a24965097eb04f4c8f7) · [After (L5480)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/defaultTexturePack.js#L5480) · [Before (L5480)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/defaultTexturePack.js#L5480)

```diff
-   32400: rr => {
+   32617: xx => {
```

#### 203. `bundles/preprod.bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L5483` → after: `L5483`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-82c2363443e70ebc326d8ec65656bfb5eb3779b5c4b77a24965097eb04f4c8f7R5483) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-82c2363443e70ebc326d8ec65656bfb5eb3779b5c4b77a24965097eb04f4c8f7) · [After (L5483)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/defaultTexturePack.js#L5483) · [Before (L5483)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/defaultTexturePack.js#L5483)

```diff
-   32405: rr => {
+   32626: xx => {
```

#### 204. `bundles/preprod.bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L5486` → after: `L5486`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-82c2363443e70ebc326d8ec65656bfb5eb3779b5c4b77a24965097eb04f4c8f7R5486) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-82c2363443e70ebc326d8ec65656bfb5eb3779b5c4b77a24965097eb04f4c8f7) · [After (L5486)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/defaultTexturePack.js#L5486) · [Before (L5486)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/defaultTexturePack.js#L5486)

```diff
-   32413: rr => {
+   32628: xx => {
```

#### 205. `bundles/preprod.bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L5489` → after: `L5489`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-82c2363443e70ebc326d8ec65656bfb5eb3779b5c4b77a24965097eb04f4c8f7R5489) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-82c2363443e70ebc326d8ec65656bfb5eb3779b5c4b77a24965097eb04f4c8f7) · [After (L5489)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/defaultTexturePack.js#L5489) · [Before (L5489)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/defaultTexturePack.js#L5489)

```diff
-   32415: rr => {
+   32637: xx => {
```

#### 206. `bundles/preprod.bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L5492` → after: `L5492`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-82c2363443e70ebc326d8ec65656bfb5eb3779b5c4b77a24965097eb04f4c8f7R5492) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-82c2363443e70ebc326d8ec65656bfb5eb3779b5c4b77a24965097eb04f4c8f7) · [After (L5492)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/defaultTexturePack.js#L5492) · [Before (L5492)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/defaultTexturePack.js#L5492)

```diff
-   32423: rr => {
+   32645: xx => {
```

#### 207. `bundles/preprod.bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L5495` → after: `L5495`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-82c2363443e70ebc326d8ec65656bfb5eb3779b5c4b77a24965097eb04f4c8f7R5495) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-82c2363443e70ebc326d8ec65656bfb5eb3779b5c4b77a24965097eb04f4c8f7) · [After (L5495)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/defaultTexturePack.js#L5495) · [Before (L5495)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/defaultTexturePack.js#L5495)

```diff
-   32425: rr => {
+   32651: xx => {
```

#### 208. `bundles/preprod.bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L5498` → after: `L5498`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-82c2363443e70ebc326d8ec65656bfb5eb3779b5c4b77a24965097eb04f4c8f7R5498) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-82c2363443e70ebc326d8ec65656bfb5eb3779b5c4b77a24965097eb04f4c8f7) · [After (L5498)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/defaultTexturePack.js#L5498) · [Before (L5498)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/defaultTexturePack.js#L5498)

```diff
-   32433: rr => {
+   32657: xx => {
```

#### 209. `bundles/preprod.bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L5501` → after: `L5501`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-82c2363443e70ebc326d8ec65656bfb5eb3779b5c4b77a24965097eb04f4c8f7R5501) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-82c2363443e70ebc326d8ec65656bfb5eb3779b5c4b77a24965097eb04f4c8f7) · [After (L5501)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/defaultTexturePack.js#L5501) · [Before (L5501)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/defaultTexturePack.js#L5501)

```diff
-   32435: rr => {
+   32663: xx => {
```

#### 210. `bundles/preprod.bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L5504` → after: `L5504`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-82c2363443e70ebc326d8ec65656bfb5eb3779b5c4b77a24965097eb04f4c8f7R5504) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-82c2363443e70ebc326d8ec65656bfb5eb3779b5c4b77a24965097eb04f4c8f7) · [After (L5504)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/defaultTexturePack.js#L5504) · [Before (L5504)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/defaultTexturePack.js#L5504)

```diff
-   32441: rr => {
+   32672: xx => {
```

#### 211. `bundles/preprod.bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L5507` → after: `L5507`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-82c2363443e70ebc326d8ec65656bfb5eb3779b5c4b77a24965097eb04f4c8f7R5507) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-82c2363443e70ebc326d8ec65656bfb5eb3779b5c4b77a24965097eb04f4c8f7) · [After (L5507)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/defaultTexturePack.js#L5507) · [Before (L5507)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/defaultTexturePack.js#L5507)

```diff
-   32449: rr => {
+   32676: xx => {
```

#### 212. `bundles/preprod.bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L5510` → after: `L5510`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-82c2363443e70ebc326d8ec65656bfb5eb3779b5c4b77a24965097eb04f4c8f7R5510) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-82c2363443e70ebc326d8ec65656bfb5eb3779b5c4b77a24965097eb04f4c8f7) · [After (L5510)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/defaultTexturePack.js#L5510) · [Before (L5510)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/defaultTexturePack.js#L5510)

```diff
-   32458: rr => {
+   32678: xx => {
```

#### 213. `bundles/preprod.bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L5513` → after: `L5513`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-82c2363443e70ebc326d8ec65656bfb5eb3779b5c4b77a24965097eb04f4c8f7R5513) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-82c2363443e70ebc326d8ec65656bfb5eb3779b5c4b77a24965097eb04f4c8f7) · [After (L5513)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/defaultTexturePack.js#L5513) · [Before (L5513)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/defaultTexturePack.js#L5513)

```diff
-   32466: rr => {
+   32682: xx => {
```

#### 214. `bundles/preprod.bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L5516` → after: `L5516`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-82c2363443e70ebc326d8ec65656bfb5eb3779b5c4b77a24965097eb04f4c8f7R5516) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-82c2363443e70ebc326d8ec65656bfb5eb3779b5c4b77a24965097eb04f4c8f7) · [After (L5516)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/defaultTexturePack.js#L5516) · [Before (L5516)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/defaultTexturePack.js#L5516)

```diff
-   32472: rr => {
+   32690: xx => {
```

#### 215. `bundles/preprod.bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L5519` → after: `L5519`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-82c2363443e70ebc326d8ec65656bfb5eb3779b5c4b77a24965097eb04f4c8f7R5519) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-82c2363443e70ebc326d8ec65656bfb5eb3779b5c4b77a24965097eb04f4c8f7) · [After (L5519)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/defaultTexturePack.js#L5519) · [Before (L5519)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/defaultTexturePack.js#L5519)

```diff
-   32481: rr => {
+   32693: xx => {
```

#### 216. `bundles/preprod.bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L5522` → after: `L5522`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-82c2363443e70ebc326d8ec65656bfb5eb3779b5c4b77a24965097eb04f4c8f7R5522) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-82c2363443e70ebc326d8ec65656bfb5eb3779b5c4b77a24965097eb04f4c8f7) · [After (L5522)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/defaultTexturePack.js#L5522) · [Before (L5522)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/defaultTexturePack.js#L5522)

```diff
-   32483: rr => {
+   32700: xx => {
```

#### 217. `bundles/preprod.bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L5525` → after: `L5525`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-82c2363443e70ebc326d8ec65656bfb5eb3779b5c4b77a24965097eb04f4c8f7R5525) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-82c2363443e70ebc326d8ec65656bfb5eb3779b5c4b77a24965097eb04f4c8f7) · [After (L5525)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/defaultTexturePack.js#L5525) · [Before (L5525)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/defaultTexturePack.js#L5525)

```diff
-   32486: rr => {
+   32704: xx => {
```

#### 218. `bundles/preprod.bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L5528` → after: `L5528`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-82c2363443e70ebc326d8ec65656bfb5eb3779b5c4b77a24965097eb04f4c8f7R5528) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-82c2363443e70ebc326d8ec65656bfb5eb3779b5c4b77a24965097eb04f4c8f7) · [After (L5528)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/defaultTexturePack.js#L5528) · [Before (L5528)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/defaultTexturePack.js#L5528)

```diff
-   32489: rr => {
+   32710: xx => {
```

#### 219. `bundles/preprod.bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L5531` → after: `L5531`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-82c2363443e70ebc326d8ec65656bfb5eb3779b5c4b77a24965097eb04f4c8f7R5531) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-82c2363443e70ebc326d8ec65656bfb5eb3779b5c4b77a24965097eb04f4c8f7) · [After (L5531)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/defaultTexturePack.js#L5531) · [Before (L5531)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/defaultTexturePack.js#L5531)

```diff
-   32493: rr => {
+   32713: xx => {
```

#### 220. `bundles/preprod.bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L5534` → after: `L5534`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-82c2363443e70ebc326d8ec65656bfb5eb3779b5c4b77a24965097eb04f4c8f7R5534) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-82c2363443e70ebc326d8ec65656bfb5eb3779b5c4b77a24965097eb04f4c8f7) · [After (L5534)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/defaultTexturePack.js#L5534) · [Before (L5534)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/defaultTexturePack.js#L5534)

```diff
-   32502: rr => {
+   32720: xx => {
```

#### 221. `bundles/preprod.bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L5537` → after: `L5537`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-82c2363443e70ebc326d8ec65656bfb5eb3779b5c4b77a24965097eb04f4c8f7R5537) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-82c2363443e70ebc326d8ec65656bfb5eb3779b5c4b77a24965097eb04f4c8f7) · [After (L5537)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/defaultTexturePack.js#L5537) · [Before (L5537)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/defaultTexturePack.js#L5537)

```diff
-   32511: rr => {
+   32723: xx => {
```

#### 222. `bundles/preprod.bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L5540` → after: `L5540`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-82c2363443e70ebc326d8ec65656bfb5eb3779b5c4b77a24965097eb04f4c8f7R5540) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-82c2363443e70ebc326d8ec65656bfb5eb3779b5c4b77a24965097eb04f4c8f7) · [After (L5540)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/defaultTexturePack.js#L5540) · [Before (L5540)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/defaultTexturePack.js#L5540)

```diff
-   32517: rr => {
+   32729: xx => {
```

#### 223. `bundles/preprod.bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L5543` → after: `L5543`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-82c2363443e70ebc326d8ec65656bfb5eb3779b5c4b77a24965097eb04f4c8f7R5543) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-82c2363443e70ebc326d8ec65656bfb5eb3779b5c4b77a24965097eb04f4c8f7) · [After (L5543)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/defaultTexturePack.js#L5543) · [Before (L5543)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/defaultTexturePack.js#L5543)

```diff
-   32525: rr => {
+   32732: xx => {
```

#### 224. `bundles/preprod.bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L5546` → after: `L5546`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-82c2363443e70ebc326d8ec65656bfb5eb3779b5c4b77a24965097eb04f4c8f7R5546) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-82c2363443e70ebc326d8ec65656bfb5eb3779b5c4b77a24965097eb04f4c8f7) · [After (L5546)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/defaultTexturePack.js#L5546) · [Before (L5546)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/defaultTexturePack.js#L5546)

```diff
-   32529: rr => {
+   32736: xx => {
```

#### 225. `bundles/preprod.bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L5549` → after: `L5549`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-82c2363443e70ebc326d8ec65656bfb5eb3779b5c4b77a24965097eb04f4c8f7R5549) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-82c2363443e70ebc326d8ec65656bfb5eb3779b5c4b77a24965097eb04f4c8f7) · [After (L5549)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/defaultTexturePack.js#L5549) · [Before (L5549)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/defaultTexturePack.js#L5549)

```diff
-   32534: rr => {
+   32742: xx => {
```

#### 226. `bundles/preprod.bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L5552` → after: `L5552`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-82c2363443e70ebc326d8ec65656bfb5eb3779b5c4b77a24965097eb04f4c8f7R5552) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-82c2363443e70ebc326d8ec65656bfb5eb3779b5c4b77a24965097eb04f4c8f7) · [After (L5552)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/defaultTexturePack.js#L5552) · [Before (L5552)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/defaultTexturePack.js#L5552)

```diff
-   32542: rr => {
+   32746: xx => {
```

#### 227. `bundles/preprod.bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L5555` → after: `L5555`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-82c2363443e70ebc326d8ec65656bfb5eb3779b5c4b77a24965097eb04f4c8f7R5555) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-82c2363443e70ebc326d8ec65656bfb5eb3779b5c4b77a24965097eb04f4c8f7) · [After (L5555)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/defaultTexturePack.js#L5555) · [Before (L5555)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/defaultTexturePack.js#L5555)

```diff
-   32548: rr => {
+   32749: xx => {
```

#### 228. `bundles/preprod.bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L5558` → after: `L5558`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-82c2363443e70ebc326d8ec65656bfb5eb3779b5c4b77a24965097eb04f4c8f7R5558) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-82c2363443e70ebc326d8ec65656bfb5eb3779b5c4b77a24965097eb04f4c8f7) · [After (L5558)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/defaultTexturePack.js#L5558) · [Before (L5558)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/defaultTexturePack.js#L5558)

```diff
-   32554: rr => {
+   32755: xx => {
```

#### 229. `bundles/preprod.bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L5561` → after: `L5561`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-82c2363443e70ebc326d8ec65656bfb5eb3779b5c4b77a24965097eb04f4c8f7R5561) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-82c2363443e70ebc326d8ec65656bfb5eb3779b5c4b77a24965097eb04f4c8f7) · [After (L5561)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/defaultTexturePack.js#L5561) · [Before (L5561)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/defaultTexturePack.js#L5561)

```diff
-   32558: rr => {
+   32757: xx => {
```

#### 230. `bundles/preprod.bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L5564` → after: `L5564`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-82c2363443e70ebc326d8ec65656bfb5eb3779b5c4b77a24965097eb04f4c8f7R5564) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-82c2363443e70ebc326d8ec65656bfb5eb3779b5c4b77a24965097eb04f4c8f7) · [After (L5564)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/defaultTexturePack.js#L5564) · [Before (L5564)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/defaultTexturePack.js#L5564)

```diff
-   32564: rr => {
+   32764: xx => {
```

#### 231. `bundles/preprod.bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L5567` → after: `L5567`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-82c2363443e70ebc326d8ec65656bfb5eb3779b5c4b77a24965097eb04f4c8f7R5567) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-82c2363443e70ebc326d8ec65656bfb5eb3779b5c4b77a24965097eb04f4c8f7) · [After (L5567)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/defaultTexturePack.js#L5567) · [Before (L5567)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/defaultTexturePack.js#L5567)

```diff
-   32572: rr => {
+   32766: xx => {
```

#### 232. `bundles/preprod.bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L5570` → after: `L5570`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-82c2363443e70ebc326d8ec65656bfb5eb3779b5c4b77a24965097eb04f4c8f7R5570) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-82c2363443e70ebc326d8ec65656bfb5eb3779b5c4b77a24965097eb04f4c8f7) · [After (L5570)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/defaultTexturePack.js#L5570) · [Before (L5570)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/defaultTexturePack.js#L5570)

```diff
-   32581: rr => {
+   32775: xx => {
```

#### 233. `bundles/preprod.bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L5573` → after: `L5573`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-82c2363443e70ebc326d8ec65656bfb5eb3779b5c4b77a24965097eb04f4c8f7R5573) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-82c2363443e70ebc326d8ec65656bfb5eb3779b5c4b77a24965097eb04f4c8f7) · [After (L5573)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/defaultTexturePack.js#L5573) · [Before (L5573)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/defaultTexturePack.js#L5573)

```diff
-   32586: rr => {
+   32779: xx => {
```

#### 234. `bundles/preprod.bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L5576` → after: `L5576`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-82c2363443e70ebc326d8ec65656bfb5eb3779b5c4b77a24965097eb04f4c8f7R5576) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-82c2363443e70ebc326d8ec65656bfb5eb3779b5c4b77a24965097eb04f4c8f7) · [After (L5576)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/defaultTexturePack.js#L5576) · [Before (L5576)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/defaultTexturePack.js#L5576)

```diff
-   32588: rr => {
+   32786: xx => {
```

#### 235. `bundles/preprod.bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L5579` → after: `L5579`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-82c2363443e70ebc326d8ec65656bfb5eb3779b5c4b77a24965097eb04f4c8f7R5579) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-82c2363443e70ebc326d8ec65656bfb5eb3779b5c4b77a24965097eb04f4c8f7) · [After (L5579)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/defaultTexturePack.js#L5579) · [Before (L5579)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/defaultTexturePack.js#L5579)

```diff
-   32595: rr => {
+   32794: xx => {
```

#### 236. `bundles/preprod.bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L5582` → after: `L5582`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-82c2363443e70ebc326d8ec65656bfb5eb3779b5c4b77a24965097eb04f4c8f7R5582) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-82c2363443e70ebc326d8ec65656bfb5eb3779b5c4b77a24965097eb04f4c8f7) · [After (L5582)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/defaultTexturePack.js#L5582) · [Before (L5582)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/defaultTexturePack.js#L5582)

```diff
-   32597: rr => {
+   32798: xx => {
```

#### 237. `bundles/preprod.bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L5585` → after: `L5585`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-82c2363443e70ebc326d8ec65656bfb5eb3779b5c4b77a24965097eb04f4c8f7R5585) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-82c2363443e70ebc326d8ec65656bfb5eb3779b5c4b77a24965097eb04f4c8f7) · [After (L5585)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/defaultTexturePack.js#L5585) · [Before (L5585)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/defaultTexturePack.js#L5585)

```diff
-   32600: rr => {
+   32802: xx => {
```

#### 238. `bundles/preprod.bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L5588` → after: `L5588`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-82c2363443e70ebc326d8ec65656bfb5eb3779b5c4b77a24965097eb04f4c8f7R5588) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-82c2363443e70ebc326d8ec65656bfb5eb3779b5c4b77a24965097eb04f4c8f7) · [After (L5588)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/defaultTexturePack.js#L5588) · [Before (L5588)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/defaultTexturePack.js#L5588)

```diff
-   32604: rr => {
+   32806: xx => {
```

#### 239. `bundles/preprod.bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L5591` → after: `L5591`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-82c2363443e70ebc326d8ec65656bfb5eb3779b5c4b77a24965097eb04f4c8f7R5591) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-82c2363443e70ebc326d8ec65656bfb5eb3779b5c4b77a24965097eb04f4c8f7) · [After (L5591)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/defaultTexturePack.js#L5591) · [Before (L5591)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/defaultTexturePack.js#L5591)

```diff
-   32611: rr => {
+   32809: xx => {
```

#### 240. `bundles/preprod.bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L5594` → after: `L5594`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-82c2363443e70ebc326d8ec65656bfb5eb3779b5c4b77a24965097eb04f4c8f7R5594) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-82c2363443e70ebc326d8ec65656bfb5eb3779b5c4b77a24965097eb04f4c8f7) · [After (L5594)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/defaultTexturePack.js#L5594) · [Before (L5594)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/defaultTexturePack.js#L5594)

```diff
-   32616: rr => {
+   32817: xx => {
```

#### 241. `bundles/preprod.bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L5597` → after: `L5597`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-82c2363443e70ebc326d8ec65656bfb5eb3779b5c4b77a24965097eb04f4c8f7R5597) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-82c2363443e70ebc326d8ec65656bfb5eb3779b5c4b77a24965097eb04f4c8f7) · [After (L5597)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/defaultTexturePack.js#L5597) · [Before (L5597)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/defaultTexturePack.js#L5597)

```diff
-   32622: rr => {
+   32821: xx => {
```

#### 242. `bundles/preprod.bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L5600` → after: `L5600`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-82c2363443e70ebc326d8ec65656bfb5eb3779b5c4b77a24965097eb04f4c8f7R5600) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-82c2363443e70ebc326d8ec65656bfb5eb3779b5c4b77a24965097eb04f4c8f7) · [After (L5600)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/defaultTexturePack.js#L5600) · [Before (L5600)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/defaultTexturePack.js#L5600)

```diff
-   32625: rr => {
+   32828: xx => {
```

#### 243. `bundles/preprod.bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L5603` → after: `L5603`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-82c2363443e70ebc326d8ec65656bfb5eb3779b5c4b77a24965097eb04f4c8f7R5603) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-82c2363443e70ebc326d8ec65656bfb5eb3779b5c4b77a24965097eb04f4c8f7) · [After (L5603)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/defaultTexturePack.js#L5603) · [Before (L5603)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/defaultTexturePack.js#L5603)

```diff
-   32633: rr => {
+   32831: xx => {
```

#### 244. `bundles/preprod.bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L5606` → after: `L5606`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-82c2363443e70ebc326d8ec65656bfb5eb3779b5c4b77a24965097eb04f4c8f7R5606) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-82c2363443e70ebc326d8ec65656bfb5eb3779b5c4b77a24965097eb04f4c8f7) · [After (L5606)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/defaultTexturePack.js#L5606) · [Before (L5606)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/defaultTexturePack.js#L5606)

```diff
-   32640: rr => {
+   32833: xx => {
```

#### 245. `bundles/preprod.bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L5609` → after: `L5609`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-82c2363443e70ebc326d8ec65656bfb5eb3779b5c4b77a24965097eb04f4c8f7R5609) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-82c2363443e70ebc326d8ec65656bfb5eb3779b5c4b77a24965097eb04f4c8f7) · [After (L5609)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/defaultTexturePack.js#L5609) · [Before (L5609)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/defaultTexturePack.js#L5609)

```diff
-   32644: rr => {
+   32837: xx => {
```

#### 246. `bundles/preprod.bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L5612` → after: `L5612`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-82c2363443e70ebc326d8ec65656bfb5eb3779b5c4b77a24965097eb04f4c8f7R5612) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-82c2363443e70ebc326d8ec65656bfb5eb3779b5c4b77a24965097eb04f4c8f7) · [After (L5612)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/defaultTexturePack.js#L5612) · [Before (L5612)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/defaultTexturePack.js#L5612)

```diff
-   32648: rr => {
+   32841: xx => {
```

#### 247. `bundles/preprod.bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L5615` → after: `L5615`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-82c2363443e70ebc326d8ec65656bfb5eb3779b5c4b77a24965097eb04f4c8f7R5615) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-82c2363443e70ebc326d8ec65656bfb5eb3779b5c4b77a24965097eb04f4c8f7) · [After (L5615)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/defaultTexturePack.js#L5615) · [Before (L5615)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/defaultTexturePack.js#L5615)

```diff
-   32650: rr => {
+   32848: xx => {
```

#### 248. `bundles/preprod.bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L5618` → after: `L5618`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-82c2363443e70ebc326d8ec65656bfb5eb3779b5c4b77a24965097eb04f4c8f7R5618) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-82c2363443e70ebc326d8ec65656bfb5eb3779b5c4b77a24965097eb04f4c8f7) · [After (L5618)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/defaultTexturePack.js#L5618) · [Before (L5618)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/defaultTexturePack.js#L5618)

```diff
-   32659: rr => {
+   32855: xx => {
```

#### 249. `bundles/preprod.bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L5621` → after: `L5621`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-82c2363443e70ebc326d8ec65656bfb5eb3779b5c4b77a24965097eb04f4c8f7R5621) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-82c2363443e70ebc326d8ec65656bfb5eb3779b5c4b77a24965097eb04f4c8f7) · [After (L5621)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/defaultTexturePack.js#L5621) · [Before (L5621)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/defaultTexturePack.js#L5621)

```diff
-   32664: rr => {
+   32861: xx => {
```

#### 250. `bundles/preprod.bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L5624` → after: `L5624`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-82c2363443e70ebc326d8ec65656bfb5eb3779b5c4b77a24965097eb04f4c8f7R5624) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-82c2363443e70ebc326d8ec65656bfb5eb3779b5c4b77a24965097eb04f4c8f7) · [After (L5624)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/defaultTexturePack.js#L5624) · [Before (L5624)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/defaultTexturePack.js#L5624)

```diff
-   32672: rr => {
+   32865: xx => {
```

#### 251. `bundles/preprod.bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L5627` → after: `L5627`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-82c2363443e70ebc326d8ec65656bfb5eb3779b5c4b77a24965097eb04f4c8f7R5627) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-82c2363443e70ebc326d8ec65656bfb5eb3779b5c4b77a24965097eb04f4c8f7) · [After (L5627)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/defaultTexturePack.js#L5627) · [Before (L5627)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/defaultTexturePack.js#L5627)

```diff
-   32677: rr => {
+   32874: xx => {
```

#### 252. `bundles/preprod.bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L5630` → after: `L5630`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-82c2363443e70ebc326d8ec65656bfb5eb3779b5c4b77a24965097eb04f4c8f7R5630) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-82c2363443e70ebc326d8ec65656bfb5eb3779b5c4b77a24965097eb04f4c8f7) · [After (L5630)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/defaultTexturePack.js#L5630) · [Before (L5630)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/defaultTexturePack.js#L5630)

```diff
-   32683: rr => {
+   32877: xx => {
```

#### 253. `bundles/preprod.bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L5633` → after: `L5633`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-82c2363443e70ebc326d8ec65656bfb5eb3779b5c4b77a24965097eb04f4c8f7R5633) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-82c2363443e70ebc326d8ec65656bfb5eb3779b5c4b77a24965097eb04f4c8f7) · [After (L5633)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/defaultTexturePack.js#L5633) · [Before (L5633)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/defaultTexturePack.js#L5633)

```diff
-   32689: rr => {
+   32880: xx => {
```

#### 254. `bundles/preprod.bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L5636` → after: `L5636`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-82c2363443e70ebc326d8ec65656bfb5eb3779b5c4b77a24965097eb04f4c8f7R5636) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-82c2363443e70ebc326d8ec65656bfb5eb3779b5c4b77a24965097eb04f4c8f7) · [After (L5636)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/defaultTexturePack.js#L5636) · [Before (L5636)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/defaultTexturePack.js#L5636)

```diff
-   32696: rr => {
+   32887: xx => {
```

#### 255. `bundles/preprod.bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L5639` → after: `L5639`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-82c2363443e70ebc326d8ec65656bfb5eb3779b5c4b77a24965097eb04f4c8f7R5639) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-82c2363443e70ebc326d8ec65656bfb5eb3779b5c4b77a24965097eb04f4c8f7) · [After (L5639)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/defaultTexturePack.js#L5639) · [Before (L5639)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/defaultTexturePack.js#L5639)

```diff
-   32702: rr => {
+   32895: xx => {
```
