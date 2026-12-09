# Changed — Bundle Modifications Report (Part 012 / 127)

- **Updated at**: `2026-12-10T00:58 JST`
- **Part**: `12 / 127` (**427** changed item(s) on this page)
- **Navigation**: [Index (`changes/changed.md`)](../changed.md) · [← Part 011](part-011.md) · [Part 013 →](part-013.md)

## `bloxd.io` · `bundles/bloxd.io/chunks/js/100.js` (pj3onf.6e808522 → 8wx45.6e265ffb · continued)

- **File**: `bundles/bloxd.io/chunks/js/100.js` (4896 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13)

#### 3582. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L27664` → after: `L28154`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R28154) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L28154)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L28154) · [Before (L27664)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L27664)

```diff
-         this.holderPosition = new Float64Array(3), this.holderRotation = new Float64Array(3), this.LQe = new Float64Array(3), this.fov = .8, this.near = 1 / 32, this.far = 1e4
+         this.holderPosition = new Float64Array(3), this.holderRotation = new Float64Array(3), this.Zpt = new Float64Array(3), this.fov = .8, this.near = 1 / 32, this.far = 1e4
```

#### 3583. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L27667-L27670` → after: `L28157-L28160`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R28157) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L28157-L28160)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L28157-L28160) · [Before (L27667-L27670)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L27667-L27670)

```diff
-     var re = je(41199),
-       oe = je(41238),
-       Ke = je(41087),
-       ie = je(41099);
+     var et = ht(41495),
+       kt = ht(41533),
+       mt = ht(41376),
+       Tt = ht(41388);
```

#### 3584. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L27673` → after: `L28163`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R28163) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L28163)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L28163) · [Before (L27673)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L27673)

```diff
-         this.view = new re.k, this.zQe = new Ye, this.earthSky = null, this.skyCube = null, this.nodes = new ae.h, this.meshes = new Re.n(this.nodes)
+         this.view = new et.i, this.vpt = new Gt, this.earthSky = null, this.skyCube = null, this.nodes = new At.f, this.meshes = new bt.l(this.nodes)
```

#### 3585. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L27680-L27683` → after: `L28170-L28173`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R28170) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L28170-L28173)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L28170-L28173) · [Before (L27680-L27683)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L27680-L27683)

```diff
-           materials: (0, Ke.G)(),
-           textures: (0, ie.N)(),
-           geometries: (0, oe.k)(),
-           batches: (0, ne.f)(),
+           materials: (0, mt.y)(),
+           textures: (0, Tt.I)(),
+           geometries: (0, kt.n)(),
+           batches: (0, Ut.i)(),
```

#### 3586. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L27689` → after: `L28179`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R28179) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L28179)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L28179) · [Before (L27689)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L27689)

```diff
-     var we = je(41245);
+     var rt = ht(41543);
```

#### 3587. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L27696-L27698` → after: `L28186-L28188`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R28186) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L28186-L28188)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L28186-L28188) · [Before (L27696-L27698)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L27696-L27698)

```diff
-       7: ae.c.all,
-       2: ae.c.y,
-       135: ae.c.usePosition
+       7: At.b.all,
+       2: At.b.y,
+       135: At.b.usePosition
```

#### 3588. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L27707` → after: `L28197`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R28197) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L28197)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L28197) · [Before (L27707)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L27707)

```diff
-       ee.position.qoe(Qe, je, le) || ee.position.set(Qe, je, le)
+       tt.position.Jkt(pt, ht, Lt) || tt.position.set(pt, ht, Lt)
```

#### 3589. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L27725` → after: `L28215`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R28215) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L28215)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L28215) · [Before (L27725)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L27725)

```diff
-       le.setListed(Qe.row, je && (0 === (Me.flags[Qe.row] & ae.g.mesh) || Number.isNaN(le.radius[Qe.row]))), le.setFlag(Qe.row, Re.e.visible, je)
+       Lt.setListed(pt.row, ht && (0 === (Rt.flags[pt.row] & At.d.mesh) || Number.isNaN(Lt.radius[pt.row]))), Lt.setFlag(pt.row, bt.c.visible, ht)
```

#### 3590. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L27732-L27733` → after: `L28222-L28223`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R28222) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L28222-L28223)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L28222-L28223) · [Before (L27732-L27733)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L27732-L27733)

```diff
-       } = ee, Me = Qe.row, Re = 0 !== (je.nodes.flags[Me] & ae.g.mesh);
-       je.meshes.setListed(Me, !1, Re), le.nodes[Me] = null, Re && je.meshes.setParts(Me, null), je.nodes.dispose(Me), Qe.metadata && (Qe.metadata[we.K] = void 0)
+       } = tt, Rt = pt.row, bt = 0 !== (ht.nodes.flags[Rt] & At.d.mesh);
+       ht.meshes.setListed(Rt, !1, bt), Lt.nodes[Rt] = null, bt && ht.meshes.setParts(Rt, null), ht.nodes.dispose(Rt), pt.metadata && (pt.metadata[rt.I] = void 0)
```

#### 3591. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L27739-L27742` → after: `L28229-L28232`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R28229) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L28229-L28232)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L28229-L28232) · [Before (L27739-L27742)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L27739-L27742)

```diff
-       aRe: ee => ee.model.view,
-       zQe: ee => ee.model.zQe,
-       lV: Me.h,
-       dRe(ee, Qe) {
+       Tbt: tt => tt.model.view,
+       vpt: tt => tt.model.vpt,
+       gJ: Rt.h,
+       LUt(tt, pt) {
```

#### 3592. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L27750` → after: `L28240`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R28240) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L28240)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L28240) · [Before (L27750)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L27750)

```diff
-           if (null !== Me && void 0 !== Me && Me[we.G] && !Qe.parent) {
+           if (null !== Rt && void 0 !== Rt && Rt[rt.H] && !pt.parent) {
```

#### 3593. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L27754` → after: `L28244`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R28244) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L28244)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L28244) · [Before (L27754)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L27754)

```diff
-             Me[we.K] = ae, je.setRadius(le, ae), je.setFlag(le, Re.e.textPlane | Re.e.alwaysSelect, !0)
+             Rt[rt.I] = At, ht.setRadius(Lt, At), ht.setFlag(Lt, bt.c.textPlane | bt.c.alwaysSelect, !0)
```

#### 3594. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L27759` → after: `L28249`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R28249) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L28249)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L28249) · [Before (L27759)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L27759)

```diff
-       Xje(ee, Qe, je) {
+       ALt(tt, pt, ht) {
```

#### 3595. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L27762` → after: `L28252`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R28252) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L28252)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L28252) · [Before (L27762)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L27762)

```diff
-       wle(ee, Qe) {
+       DLt(tt, pt) {
```

#### 3596. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L27771` → after: `L28261`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R28261) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L28261)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L28261) · [Before (L27771)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L27771)

```diff
-           if (0 !== (le.flags[Re] & ae.g.mesh) && !(0, we.D)(ee)) {
+           if (0 !== (Lt.flags[bt] & At.d.mesh) && !(0, rt.F)(tt)) {
```

#### 3597. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L27779` → after: `L28269`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R28269) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L28269)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L28269) · [Before (L27779)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L27779)

```diff
-   41784: (ee, Qe, je) => {
+   42113: (tt, pt, ht) => {
```

#### 3598. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L27781-L27783` → after: `L28271-L28274`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R28271) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L28271-L28274)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L28271-L28274) · [Before (L27781-L27783)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L27781-L27783)

```diff
-       b: () => Ke,
-       e: () => Ae,
-       h: () => pe,
+       c: () => mt,
+       f: () => Ot,
+       g: () => ot,
+       j: () => Tt,
```

#### 3599. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L27785` → after: `L28276`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R28276) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L28276)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L28276) · [Before (L27785)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L27785)

```diff
-       n: () => me,
+       m: () => et,
```

#### 3600. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L27787-L27788` → after: `L28278`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R28278) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L28278)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L28278) · [Before (L27787-L27788)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L27787-L27788)

```diff
-       s: () => we,
-       u: () => oe
+       t: () => kt
```

#### 3601. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L27790-L27795` → after: `L28280-L28285`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R28280) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L28280-L28285)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L28280-L28285) · [Before (L27790-L27795)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L27790-L27795)

```diff
-     var le = je(41789),
-       Me = je(41798),
-       ae = je(41208),
-       Re = je(41238),
-       ne = je(41780),
-       Ye = je(41346);
+     var Lt = ht(42119),
+       Rt = ht(42123),
+       At = ht(41501),
+       bt = ht(41533),
+       Ut = ht(42104),
+       Gt = ht(41665);
```

#### 3602. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L27798` → after: `L28288`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R28288) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L28288)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L28288) · [Before (L27798)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L27798)

```diff
-       return ee.hf ? pe(ee, Qe, je, Me.d) : (0, Ye.e)().meshFromArrays(Qe, je, ee.yE())
+       return tt.ff ? ot(tt, pt, ht, Rt.e) : (0, Gt.e)().meshFromArrays(pt, ht, tt.bJ())
```

#### 3603. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L27802` → after: `L28292`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R28292) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L28292)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L28292) · [Before (L27802)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L27802)

```diff
-       return ee.hf ? re(ee, Qe, je) : (0, Ye.e)().plainMeshFromArrays(Qe, je, ee.yE(), !0)
+       return tt.ff ? et(tt, pt, ht) : (0, Gt.e)().plainMeshFromArrays(pt, ht, tt.bJ(), !0)
```

#### 3604. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L27807` → after: `L28297`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R28297) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L28297)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L28297) · [Before (L27807)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L27807)

```diff
-         const je = (0, Re.h)(Qe);
+         const ht = (0, bt.k)(pt);
```

#### 3605. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L27813` → after: `L28303`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R28303) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L28303)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L28303) · [Before (L27813)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L27813)

```diff
-       return ee.woe.linesFromArrays(ee, Qe, je)
+       return tt.Fkt.linesFromArrays(tt, pt, ht)
```

#### 3606. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L27817` → after: `L28307`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R28307) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L28307)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L28307) · [Before (L27817)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L27817)

```diff
-       return ee.hf ? new Me.d(ee, Qe, ee.yE().getUniqueId(), null, !1, new Int32Array(0)) : new((0, Ye.e)().Mesh)(Qe, ee.yE())
+       return tt.ff ? new Rt.e(tt, pt, tt.bJ().getUniqueId(), null, !1, new Int32Array(0)) : new((0, Gt.e)().Mesh)(pt, tt.bJ())
```

#### 3607. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L27821` → after: `L28311`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R28311) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L28311)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L28311) · [Before (L27821)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L27821)

```diff
-       return ee.hf ? (0, ae.i)(ee, Qe) : new((0, Ye.e)().TransformNode)(Qe, ee.yE())
+       return tt.ff ? (0, At.k)(tt, pt) : new((0, Gt.e)().TransformNode)(pt, tt.bJ())
```

#### 3608. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L27846` → after: `L28336`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R28336) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L28336)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L28336) · [Before (L27846)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L27846)

```diff
-         indices: null !== (Qe = ee.xRe()) && void 0 !== Qe ? Qe : [],
+         indices: null !== (pt = tt.UUt()) && void 0 !== pt ? pt : [],
```

#### 3609. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L27861` → after: `L28351`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R28351) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L28351)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L28351) · [Before (L27861)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L27861)

```diff
-         Ke = le.some((ee => ee.OE || ee.sideOrientation !== re.sideOrientation));
+         mt = Lt.some((tt => tt.qJ || tt.sideOrientation !== et.sideOrientation));
```

#### 3610. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L27868` → after: `L28358`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R28358) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L28358)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L28358) · [Before (L27868)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L27868)

```diff
-           return (null !== (je = null === (le = ee.material) || void 0 === le ? void 0 : le.uniqueId) && void 0 !== je ? je : -1) - (null !== (Me = null === (ae = Qe.material) || void 0 === ae ? void 0 : ae.uniqueId) && void 0 !== Me ? Me : -1)
+           return (null !== (ht = null === (Lt = tt.material) || void 0 === Lt ? void 0 : Lt.uniqueId) && void 0 !== ht ? ht : -1) - (null !== (Rt = null === (At = pt.material) || void 0 === At ? void 0 : At.uniqueId) && void 0 !== Rt ? Rt : -1)
```

#### 3611. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L27879-L27881` → after: `L28369-L28371`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R28369) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L28369-L28371)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L28369-L28371) · [Before (L27879-L27881)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L27879-L27881)

```diff
-           for (let Qe = 0; Qe < je.tN.length; Qe += 4) {
-             const [ae, Re] = [Me + je.tN[Qe], je.tN[Qe + 1]], ne = Ae.length - 4;
-             ne >= 0 && Ae[ne + 2] === le && Ae[ne] + Ae[ne + 1] === ae ? Ae[ne + 1] += Re : Ae.push(ae, Re, le, 0), ee = Math.max(ee, ae + Re)
+           for (let pt = 0; pt < ht.CK.length; pt += 4) {
+             const [At, bt] = [Rt + ht.CK[pt], ht.CK[pt + 1]], Ut = Ot.length - 4;
+             Ut >= 0 && Ot[Ut + 2] === Lt && Ot[Ut] + Ot[Ut + 1] === At ? Ot[Ut + 1] += bt : Ot.push(At, bt, Lt, 0), tt = Math.max(tt, At + bt)
```

#### 3612. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L27885-L27886` → after: `L28375-L28376`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R28375) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L28375-L28376)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L28375-L28376) · [Before (L27885-L27886)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L27885-L27886)

```diff
-       const we = (0, ne.d)(le.map((ee => [Ne(ee), ee.getWorldMatrix().m]))),
-         fe = `${re.name}_merged`,
+       const rt = (0, Ut.f)(Lt.map((tt => [Kt(tt), tt.getWorldMatrix().m]))),
+         ft = `${et.name}_merged`,
```

#### 3613. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L27888-L27889` → after: `L28378-L28379`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R28378) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L28378-L28379)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L28378-L28379) · [Before (L27888-L27889)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L27888-L27889)

```diff
-         ce = Int32Array.from(Ae, ((ee, Qe) => Qe % 4 === 2 ? 0 : Qe % 4 === 3 ? me : ee)),
-         ve = pe(re.CK, fe, we, Me.d, Qe ? ce : void 0);
+         It = Int32Array.from(Ot, ((tt, pt) => pt % 4 === 2 ? 0 : pt % 4 === 3 ? qt : tt)),
+         Qt = ot(et.Wm, ft, rt, Rt.e, pt ? It : void 0);
```

#### 3614. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L27895` → after: `L28385`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R28385) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L28385)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L28385) · [Before (L27895)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L27895)

```diff
-         const [ee, Qe] = (0, Re.o)(Ae[Me + 1], ((ee, Qe) => we.positions[3 * we.indices[Ae[Me] + ee] + Qe]));
+         const [tt, pt] = (0, bt.p)(Ot[Rt + 1], ((tt, pt) => rt.positions[3 * rt.indices[Ot[Rt] + tt] + pt]));
```

#### 3615. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L27900-L27901` → after: `L28390-L28391`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R28390) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L28390-L28391)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L28390-L28391) · [Before (L27900-L27901)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L27900-L27901)

```diff
-         uniqueId: re.yE().getUniqueId(),
-         ole: ie,
+         uniqueId: et.bJ().getUniqueId(),
+         QLt: Tt,
```

#### 3616. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L27909-L27912` → after: `L28399-L28402`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R28399) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L28399-L28402)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L28399-L28402) · [Before (L27909-L27912)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L27909-L27912)

```diff
-       const ne = (0, Re.h)(je);
-       (0, Re.i)(ne);
-       const Ye = new Me(ee, Qe, ee.yE().getUniqueId(), ne, !0, ae);
-       return (0, le.d)(), Ye
+       const Ut = (0, bt.k)(ht);
+       (0, bt.m)(Ut);
+       const Gt = new Rt(tt, pt, tt.bJ().getUniqueId(), Ut, !0, At);
+       return (0, Lt.e)(), Gt
```

#### 3617. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L27915` → after: `L28405`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R28405) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L28405)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L28405) · [Before (L27915)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L27915)

```diff
-   41069: (ee, Qe, je) => {
+   41342: (tt, pt, ht) => {
```

#### 3618. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L27919` → after: `L28411-L28412`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R28411) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L28411-L28412)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L28411-L28412) · [Before (L27919)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L27919)

```diff
-       G: () => qe,
+       Eb: () => ot,
+       F: () => ut,
```

#### 3619. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L27921-L27924` → after: `L28414-L28418`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R28414) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L28414-L28418)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L28414-L28418) · [Before (L27921-L27924)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L27921-L27924)

```diff
-       J: () => Be,
-       M: () => Le,
-       P: () => ye,
-       T: () => Me,
+       Ib: () => Ct,
+       Jb: () => jt,
+       L: () => lt,
+       N: () => st,
+       R: () => nt,
```

#### 3620. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L27926-L27928` → after: `L28420-L28421`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R28420) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L28420-L28421)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L28420-L28421) · [Before (L27926-L27928)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L27926-L27928)

```diff
-       Z: () => He,
-       _: () => be,
-       ab: () => he,
+       W: () => Wt,
+       X: () => Zt,
```

#### 3621. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L27931` → after: `L28426-L28427`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R28426) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L28426-L28427)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L28426-L28427) · [Before (L27931)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L27931)

```diff
-       e: () => fe,
+       f: () => Mt,
+       fb: () => yt,
```

#### 3622. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L27933-L27935` → after: `L28429-L28430`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R28429) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L28429-L28430)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L28429-L28430) · [Before (L27933-L27935)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L27933-L27935)

```diff
-       gb: () => se,
-       ib: () => de,
-       j: () => me,
+       h: () => Gt,
+       i: () => gt,
```

#### 3623. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L27939-L27941` → after: `L28433-L28434`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R28433) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L28433-L28434)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L28433-L28434) · [Before (L27939-L27941)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L27939-L27941)

```diff
-       l: () => We,
-       lb: () => re,
-       nb: () => Pe,
+       m: () => Ft,
+       n: () => Tt,
```

#### 3624. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L27943-L27945` → after: `L28436-L28437`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R28436) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L28436-L28437)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L28436-L28437) · [Before (L27943-L27945)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L27943-L27945)

```diff
-       pb: () => ze,
-       r: () => ie,
-       rb: () => Ne,
+       ob: () => Qt,
+       p: () => mt,
```

#### 3625. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L27947` → after: `L28439`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R28439) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L28439)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L28439) · [Before (L27947)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L27947)

```diff
-       u: () => Ke,
+       sb: () => et,
```

#### 3626. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L27949-L27950` → after: `L28441`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R28441) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L28441)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L28441) · [Before (L27949-L27950)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L27949-L27950)

```diff
-       vb: () => ge,
-       w: () => oe,
+       v: () => Dt,
```

#### 3627. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L27952-L27953` → after: `L28443`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R28443) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L28443)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L28443) · [Before (L27952-L27953)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L27952-L27953)

```diff
-       y: () => Te,
-       zb: () => te
+       xb: () => Xt
```

#### 3628. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L27965` → after: `L28455`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R28455) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L28455)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L28455) · [Before (L27965)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L27965)

```diff
-       return Me(ee) ? je : Qe
+       return Rt(tt) ? ht : pt
```

#### 3629. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L27981` → after: `L28471`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R28471) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L28471)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L28471) · [Before (L27981)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L27981)

```diff
-       if (!je) throw new Error(`No WGSL name for shader type "${Qe}"`);
+       if (!ht) throw new Error(`No WGSL name for shader type "${pt}"`);
```

#### 3630. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L27987` → after: `L28477`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R28477) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L28477)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L28477) · [Before (L27987)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L27987)

```diff
-       return `${ne(ee,Qe)}(${le.join(", ")})`
+       return `${Ut(tt,pt)}(${Lt.join(", ")})`
```

#### 3631. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L27995` → after: `L28485`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R28485) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L28485)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L28485) · [Before (L27995)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L27995)

```diff
-       return Me(ee) ? `var ${je}: ${ne(ee,Qe)} = ${le};` : `${we(ee,ae)}${Qe} ${je} = ${le};`
+       return Rt(tt) ? `var ${ht}: ${Ut(tt,pt)} = ${Lt};` : `${rt(tt,At)}${pt} ${ht} = ${Lt};`
```

#### 3632. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L27999` → after: `L28489`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R28489) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L28489)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L28489) · [Before (L27999)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L27999)

```diff
-       return Me(ee) ? `var ${je}: ${ne(ee,Qe)};` : `${Qe} ${je};`
+       return Rt(tt) ? `var ${ht}: ${Ut(tt,pt)};` : `${pt} ${ht};`
```

#### 3633. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L28003` → after: `L28493`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R28493) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L28493)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L28493) · [Before (L28003)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L28003)

```diff
-       return Me(ee) ? `const ${je}: ${ne(ee,Qe)} = ${le};` : `const ${Qe} ${je} = ${le};`
+       return Rt(tt) ? `const ${ht}: ${Ut(tt,pt)} = ${Lt};` : `const ${pt} ${ht} = ${Lt};`
```

#### 3634. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L28008` → after: `L28498`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R28498) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L28498)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L28498) · [Before (L28008)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L28008)

```diff
-         return `fn ${je}(${le.map((Qe=>`${Qe.name}: ${ne(ee,Qe.type)}`)).join(", ")}) -> ${ne(ee,Qe)} {${ae}}`
+         return `fn ${ht}(${Lt.map((pt=>`${pt.name}: ${Ut(tt,pt.type)}`)).join(", ")}) -> ${Ut(tt,pt)} {${At}}`
```

#### 3635. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L28010` → after: `L28500`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R28500) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L28500)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L28500) · [Before (L28010)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L28010)

```diff
-       return `${Qe} ${je}(${le.map((ee=>`${ee.type} ${ee.name}`)).join(", ")}) {${ae}}`
+       return `${pt} ${ht}(${Lt.map((tt=>`${tt.type} ${tt.name}`)).join(", ")}) {${At}}`
```

#### 3636. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L28014` → after: `L28504`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R28504) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L28504)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L28504) · [Before (L28014)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L28014)

```diff
-       return !Qe || Me(ee) ? "" : `${Qe} `
+       return !pt || Rt(tt) ? "" : `${pt} `
```

#### 3637. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L28018` → after: `L28508`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R28508) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L28508)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L28508) · [Before (L28018)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L28018)

```diff
-       return Me(ee) ? `attribute ${Qe}: ${ne(ee,je)};` : `attribute ${we(ee,le)}${je} ${Qe};`
+       return Rt(tt) ? `attribute ${pt}: ${Ut(tt,ht)};` : `attribute ${rt(tt,Lt)}${ht} ${pt};`
```

#### 3638. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L28022` → after: `L28512`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R28512) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L28512)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L28512) · [Before (L28022)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L28022)

```diff
-       return Me(ee) ? `varying ${Qe}: ${ne(ee,je)};` : `varying ${we(ee,le)}${je} ${Qe};`
+       return Rt(tt) ? `varying ${pt}: ${Ut(tt,ht)};` : `varying ${rt(tt,Lt)}${ht} ${pt};`
```

#### 3639. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L28026` → after: `L28516`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R28516) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L28516)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L28516) · [Before (L28026)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L28026)

```diff
-       return Me(ee) ? `uniform ${Qe}: ${ne(ee,je)};` : `uniform ${je} ${Qe};`
+       return Rt(tt) ? `uniform ${pt}: ${Ut(tt,ht)};` : `uniform ${ht} ${pt};`
```

#### 3640. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L28034` → after: `L28524`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R28524) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L28524)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L28524) · [Before (L28034)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L28034)

```diff
-       return Me(ee) ? `@vertex\nfn main(input: VertexInputs) -> FragmentInputs {${Qe}}` : `void main() {${Qe}}`
+       return Rt(tt) ? `@vertex\nfn main(input: VertexInputs) -> FragmentInputs {${pt}}` : `void main() {${pt}}`
```

#### 3641. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L28038` → after: `L28528`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R28528) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L28528)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L28528) · [Before (L28038)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L28038)

```diff
-       return Me(ee) ? `@fragment\nfn main(input: FragmentInputs) -> FragmentOutputs {${Qe}}` : `void main() {${Qe}}`
+       return Rt(tt) ? `@fragment\nfn main(input: FragmentInputs) -> FragmentOutputs {${pt}}` : `void main() {${pt}}`
```

#### 3642. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L28043` → after: `L28533`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R28533) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L28533)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L28533) · [Before (L28043)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L28043)

```diff
-         return [`var ${Qe}Sampler: sampler;`, `var ${Qe}: ${"2dArray"===je?"texture_2d_array<f32>":"texture_2d<f32>"};`].join("\n")
+         return [`var ${pt}Sampler: sampler;`, `var ${pt}: ${"2dArray"===ht?"texture_2d_array<f32>":"texture_2d<f32>"};`].join("\n")
```

#### 3643. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L28045` → after: `L28535`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R28535) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L28535)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L28535) · [Before (L28045)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L28045)

```diff
-       return `uniform highp ${"2dArray"===je?"sampler2DArray":"sampler2D"} ${Qe};`
+       return `uniform highp ${"2dArray"===ht?"sampler2DArray":"sampler2D"} ${pt};`
```

#### 3644. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L28049` → after: `L28539`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R28539) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L28539)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L28539) · [Before (L28049)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L28049)

```diff
-       return Me(ee) ? `textureSample(${Qe}, ${Qe}Sampler, ${je})` : `texture2D(${Qe}, ${je})`
+       return Rt(tt) ? `textureSample(${pt}, ${pt}Sampler, ${ht})` : `texture2D(${pt}, ${ht})`
```

#### 3645. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L28054` → after: `L28544`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R28544) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L28544)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L28544) · [Before (L28054)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L28054)

```diff
-         return `${ae?"textureSampleLevel":"textureSample"}(${Qe}, ${Qe}Sampler, ${je}, ${re(ee,`round(${le})`)}${ae?`, ${ae}`:""})`
+         return `${At?"textureSampleLevel":"textureSample"}(${pt}, ${pt}Sampler, ${ht}, ${et(tt,`round(${Lt})`)}${At?`, ${At}`:""})`
```

#### 3646. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L28057` → after: `L28547`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R28547) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L28547)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L28547) · [Before (L28057)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L28057)

```diff
-       return ae ? `textureLod(${Qe}, ${Re}, ${ae})` : `texture(${Qe}, ${Re})`
+       return At ? `textureLod(${pt}, ${bt}, ${At})` : `texture(${pt}, ${bt})`
```

#### 3647. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L28073` → after: `L28563`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R28563) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L28563)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L28563) · [Before (L28073)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L28073)

```diff
-       return Me(ee) ? `vertexInputs.${Qe}` : Qe
+       return Rt(tt) ? `vertexInputs.${pt}` : pt
```

#### 3648. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L28077` → after: `L28567`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R28567) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L28567)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L28567) · [Before (L28077)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L28077)

```diff
-       return Me(ee) ? `vertexOutputs.${Qe}` : Qe
+       return Rt(tt) ? `vertexOutputs.${pt}` : pt
```

#### 3649. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L28081` → after: `L28571`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R28571) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L28571)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L28571) · [Before (L28081)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L28081)

```diff
-       return Me(ee) ? `fragmentInputs.${Qe}` : Qe
+       return Rt(tt) ? `fragmentInputs.${pt}` : pt
```

#### 3650. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L28085` → after: `L28575`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R28575) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L28575)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L28575) · [Before (L28085)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L28085)

```diff
-       return Me(ee) ? `uniforms.${Qe}` : Qe
+       return Rt(tt) ? `uniforms.${pt}` : pt
```

#### 3651. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L28089` → after: `L28579`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R28579) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L28579)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L28579) · [Before (L28089)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L28089)

```diff
-       return Me(ee) ? `frame.${Qe}` : je
+       return Rt(tt) ? `frame.${pt}` : ht
```

#### 3652. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L28109` → after: `L28599`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R28599) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L28599)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L28599) · [Before (L28109)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L28109)

```diff
-       return Me(ee) ? `dpdx(${Qe})` : `dFdx(${Qe})`
+       return Rt(tt) ? `dpdx(${pt})` : `dFdx(${pt})`
```

#### 3653. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L28113` → after: `L28603`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R28603) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L28603)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L28603) · [Before (L28113)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L28113)

```diff
-       return Me(ee) ? `dpdy(${Qe})` : `dFdy(${Qe})`
+       return Rt(tt) ? `dpdy(${pt})` : `dFdy(${pt})`
```

#### 3654. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L28117` → after: `L28607`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R28607) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L28607)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L28607) · [Before (L28117)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L28117)

```diff
-       return Me(ee) ? `inverseSqrt(${Qe})` : `inversesqrt(${Qe})`
+       return Rt(tt) ? `inverseSqrt(${pt})` : `inversesqrt(${pt})`
```

#### 3655. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L28121` → after: `L28611`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R28611) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L28611)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L28611) · [Before (L28121)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L28121)

```diff
-       return Me(ee) ? `select(${le}, ${je}, ${Qe})` : `((${Qe}) ? (${je}) : (${le}))`
+       return Rt(tt) ? `select(${Lt}, ${ht}, ${pt})` : `((${pt}) ? (${ht}) : (${Lt}))`
```

#### 3656. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L28125` → after: `L28615`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R28615) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L28615)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L28615) · [Before (L28125)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L28125)

```diff
-       return Me(ee) ? `((${Qe}) - (${je}) * floor((${Qe}) / (${je})))` : `mod(${Qe}, ${je})`
+       return Rt(tt) ? `((${pt}) - (${ht}) * floor((${pt}) / (${ht})))` : `mod(${pt}, ${ht})`
```

#### 3657. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L28129` → after: `L28619`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R28619) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L28619)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L28619) · [Before (L28129)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L28129)

```diff
-       return Me(ee) ? `${Qe} = vec4f(${je}, ${Qe}.a);` : `${Qe}.rgb = ${je};`
+       return Rt(tt) ? `${pt} = vec4f(${ht}, ${pt}.a);` : `${pt}.rgb = ${ht};`
```

#### 3658. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L28133` → after: `L28623`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R28623) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L28623)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L28623) · [Before (L28133)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L28133)

```diff
-       return Me(ee) ? `${Qe} = vec4f(${Qe}.rgb * (${je}), ${Qe}.a);` : `${Qe}.rgb *= ${je};`
+       return Rt(tt) ? `${pt} = vec4f(${pt}.rgb * (${ht}), ${pt}.a);` : `${pt}.rgb *= ${ht};`
```

#### 3659. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L28137` → after: `L28627`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R28627) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L28627)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L28627) · [Before (L28137)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L28137)

```diff
-       return Me(ee) ? `${Qe} = vec4f(${je}, ${Qe}.w);` : `${Qe}.xyz = ${je};`
+       return Rt(tt) ? `${pt} = vec4f(${ht}, ${pt}.w);` : `${pt}.xyz = ${ht};`
```

#### 3660. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L28140` → after: `L28630`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R28630) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L28630)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L28630) · [Before (L28140)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L28140)

```diff
-   41293: (ee, Qe, je) => {
+   41603: (tt, pt, ht) => {
```

#### 3661. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L28146` → after: `L28636`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R28636) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L28636)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L28636) · [Before (L28146)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L28146)

```diff
-     var le = je(41276);
+     var Lt = ht(41573);
```

#### 3662. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L28151` → after: `L28641`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R28641) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L28641)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L28641) · [Before (L28151)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L28151)

```diff
-       return null !== (Qe = ee.vertexCount) && void 0 !== Qe ? Qe : ee.vertices.byteLength / (0, le.j)(ee.usesAtlas)
+       return null !== (pt = tt.vertexCount) && void 0 !== pt ? pt : tt.vertices.byteLength / (0, Lt.m)(tt.usesAtlas)
```

#### 3663. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L28156` → after: `L28646`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R28646) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L28646)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L28646) · [Before (L28156)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L28156)

```diff
-       return [je, Qe[0], Qe[1], Qe[2]].map((Qe => ee ? (0, le.k)(Qe) : 255))
+       return [ht, pt[0], pt[1], pt[2]].map((pt => tt ? (0, Lt.n)(pt) : 255))
```

#### 3664. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L28159` → after: `L28649`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R28649) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L28649)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L28649) · [Before (L28159)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L28159)

```diff
-   41289: (ee, Qe, je) => {
+   41595: (tt, pt, ht) => {
```

#### 3665. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L28174` → after: `L28664`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R28664) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L28664)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L28664) · [Before (L28174)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L28174)

```diff
-       (null !== (Qe = null === (je = ee.getBuffer()) || void 0 === je ? void 0 : je.capacity) && void 0 !== Qe ? Qe : 0) > 0 && (le.add(ee), 0 === Me ? Re(ee, null) : ae.add(ee))
+       (null !== (pt = null === (ht = tt.getBuffer()) || void 0 === ht ? void 0 : ht.capacity) && void 0 !== pt ? pt : 0) > 0 && (Lt.add(tt), 0 === Rt ? bt(tt, null) : At.add(tt))
```

#### 3666. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L28183` → after: `L28673`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R28673) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L28673)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L28673) · [Before (L28183)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L28183)

```diff
-             for (const Me of Object.values(null !== (je = null === ee || void 0 === ee ? void 0 : ee.getVertexBuffers()) && void 0 !== je ? je : {})) {
+             for (const Rt of Object.values(null !== (ht = null === tt || void 0 === tt ? void 0 : tt.getVertexBuffers()) && void 0 !== ht ? ht : {})) {
```

#### 3667. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L28208` → after: `L28698`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R28698) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L28698)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L28698) · [Before (L28208)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L28208)

```diff
-   41299: (ee, Qe, je) => {
+   41607: (tt, pt, ht) => {
```

#### 3668. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L28211-L28212` → after: `L28701-L28704`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R28701) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L28701-L28704)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L28701-L28704) · [Before (L28211-L28212)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L28211-L28212)

```diff
-       f: () => ae,
-       h: () => Ye,
+       d: () => At,
+       g: () => Gt,
+       i: () => Lt,
+       j: () => Ut,
```

#### 3669. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L28214-L28216` → after: `L28706`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R28706) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L28706)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L28706) · [Before (L28214-L28216)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L28214-L28216)

```diff
-       o: () => ne,
-       r: () => Me,
-       u: () => re
+       o: () => et
```

#### 3670. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L28235` → after: `L28725`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R28725) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L28725)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L28725) · [Before (L28235)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L28235)

```diff
-   41354: (ee, Qe, je) => {
+   41680: (tt, pt, ht) => {
```

#### 3671. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L28237` → after: `L28727`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R28727) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L28727)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L28727) · [Before (L28237)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L28237)

```diff
-       c: () => ne,
+       d: () => Ut,
```

#### 3672. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L28243` → after: `L28733`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R28733) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L28733)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L28733) · [Before (L28243)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L28243)

```diff
-       for (const Me of null !== (Qe = ee._drawWrappers) && void 0 !== Qe ? Qe : []) {
+       for (const Rt of null !== (pt = tt._drawWrappers) && void 0 !== pt ? pt : []) {
```

#### 3673. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L28250` → after: `L28740`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R28740) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L28740)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L28740) · [Before (L28250)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L28250)

```diff
-       for (const je of null !== (Qe = ee.fT) && void 0 !== Qe ? Qe : []) {
+       for (const ht of null !== (pt = tt.FX) && void 0 !== pt ? pt : []) {
```

#### 3674. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L28252` → after: `L28742`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R28742) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L28742)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L28742) · [Before (L28252)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L28252)

```diff
-         const ee = je.Mf();
+         const tt = ht.Jr();
```

#### 3675. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L28267` → after: `L28757`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R28757) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L28757)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L28757) · [Before (L28267)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L28267)

```diff
-           if (Qe.mq()) {
+           if (pt.mF()) {
```

#### 3676. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L28282` → after: `L28772`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R28772) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L28772)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L28772) · [Before (L28282)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L28282)

```diff
-   41687: (ee, Qe, je) => {
+   42013: (tt, pt, ht) => {
```

#### 3677. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L28284-L28286` → after: `L28774-L28776`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R28774) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L28774-L28776)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L28774-L28776) · [Before (L28284-L28286)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L28284-L28286)

```diff
-       e: () => Ae,
-       g: () => Se,
-       k: () => ve,
+       d: () => Ot,
+       f: () => Yt,
+       j: () => Qt,
```

#### 3678. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L28288` → after: `L28778`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R28778) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L28778)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L28778) · [Before (L28288)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L28288)

```diff
-       q: () => pe
+       p: () => ot
```

#### 3679. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L28290-L28299` → after: `L28780-L28789`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R28780) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L28780-L28789)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L28780-L28789) · [Before (L28290-L28299)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L28290-L28299)

```diff
-     var le = je(41692),
-       Me = je(41696),
-       ae = je(41699),
-       Re = je(41708),
-       ne = je(41193),
-       Ye = je(41087),
-       re = je(41099),
-       oe = je(41336),
-       Ke = je(41717),
-       ie = je(41113);
+     var Lt = ht(42021),
+       Rt = ht(42024),
+       At = ht(42029),
+       bt = ht(42033),
+       Ut = ht(41487),
+       Gt = ht(41376),
+       et = ht(41388),
+       kt = ht(41650),
+       mt = ht(42038),
+       Tt = ht(41398);
```

#### 3680. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L28302` → after: `L28792`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R28792) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L28792)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L28792) · [Before (L28302)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L28302)

```diff
-         this.xi = ee, this._defaultMat = void 0, this.allMaterials = void 0, this._blockMatIDtoTerrainID = void 0, this._idCounter = void 0, this._terrainIDtoMatObject = void 0, this._texURLtoTerrainID = void 0, this._renderMatToTerrainID = void 0, this._defaultMat = he(ee, "base … [truncated]
+         this.FT = tt, this._defaultMat = void 0, this.allMaterials = void 0, this._blockMatIDtoTerrainID = void 0, this._idCounter = void 0, this._terrainIDtoMatObject = void 0, this._texURLtoTerrainID = void 0, this._renderMatToTerrainID = void 0, this._defaultMat = Bt(tt, "base … [truncated]
```

#### 3681. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L28304` → after: `L28794`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R28794) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L28794)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L28794) · [Before (L28304)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L28304)

```diff
-       Rje(ee) {
+       Kht(tt) {
```

#### 3682. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L28306-L28307` → after: `L28796-L28797`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R28796) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L28796-L28797)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L28796-L28797) · [Before (L28306-L28307)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L28306-L28307)

```diff
-         const Qe = this.xi.SK.Wf(ee);
-         "atlasLayer" === me(Qe) && (0, ne.y)(this.xi.CK).add(Qe.ZQe);
+         const pt = this.FT.qm.sf(tt);
+         "atlasLayer" === qt(pt) && (0, Ut.w)(this.FT.Wm).add(pt.Ght);
```

#### 3683. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L28309-L28312` → after: `L28799-L28802`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R28799) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L28799-L28802)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L28799-L28802) · [Before (L28309-L28312)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L28309-L28312)

```diff
-           var je = ee.xi.SK.Wf(Qe);
-           if (je.Cf) {
-             var le = je.Cf;
-             return ee._renderMatToTerrainID.has(le) || ((0, ie.e)(le), ee._renderMatToTerrainID.set(le, ee._idCounter++), ce.add(le)), ee._renderMatToTerrainID.get(le)
+           var ht = tt.FT.qm.sf(pt);
+           if (ht.df) {
+             var Lt = ht.df;
+             return tt._renderMatToTerrainID.has(Lt) || ((0, Tt.f)(Lt), tt._renderMatToTerrainID.set(Lt, tt._idCounter++), It.add(Lt)), tt._renderMatToTerrainID.get(Lt)
```

#### 3684. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L28314-L28316` → after: `L28804-L28806`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R28804) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L28804-L28806)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L28804-L28806) · [Before (L28314-L28316)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L28314-L28316)

```diff
-           if (je.XQe.length) {
-             var Me = je.XQe[0];
-             return (Me = (0, oe.h)(ee.xi, je, Me)) in ee._texURLtoTerrainID || (ee._texURLtoTerrainID[Me] = ee._idCounter++), ee._texURLtoTerrainID[Me]
+           if (ht.Lht.length) {
+             var Rt = ht.Lht[0];
+             return (Rt = (0, kt.f)(tt.FT, ht, Rt)) in tt._texURLtoTerrainID || (tt._texURLtoTerrainID[Rt] = tt._idCounter++), tt._texURLtoTerrainID[Rt]
```

#### 3685. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L28323` → after: `L28813`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R28813) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L28813)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L28813) · [Before (L28323)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L28323)

```diff
-               xi: je
+               FT: ht
```

#### 3686. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L28325-L28327` → after: `L28815-L28817`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R28815) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L28815-L28817)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L28815-L28817) · [Before (L28325-L28327)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L28325-L28327)

```diff
-             var ae = je.SK.Wf(Qe);
-             if (ae.Cf) return ae.Cf;
-             if (0 === ae.XQe.length) {
+             var At = ht.qm.sf(pt);
+             if (At.df) return At.df;
+             if (0 === At.Lht.length) {
```

#### 3687. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L28330` → after: `L28820`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R28820) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L28820)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L28820) · [Before (L28330)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L28330)

```diff
-                 (0, Ye.nb)(ee, {
+                 (0, Gt.fb)(tt, {
```

#### 3688. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L28337-L28344` → after: `L28827-L28834`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R28827) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L28827-L28834)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L28827-L28834) · [Before (L28337-L28344)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L28337-L28344)

```diff
-               const Qe = ae.XQe,
-                 Re = ae.ZQe >= 0,
-                 ne = Re && (0, oe.j)(je, ae),
-                 re = !!ae.EQe,
-                 ie = !ne && !re && (ae.xQe || Re && Qe.some((ee => je.SK.ije(ee)))),
-                 Ae = Qe.map((ee => Se(ee, je.CK.KN, ie))),
-                 we = ne ? Ye.o.opaque : ie ? Ye.o.alphaTest : null;
-               (0, Ye.nb)(ee, {
+               const pt = At.Lht,
+                 bt = At.Ght >= 0,
+                 Ut = bt && (0, kt.g)(ht, At),
+                 et = !!At.Aht,
+                 Tt = !Ut && !et && (At.Rht || bt && pt.some((tt => ht.qm.Yht(tt)))),
+                 Ot = pt.map((tt => Yt(tt, ht.Wm.bK, Tt))),
+                 rt = Ut ? Gt.l.opaque : Tt ? Gt.l.alphaTest : null;
+               (0, Gt.fb)(tt, {
```

#### 3689. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L28353` → after: `L28843`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R28843) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L28843)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L28843) · [Before (L28353)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L28353)

```diff
-                 LN: fe
+                 XK: ft
```

#### 3690. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L28359-L28360` → after: `L28849-L28850`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R28849) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L28849-L28850)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L28849-L28850) · [Before (L28359-L28360)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L28359-L28360)

```diff
-                   pixels: null !== (Ne = ae.DQe) && void 0 !== Ne ? Ne : null,
-                   layerWidth: null !== (Pe = ae.eje) && void 0 !== Pe ? Pe : null
+                   pixels: null !== (Kt = At.eht) && void 0 !== Kt ? Kt : null,
+                   layerWidth: null !== (it = At.kht) && void 0 !== it ? it : null
```

#### 3691. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L28362-L28363` → after: `L28852-L28853`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R28852) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L28852-L28853)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L28852-L28853) · [Before (L28362-L28363)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L28362-L28363)

```diff
-                 (0, Ye.p)(ee, Me.g, (0, Ke.i)(le, Ae, fe, je.CK.zf(), !0))
-               } else fe && (0, Ye.p)(ee, le.b, (0, le.f)(fe[0] + 1, fe[2]))
+                 (0, Gt.m)(tt, Rt.e, (0, mt.i)(Lt, Ot, ft, ht.Wm.Df(), !0))
+               } else ft && (0, Gt.m)(tt, Lt.b, (0, Lt.h)(ft[0] + 1, ft[2]))
```

#### 3692. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L28366` → after: `L28856`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R28856) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L28856)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L28856) · [Before (L28366)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L28366)

```diff
-               return we(ee) || !ee.Cf && ee.XQe.length > 0 && !!ee.EQe && !!ee.VQe
+               return rt(tt) || !tt.df && tt.Lht.length > 0 && !!tt.Aht && !!tt.bht
```

#### 3693. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L28379` → after: `L28869`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R28869) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L28869)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L28869) · [Before (L28379)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L28379)

```diff
-         return (0, Ye.fb)(this._terrainIDtoMatObject[ee])
+         return (0, Gt.$)(this._terrainIDtoMatObject[tt])
```

#### 3694. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L28382-L28384` → after: `L28872-L28874`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R28872) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L28872-L28874)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L28872-L28874) · [Before (L28382-L28384)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L28382-L28384)

```diff
-         const Qe = (0, Ye.fb)(ee).diffuseTexture;
-         Qe.mirror && (Qe.mirror.hasAlpha = !0), Qe.hasAlpha = !0, (0, ie.S)(ee, {
-           transparencyMode: Ye.o.alphaTest,
+         const pt = (0, Gt.$)(tt).diffuseTexture;
+         pt.mirror && (pt.mirror.hasAlpha = !0), pt.hasAlpha = !0, (0, Tt.W)(tt, {
+           transparencyMode: Gt.l.alphaTest,
```

#### 3695. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L28391` → after: `L28881`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R28881) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L28881)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L28881) · [Before (L28391)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L28391)

```diff
-       return !ee.Cf && 0 === ee.XQe.length && ee.alpha > 0 && ee.alpha < 1
+       return !tt.df && 0 === tt.Lht.length && tt.alpha > 0 && tt.alpha < 1
```

#### 3696. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L28401` → after: `L28891`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R28891) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L28891)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L28891) · [Before (L28401)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L28401)

```diff
-       return ee.uQe ? ee.ZQe >= 0 ? "atlasLayer" : "ownMaterial" : null
+       return tt.Uht ? tt.Ght >= 0 ? "atlasLayer" : "ownMaterial" : null
```

#### 3697. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L28414` → after: `L28904`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R28904) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L28904)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L28904) · [Before (L28414)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L28414)

```diff
-       return (0, re.v)(Qe, {
+       return (0, et.r)(pt, {
```

#### 3698. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L28418` → after: `L28908`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R28908) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L28908)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L28908) · [Before (L28418)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L28418)

```diff
-         samplingMode: re.h.nearestNearestMipLinear,
+         samplingMode: et.g.nearestNearestMipLinear,
```

#### 3699. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L28428-L28430` → after: `L28918-L28920`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R28918) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L28918-L28920)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L28918-L28920) · [Before (L28428-L28430)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L28428-L28430)

```diff
-         CK: Me
-       } = ee, ne = (0, Ye.s)(Qe, Me.KN);
-       (0, Ye.nb)(ne, ie.d), null === je || void 0 === je || je(ne);
+         Wm: Rt
+       } = tt, Ut = (0, Gt.q)(pt, Rt.bK);
+       (0, Gt.fb)(Ut, Tt.b), null === ht || void 0 === ht || ht(Ut);
```

#### 3700. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L28432` → after: `L28922`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R28922) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L28922)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L28922) · [Before (L28432)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L28432)

```diff
-       return le && Pe.add(re), (0, Ye.p)(ne, Re.g, (0, Re.j)(Me, re, le)), (0, ae.f)(ne, (0, oe.d)(ee)), (0, ie.m)(re), re
+       return Lt && it.add(et), (0, Gt.m)(Ut, bt.i, (0, bt.l)(Rt, et, Lt)), (0, At.c)(Ut, (0, kt.d)(tt)), (0, Tt.l)(et), et
```

#### 3701. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L28435` → after: `L28925`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R28925) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L28925)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L28925) · [Before (L28435)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L28435)

```diff
-   41267: (ee, Qe, je) => {
+   41568: (tt, pt, ht) => {
```

#### 3702. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L28438` → after: `L28928`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R28928) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L28928)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L28928) · [Before (L28438)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L28438)

```diff
-       d: () => Ye
+       f: () => Gt
```

#### 3703. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L28440-L28444` → after: `L28930-L28934`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R28930) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L28930-L28934)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L28930-L28934) · [Before (L28440-L28444)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L28440-L28444)

```diff
-     var le = je(5091),
-       Me = je(41276),
-       ae = je(41285),
-       Re = je(41287),
-       ne = je(41289);
+     var Lt = ht(5308),
+       Rt = ht(41573),
+       At = ht(41577),
+       bt = ht(41586),
+       Ut = ht(41595);
```

#### 3704. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L28452` → after: `L28942`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R28942) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L28942)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L28942) · [Before (L28452)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L28452)

```diff
-       const le = ee.Dw(),
+       const Lt = tt.Vr(),
```

#### 3705. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L28460` → after: `L28950`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R28950) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L28950)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L28950) · [Before (L28460)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L28460)

```diff
-             Me = (0, ae.f)(new Uint32Array(6 * le), le),
+             Rt = (0, At.d)(new Uint32Array(6 * Lt), Lt),
```

#### 3706. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L28465` → after: `L28955`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R28955) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L28955)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L28955) · [Before (L28465)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L28465)

```diff
-           return je ? ee._releaseBuffer(je.buffer) : ee.Zw.addOnce((() => {
+           return ht ? tt._releaseBuffer(ht.buffer) : tt.Hr.addOnce((() => {
```

#### 3707. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L28492` → after: `L28982`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R28982) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L28982)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L28982) · [Before (L28492)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L28492)

```diff
-         this.terrainMatManager = ee, this.babylon = Qe, this.tK = je, this.releasesCpuCopies = le
+         this.terrainMatManager = tt, this.babylon = pt, this.Bm = ht, this.releasesCpuCopies = Lt
```

#### 3708. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L28504` → after: `L28994`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R28994) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L28994)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L28994) · [Before (L28504)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L28504)

```diff
-           Qf: Qe
+           ar: pt
```

#### 3709. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L28506` → after: `L28996`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R28996) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L28996)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L28996) · [Before (L28506)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L28506)

```diff
-           tK: je
+           Bm: ht
```

#### 3710. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L28515` → after: `L29005`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R29005) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L29005)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L29005) · [Before (L28515)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L28515)

```diff
-           jf: oe,
+           Er: kt,
```

#### 3711. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L28519-L28520` → after: `L29009-L29010`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R29009) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L29009-L29010)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L29009-L29010) · [Before (L28519-L28520)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L28519-L28520)

```diff
-         ee.lf || console.warn(`assignMeshData: chunk mesh "${ee.name}" missing doNotSyncBoundingInfo`), ee.name = `chunk_${oe}_${Ke}`;
-         const Ae = (0, Me.j)(ne),
+         tt.Sr || console.warn(`assignMeshData: chunk mesh "${tt.name}" missing doNotSyncBoundingInfo`), tt.name = `chunk_${kt}_${mt}`;
+         const Ot = (0, Rt.m)(Ut),
```

#### 3712. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L28522-L28523` → after: `L29012-L29013`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R29012) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L29012-L29013)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L29012-L29013) · [Before (L28522-L28523)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L28522-L28523)

```diff
-           fe = Qe.Ww ? (0, Re.d)(Qe.Ww) : we > 0 ? function(ee) {
-             return (!re || re.length < ee) && (re = new Float32Array(ee).fill(le.i)), re.subarray(0, ee)
+           ft = pt.jr ? (0, bt.e)(pt.jr) : rt > 0 ? function(tt) {
+             return (!et || et.length < tt) && (et = new Float32Array(tt).fill(Lt.f)), et.subarray(0, tt)
```

#### 3713. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L28527` → after: `L29017`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R29017) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L29017)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L29017) · [Before (L28527)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L28527)

```diff
-         ee.material = null !== Ne && void 0 !== Ne ? Ne : this.terrainMatManager.Mf(Ke)
+         tt.material = null !== Kt && void 0 !== Kt ? Kt : this.terrainMatManager.Jr(mt)
```

#### 3714. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L28538` → after: `L29028`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R29028) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L29028)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L29028) · [Before (L28538)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L28538)

```diff
-             return le ? le.getWrapperBuffer() === Ye : !je
+             return Lt ? Lt.getWrapperBuffer() === Gt : !ht
```

#### 3715. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L28550` → after: `L29040`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R29040) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L29040)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L29040) · [Before (L28550)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L28550)

```diff
-           AK: Ye,
+           Um: Gt,
```

#### 3716. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L28552` → after: `L29042`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R29042) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L29042)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L29042) · [Before (L28552)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L28552)

```diff
-         } = this.babylon, Ke = ee.Dw(), ie = function(ee) {
+         } = this.babylon, mt = tt.Vr(), Tt = function(tt) {
```

#### 3717. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L28564` → after: `L29054`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R29054) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L29054)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L29054) · [Before (L28564)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L28564)

```diff
-           Qa: Pe,
+           Mh: it,
```

#### 3718. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L28569` → after: `L29059`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R29059) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L29059)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L29059) · [Before (L28569)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L28569)

```diff
-         } = Me.h;
+         } = Rt.i;
```

#### 3719. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L28574` → after: `L29064`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R29064) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L29064)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L29064) · [Before (L28574)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L28574)

```diff
-         Se.useBoundingInfoFromGeometry || (Se.useBoundingInfoFromGeometry = !0, Se._boundingInfo = this.newChunkBoundingInfo()), ee.setVerticesBuffer(fe("position", Pe, 3, re.FLOAT, !1), !0, le), Ae(ee, le, Re.length), ee.af(), ne && ee.setVerticesData("aPackedLightLevels", Ne(ne … [truncated]
+         Yt.useBoundingInfoFromGeometry || (Yt.useBoundingInfoFromGeometry = !0, Yt._boundingInfo = this.newChunkBoundingInfo()), tt.setVerticesBuffer(ft("position", it, 3, et.FLOAT, !1), !0, Lt), Ot(tt, Lt, bt.length), tt.tf(), Ut && tt.setVerticesData("aPackedLightLevels", Kt(Ut … [truncated]
```

#### 3720. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L28578` → after: `L29068`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R29068) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L29068)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L29068) · [Before (L28578)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L28578)

```diff
-   41259: (ee, Qe, je) => {
+   41555: (tt, pt, ht) => {
```

#### 3721. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L28581-L28583` → after: `L29072-L29073`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R29072) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L29072-L29073)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L29072-L29073) · [Before (L28581-L28583)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L28581-L28583)

```diff
-       g: () => Le,
-       h: () => Te,
-       l: () => ze
+       f: () => dt,
+       j: () => Xt
```

#### 3722. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L28587` → after: `L29077`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R29077) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L29077)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L29077) · [Before (L28587)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L28587)

```diff
-         this.wA = new Float64Array(54), this.useSeed = !1, this.seed = null
+         this.bO = new Float64Array(54), this.useSeed = !1, this.seed = null
```

#### 3723. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L28599` → after: `L29089`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R29089) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L29089)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L29089) · [Before (L28599)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L28599)

```diff
-         wA: ee.wA,
+         bO: tt.bO,
```

#### 3724. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L28606` → after: `L29096`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R29096) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L29096)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L29096) · [Before (L28606)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L28606)

```diff
-         this.enabled = !0, this.fK = new WeakMap, this.inFlight = new WeakMap
+         this.enabled = !0, this.km = new WeakMap, this.inFlight = new WeakMap
```

#### 3725. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L28609-L28612` → after: `L29099-L29102`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R29099) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L29099-L29102)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L29099-L29102) · [Before (L28609-L28612)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L28609-L28612)

```diff
-         const le = this.fK.get(ee);
-         return !!le && (le.Ww !== Qe ? (this.fK.delete(ee), !1) : this.enabled && function(ee, Qe) {
-           const je = ee.wA,
-             le = Qe.wA;
+         const Lt = this.km.get(tt);
+         return !!Lt && (Lt.jr !== pt ? (this.km.delete(tt), !1) : this.enabled && function(tt, pt) {
+           const ht = tt.bO,
+             Lt = pt.bO;
```

#### 3726. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L28625-L28626` → after: `L29115-L29116`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R29115) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L29115-L29116)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L29115-L29116) · [Before (L28625-L28626)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L28625-L28626)

```diff
-         const je = this.fK.get(ee);
-         if (je && je.Ww === Qe) return je.inputs.seed
+         const ht = this.km.get(tt);
+         if (ht && ht.jr === pt) return ht.inputs.seed
```

#### 3727. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L28637` → after: `L29127`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R29127) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L29127)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L29127) · [Before (L28637)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L28637)

```diff
-           if (this.inFlight.delete(ee), "clientBfs" === je) return void this.fK.set(ee, {
+           if (this.inFlight.delete(tt), "clientBfs" === ht) return void this.km.set(tt, {
```

#### 3728. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L28639` → after: `L29129`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R29129) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L29129)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L29129) · [Before (L28639)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L28639)

```diff
-             Ww: le
+             jr: Lt
```

#### 3729. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L28641-L28642` → after: `L29131-L29132`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R29131) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L29131-L29132)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L29131-L29132) · [Before (L28641-L28642)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L28641-L28642)

```diff
-           const Qe = this.fK.get(ee);
-           if ("reused" === je && Qe) return void this.fK.set(ee, {
+           const pt = this.km.get(tt);
+           if ("reused" === ht && pt) return void this.km.set(tt, {
```

#### 3730. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L28644` → after: `L29134`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R29134) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L29134)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L29134) · [Before (L28644)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L28644)

```diff
-             Ww: le
+             jr: Lt
```

#### 3731. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L28647` → after: `L29137`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R29137) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L29137)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L29137) · [Before (L28647)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L28647)

```diff
-         this.fK.delete(ee)
+         this.km.delete(tt)
```

#### 3732. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L28650-L28652` → after: `L29140-L29142`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R29140) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L29140-L29142)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L29140-L29142) · [Before (L28650-L28652)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L28650-L28652)

```diff
-     var Re = je(5088),
-       ne = je(5091),
-       Ye = je(41262);
+     var bt = ht(5304),
+       Ut = ht(5308),
+       Gt = ht(41560);
```

#### 3733. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L28665-L28667` → after: `L29155-L29157`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R29155) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L29155-L29157)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L29155-L29157) · [Before (L28665-L28667)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L28665-L28667)

```diff
-     var oe = je(41267),
-       Ke = je(41287),
-       ie = je(41293);
+     var kt = ht(41568),
+       mt = ht(41586),
+       Tt = ht(41603);
```

#### 3734. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L28671` → after: `L29161`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R29161) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L29161)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L29161) · [Before (L28671)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L28671)

```diff
-         this.material = null, this.visibility = 1, this.vertexCount = 0, this.metadata = {}, this.fT = Ae, this.sw = !1
+         this.material = null, this.visibility = 1, this.vertexCount = 0, this.metadata = {}, this.FX = Ot, this.Wr = !1
```

#### 3735. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L28674` → after: `L29164`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R29164) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L29164)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L29164) · [Before (L28674)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L28674)

```diff
-         return this.sw
+         return this.Wr
```

#### 3736. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L28677` → after: `L29167`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R29167) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L29167)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L29167) · [Before (L28677)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L28677)

```diff
-         this.sw = !0
+         this.Wr = !0
```

#### 3737. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L28680-L28681` → after: `L29170-L29171`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R29170) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L29170-L29171)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L29170-L29171) · [Before (L28680-L28681)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L28680-L28681)

```diff
-     var fe = je(41299),
-       Ne = je(41303);
+     var ft = ht(41607),
+       Kt = ht(41615);
```

#### 3738. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L28755-L28758` → after: `L29245-L29248`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R29245) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L29245-L29248)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L29245-L29248) · [Before (L28755-L28758)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L28755-L28758)

```diff
-     var me = je(41313),
-       pe = je(41322);
-     var ce = je(41327),
-       ve = je(41336);
+     var qt = ht(41628),
+       ot = ht(41635);
+     var It = ht(41644),
+       Qt = ht(41650);
```

#### 3739. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L28779` → after: `L29269`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R29269) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L29269)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L29269) · [Before (L28779)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L28779)

```diff
-           const Ke = Ye.mf;
+           const mt = Gt.kf;
```

#### 3740. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L28915` → after: `L29405`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R29405) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L29405)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L29405) · [Before (L28915)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L28915)

```diff
-         return null !== (ee = null === (Qe = this.busynessTracker) || void 0 === Qe ? void 0 : Qe.totalInFlightCount) && void 0 !== ee ? ee : 0
+         return null !== (tt = null === (pt = this.busynessTracker) || void 0 === pt ? void 0 : pt.totalInFlightCount) && void 0 !== tt ? tt : 0
```

#### 3741. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L28931` → after: `L29421`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R29421) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L29421)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L29421) · [Before (L28931)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L28931)

```diff
-         this.xi = ee, this.terrainMatManager = Qe, this.babylon = je, this.opts = le, this.allTerrainMaterials = void 0, this._defaultMaterial = void 0, this.meshBuilder = void 0, this.workers = [], this.busynessTracker = null, this.workersStopped = !1, this.workerScanStartIndex  … [truncated]
+         this.FT = tt, this.terrainMatManager = pt, this.babylon = ht, this.opts = Lt, this.allTerrainMaterials = void 0, this._defaultMaterial = void 0, this.meshBuilder = void 0, this.workers = [], this.busynessTracker = null, this.workersStopped = !1, this.workerScanStartIndex  … [truncated]
```

#### 3742. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L28934` → after: `L29424`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R29424) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L29424)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L29424) · [Before (L28934)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L28934)

```diff
-             return !(null === (Qe = this.currentChunkOf(ee)) || void 0 === Qe || !Qe.pf)
+             return !(null === (pt = this.currentChunkOf(tt)) || void 0 === pt || !pt.mf)
```

#### 3743. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L28947` → after: `L29437`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R29437) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L29437)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L29437) · [Before (L28947)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L28947)

```diff
-           jf: null,
+           Er: null,
```

#### 3744. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L28949-L28952` → after: `L29439-L29442`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R29439) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L29439-L29442)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L29439-L29442) · [Before (L28949-L28952)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L28949-L28952)

```diff
-           yw: !1,
-           qw: !1,
-           rw: null,
-           bw: null
+           Xr: !1,
+           Mr: !1,
+           tr: null,
+           ur: null
```

#### 3745. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L28956-L28958` → after: `L29446-L29448`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R29446) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L29446-L29448)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L29446-L29448) · [Before (L28956-L28958)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L28956-L28958)

```diff
-           return (null === (Qe = je) || void 0 === Qe ? void 0 : Qe.version) !== ee.mf && (je = {
-             version: ee.mf,
-             runs: this.xi.dK.Sf.encode(ee.wA)
+           return (null === (pt = ht) || void 0 === pt ? void 0 : pt.version) !== tt.kf && (ht = {
+             version: tt.kf,
+             runs: this.FT.Zm.rf.encode(tt.bO)
```

#### 3746. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L28960` → after: `L29450`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R29450) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L29450)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L29450) · [Before (L28960)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L28960)

```diff
-         }, this.allTerrainMaterials = Qe.allMaterials, this._defaultMaterial = Qe._defaultMat, this.tK = null !== (Me = le.tK) && void 0 !== Me ? Me : 32
+         }, this.allTerrainMaterials = pt.allMaterials, this._defaultMaterial = pt._defaultMat, this.Bm = null !== (Rt = Lt.Bm) && void 0 !== Rt ? Rt : 32
```

#### 3747. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L28966-L28974` → after: `L29456-L29464`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R29456) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L29456-L29464)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L29456-L29464) · [Before (L28966-L28974)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L28966-L28974)

```diff
-           SK: Me,
-           CK: ae
-         } = this.xi;
-         this.chunkStandIns = !(null === (ee = ae.hf) || void 0 === ee || !ee.terrain);
-         const Re = Me.XA,
-           ne = ae.Gf,
-           Ye = ae.Vw === ae.Ew[0],
-           re = Me.Ff,
-           Ke = Me.gf,
+           qm: Rt,
+           Wm: At
+         } = this.FT;
+         this.chunkStandIns = !(null === (tt = At.ff) || void 0 === tt || !tt.terrain);
+         const bt = Rt.FO,
+           Ut = At.Kf,
+           Gt = At.Nr === At.yr[0],
+           et = Rt.qf,
+           mt = Rt.Qf,
```

#### 3748. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L28976-L28978` → after: `L29466-L29468`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R29466) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L29466-L29468)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L29466-L29468) · [Before (L28976-L28978)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L28976-L28978)

```diff
-           Ae = ae.Ew,
-           we = ae.Vw,
-           Ne = Me.tf,
+           Ot = At.yr,
+           rt = At.Nr,
+           Kt = Rt.Yf,
```

#### 3749. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L28980` → after: `L29470`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R29470) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L29470)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L29470) · [Before (L28980)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L28980)

```diff
-           me = this.xi.Uw ? function(ee, Qe) {
+           qt = this.FT.Dr ? function(tt, pt) {
```

#### 3750. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L28989-L28991` → after: `L29479-L29481`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R29479) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L29479-L29481)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L29479-L29481) · [Before (L28989-L28991)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L28989-L28991)

```diff
-           }(Ke, Me.Kf) : null,
-           ce = (ae.hf ? !(null === (Qe = ae.hf.terrain) || void 0 === Qe || !Qe.faceGroups) : ae.zf()) ? this.listFaceGroupTerrainIds(ie) : [],
-           ve = ae.hf ? fe.r : fe.c;
+           }(mt, Rt.Rf) : null,
+           It = (At.ff ? !(null === (pt = At.ff.terrain) || void 0 === pt || !pt.faceGroups) : At.Df()) ? this.listFaceGroupTerrainIds(Tt) : [],
+           Qt = At.ff ? ft.l : ft.c;
```

#### 3751. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L28993-L28995` → after: `L29483-L29485`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R29483) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L29483-L29485)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L29483-L29485) · [Before (L28993-L28995)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L28993-L28995)

```diff
-         (ae.hf ? !(null === (je = ae.hf.terrain) || void 0 === je || !je.visibilityGraph) : ae.zf()) && (Se = this.listVisOccluders(re, Ke, ie), this.visibility = new pe.d(Se, re, ((ee, Qe, je, le) => this.settledAirStamp(ee, Qe, je, le)), this.visAirSource()), this.visibility.bu … [truncated]
-         const he = ae.hf ? null : ae.engine,
-           Ge = !!he && (null !== (le = he.Lf) && void 0 !== le ? le : 0) >= 2;
+         (At.ff ? !(null === (ht = At.ff.terrain) || void 0 === ht || !ht.visibilityGraph) : At.Df()) && (Yt = this.listVisOccluders(et, mt, Tt), this.visibility = new ot.e(Yt, et, ((tt, pt, ht, Lt) => this.settledAirStamp(tt, pt, ht, Lt)), this.visAirSource()), this.visibility.bu … [truncated]
+         const Bt = At.ff ? null : At.engine,
+           Dt = !!Bt && (null !== (Lt = Bt.Mf) && void 0 !== Lt ? Lt : 0) >= 2;
```

#### 3752. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L29007` → after: `L29497`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R29497) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L29497)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L29497) · [Before (L29007)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L29007)

```diff
-         this.meshBuilder = new oe.b(this.terrainMatManager, this.babylon, this.tK, Ge);
+         this.meshBuilder = new kt.b(this.terrainMatManager, this.babylon, this.Bm, Dt);
```

#### 3753. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L29009-L29011` → after: `L29499-L29501`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R29499) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L29499-L29501)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L29499-L29501) · [Before (L29009-L29011)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L29009-L29011)

```diff
-           Tf: Fe,
-           Uf: ge,
-           qf: te
+           Cf: Mt,
+           jf: Ct,
+           lf: jt
```

#### 3754. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L29013` → after: `L29503`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R29503) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L29503)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L29503) · [Before (L29013)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L29013)

```diff
-           tK: this.tK,
+           Bm: this.Bm,
```

#### 3755. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L29020-L29021` → after: `L29510-L29511`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R29510) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L29510-L29511)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L29510-L29511) · [Before (L29020-L29021)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L29020-L29021)

```diff
-           Ew: Ae,
-           Vw: we,
+           yr: Ot,
+           Nr: rt,
```

#### 3756. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L29042` → after: `L29532`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R29532) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L29532)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L29532) · [Before (L29042)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L29042)

```diff
-         const Qe = null !== (ee = this.opts.meshingWorkerCount) && void 0 !== ee ? ee : 1;
+         const pt = null !== (tt = this.opts.meshingWorkerCount) && void 0 !== tt ? tt : 1;
```

#### 3757. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L29053` → after: `L29543`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R29543) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L29543)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L29543) · [Before (L29053)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L29053)

```diff
-         null !== this.busynessTracker && (this.endWorkers(), this.workersStopped || (this.resultQueue.drainAll(), this.lostWorkers.clear(), this.retiredWorkers.clear(), this.workerReplacements.length = 0, this.jobsTowardRefill.length = 0, this.lostCauses.length = 0, this.workerSc … [truncated]
+         null !== this.busynessTracker && (this.endWorkers(), this.workersStopped || (this.resultQueue.drainAll(), this.lostWorkers.clear(), this.retiredWorkers.clear(), this.workerReplacements.length = 0, this.jobsTowardRefill.length = 0, this.lostCauses.length = 0, this.workerSc … [truncated]
```

#### 3758. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L29057` → after: `L29547`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R29547) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L29547)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L29547) · [Before (L29057)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L29057)

```diff
-         for (const je of new Set(Object.values(ee)))(0, fe.u)(this.terrainMatManager.getModel(je)) && Qe.push(je);
+         for (const ht of new Set(Object.values(tt)))(0, ft.o)(this.terrainMatManager.getModel(ht)) && pt.push(ht);
```

#### 3759. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L29070` → after: `L29560`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R29560) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L29560)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L29560) · [Before (L29070)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L29070)

```diff
-               const ee = this.xi.SK.Wf(le),
+               const tt = this.FT.qm.sf(Lt),
```

#### 3760. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L29073` → after: `L29563`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R29563) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L29563)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L29563) · [Before (L29073)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L29073)

```diff
-               ne = !!ee && (0, me.m)(ae, (0, ve.p)(ee), !!ee.Cf), Me.set(le, ne)
+               Ut = !!tt && (0, qt.n)(At, (0, Qt.k)(tt), !!tt.df), Rt.set(Lt, Ut)
```

#### 3761. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L29085-L29086` → after: `L29575-L29576`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R29575) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L29575-L29576)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L29575-L29576) · [Before (L29085-L29086)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L29085-L29086)

```diff
-         const ae = ee.bw,
-           Re = (null !== (Qe = ae.get(-1, 0, 0)) && void 0 !== Qe && Qe.wA ? 1 : 0) | (null !== (je = ae.get(0, -1, 0)) && void 0 !== je && je.wA ? 2 : 0) | (null !== (le = ae.get(0, 0, -1)) && void 0 !== le && le.wA ? 4 : 0),
+         const At = tt.ur,
+           bt = (null !== (pt = At.get(-1, 0, 0)) && void 0 !== pt && pt.bO ? 1 : 0) | (null !== (ht = At.get(0, -1, 0)) && void 0 !== ht && ht.bO ? 2 : 0) | (null !== (Lt = At.get(0, 0, -1)) && void 0 !== Lt && Lt.bO ? 4 : 0),
```

#### 3762. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L29090-L29092` → after: `L29580-L29582`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R29580) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L29580-L29582)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L29580-L29582) · [Before (L29090-L29092)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L29090-L29092)

```diff
-           const Qe = ee.wA.data;
-           Ye = (0, me.o)(Qe, ee.yw, ee.size, Me.occluders, this.visScratch, ee.rw), this.visKept.set(ee, {
-             voxelVersion: ee.mf,
+           const pt = tt.bO.data;
+           Gt = (0, qt.p)(pt, tt.Xr, tt.size, Rt.occluders, this.visScratch, tt.tr), this.visKept.set(tt, {
+             voxelVersion: tt.kf,
```

#### 3763. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L29100` → after: `L29590`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R29590) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L29590)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L29590) · [Before (L29100)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L29100)

```diff
-         return Qe && Qe.voxelVersion === ee.mf ? Qe.graphs : void 0
+         return pt && pt.voxelVersion === tt.kf ? pt.graphs : void 0
```

#### 3764. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L29107` → after: `L29597`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R29597) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L29597)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L29597) · [Before (L29107)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L29107)

```diff
-         void 0 === ae ? ae = Me && null !== (Re = Me.graphs) && void 0 !== Re ? Re : null : Me && this.visKept.set(ee, {
+         void 0 === At ? At = Rt && null !== (bt = Rt.graphs) && void 0 !== bt ? bt : null : Rt && this.visKept.set(tt, {
```

#### 3765. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L29111` → after: `L29601`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R29601) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L29601)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L29601) · [Before (L29111)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L29111)

```diff
-         this.visibility.setChunk(ee.i, ee.j, ee.k, ae, je, null !== (le = null === Me || void 0 === Me ? void 0 : Me.stamps) && void 0 !== le ? le : Be)
+         this.visibility.setChunk(tt.i, tt.j, tt.k, At, ht, null !== (Lt = null === Rt || void 0 === Rt ? void 0 : Rt.stamps) && void 0 !== Lt ? Lt : lt)
```

#### 3766. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L29114` → after: `L29604`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R29604) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L29604)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L29604) · [Before (L29114)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L29114)

```diff
-         return this.chunkObjectId(ee) * 2 ** 24 + ee.yf[Qe] % 2 ** 24
+         return this.chunkObjectId(tt) * 2 ** 24 + tt.Wf[pt] % 2 ** 24
```

#### 3767. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L29122` → after: `L29612`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R29612) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L29612)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L29612) · [Before (L29122)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L29122)

```diff
-           je = ee.bw,
+           ht = tt.ur,
```

#### 3768. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L29127` → after: `L29617`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R29617) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L29617)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L29617) · [Before (L29127)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L29127)

```diff
-           Qe[3 + Me] = null !== je && void 0 !== je && je.wA ? this.visStamp(je, Me) : -1
+           pt[3 + Rt] = null !== ht && void 0 !== ht && ht.bO ? this.visStamp(ht, Rt) : -1
```

#### 3769. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L29134` → after: `L29624`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R29624) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L29624)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L29624) · [Before (L29134)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L29134)

```diff
-         null !== je && (ee.yw || Qe) && je(ee.i, ee.j, ee.k)
+         null !== ht && (tt.Xr || pt) && ht(tt.i, tt.j, tt.k)
```

#### 3770. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L29137-L29138` → after: `L29627-L29628`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R29627) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L29627-L29628)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L29627-L29628) · [Before (L29137-L29138)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L29137-L29138)

```diff
-         const Me = this.xi.dK.bf.df(ee, Qe, je);
-         return !Me || !Me.yw || Me.Hf || Me.ff ? -1 : this.visStamp(Me, le)
+         const Rt = this.FT.Zm.gf.Ff(tt, pt, ht);
+         return !Rt || !Rt.Xr || Rt.uf || Rt.Uf ? -1 : this.visStamp(Rt, Lt)
```

#### 3771. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L29141` → after: `L29631`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R29631) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L29631)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L29631) · [Before (L29141)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L29141)

```diff
-         const ee = this.xi.dK.bf;
+         const tt = this.FT.Zm.gf;
```

#### 3772. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L29144` → after: `L29634`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R29634) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L29634)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L29634) · [Before (L29144)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L29144)

```diff
-           chunkAt: (Qe, je, le) => ee.df(Qe, je, le),
+           chunkAt: (pt, ht, Lt) => tt.Ff(pt, ht, Lt),
```

#### 3773. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L29148` → after: `L29638`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R29638) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L29638)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L29638) · [Before (L29148)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L29148)

```diff
-             if (!le.yw || le.Hf || le.ff) je[0] = je[1] = je[2] = -1;
+             if (!Lt.Xr || Lt.uf || Lt.Uf) ht[0] = ht[1] = ht[2] = -1;
```

#### 3774. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L29150` → after: `L29640`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R29640) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L29640)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L29640) · [Before (L29150)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L29150)

```diff
-               for (let Me = 0; Me < 3; Me++) je[Me] = Qe * 2 ** 24 + le.yf[Me] % 2 ** 24
+               for (let Rt = 0; Rt < 3; Rt++) ht[Rt] = pt * 2 ** 24 + Lt.Wf[Rt] % 2 ** 24
```

#### 3775. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L29191` → after: `L29681`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R29681) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L29681)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L29681) · [Before (L29191)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L29191)

```diff
-         return ++this.workerScanStartIndex >= je && (this.workerScanStartIndex = 0), ee >= 0 && ee < je && le(ee) === Re ? ee : ae
+         return ++this.workerScanStartIndex >= ht && (this.workerScanStartIndex = 0), tt >= 0 && tt < ht && Lt(tt) === bt ? tt : At
```

#### 3776. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L29196` → after: `L29686`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R29686) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L29686)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L29686) · [Before (L29196)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L29196)

```diff
-         console.warn(`Meshing worker ${ee} was lost (${je}): queueing its ${le.size} jobs in flight again`);
+         console.warn(`Meshing worker ${tt} was lost (${ht}): queueing its ${Lt.size} jobs in flight again`);
```

#### 3777. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L29199` → after: `L29689`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R29689) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L29689)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L29689) · [Before (L29199)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L29199)

```diff
-           this.busynessTracker.onJobCancelled(ee), null === (Me = this.meshProbe) || void 0 === Me || Me.failed(ae), Re.ff === ae && this.xi.dK.bf.df(Re.i, Re.j, Re.k) === Re && (Re.ff = 0, Re.Hf = !0, Re.Xf = !0, this.xi.dK.sf(Re, !0))
+           this.busynessTracker.onJobCancelled(tt), null === (Rt = this.meshProbe) || void 0 === Rt || Rt.failed(At), bt.Uf === At && this.FT.Zm.gf.Ff(bt.i, bt.j, bt.k) === bt && (bt.Uf = 0, bt.uf = !0, bt.Zf = !0, this.FT.Zm.Pf(bt, !0))
```

#### 3778. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L29210-L29211` → after: `L29700-L29701`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R29700) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L29700-L29701)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L29700-L29701) · [Before (L29210-L29211)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L29210-L29211)

```diff
-           le = null !== (Qe = this.workerReplacements[ee]) && void 0 !== Qe ? Qe : 0;
-         if (le >= 3) this.retireWorker(ee, `3 replacements used: ${je}`);
+           Lt = null !== (pt = this.workerReplacements[tt]) && void 0 !== pt ? pt : 0;
+         if (Lt >= 3) this.retireWorker(tt, `3 replacements used: ${ht}`);
```

#### 3779. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L29217` → after: `L29707`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R29707) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L29707)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L29707) · [Before (L29217)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L29217)

```diff
-             return void this.retireWorker(ee, `no new worker (${Me instanceof Error?Me.message:String(Me)}): ${je}`)
+             return void this.retireWorker(tt, `no new worker (${Rt instanceof Error?Rt.message:String(Rt)}): ${ht}`)
```

#### 3780. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L29219` → after: `L29709`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R29709) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L29709)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L29709) · [Before (L29219)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L29219)

```diff
-           this.lostWorkers.delete(ee), this.xi.xf(`Meshing worker ${ee} replaced (${le+1} of 3): ${je}`)
+           this.lostWorkers.delete(tt), this.FT.yf(`Meshing worker ${tt} replaced (${Lt+1} of 3): ${ht}`)
```

#### 3781. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L29225-L29226` → after: `L29715-L29716`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R29715) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L29715-L29716)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L29715-L29716) · [Before (L29225-L29226)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L29225-L29226)

```diff
-         const je = (null !== (Qe = this.jobsTowardRefill[ee]) && void 0 !== Qe ? Qe : 0) + 1;
-         je < 1e3 ? this.jobsTowardRefill[ee] = je : (this.jobsTowardRefill[ee] = 0, this.workerReplacements[ee]--)
+         const ht = (null !== (pt = this.jobsTowardRefill[tt]) && void 0 !== pt ? pt : 0) + 1;
+         ht < 1e3 ? this.jobsTowardRefill[tt] = ht : (this.jobsTowardRefill[tt] = 0, this.workerReplacements[tt]--)
```

#### 3782. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L29229` → after: `L29719`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R29719) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L29719)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L29719) · [Before (L29229)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L29229)

```diff
-         if (this.workers[ee].terminate(), this.retiredWorkers.add(ee), this.xi.xf(`Meshing worker ${ee} is out for good, ${Qe}`), this.retiredWorkers.size === this.workers.length) {
+         if (this.workers[tt].terminate(), this.retiredWorkers.add(tt), this.FT.yf(`Meshing worker ${tt} is out for good, ${pt}`), this.retiredWorkers.size === this.workers.length) {
```

#### 3783. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L29235` → after: `L29725`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R29725) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L29725)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L29725) · [Before (L29235)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L29235)

```diff
-         null !== Qe.message && this.xi.xf(`Meshing worker ${ee}: ${Qe.message}`);
+         null !== pt.message && this.FT.yf(`Meshing worker ${tt}: ${pt.message}`);
```

#### 3784. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L29240` → after: `L29730`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R29730) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L29730)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L29730) · [Before (L29240)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L29240)

```diff
-           const ee = null !== (le = Qe.message) && void 0 !== le ? le : `Wasm light failure: ${je}`,
+           const tt = null !== (Lt = pt.message) && void 0 !== Lt ? Lt : `Wasm light failure: ${ht}`,
```

#### 3785. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L29242` → after: `L29732`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R29732) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L29732)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L29732) · [Before (L29242)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L29242)

```diff
-           this.xi.Ef(new Error(ee), {
+           this.FT.Nf(new Error(tt), {
```

#### 3786. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L29245` → after: `L29735`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R29735) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L29735)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L29735) · [Before (L29245)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L29245)

```diff
-             deviceMemory: String(null !== Re && void 0 !== Re ? Re : "unreported")
+             deviceMemory: String(null !== bt && void 0 !== bt ? bt : "unreported")
```

#### 3787. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L29252` → after: `L29742`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R29742) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L29742)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L29742) · [Before (L29252)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L29252)

```diff
-         Qe.lost && this.markLost(ee, null !== (Re = Qe.message) && void 0 !== Re ? Re : "no message")
+         pt.lost && this.markLost(tt, null !== (bt = pt.message) && void 0 !== bt ? bt : "no message")
```

#### 3788. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L29266-L29270` → after: `L29756-L29760`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R29756) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L29756-L29760)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L29756-L29760) · [Before (L29266-L29270)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L29266-L29270)

```diff
-         this.xi.xf(`Meshing worker ${ee} failed chunk (${Me}, ${ae}, ${ne}): ${re}`), this.jobEnded(ee, Ye), null === (je = this.meshProbe) || void 0 === je || je.failed(Ye), oe ? this.lightUnused(Me, ae, ne, Ye) : (this.chunkMirrors[ee].reset(), this.lightMirrors[ee].reset()), K … [truncated]
-         const we = this.xi.dK.bf.df(Me, ae, ne);
-         if (!we || we.ff !== Ye) return;
-         we.ff = 0, we.Hf = !0, we.Xf = !0;
-         const fe = null !== (le = this.meshFailures.get(we)) && void 0 !== le ? le : {
+         this.FT.yf(`Meshing worker ${tt} failed chunk (${Rt}, ${At}, ${Ut}): ${et}`), this.jobEnded(tt, Gt), null === (ht = this.meshProbe) || void 0 === ht || ht.failed(Gt), kt ? this.lightUnused(Rt, At, Ut, Gt) : (this.chunkMirrors[tt].reset(), this.lightMirrors[tt].reset()), m … [truncated]
+         const rt = this.FT.Zm.gf.Ff(Rt, At, Ut);
+         if (!rt || rt.Uf !== Gt) return;
+         rt.Uf = 0, rt.uf = !0, rt.Zf = !0;
+         const ft = null !== (Lt = this.meshFailures.get(rt)) && void 0 !== Lt ? Lt : {
```

#### 3789. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L29277-L29279` → after: `L29767-L29769`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R29767) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L29767-L29769)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L29767-L29769) · [Before (L29277-L29279)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L29277-L29279)

```diff
-           const ee = fe.lostMesher >= 2 ? `lost its worker's mesher ${fe.lostMesher} times` : fe.refused >= 6 ? `was refused memory ${fe.refused} times` : `failed ${fe.failed} times in a row`;
-           this.xi.xf(`Meshing chunk (${Me}, ${ae}, ${ne}) ${ee}, so it is dropped until it reloads: ${re}`)
-         } else this.meshFailures.set(we, fe), this.xi.dK.sf(we, !0)
+           const tt = ft.lostMesher >= 2 ? `lost its worker's mesher ${ft.lostMesher} times` : ft.refused >= 6 ? `was refused memory ${ft.refused} times` : `failed ${ft.failed} times in a row`;
+           this.FT.yf(`Meshing chunk (${Rt}, ${At}, ${Ut}) ${tt}, so it is dropped until it reloads: ${et}`)
+         } else this.meshFailures.set(rt, ft), this.FT.Zm.Pf(rt, !0)
```

#### 3790. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L29282` → after: `L29772`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R29772) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L29772)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L29772) · [Before (L29282)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L29282)

```diff
-         this.droppedChunks.add(ee), ee.Hf = !1, ee.Xf = !1, this.Pf(ee)
+         this.droppedChunks.add(tt), tt.uf = !1, tt.Zf = !1, this.ef(tt)
```

#### 3791. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L29298-L29299` → after: `L29788-L29789`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R29788) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L29788-L29789)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L29788-L29789) · [Before (L29298-L29299)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L29298-L29299)

```diff
-           dK: Qe
-         } = this.xi, {
+           Zm: pt
+         } = this.FT, {
```

#### 3792. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L29303-L29304` → after: `L29793-L29794`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R29793) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L29793-L29794)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L29793-L29794) · [Before (L29303-L29304)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L29303-L29304)

```diff
-         } = ee, ae = Qe.bf.df(je, le, Me);
-         return ae && ae.ff === ee.meshJobId ? Qe.uf.includes(je, le, Me) || Qe.Zf.includes(je, le, Me) ? null : ae : null
+         } = tt, At = pt.gf.Ff(ht, Lt, Rt);
+         return At && At.Uf === tt.meshJobId ? pt.xf.includes(ht, Lt, Rt) || pt.Hf.includes(ht, Lt, Rt) ? null : At : null
```

#### 3793. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L29310` → after: `L29800`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R29800) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L29800)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L29800) · [Before (L29310)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L29310)

```diff
-         const Me = this.xi.dK.bf.df(ee, Qe, je);
+         const Rt = this.FT.Zm.gf.Ff(tt, pt, ht);
```

#### 3794. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L29318` → after: `L29808`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R29808) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L29808)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L29808) · [Before (L29318)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L29318)

```diff
-           if (this.remeshesLostContext && (0, ce.c)(this.xi.CK.engine)) return this.dropResult(ee), Qe.ff = 0, void this.chunksToRemeshOnRestore.add(Qe);
+           if (this.remeshesLostContext && (0, It.c)(this.FT.Wm.engine)) return this.dropResult(tt), pt.Uf = 0, void this.chunksToRemeshOnRestore.add(pt);
```

#### 3795. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L29322` → after: `L29812`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R29812) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L29812)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L29812) · [Before (L29322)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L29322)

```diff
-             this.xi.xf(`Applying the mesh of chunk (${ee.i}, ${ee.j}, ${ee.k}) failed`, je)
+             this.FT.yf(`Applying the mesh of chunk (${tt.i}, ${tt.j}, ${tt.k}) failed`, ht)
```

#### 3796. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L29331` → after: `L29821`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R29821) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L29821)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L29821) · [Before (L29331)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L29331)

```diff
-         if (ee.ff = 0, this.meshFailures.delete(ee), ee.Df = !!Me || ee.qw || ee.yw, !0 === Qe.lightOnlyUpdate) this.assignLightOnlyData(ee, Qe.lightDataArrays) || (ee.Hf = !0, ee.Xf = !0);
+         if (tt.Uf = 0, this.meshFailures.delete(tt), tt.Vf = !!Rt || tt.Mr || tt.Xr, !0 === pt.lightOnlyUpdate) this.assignLightOnlyData(tt, pt.lightDataArrays) || (tt.uf = !0, tt.Zf = !0);
```

#### 3797. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L29334-L29335` → after: `L29824-L29825`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R29824) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L29824-L29825)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L29824-L29825) · [Before (L29334-L29335)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L29334-L29335)

```diff
-           const je = this.xi.dK;
-           !je.eN && Qe.vertexDataInfo.length > 0 && (je.eN = !0, je.emit("eN")), this.visibility && void 0 !== Qe.visNegNeighbours && this.setVisibilityFromWorker(ee, Qe.visGraphs, Qe.visNegNeighbours)
+           const ht = this.FT.Zm;
+           !ht.zf && pt.vertexDataInfo.length > 0 && (ht.zf = !0, ht.emit("zf")), this.visibility && void 0 !== pt.visNegNeighbours && this.setVisibilityFromWorker(tt, pt.visGraphs, pt.visNegNeighbours)
```

#### 3798. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L29337` → after: `L29827`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R29827) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L29827)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L29827) · [Before (L29337)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L29337)

```diff
-         if (ee.QN = null !== (je = Qe.faceLayout) && void 0 !== je ? je : null, Me && "clientBfs" === Qe.lightSource || this.lightUnused(Qe.i, Qe.j, Qe.k, Qe.meshJobId), Me) {
+         if (tt.af = null !== (ht = pt.faceLayout) && void 0 !== ht ? ht : null, Rt && "clientBfs" === pt.lightSource || this.lightUnused(pt.i, pt.j, pt.k, pt.meshJobId), Rt) {
```

#### 3799. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L29343-L29345` → after: `L29833-L29835`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R29833) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L29833-L29835)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L29833-L29835) · [Before (L29343-L29345)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L29343-L29345)

```diff
-           this.storeAndPropagateLight(ee, Me, Qe.kj, "server" === Qe.lightSource), this.lightReuse.lightStored(ee, Qe.meshJobId, Qe.lightSource, Me, Qe.lightSeedColumnsRead), Qe.lightSeedColumnsRead && (0, Re.x)(Qe.lightSeedColumnsRead)
-         } else this.xi.jN.lN(ee);
-         ee.Hf ? this.xi.dK.sf(ee, !0) : ee.pf = !1, this.checkSkySeedAtReply(ee, !ee.Hf), this.Pf(ee), null === (le = this.meshProbe) || void 0 === le || le.applied(ee, Qe.meshJobId)
+           this.storeAndPropagateLight(tt, Rt, pt.RA, "server" === pt.lightSource), this.lightReuse.lightStored(tt, pt.meshJobId, pt.lightSource, Rt, pt.lightSeedColumnsRead), pt.lightSeedColumnsRead && (0, bt.x)(pt.lightSeedColumnsRead)
+         } else this.FT.Ef.Sf(tt);
+         tt.uf ? this.FT.Zm.Pf(tt, !0) : tt.mf = !1, this.checkSkySeedAtReply(tt, !tt.uf), this.ef(tt), null === (Lt = this.meshProbe) || void 0 === Lt || Lt.applied(tt, pt.meshJobId)
```

#### 3800. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L29348` → after: `L29838`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R29838) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L29838)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L29838) · [Before (L29348)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L29348)

```diff
-         ee.aN.length = 0
+         tt.tK.length = 0
```

#### 3801. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L29352-L29355` → after: `L29842-L29845`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R29842) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L29842-L29845)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L29842-L29845) · [Before (L29352-L29355)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L29352-L29355)

```diff
-         const je = null === (Qe = this.xi.CK.hf) || void 0 === Qe ? void 0 : Qe.terrain;
-         ee.aN.forEach((ee => {
-           this.xi.emit("removingTerrainMesh", ee), null === je || void 0 === je || je.removeChunkMesh(ee), ee.dispose()
-         })), ee.aN.length = 0, ee.QN = null
+         const ht = null === (pt = this.FT.Wm.ff) || void 0 === pt ? void 0 : pt.terrain;
+         tt.tK.forEach((tt => {
+           this.FT.emit("removingTerrainMesh", tt), null === ht || void 0 === ht || ht.removeChunkMesh(tt), tt.dispose()
+         })), tt.tK.length = 0, tt.af = null
```

#### 3802. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L29369` → after: `L29859`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R29859) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L29859)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L29859) · [Before (L29369)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L29369)

```diff
-         if (this.lazyInitMeshingObjs(), ee.ff) return !1;
+         if (this.lazyInitMeshingObjs(), tt.Uf) return !1;
```

#### 3803. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L29372-L29373` → after: `L29862-L29863`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R29862) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L29862-L29863)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L29862-L29863) · [Before (L29372-L29373)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L29372-L29373)

```diff
-             if (!ee.qw) return !1;
-             const Qe = ee.bw,
+             if (!tt.Mr) return !1;
+             const pt = tt.ur,
```

#### 3804. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L29375` → after: `L29865`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R29865) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L29865)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L29865) · [Before (L29375)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L29375)

```diff
-             if (je && !je.qw) return !1;
+             if (ht && !ht.Mr) return !1;
```

#### 3805. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L29377` → after: `L29867`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R29867) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L29867)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L29867) · [Before (L29377)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L29377)

```diff
-             if (le && !le.qw) return !1;
+             if (Lt && !Lt.Mr) return !1;
```

#### 3806. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L29379` → after: `L29869`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R29869) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L29869)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L29869) · [Before (L29379)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L29379)

```diff
-             if (Me && !Me.qw) return !1;
+             if (Rt && !Rt.Mr) return !1;
```

#### 3807. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L29381-L29382` → after: `L29871-L29872`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R29871) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L29871-L29872)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L29871-L29872) · [Before (L29381-L29382)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L29381-L29382)

```diff
-           }(ee)) return this.meshFailures.delete(ee), this.assignMeshDataToChunk(ee, []), this.setVisibilityOnThisThread(ee), ee.Df = !0, this.xi.jN.lN(ee), this.checkHeldSkySeedReaders(ee), !0;
-         const Me = this.xi.CK.RN;
+           }(tt)) return this.meshFailures.delete(tt), this.assignMeshDataToChunk(tt, []), this.setVisibilityOnThisThread(tt), tt.Vf = !0, this.FT.Ef.Sf(tt), this.checkHeldSkySeedReaders(tt), !0;
+         const Rt = this.FT.Wm.pK;
```

#### 3808. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L29385` → after: `L29875`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R29875) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L29875)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L29875) · [Before (L29385)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L29385)

```diff
-         Me && (ae = this.xi.dK.dw(ee.i, ee.k), Ye = (0, ne.E)(ee.yw, ee.j, ae));
+         Rt && (At = this.FT.Zm.Pr(tt.i, tt.k), Gt = (0, Ut.A)(tt.Xr, tt.j, At));
```

#### 3809. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L29388` → after: `L29878`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R29878) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L29878)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L29878) · [Before (L29388)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L29388)

```diff
-         this.providedLightEligible(ee, ae) && ee.nN && ee.Ww && (re = ee.Ww, oe = ee.Iw);
+         this.providedLightEligible(tt, At) && tt.hK && tt.jr && (et = tt.jr, kt = tt.sr);
```

#### 3810. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L29392` → after: `L29882`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R29882) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L29882)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L29882) · [Before (L29392)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L29392)

```diff
-         !Me || Ye || ee.qw || re || (Ae = (0, Re.i)(ee, ne.l), Ke = function(ee, Qe, je, Me) {
+         !Rt || Gt || tt.Mr || et || (Ot = (0, bt.k)(tt, Ut.i), mt = function(tt, pt, ht, Rt) {
```

#### 3811. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L29394` → after: `L29884`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R29884) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L29884)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L29884) · [Before (L29394)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L29394)

```diff
-             Re = ae.wA;
+             bt = At.bO;
```

#### 3812. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L29400` → after: `L29890`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R29890) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L29890)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L29890) · [Before (L29400)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L29400)

```diff
-                 !ae || ae.yw && 0 !== (le | je | Me) ? (Re[ne] = -1, Re[ne + 1] = -1) : (Re[ne] = Qe(ae), Re[ne + 1] = ae.mf)
+                 !At || At.Xr && 0 !== (Lt | ht | Rt) ? (bt[Ut] = -1, bt[Ut + 1] = -1) : (bt[Ut] = pt(At), bt[Ut + 1] = At.kf)
```

#### 3813. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L29403` → after: `L29893`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R29893) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L29893)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L29893) · [Before (L29403)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L29403)

```diff
-         }(ee.bw, this.chunkObjectIdOf, (0, ne.M)(ee.j, ae), Ae), this.lightReuse.canReuse(ee, ee.Ww, Ke) && (re = ee.Ww, oe = ee.Iw, ie = !0, (0, Re.x)(Ae), Ae = null));
+         }(tt.ur, this.chunkObjectIdOf, (0, Ut.K)(tt.j, At), Ot), this.lightReuse.canReuse(tt, tt.jr, mt) && (et = tt.jr, kt = tt.sr, Tt = !0, (0, bt.x)(Ot), Ot = null));
```

#### 3814. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L29405` → after: `L29895`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R29895) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L29895)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L29895) · [Before (L29405)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L29405)

```diff
-           fe = null === re && ee.YN;
+           ft = null === et && tt.LK;
```

#### 3815. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L29407-L29408` → after: `L29897-L29898`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R29897) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L29897-L29898)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L29897-L29898) · [Before (L29407-L29408)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L29407-L29408)

```diff
-             if (!ee.yw) return !1;
-             const Qe = ee.bw,
+             if (!tt.Xr) return !1;
+             const pt = tt.ur,
```

#### 3816. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L29412` → after: `L29902`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R29902) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L29902)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L29902) · [Before (L29412)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L29412)

```diff
-             if (Me && !Me.yw && 0 !== Me.rw[je - 1]) return !1;
+             if (Rt && !Rt.Xr && 0 !== Rt.tr[ht - 1]) return !1;
```

#### 3817. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L29414` → after: `L29904`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R29904) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L29904)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L29904) · [Before (L29414)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L29414)

```diff
-             if (ae && !ae.yw && Ie(ae.wA.data, (je - 1) * le, 1, le)) return !1;
+             if (At && !At.Xr && vt(At.bO.data, (ht - 1) * Lt, 1, Lt)) return !1;
```

#### 3818. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L29416` → after: `L29906`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R29906) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L29906)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L29906) · [Before (L29416)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L29416)

```diff
-             if (Re && !Re.yw && Ie(Re.wA.data, je - 1, je, le)) return !1;
+             if (bt && !bt.Xr && vt(bt.bO.data, ht - 1, ht, Lt)) return !1;
```

#### 3819. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L29418-L29419` → after: `L29908-L29909`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R29908) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L29908-L29909)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L29908-L29909) · [Before (L29418-L29419)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L29418-L29419)

```diff
-           }(ee)) return this.meshFailures.delete(ee), this.assignMeshDataToChunk(ee, []), this.setVisibilityOnThisThread(ee), ee.Df = !0, ee.QN = null, this.xi.jN.lN(ee), this.checkHeldSkySeedReaders(ee), !0;
-         const Ne = this.getLeastLoadedWorkerIndex(null !== (Qe = this.stateWorkerOf.get(ee)) && void 0 !== Qe ? Qe : -1),
+           }(tt)) return this.meshFailures.delete(tt), this.assignMeshDataToChunk(tt, []), this.setVisibilityOnThisThread(tt), tt.Vf = !0, tt.af = null, this.FT.Ef.Sf(tt), this.checkHeldSkySeedReaders(tt), !0;
+         const Kt = this.getLeastLoadedWorkerIndex(null !== (pt = this.stateWorkerOf.get(tt)) && void 0 !== pt ? pt : -1),
```

#### 3820. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L29425` → after: `L29915`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R29915) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L29915)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L29915) · [Before (L29425)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L29425)

```diff
-             jf: ve,
+             Er: Qt,
```

#### 3821. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L29427-L29429` → after: `L29917-L29919`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R29917) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L29917-L29919)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L29917-L29919) · [Before (L29427-L29429)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L29427-L29429)

```diff
-             yw: he,
-             qw: Ge,
-             rw: Fe
+             Xr: Bt,
+             Mr: Dt,
+             tr: Mt
```

#### 3822. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L29431` → after: `L29921`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R29921) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L29921)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L29921) · [Before (L29431)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L29431)

```diff
-         this.tempChunk.i = me, this.tempChunk.j = pe, this.tempChunk.k = ce, this.tempChunk.jf = ve, this.tempChunk.size = Se, this.tempChunk.yw = he, this.tempChunk.qw = Ge, this.tempChunk.rw = Fe, this.tempChunk.bw = null;
+         this.tempChunk.i = qt, this.tempChunk.j = ot, this.tempChunk.k = It, this.tempChunk.Er = Qt, this.tempChunk.size = Yt, this.tempChunk.Xr = Bt, this.tempChunk.Mr = Dt, this.tempChunk.tr = Mt, this.tempChunk.ur = null;
```

#### 3823. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L29441-L29443` → after: `L29931-L29933`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R29931) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L29931-L29933)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L29931-L29933) · [Before (L29441-L29443)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L29441-L29443)

```diff
-               je = (0, Re.h)(ee, this.xi.dK, (ee => {
-                 const je = this.lightTags.get(ee.Ww);
-                 return Qe.holds(this.chunkObjectId(ee), je) ? je : 0
+               ht = (0, bt.j)(tt, this.FT.Zm, (tt => {
+                 const ht = this.lightTags.get(tt.jr);
+                 return pt.holds(this.chunkObjectId(tt), ht) ? ht : 0
```

#### 3824. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L29452-L29453` → after: `L29942-L29943`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R29942) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L29942-L29943)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L29942-L29943) · [Before (L29452-L29453)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L29452-L29453)

```diff
-         let Ue = ee.QN;
-         const qe = Me && !ee.Xf && ee.Df && ee.aN.length > 0 && !!Ue;
+         let Wt = tt.af;
+         const ut = Rt && !tt.Zf && tt.Vf && tt.tK.length > 0 && !!Wt;
```

#### 3825. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L29455` → after: `L29945`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R29945) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L29945)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L29945) · [Before (L29455)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L29455)

```diff
-           for (const je of Qe) ee.push(je.is.buffer), ee.push(je.js.buffer), ee.push(je.ks.buffer), ee.push(je.wids.buffer), ee.push(je.hts.buffer), ee.push(je.vQ.buffer), ee.push(je.diagonals.buffer)
+           for (const ht of pt) tt.push(ht.is.buffer), tt.push(ht.js.buffer), tt.push(ht.ks.buffer), tt.push(ht.wids.buffer), tt.push(ht.hts.buffer), tt.push(ht.Yh.buffer), tt.push(ht.diagonals.buffer)
```

#### 3826. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L29459` → after: `L29949`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R29949) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L29949)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L29949) · [Before (L29459)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L29459)

```diff
-         if (ee.ff = Je, this.jobsInFlight[Ne].set(Je, ee), Ke && this.lightReuse.dispatched(ee, Je, Ke), this.visibility) {
+         if (tt.Uf = Pt, this.jobsInFlight[Kt].set(Pt, tt), mt && this.lightReuse.dispatched(tt, Pt, mt), this.visibility) {
```

#### 3827. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L29463` → after: `L29953`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R29953) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L29953)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L29953) · [Before (L29463)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L29463)

```diff
-             voxelVersion: ee.mf,
+             voxelVersion: tt.kf,
```

#### 3828. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L29503` → after: `L29993`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R29993) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L29993)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L29993) · [Before (L29503)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L29503)

```diff
-           return this.xi.xf(`Meshing worker ${Ne} postMessage failed`, be), ee.ff = 0, this.jobEnded(Ne, Je), this.chunkMirrors[Ne].reset(), this.lightMirrors[Ne].reset(), (0, Re.n)(Te), Le && (0, Re.x)(Le), ee.Hf = !0, this.xi.dK.sf(ee, !0), !1
+           return this.FT.yf(`Meshing worker ${Kt} postMessage failed`, Nt), tt.Uf = 0, this.jobEnded(Kt, Pt), this.chunkMirrors[Kt].reset(), this.lightMirrors[Kt].reset(), (0, bt.p)(dt), st && (0, bt.x)(st), tt.uf = !0, this.FT.Zm.Pf(tt, !0), !1
```

#### 3829. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L29505` → after: `L29995`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R29995) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L29995)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L29995) · [Before (L29505)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L29505)

```diff
-         return qe && (ee.QN = null), null === (je = this.meshProbe) || void 0 === je || je.sent(ee, Je, this.busynessTracker.inFlightCounts[Ne] - 1, this.workerInFlightCount, this.jobCapacity()), !0
+         return ut && (tt.af = null), null === (ht = this.meshProbe) || void 0 === ht || ht.sent(tt, Pt, this.busynessTracker.inFlightCounts[Kt] - 1, this.workerInFlightCount, this.jobCapacity()), !0
```

#### 3830. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L29511` → after: `L30001`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R30001) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L30001)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L30001) · [Before (L29511)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L29511)

```diff
-           const [Qe, Me, Re] = te(ae), ne = ee.bw.get(Qe, Me, Re);
+           const [pt, Rt, bt] = jt(At), Ut = tt.ur.get(pt, Rt, bt);
```

#### 3831. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L29524` → after: `L30014`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R30014) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L30014)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L30014) · [Before (L29524)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L29524)

```diff
-         const re = Me ? this.lightTags.get(ee.Ww) : void 0;
+         const et = Rt ? this.lightTags.get(tt.jr) : void 0;
```

#### 3832. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L29532` → after: `L30022`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R30022) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L30022)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L30022) · [Before (L29532)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L29532)

```diff
-         } = Re.dispatched(le ? ne : -1, je);
+         } = bt.dispatched(Lt ? Ut : -1, ht);
```

#### 3833. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L29543-L29545` → after: `L30033-L30035`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R30033) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L30033-L30035)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L30033-L30035) · [Before (L29543-L29545)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L29543-L29545)

```diff
-         const le = !ee.rN && this.xi.CK.oN() ? performance.now() : 0;
-         ee.rN = !0;
-         const Me = null === (je = this.xi.CK.hf) || void 0 === je ? void 0 : je.terrain;
+         const Lt = !tt.RK && this.FT.Wm.AK() ? performance.now() : 0;
+         tt.RK = !0;
+         const Rt = null === (ht = this.FT.Wm.ff) || void 0 === ht ? void 0 : ht.terrain;
```

#### 3834. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L29547` → after: `L30037`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R30037) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L30037)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L30037) · [Before (L29547)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L29547)

```diff
-         const ae = ee.aN;
+         const At = tt.tK;
```

#### 3835. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L29551` → after: `L30041`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R30041) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L30041)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L30041) · [Before (L29551)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L29551)

```diff
-           je && (ne = new this.babylon.Mesh("TEMP_CHUNK_NAME", this.xi.CK.KN), ne.lf = !0, ne._updateBoundingInfo = Ue, ne._refreshBoundingInfo = Ue, ae.push(ne)), this.meshBuilder.assignMeshData(ne, Qe[Re]), Me || (0, Ne.j)(ne, Qe[Re].faceGroups), je || this.xi.CK.iN(ne), null = … [truncated]
+           ht && (Ut = new this.babylon.Mesh("TEMP_CHUNK_NAME", this.FT.Wm.bK), Ut.Sr = !0, Ut._updateBoundingInfo = Wt, Ut._refreshBoundingInfo = Wt, At.push(Ut)), this.meshBuilder.assignMeshData(Ut, pt[bt]), Rt || (0, Kt.j)(Ut, pt[bt].faceGroups), ht || this.FT.Wm.UK(Ut), null = … [truncated]
```

#### 3836. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L29555` → after: `L30045`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R30045) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L30045)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L30045) · [Before (L29555)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L29555)

```diff
-           this.xi.emit("removingTerrainMesh", ee), null === Me || void 0 === Me || Me.removeChunkMesh(ee), ee.dispose()
+           this.FT.emit("removingTerrainMesh", tt), null === Rt || void 0 === Rt || Rt.removeChunkMesh(tt), tt.dispose()
```

#### 3837. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L29559` → after: `L30049`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R30049) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L30049)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L30049) · [Before (L29559)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L29559)

```diff
-         const Me = ee.aN;
+         const Rt = tt.tK;
```

#### 3838. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L29563` → after: `L30053`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R30053) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L30053)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L30053) · [Before (L29563)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L29563)

```diff
-             Ye = ne ? new we : Me[ae];
+             Gt = Ut ? new rt : Rt[At];
```

#### 3839. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L29565-L29566` → after: `L30055-L30056`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R30055) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L30055-L30056)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L30055-L30056) · [Before (L29565-L29566)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L29565-L29566)

```diff
-           const re = Ye.metadata[oe.d];
-           Ye.material = null !== re && void 0 !== re ? re : this.terrainMatManager.Mf(Re.terrainID), je.setChunkMesh(Ye, (0, Ke.h)(Re), ee.pos), ne && (Ye.metadata[Le] = ee.i, Ye.metadata[Te] = ee.k, Ye.metadata[ze] = !0, le && this.xi.CK.NN(Ye, le), this.xi.emit("addingTerrainMe … [truncated]
+           const et = Gt.metadata[kt.f];
+           Gt.material = null !== et && void 0 !== et ? et : this.terrainMatManager.Jr(bt.terrainID), ht.setChunkMesh(Gt, (0, mt.f)(bt), tt.pos), Ut && (Gt.metadata[st] = tt.i, Gt.metadata[dt] = tt.k, Gt.metadata[Xt] = !0, Lt && this.FT.Wm.mK(Gt, Lt), this.FT.emit("addingTerrainMe … [truncated]
```

#### 3840. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L29570` → after: `L30060`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R30060) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L30060)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L30060) · [Before (L29570)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L29570)

```diff
-           this.xi.emit("removingTerrainMesh", ee), je.removeChunkMesh(ee), ee.dispose()
+           this.FT.emit("removingTerrainMesh", tt), ht.removeChunkMesh(tt), tt.dispose()
```

#### 3841. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L29574-L29575` → after: `L30064-L30065`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R30064) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L30064-L30065)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L30064-L30065) · [Before (L29574-L29575)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L29574-L29575)

```diff
-         const je = ee.aN;
-         if (Qe.length !== je.length) return console.warn(`Light-only update submesh count mismatch: ${Qe.length} light arrays vs ${je.length} meshes`), !1;
+         const ht = tt.tK;
+         if (pt.length !== ht.length) return console.warn(`Light-only update submesh count mismatch: ${pt.length} light arrays vs ${ht.length} meshes`), !1;
```

#### 3842. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L29580` → after: `L30070`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R30070) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L30070)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L30070) · [Before (L29580)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L29580)

```diff
-           if (Ye.length !== re) return console.warn(`Light-only update vertex count mismatch on submesh ${ne}: ${Ye.length} vs ${re}`), !1;
+           if (Gt.length !== et) return console.warn(`Light-only update vertex count mismatch on submesh ${Ut}: ${Gt.length} vs ${et}`), !1;
```

#### 3843. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L29582` → after: `L30072`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R30072) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L30072)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L30072) · [Before (L29582)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L29582)

```diff
-           if (ee instanceof we) Ye.length > 0 && (null === (le = this.xi.CK.hf) || void 0 === le || null === (Me = le.terrain) || void 0 === Me || Me.setChunkMeshLight(ee, (0, Ke.j)(Ye)));
+           if (tt instanceof rt) Gt.length > 0 && (null === (Lt = this.FT.Wm.ff) || void 0 === Lt || null === (Rt = Lt.terrain) || void 0 === Rt || Rt.setChunkMeshLight(tt, (0, mt.h)(Gt)));
```

#### 3844. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L29585` → after: `L30075`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R30075) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L30075)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L30075) · [Before (L29585)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L29585)

```diff
-             const Qe = (0, Ke.d)(Ye),
+             const pt = (0, mt.e)(Gt),
```

#### 3845. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L29587` → after: `L30077`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R30077) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L30077)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L30077) · [Before (L29587)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L29587)

```diff
-             je && je.isUpdatable() ? je.updateDirectly(Qe, 0) : ee.setVerticesData("aPackedLightLevels", Qe, !0, 1), this.meshBuilder.releaseCpuCopies(ee), null === (ae = this.xi.CK.hf) || void 0 === ae || null === (Re = ae.terrain) || void 0 === Re || Re.setChunkMeshLight(ee, (0 … [truncated]
+             ht && ht.isUpdatable() ? ht.updateDirectly(pt, 0) : tt.setVerticesData("aPackedLightLevels", pt, !0, 1), this.meshBuilder.releaseCpuCopies(tt), null === (At = this.FT.Wm.ff) || void 0 === At || null === (bt = At.terrain) || void 0 === bt || bt.setChunkMeshLight(tt, (0 … [truncated]
```

#### 3846. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L29593` → after: `L30083`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R30083) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L30083)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L30083) · [Before (L29593)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L29593)

```diff
-         return this.xi.CK.RN && !ee.qw && !(0, ne.E)(ee.yw, ee.j, Qe)
+         return this.FT.Wm.pK && !tt.Mr && !(0, Ut.A)(tt.Xr, tt.j, pt)
```

#### 3847. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L29596` → after: `L30086`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R30086) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L30086)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L30086) · [Before (L29596)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L29596)

```diff
-         this.providedLightEligible(ee, this.xi.dK.dw(ee.i, ee.k)) && (ee.YN = !0, this.storeAndPropagateLight(ee, Qe, je, !0), ee.nN = !0)
+         this.providedLightEligible(tt, this.FT.Zm.Pr(tt.i, tt.k)) && (tt.LK = !0, this.storeAndPropagateLight(tt, pt, ht, !0), tt.hK = !0)
```

#### 3848. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L29600-L29602` → after: `L30090-L30092`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R30090) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L30090-L30092)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L30090-L30092) · [Before (L29600-L29602)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L29600-L29602)

```diff
-         const Me = ee.Ww,
-           ae = ee.Iw;
-         if ((0, Re.q)(ee, Qe, je), !ee.qw) {
+         const Rt = tt.jr,
+           At = tt.sr;
+         if ((0, bt.q)(tt, pt, ht), !tt.Mr) {
```

#### 3849. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L29606` → after: `L30096`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R30096) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L30096)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L30096) · [Before (L29606)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L29606)

```diff
-             const [je, Me, ae] = ne.f[Qe], re = ee.bw.get(je, Me, ae);
+             const [ht, Rt, At] = Ut.e[pt], et = tt.ur.get(ht, Rt, At);
```

#### 3850. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L29609-L29610` → after: `L30099-L30100`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R30099) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L30099-L30100)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L30099-L30100) · [Before (L29609-L29610)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L29609-L29610)

```diff
-             re.pN > 0 && (re.Hf ? this.xi.dK.sf(re) : oe = !0);
-             const Ke = !le && re.nN;
+             et.fK > 0 && (et.uf ? this.FT.Zm.Pf(et) : kt = !0);
+             const mt = !Lt && et.hK;
```

#### 3851. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L29614` → after: `L30104`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R30104) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L30104)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L30104) · [Before (L29614)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L29614)

```diff
-             const re = (0, ne.t)(ee.size, Me, ae, Qe, je, Re);
+             const et = (0, Ut.r)(tt.size, Rt, At, pt, ht, bt);
```

#### 3852. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L29618` → after: `L30108`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R30108) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L30108)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L30108) · [Before (L29618)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L29618)

```diff
-               je && (le || this.invalidateProvidedLightFrom(ee, je), je.pN > 0 && (je.Hf = !0, ee.pf && (je.pf = !0), this.xi.dK.sf(je, ee.pf)))
+               ht && (Lt || this.invalidateProvidedLightFrom(tt, ht), ht.fK > 0 && (ht.uf = !0, tt.mf && (ht.mf = !0), this.FT.Zm.Pf(ht, tt.mf)))
```

#### 3853. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L29622-L29623` → after: `L30112-L30113`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R30112) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L30112-L30113)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L30112-L30113) · [Before (L29622-L29623)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L29622-L29623)

```diff
-         const Ye = (0, ne.J)(ee.size, ne.l, Me, ae, Qe, je);
-         this.requeueSkySeedReaders(ee, Ye, !le, !ee.Hf), Me && (0, Re.u)(Me), this.xi.jN.lN(ee)
+         const Gt = (0, Ut.G)(tt.size, Ut.i, Rt, At, pt, ht);
+         this.requeueSkySeedReaders(tt, Gt, !Lt, !tt.uf), Rt && (0, bt.u)(Rt), this.FT.Ef.Sf(tt)
```

#### 3854. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L29626` → after: `L30116`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R30116) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L30116)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L30116) · [Before (L29626)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L29626)

```diff
-         Qe.nN = !1, ee.YN || (Qe.YN = !1)
+         pt.hK = !1, tt.LK || (pt.LK = !1)
```

#### 3855. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L29632-L29633` → after: `L30122-L30123`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R30122) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L30122-L30123)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L30122-L30123) · [Before (L29632-L29633)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L29632-L29633)

```diff
-               const le = Qe >> 3 * (ae + 1) + je + 1 & 1 ? ee.bw.get(ae, -1, je) : null;
-               null !== le && void 0 !== le && le.nN && this.invalidateProvidedLightFrom(ee, le)
+               const Lt = pt >> 3 * (At + 1) + ht + 1 & 1 ? tt.ur.get(At, -1, ht) : null;
+               null !== Lt && void 0 !== Lt && Lt.hK && this.invalidateProvidedLightFrom(tt, Lt)
```

#### 3856. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L29636` → after: `L30126`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R30126) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L30126)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L30126) · [Before (L29636)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L29636)

```diff
-         if (Me && (Qe = ne.d), Qe)
+         if (Rt && (pt = Ut.c), pt)
```

#### 3857. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L29642-L29643` → after: `L30132-L30133`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R30132) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L30132-L30133)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L30132-L30133) · [Before (L29642-L29643)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L29642-L29643)

```diff
-                 const Me = ee.bw.get(je, -1, le);
-                 Me && 0 !== Me.pN && !Me.Hf && (Me.ff ? this.skySeedRecheck.add(Me) : this.skySeedStale(Me, ee) && (Me.Hf = !0, this.xi.dK.sf(Me)))
+                 const Rt = tt.ur.get(ht, -1, Lt);
+                 Rt && 0 !== Rt.fK && !Rt.uf && (Rt.Uf ? this.skySeedRecheck.add(Rt) : this.skySeedStale(Rt, tt) && (Rt.uf = !0, this.FT.Zm.Pf(Rt)))
```

#### 3858. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L29652` → after: `L30142`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R30142) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L30142)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L30142) · [Before (L29652)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L29652)

```diff
-         this.skySeedRecheck.delete(ee), Qe && (this.checkHeldSkySeedReaders(ee), je && this.skySeedStale(ee, null) && (ee.Hf = !0, this.xi.dK.sf(ee)))
+         this.skySeedRecheck.delete(tt), pt && (this.checkHeldSkySeedReaders(tt), ht && this.skySeedStale(tt, null) && (tt.uf = !0, this.FT.Zm.Pf(tt)))
```

#### 3859. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L29655` → after: `L30145`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R30145) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L30145)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L30145) · [Before (L29655)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L29655)

```diff
-         this.requeueSkySeedReaders(ee, ne.d, !1, !ee.Hf)
+         this.requeueSkySeedReaders(tt, Ut.c, !1, !tt.uf)
```

#### 3860. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L29658-L29659` → after: `L30148-L30149`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R30148) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L30148-L30149)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L30148-L30149) · [Before (L29658-L29659)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L29658-L29659)

```diff
-         const je = ee.Ww;
-         if (!je || ee.qw) return !1;
+         const ht = tt.jr;
+         if (!ht || tt.Mr) return !1;
```

#### 3861. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L29661` → after: `L30151`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R30151) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L30151)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L30151) · [Before (L29661)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L29661)

```diff
-         if (void 0 === le) return !ee.nN;
+         if (void 0 === Lt) return !tt.hK;
```

#### 3862. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L29667-L29668` → after: `L30157-L30158`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R30157) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L30157-L30158)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L30157-L30158) · [Before (L29667-L29668)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L29667-L29668)

```diff
-             const Ye = ee.bw.get(Re, 1, je);
-             if ((!Qe || Ye === Qe) && (0, ne.G)(le, null !== (ae = null === Ye || void 0 === Ye ? void 0 : Ye.Ww) && void 0 !== ae ? ae : null, !(null === Ye || void 0 === Ye || !Ye.Iw), Re, je, Me, ne.l, 255)) return !0
+             const Gt = tt.ur.get(bt, 1, ht);
+             if ((!pt || Gt === pt) && (0, Ut.C)(Lt, null !== (At = null === Gt || void 0 === Gt ? void 0 : Gt.jr) && void 0 !== At ? At : null, !(null === Gt || void 0 === Gt || !Gt.sr), bt, ht, Rt, Ut.i, 255)) return !0
```

#### 3863. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L29678` → after: `L30168`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R30168) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L30168)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L30168) · [Before (L29678)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L29678)

```diff
-         const je = null !== (ee = null === (Qe = this.busynessTracker) || void 0 === Qe ? void 0 : Qe.sample()) && void 0 !== ee ? ee : null,
+         const ht = null !== (tt = null === (pt = this.busynessTracker) || void 0 === pt ? void 0 : pt.sample()) && void 0 !== tt ? tt : null,
```

#### 3864. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L29709-L29711` → after: `L30199-L30201`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R30199) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L30199-L30201)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L30199-L30201) · [Before (L29709-L29711)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L29709-L29711)

```diff
-         this.xi.dK.vN.mK.forEach((ee => {
-           const Qe = this.xi.dK.bf.df(ee[0], ee[1], ee[2]);
-           Qe && Qe.aN.length > 0 && (this.disposeChunkMeshes(Qe), this.chunksToRemeshOnRestore.add(Qe))
+         this.FT.Zm.iK.rm.forEach((tt => {
+           const pt = this.FT.Zm.gf.Ff(tt[0], tt[1], tt[2]);
+           pt && pt.tK.length > 0 && (this.disposeChunkMeshes(pt), this.chunksToRemeshOnRestore.add(pt))
```

#### 3865. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L29716` → after: `L30206`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R30206) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L30206)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L30206) · [Before (L29716)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L29716)

```diff
-         this.chunksToRemeshOnRestore.clear(), this.requeueKnownChunks((Qe => !(!ee.has(Qe) && 0 === Qe.aN.length) && (this.retryDroppedChunk(Qe), !0)), !0)
+         this.chunksToRemeshOnRestore.clear(), this.requeueKnownChunks((pt => !(!tt.has(pt) && 0 === pt.tK.length) && (this.retryDroppedChunk(pt), !0)), !0)
```

#### 3866. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L29719` → after: `L30209`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R30209) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L30209)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L30209) · [Before (L29719)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L29719)

```diff
-         this.requeueKnownChunks((ee => 0 !== ee.aN.length && (this.retryDroppedChunk(ee), !0)), !0)
+         this.requeueKnownChunks((tt => 0 !== tt.tK.length && (this.retryDroppedChunk(tt), !0)), !0)
```

#### 3867. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L29729` → after: `L30219`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R30219) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L30219)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L30219) · [Before (L29729)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L29729)

```diff
-         this.requeueKnownChunks((ee => !ee.Df && ee.pN > 0), !1)
+         this.requeueKnownChunks((tt => !tt.Vf && tt.fK > 0), !1)
```

#### 3868. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L29732-L29734` → after: `L30222-L30224`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R30222) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L30222-L30224)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L30222-L30224) · [Before (L29732-L29734)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L29732-L29734)

```diff
-         this.xi.dK.vN.mK.forEach((je => {
-           const le = this.xi.dK.bf.df(je[0], je[1], je[2]);
-           le && ee(le) && (le.Hf = !0, Qe && (le.Xf = !0), this.xi.dK.sf(le))
+         this.FT.Zm.iK.rm.forEach((ht => {
+           const Lt = this.FT.Zm.gf.Ff(ht[0], ht[1], ht[2]);
+           Lt && tt(Lt) && (Lt.uf = !0, pt && (Lt.Zf = !0), this.FT.Zm.Pf(Lt))
```

#### 3869. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L29745` → after: `L30235`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R30235) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L30235)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L30235) · [Before (L29745)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L29745)

```diff
-   41285: (ee, Qe, je) => {
+   41577: (tt, pt, ht) => {
```

#### 3870. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L29747-L29748` → after: `L30237-L30238`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R30237) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L30237-L30238)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L30237-L30238) · [Before (L29747-L29748)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L29747-L29748)

```diff
-       b: () => Me,
-       f: () => ae
+       c: () => Rt,
+       d: () => At
```

#### 3871. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L29762` → after: `L30252`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R30252) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L30252)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L30252) · [Before (L29762)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L29762)

```diff
-   41276: (ee, Qe, je) => {
+   41573: (tt, pt, ht) => {
```

#### 3872. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L29765-L29767` → after: `L30255-L30257`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R30255) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L30255-L30257)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L30255-L30257) · [Before (L29765-L29767)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L29765-L29767)

```diff
-       h: () => le,
-       j: () => Me,
-       k: () => ae
+       i: () => Lt,
+       m: () => Rt,
+       n: () => At
```

#### 3873. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L29770` → after: `L30260`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R30260) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L30260)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L30260) · [Before (L29770)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L29770)

```diff
-       Qa: 0,
+       Mh: 0,
```

#### 3874. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L29788` → after: `L30278`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R30278) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L30278)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L30278) · [Before (L29788)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L29788)

```diff
-   41624: (ee, Qe, je) => {
+   41964: (tt, pt, ht) => {
```

#### 3875. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L29791` → after: `L30281`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R30281) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L30281)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L30281) · [Before (L29791)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L29791)

```diff
-       g: () => ae
+       i: () => At
```

#### 3876. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L29793` → after: `L30283`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R30283) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L30283)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L30283) · [Before (L29793)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L29793)

```diff
-     var le = je(41245);
+     var Lt = ht(41543);
```

#### 3877. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L29796-L29797` → after: `L30286-L30287`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R30286) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L30286-L30287)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L30286-L30287) · [Before (L29796-L29797)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L29796-L29797)

```diff
-       const je = ee.JK,
-         Me = ee.metadata[le.K] * Math.max(Math.abs(je.x), Math.abs(je.y), Math.abs(je.z)),
+       const ht = tt.sm,
+         Rt = tt.metadata[Lt.I] * Math.max(Math.abs(ht.x), Math.abs(ht.y), Math.abs(ht.z)),
```

#### 3878. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L29809` → after: `L30299`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R30299) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L30299)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L30299) · [Before (L29809)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L29809)

```diff
-       return void 0 !== (null === (je = ee.metadata) || void 0 === je ? void 0 : je[le.K]) ? Me(ee, Qe) : (ee.computeWorldMatrix(), ee.isInFrustum(Qe))
+       return void 0 !== (null === (ht = tt.metadata) || void 0 === ht ? void 0 : ht[Lt.I]) ? Rt(tt, pt) : (tt.computeWorldMatrix(), tt.isInFrustum(pt))
```

#### 3879. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L29812` → after: `L30302`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R30302) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L30302)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L30302) · [Before (L29812)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L29812)

```diff
-   41513: (ee, Qe, je) => {
+   41868: (tt, pt, ht) => {
```

#### 3880. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L29816-L29817` → after: `L30305-L30307`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R30305) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L30305-L30307)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L30305-L30307) · [Before (L29816-L29817)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L29816-L29817)

```diff
-       f: () => ne,
-       j: () => Ye
+       h: () => At,
+       l: () => Ut,
+       p: () => Gt
```

#### 3881. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L29836` → after: `L30326`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R30326) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L30326)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L30326) · [Before (L29836)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L29836)

```diff
-       return "function" === typeof ee && null !== (Qe = ee[Me]) && void 0 !== Qe ? Qe : null
+       return "function" === typeof tt && null !== (pt = tt[Rt]) && void 0 !== pt ? pt : null
```

#### 3882. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L29839` → after: `L30329`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R30329) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L30329)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L30329) · [Before (L29839)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L29839)

```diff
-   41262: (ee, Qe, je) => {
+   41560: (tt, pt, ht) => {
```

#### 3883. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L29887` → after: `L30377`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R30377) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L30377)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L30377) · [Before (L29887)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L29887)

```diff
-   41798: (ee, Qe, je) => {
+   42123: (tt, pt, ht) => {
```

#### 3884. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L29889` → after: `L30379`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R30379) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L30379)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L30379) · [Before (L29889)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L29889)

```diff
-       d: () => Ke
+       e: () => mt
```

#### 3885. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L29891-L29896` → after: `L30381-L30386`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R30381) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L30381-L30386)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L30381-L30386) · [Before (L29891-L29896)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L29891-L29896)

```diff
-     var le = je(40907),
-       Me = je(41789),
-       ae = je(41218),
-       Re = je(41087),
-       ne = je(41238),
-       Ye = je(41780);
+     var Lt = ht(41223),
+       Rt = ht(42119),
+       At = ht(41515),
+       bt = ht(41376),
+       Ut = ht(41533),
+       Gt = ht(42104);
```

#### 3886. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L29898-L29899` → after: `L30388-L30389`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R30388) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L30388-L30389)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L30388-L30389) · [Before (L29898-L29899)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L29898-L29899)

```diff
-     var oe = je(41208);
-     class Ke extends oe.e {
+     var kt = ht(41501);
+     class mt extends kt.d {
```

#### 3887. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L29901` → after: `L30391`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R30391) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L30391)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L30391) · [Before (L29901)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L29901)

```diff
-         super(ee, Qe, je), this.model = le, this.owned = Me, this.tN = Re, this.sideOrientation = void 0, this.eZ = {}, this._userInstancedBuffersStorage = void 0, this.OE = !1, this.Foe = null, this.instances = [], this._thinInstanceDataStorage = {
+         super(tt, pt, ht), this.model = Lt, this.owned = Rt, this.CK = bt, this.sideOrientation = void 0, this.R6 = {}, this._userInstancedBuffersStorage = void 0, this.qJ = !1, this.ckt = null, this.instances = [], this._thinInstanceDataStorage = {
```

#### 3888. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L29906` → after: `L30396`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R30396) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L30396)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L30396) · [Before (L29906)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L29906)

```diff
-         }, this.uMe = !1, this.forcedInstanceCount = 0, this.isUnIndexed = !1, this.hasVertexAlpha = !1, this.applyFog = !0, this.useVertexColors = !0, this.lf = !1, this.receiveShadows = !1, this.skeleton = null, this.morphTargetManager = null, this.isBlocked = !1, this.geometry … [truncated]
+         }, this.hAt = !1, this.forcedInstanceCount = 0, this.isUnIndexed = !1, this.hasVertexAlpha = !1, this.applyFog = !0, this.useVertexColors = !0, this.Sr = !1, this.receiveShadows = !1, this.skeleton = null, this.morphTargetManager = null, this.isBlocked = !1, this.geometry … [truncated]
```

#### 3889. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L29910` → after: `L30400`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R30400) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L30400)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L30400) · [Before (L29910)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L29910)

```diff
-         ne.create(this.row, 0, ae.e.isVisible), le && ne.setBounds(this.row, le.boundsMin, le.boundsMax), this.materialIndices = new Array(Re.length / 4).fill(0), this.sideOrientation = ee.yE().useRightHandedSystem ? 0 : 1, this.material = null
+         Ut.create(this.row, 0, At.c.isVisible), Lt && Ut.setBounds(this.row, Lt.boundsMin, Lt.boundsMax), this.materialIndices = new Array(bt.length / 4).fill(0), this.sideOrientation = tt.bJ().useRightHandedSystem ? 0 : 1, this.material = null
```

#### 3890. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L29913` → after: `L30403`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R30403) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L30403)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L30403) · [Before (L29913)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L29913)

```diff
-         return this.meshFlag(ae.e.alwaysSelect)
+         return this.meshFlag(At.c.alwaysSelect)
```

#### 3891. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L29916` → after: `L30406`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R30406) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L30406)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L30406) · [Before (L29916)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L29916)

```diff
-         this.CK.model.meshes.setFlag(this.row, ae.e.alwaysSelect, ee)
+         this.Wm.model.meshes.setFlag(this.row, At.c.alwaysSelect, tt)
```

#### 3892. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L29919` → after: `L30409`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R30409) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L30409)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L30409) · [Before (L29919)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L29919)

```diff
-         return this.meshFlag(ae.e.isVisible)
+         return this.meshFlag(At.c.isVisible)
```

#### 3893. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L29922` → after: `L30412`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R30412) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L30412)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L30412) · [Before (L29922)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L29922)

```diff
-         this.CK.model.meshes.setFlag(this.row, ae.e.isVisible, ee)
+         this.Wm.model.meshes.setFlag(this.row, At.c.isVisible, tt)
```

#### 3894. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L29924` → after: `L30414`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R30414) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L30414)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L30414) · [Before (L29924)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L29924)

```diff
-       get Goe() {
+       get Vkt() {
```

#### 3895. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L29928` → after: `L30418`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R30418) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L30418)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L30418) · [Before (L29928)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L29928)

```diff
-         return this.CK.model.meshes.visibility[this.row]
+         return this.Wm.model.meshes.visibility[this.row]
```

#### 3896. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L29931` → after: `L30421`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R30421) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L30421)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L30421) · [Before (L29931)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L29931)

```diff
-         for (const Qe of [this, ...this.instances]) this.CK.model.meshes.setVisibility(Qe.row, ee)
+         for (const pt of [this, ...this.instances]) this.Wm.model.meshes.setVisibility(pt.row, tt)
```

#### 3897. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L29934` → after: `L30424`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R30424) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L30424)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L30424) · [Before (L29934)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L29934)

```diff
-         return this.CK.model.meshes.layer[this.row]
+         return this.Wm.model.meshes.layer[this.row]
```

#### 3898. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L29937` → after: `L30427`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R30427) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L30427)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L30427) · [Before (L29937)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L29937)

```diff
-         for (const Qe of [this, ...this.instances]) this.CK.model.meshes.setLayer(Qe.row, ee)
+         for (const pt of [this, ...this.instances]) this.Wm.model.meshes.setLayer(pt.row, tt)
```

#### 3899. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L29940` → after: `L30430`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R30430) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L30430)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L30430) · [Before (L29940)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L29940)

```diff
-         return this.meshFlag(ae.e.pickable)
+         return this.meshFlag(At.c.pickable)
```

#### 3900. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L29943` → after: `L30433`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R30433) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L30433)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L30433) · [Before (L29943)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L29943)

```diff
-         this.CK.model.meshes.setFlag(this.row, ae.e.pickable, ee)
+         this.Wm.model.meshes.setFlag(this.row, At.c.pickable, tt)
```

#### 3901. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L29950` → after: `L30440`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R30440) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L30440)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L30440) · [Before (L29950)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L29950)

```diff
-         const Qe = "MultiMaterial" === (null === ee || void 0 === ee ? void 0 : ee.getClassName()) ? ee.ole : null,
+         const pt = "MultiMaterial" === (null === tt || void 0 === tt ? void 0 : tt.getClassName()) ? tt.QLt : null,
```

#### 3902. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L29954` → after: `L30444`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R30444) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L30444)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L30444) · [Before (L29954)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L29954)

```diff
-             return null !== (le = Me && (0, Re.fb)(Me)) && void 0 !== le ? le : null
+             return null !== (Lt = Rt && (0, bt.$)(Rt)) && void 0 !== Lt ? Lt : null
```

#### 3903. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L29956-L29957` → after: `L30446-L30447`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R30446) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L30446-L30447)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L30446-L30447) · [Before (L29956-L29957)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L29956-L29957)

```diff
-           le = new ae.h(this, this.model, this.tN, je);
-         for (const Me of [this, ...this.instances]) this.CK.model.meshes.setParts(Me.row, le)
+           Lt = new At.f(this, this.model, this.CK, ht);
+         for (const Rt of [this, ...this.instances]) this.Wm.model.meshes.setParts(Rt.row, Lt)
```

#### 3904. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L29959` → after: `L30449`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R30449) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L30449)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L30449) · [Before (L29959)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L29959)

```diff
-       get kje() {
+       get LLt() {
```

#### 3905. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L29962` → after: `L30452`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R30452) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L30452)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L30452) · [Before (L29962)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L29962)

```diff
-       set kje(ee) {
+       set LLt(tt) {
```

#### 3906. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L29969` → after: `L30459`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R30459) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L30459)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L30459) · [Before (L29969)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L29969)

```diff
-         return (this.forcedInstanceCount || this.kje) > 0
+         return (this.forcedInstanceCount || this.LLt) > 0
```

#### 3907. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L29973` → after: `L30463`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R30463) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L30463)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L30463) · [Before (L29973)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L29973)

```diff
-         return this.CK.yE().Dw()
+         return this.Wm.bJ().Vr()
```

#### 3908. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L29976` → after: `L30466`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R30466) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L30466)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L30466) · [Before (L29976)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L29976)

```diff
-         return this.CK.model.meshes.parts[this.row]
+         return this.Wm.model.meshes.parts[this.row]
```

#### 3909. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L29983` → after: `L30473`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R30473) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L30473)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L30473) · [Before (L29983)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L29983)

```diff
-         } = null !== (ee = this.model) && void 0 !== ee ? ee : {
+         } = null !== (tt = this.model) && void 0 !== tt ? tt : {
```

#### 3910. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L29992` → after: `L30482`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R30482) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L30482)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L30482) · [Before (L29992)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L29992)

```diff
-             Ye = .5 * le.Qf.Distance(ee, Qe);
+             Gt = .5 * Lt.ar.Distance(tt, pt);
```

#### 3911. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L29994` → after: `L30484`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R30484) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L30484)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L30484) · [Before (L29994)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L29994)

```diff
-             ae.yje(Number.MAX_VALUE), Re.yje(-Number.MAX_VALUE);
+             At.Eht(Number.MAX_VALUE), bt.Eht(-Number.MAX_VALUE);
```

#### 3912. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L29999` → after: `L30489`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R30489) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L30489)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L30489) · [Before (L29999)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L29999)

```diff
-               le.Qf.CheckExtends(le.Qf.TransformCoordinatesFromFloatsToRef(ne, Ye, re, je, new le.Qf), ae, Re)
+               Lt.ar.CheckExtends(Lt.ar.TransformCoordinatesFromFloatsToRef(Ut, Gt, et, ht, new Lt.ar), At, bt)
```

#### 3913. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L30001-L30002` → after: `L30491-L30492`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R30491) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L30491-L30492)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L30491-L30492) · [Before (L30001-L30002)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L30001-L30002)

```diff
-             ne = le.Qf.TransformCoordinates(Me, je);
-             const oe = le.Qf.TransformNormalFromFloatsToRef(1, 1, 1, je, new le.Qf);
+             Ut = Lt.ar.TransformCoordinates(Rt, ht);
+             const kt = Lt.ar.TransformNormalFromFloatsToRef(1, 1, 1, ht, new Lt.ar);
```

#### 3914. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L30016` → after: `L30506`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R30506) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L30506)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L30506) · [Before (L30016)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L30016)

```diff
-             loe: {
+             Dkt: {
```

#### 3915. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L30024` → after: `L30514`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R30514) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L30514)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L30514) · [Before (L30024)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L30024)

```diff
-         }(le.Qf.FromArray(Qe), le.Qf.FromArray(je), this.getWorldMatrix())
+         }(Lt.ar.FromArray(pt), Lt.ar.FromArray(ht), this.getWorldMatrix())
```

#### 3916. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L30027` → after: `L30517`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R30517) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L30517)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L30517) · [Before (L30027)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L30027)

```diff
-         return this.wZ().loe.isInFrustum(ee)
+         return this.I6().Dkt.isInFrustum(tt)
```

#### 3917. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L30031` → after: `L30521`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R30521) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L30521)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L30521) · [Before (L30031)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L30031)

```diff
-         return null !== (ee = null === (Qe = this.model) || void 0 === Qe ? void 0 : Qe.vertexCount) && void 0 !== ee ? ee : 0
+         return null !== (tt = null === (pt = this.model) || void 0 === pt ? void 0 : pt.vertexCount) && void 0 !== tt ? tt : 0
```

#### 3918. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L30050` → after: `L30540`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R30540) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L30540)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L30540) · [Before (L30050)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L30050)

```diff
-         return Re === ne.c && 0 === le && Me === 4 * ae && (Array.isArray(je) || je instanceof Float32Array) && je.length === this.model.vertexCount * ae ? je : (0, ne.f)(Qe, this.model.vertexCount)
+         return bt === Ut.c && 0 === Lt && Rt === 4 * At && (Array.isArray(ht) || ht instanceof Float32Array) && ht.length === this.model.vertexCount * At ? ht : (0, Ut.j)(pt, this.model.vertexCount)
```

#### 3919. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L30059` → after: `L30549`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R30549) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L30549)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L30549) · [Before (L30059)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L30059)

```diff
-         }))) && void 0 !== ee ? ee : []
+         }))) && void 0 !== tt ? tt : []
```

#### 3920. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L30061` → after: `L30551`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R30551) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L30551)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L30551) · [Before (L30061)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L30061)

```diff
-       xRe() {
+       UUt() {
```

#### 3921. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L30063` → after: `L30553`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R30553) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L30553)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L30553) · [Before (L30063)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L30063)

```diff
-         return null !== (ee = null === (Qe = this.model) || void 0 === Qe ? void 0 : Qe.indexData) && void 0 !== ee ? ee : []
+         return null !== (tt = null === (pt = this.model) || void 0 === pt ? void 0 : pt.indexData) && void 0 !== tt ? tt : []
```

#### 3922. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L30075` → after: `L30565`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R30565) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L30565)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L30565) · [Before (L30075)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L30075)

```diff
-           return null !== (Qe = this.getVerticesData(ee)) && void 0 !== Qe ? Qe : void 0
+           return null !== (pt = this.getVerticesData(tt)) && void 0 !== pt ? pt : void 0
```

#### 3923. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L30081` → after: `L30571`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R30571) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L30571)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L30571) · [Before (L30081)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L30081)

```diff
-         return (0, Ye.f)({
+         return (0, Gt.j)({
```

#### 3924. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L30084` → after: `L30574`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R30574) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L30574)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L30574) · [Before (L30084)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L30084)

```diff
-           indices: null !== (Qe = this.model.indexData) && void 0 !== Qe ? Qe : [],
+           indices: null !== (pt = this.model.indexData) && void 0 !== pt ? pt : [],
```

#### 3925. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L30097` → after: `L30587`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R30587) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L30587)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L30587) · [Before (L30097)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L30097)

```diff
-         return this.position = le.Qf.ZeroReadOnly, this.rotation = le.Qf.ZeroReadOnly, this.JK = le.Qf.OneReadOnly, ee && (this.rotationQuaternion = {
+         return this.position = Lt.ar.ZeroReadOnly, this.rotation = Lt.ar.ZeroReadOnly, this.sm = Lt.ar.OneReadOnly, tt && (this.rotationQuaternion = {
```

#### 3926. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L30106` → after: `L30596`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R30596) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L30596)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L30596) · [Before (L30106)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L30106)

```diff
-         je.set(Qe), (0, ne.s)(this.model, je)
+         ht.set(pt), (0, Ut.r)(this.model, ht)
```

#### 3927. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L30109` → after: `L30599`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R30599) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L30599)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L30599) · [Before (L30109)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L30109)

```diff
-         (0, ne.i)(ee), this.owned && (0, ne.r)(this.model), this.model = ee, this.owned = !0, Qe !== this.tN && (this.tN = Qe, this.materialIndices = new Array(Qe.length / 4).fill(0), this.partBoxes = null), this.CK.model.meshes.setBounds(this.row, ee.boundsMin, ee.boundsMax), th … [truncated]
+         (0, Ut.m)(tt), this.owned && (0, Ut.q)(this.model), this.model = tt, this.owned = !0, pt !== this.CK && (this.CK = pt, this.materialIndices = new Array(pt.length / 4).fill(0), this.partBoxes = null), this.Wm.model.meshes.setBounds(this.row, tt.boundsMin, tt.boundsMax), th … [truncated]
```

#### 3928. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L30112` → after: `L30602`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R30602) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L30602)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L30602) · [Before (L30112)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L30112)

```diff
-         return new we(this, this.CK, ee, this.CK.yE().getUniqueId(), this.model, !1, this.tN)
+         return new rt(this, this.Wm, tt, this.Wm.bJ().getUniqueId(), this.model, !1, this.CK)
```

#### 3929. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L30115` → after: `L30605`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R30605) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L30605)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L30605) · [Before (L30115)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L30115)

```diff
-         const Qe = new Ke(this.CK, ee, this.CK.yE().getUniqueId(), this.model, !1, this.tN);
+         const pt = new mt(this.Wm, tt, this.Wm.bJ().getUniqueId(), this.model, !1, this.CK);
```

#### 3930. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L30117` → after: `L30607`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R30607) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L30607)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L30607) · [Before (L30117)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L30117)

```diff
-         return Ae(je = this, le = Qe), le.parent = je.parent, le.sG(je.isEnabled(!1)),
+         return Ot(ht = this, Lt = pt), Lt.parent = ht.parent, Lt.RD(ht.isEnabled(!1)),
```

#### 3931. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L30125` → after: `L30615`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R30615) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L30615)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L30615) · [Before (L30125)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L30125)

```diff
-         (0, Me.d)()
+         (0, Rt.e)()
```

#### 3932. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L30133` → after: `L30623`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R30623) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L30623)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L30623) · [Before (L30133)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L30133)

```diff
-         for (const ae of [this, ...this.instances]) ae.eZ[ee] = null;
+         for (const At of [this, ...this.instances]) At.R6[tt] = null;
```

#### 3933. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L30156-L30157` → after: `L30646-L30647`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R30646) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L30646-L30647)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L30646-L30647) · [Before (L30156-L30157)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L30156-L30157)

```diff
-         const Qe = null === (ee = this.Foe) || void 0 === ee ? void 0 : ee.instances;
-         null === Qe || void 0 === Qe || Qe.splice(Qe.indexOf(this), 1), this.owned && (0, ne.r)(this.model)
+         const pt = null === (tt = this.ckt) || void 0 === tt ? void 0 : tt.instances;
+         null === pt || void 0 === pt || pt.splice(pt.indexOf(this), 1), this.owned && (0, Ut.q)(this.model)
```

#### 3934. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L30173` → after: `L30663`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R30663) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L30663)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L30663) · [Before (L30173)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L30173)

```diff
-           const ee = null !== Qe && void 0 !== Qe ? Qe : ie.length / Me;
+           const tt = null !== pt && void 0 !== pt ? pt : Tt.length / Rt;
```

#### 3935. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L30186-L30187` → after: `L30676-L30677`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R30676) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L30676-L30677)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L30676-L30677) · [Before (L30186-L30187)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L30186-L30187)

```diff
-         } = ee, oe = re ? (0, ne.o)(Me, ((ee, Qe) => re[3 * ee + Qe])) : [ae, Re];
-         this.replaceModel(new ne.d(Ye, le, Me, oe[0], oe[1]), this.tN)
+         } = tt, kt = et ? (0, Ut.p)(Rt, ((tt, pt) => et[3 * tt + pt])) : [At, bt];
+         this.replaceModel(new Ut.g(Gt, Lt, Rt, kt[0], kt[1]), this.CK)
```

#### 3936. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L30194` → after: `L30684`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R30684) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L30684)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L30684) · [Before (L30194)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L30194)

```diff
-         return 0 !== (this.CK.model.meshes.flags[this.row] & ee)
+         return 0 !== (this.Wm.model.meshes.flags[this.row] & tt)
```

#### 3937. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L30197` → after: `L30687`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R30687) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L30687)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L30687) · [Before (L30197)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L30197)

```diff
-     const ie = ["billboardMode", "infiniteDistance", "isVisible", "AN", "ef", "visibility", "renderingGroupId", "sideOrientation", "uMe", "hasVertexAlpha", "applyFog", "useVertexColors", "layerMask", "isUnIndexed", "receiveShadows", "lf", "metadata"];
+     const Tt = ["billboardMode", "infiniteDistance", "isVisible", "GK", "zr", "visibility", "renderingGroupId", "sideOrientation", "hAt", "hasVertexAlpha", "applyFog", "useVertexColors", "layerMask", "isUnIndexed", "receiveShadows", "Sr", "metadata"];
```

#### 3938. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L30200` → after: `L30690`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R30690) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L30690)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L30690) · [Before (L30200)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L30200)

```diff
-       Qe.position = ee.position, Qe.rotation = ee.rotation, ee.rotationQuaternion && (Qe.rotationQuaternion = ee.rotationQuaternion), Qe.JK = ee.JK
+       pt.position = tt.position, pt.rotation = tt.rotation, tt.rotationQuaternion && (pt.rotationQuaternion = tt.rotationQuaternion), pt.sm = tt.sm
```

#### 3939. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L30205` → after: `L30695`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R30695) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L30695)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L30695) · [Before (L30205)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L30205)

```diff
-         super(...je), this.Foe = ee, this.OE = !0, ee.instances.push(this);
+         super(...ht), this.ckt = tt, this.qJ = !0, tt.instances.push(this);
```

#### 3940. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L30208-L30209` → after: `L30698-L30699`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R30698) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L30698-L30699)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L30698-L30699) · [Before (L30208-L30209)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L30208-L30209)

```diff
-         } = this.CK.model;
-         Me.setParts(this.row, Me.parts[ee.row]), this.partBoxes = ee.partBoxes, Me.setVisibility(this.row, ee.visibility), Me.setLayer(this.row, ee.renderingGroupId), Ae(ee, this), this.infiniteDistance = ee.infiniteDistance, Object.assign(this.eZ, ee.eZ), this.parent = ee.parent
+         } = this.Wm.model;
+         Rt.setParts(this.row, Rt.parts[tt.row]), this.partBoxes = tt.partBoxes, Rt.setVisibility(this.row, tt.visibility), Rt.setLayer(this.row, tt.renderingGroupId), Ot(tt, this), this.infiniteDistance = tt.infiniteDistance, Object.assign(this.R6, tt.R6), this.parent = tt.parent
```

#### 3941. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L30212` → after: `L30702`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R30702) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L30702)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L30702) · [Before (L30212)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L30212)

```diff
-         return this.Foe.visibility
+         return this.ckt.visibility
```

#### 3942. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L30216` → after: `L30706`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R30706) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L30706)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L30706) · [Before (L30216)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L30216)

```diff
-         return this.Foe.renderingGroupId
+         return this.ckt.renderingGroupId
```

#### 3943. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L30220` → after: `L30710`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R30710) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L30710)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L30710) · [Before (L30220)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L30220)

```diff
-         return this.Foe.material
+         return this.ckt.material
```

#### 3944. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L30225` → after: `L30715`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R30715) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L30715)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L30715) · [Before (L30225)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L30225)

```diff
-   41208: (ee, Qe, je) => {
+   41501: (tt, pt, ht) => {
```

#### 3945. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L30227` → after: `L30717`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R30717) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L30717)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L30717) · [Before (L30227)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L30227)

```diff
-       e: () => Ke,
+       d: () => mt,
```

#### 3946. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L30229` → after: `L30719`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R30719) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L30719)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L30719) · [Before (L30229)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L30229)

```diff
-       i: () => ie
+       k: () => Tt
```

#### 3947. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L30231-L30233` → after: `L30721-L30723`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R30721) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L30721-L30723)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L30721-L30723) · [Before (L30231-L30233)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L30231-L30233)

```diff
-     var le = je(40907),
-       Me = je(41212),
-       ae = je(41233);
+     var Lt = ht(41223),
+       Rt = ht(41508),
+       At = ht(41531);
```

#### 3948. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L30235` → after: `L30725`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R30725) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L30725)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L30725) · [Before (L30235)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L30235)

```diff
-       ne = new le.Qf;
+       Ut = new Lt.ar;
```

#### 3949. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L30259` → after: `L30749`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R30749) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L30749)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L30749) · [Before (L30259)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L30259)

```diff
-       yje(ee) {
+       Eht(tt) {
```

#### 3950. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L30262` → after: `L30752`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R30752) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L30752)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L30752) · [Before (L30262)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L30262)

```diff
-       qoe(ee, Qe, je) {
+       Jkt(tt, pt, ht) {
```

#### 3951. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L30265` → after: `L30755`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R30755) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L30755)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L30755) · [Before (L30265)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L30265)

```diff
-       XRe() {
+       bUt() {
```

#### 3952. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L30273` → after: `L30763`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R30763) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L30763)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L30763) · [Before (L30273)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L30273)

```diff
-         return new le.Qf(this.x, this.y, this.z)
+         return new Lt.ar(this.x, this.y, this.z)
```

#### 3953. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L30276` → after: `L30766`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R30766) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L30766)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L30766) · [Before (L30276)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L30276)

```diff
-         return new le.Qf(this.x * ee, this.y * ee, this.z * ee)
+         return new Lt.ar(this.x * tt, this.y * tt, this.z * tt)
```

#### 3954. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L30316` → after: `L30806`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R30806) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L30806)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L30806) · [Before (L30316)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L30316)

```diff
-         this.CK = ee, this.name = Qe, this.uniqueId = je, this.row = void 0, this.metadata = null, this.scalingDeterminant = 1, this.sE = new oe, this.onEffectiveEnabledStateChangedObservable = new oe, this.yoe = !1, this.rowPosition = void 0, this.rowScaling = void 0, this.rowRo … [truncated]
+         this.Wm = tt, this.name = pt, this.uniqueId = ht, this.row = void 0, this.metadata = null, this.scalingDeterminant = 1, this.iJ = new kt, this.onEffectiveEnabledStateChangedObservable = new kt, this.Rmt = !1, this.rowPosition = void 0, this.rowScaling = void 0, this.rowRo … [truncated]
```

#### 3955. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L30324` → after: `L30814`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R30814) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L30814)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L30814) · [Before (L30324)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L30324)

```diff
-         })), this.rowScaling = new Ye((() => Me.JK), 3 * ae, ((ee, Qe, je) => {
+         })), this.rowScaling = new Gt((() => Rt.sm), 3 * At, ((tt, pt, ht) => {
```

#### 3956. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L30359` → after: `L30849`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R30849) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L30849)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L30849) · [Before (L30359)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L30359)

```diff
-         } = this.CK.model, je = this.row;
+         } = this.Wm.model, ht = this.row;
```

#### 3957. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L30377` → after: `L30867`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R30867) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L30867)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L30867) · [Before (L30377)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L30377)

```diff
-         return 0 !== (this.CK.model.nodes.flags[this.row] & ae.g.infiniteDistance)
+         return 0 !== (this.Wm.model.nodes.flags[this.row] & At.d.infiniteDistance)
```

#### 3958. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L30380` → after: `L30870`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R30870) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L30870)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L30870) · [Before (L30380)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L30380)

```diff
-         this.CK.model.nodes.setInfiniteDistance(this.row, ee)
+         this.Wm.model.nodes.setInfiniteDistance(this.row, tt)
```

#### 3959. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L30387` → after: `L30877`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R30877) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L30877)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L30877) · [Before (L30387)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L30387)

```diff
-         this.billboard = ee, this.CK.model.nodes.setBillboard(this.row, null !== (Qe = Me.b[ee]) && void 0 !== Qe ? Qe : ae.c.none)
+         this.billboard = tt, this.Wm.model.nodes.setBillboard(this.row, null !== (pt = Rt.c[tt]) && void 0 !== pt ? pt : At.b.none)
```

#### 3960. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L30393` → after: `L30883`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R30883) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L30883)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L30883) · [Before (L30393)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L30393)

```diff
-         if (ee === this.parentNode || this.sw) return;
+         if (tt === this.parentNode || this.Wr) return;
```

#### 3961. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L30395` → after: `L30885`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R30885) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L30885)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L30885) · [Before (L30395)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L30395)

```diff
-         this.leaveParent(), this.parentNode = ee, ee && re(ee) && ee.children.push(this), this.CK.model.nodes.setParent(this.row, -1), (0, Me.f)(this.CK, this, this.row), this.syncEnabled(Qe)
+         this.leaveParent(), this.parentNode = tt, tt && et(tt) && tt.children.push(this), this.Wm.model.nodes.setParent(this.row, -1), (0, Rt.e)(this.Wm, this, this.row), this.syncEnabled(pt)
```

#### 3962. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L30403` → after: `L30893`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R30893) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L30893)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L30893) · [Before (L30403)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L30403)

```diff
-         return 0 !== (this.CK.model.nodes.flags[this.row] & ae.g.enabled) && (!ee || null === this.parentNode || this.parentNode.isEnabled())
+         return 0 !== (this.Wm.model.nodes.flags[this.row] & At.d.enabled) && (!tt || null === this.parentNode || this.parentNode.isEnabled())
```

#### 3963. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L30408` → after: `L30898`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R30898) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L30898)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L30898) · [Before (L30408)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L30408)

```diff
-           this.CK.model.nodes.sG(this.row, ee), this.syncEnabled(Qe)
+           this.Wm.model.nodes.RD(this.row, tt), this.syncEnabled(pt)
```

#### 3964. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L30412` → after: `L30902`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R30902) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L30902)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L30902) · [Before (L30412)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L30412)

```diff
-         return this.CK.model.nodes.worldNow(this.row, this.CK.model.view, Re), le.Matrix.FromArrayToRef(Re, 0, this.dK)
+         return this.Wm.model.nodes.worldNow(this.row, this.Wm.model.view, bt), Lt.Matrix.FromArrayToRef(bt, 0, this.Zm)
```

#### 3965. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L30421-L30422` → after: `L30911-L30912`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R30911) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L30911-L30912)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L30911-L30912) · [Before (L30421-L30422)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L30421-L30422)

```diff
-           Re = le.Qf.TransformNormal(this.rowPosition.clone(), ae.clone().invert()).add(ee.scale(Qe));
-         return this.position = le.Qf.TransformNormal(Re, ae), this
+           bt = Lt.ar.TransformNormal(this.rowPosition.clone(), At.clone().invert()).add(tt.scale(pt));
+         return this.position = Lt.ar.TransformNormal(bt, At), this
```

#### 3966. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L30430` → after: `L30920`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R30920) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L30920)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L30920) · [Before (L30430)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L30430)

```diff
-       Yae() {}
+       TAt() {}
```

#### 3967. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L30433-L30434` → after: `L30923-L30924`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R30923) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L30923-L30924)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L30923-L30924) · [Before (L30433-L30434)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L30433-L30434)

```diff
-         const je = ie(this.CK, ee);
-         return this.CK.model.nodes.setWorldSource(je.row, Qe), je
+         const ht = Tt(this.Wm, tt);
+         return this.Wm.model.nodes.setWorldSource(ht.row, pt), ht
```

#### 3968. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L30446` → after: `L30936`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R30936) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L30936)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L30936) · [Before (L30446)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L30446)

```diff
-         const ee = new le.Qf(Number.MAX_VALUE, Number.MAX_VALUE, Number.MAX_VALUE),
+         const tt = new Lt.ar(Number.MAX_VALUE, Number.MAX_VALUE, Number.MAX_VALUE),
```

#### 3969. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L30454-L30455` → after: `L30944-L30945`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R30944) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L30944-L30945)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L30944-L30945) · [Before (L30454-L30455)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L30454-L30455)

```diff
-             } = Me.wZ();
-             le.Qf.CheckExtends(je.minimumWorld, ee, Qe), le.Qf.CheckExtends(je.maximumWorld, ee, Qe)
+             } = Rt.I6();
+             Lt.ar.CheckExtends(ht.minimumWorld, tt, pt), Lt.ar.CheckExtends(ht.maximumWorld, tt, pt)
```

#### 3970. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L30468` → after: `L30958`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R30958) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L30958)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L30958) · [Before (L30468)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L30468)

```diff
-         return this.CK.yE()
+         return this.Wm.bJ()
```

#### 3971. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L30474` → after: `L30964`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R30964) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L30964)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L30964) · [Before (L30474)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L30474)

```diff
-         return this.sw
+         return this.Wr
```

#### 3972. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L30479` → after: `L30969`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R30969) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L30969)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L30969) · [Before (L30479)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L30479)

```diff
-         if (!this.sw) {
+         if (!this.Wr) {
```

#### 3973. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L30481` → after: `L30971`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R30971) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L30971)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L30971) · [Before (L30481)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L30481)

```diff
-           this.sw = !0, (0, Me.j)(this.CK, this), this.leaveParent(), this.release(), this.sE.notify(), this.sE.clear()
+           this.Wr = !0, (0, Rt.h)(this.Wm, this), this.leaveParent(), this.release(), this.iJ.notify(), this.iJ.clear()
```

#### 3974. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L30501` → after: `L30991`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R30991) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L30991)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L30991) · [Before (L30501)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L30501)

```diff
-       return new Ke(ee, Qe, ee.yE().getUniqueId())
+       return new mt(tt, pt, tt.bJ().getUniqueId())
```

#### 3975. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L30504` → after: `L30994`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R30994) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L30994)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L30994) · [Before (L30504)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L30504)

```diff
-   41305: (ee, Qe, je) => {
+   41621: (tt, pt, ht) => {
```

#### 3976. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L30506-L30509` → after: `L30996-L30999`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R30996) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L30996-L30999)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L30996-L30999) · [Before (L30506-L30509)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L30506-L30509)

```diff
-       b: () => ne,
-       f: () => Ye,
-       j: () => oe,
-       l: () => re,
+       c: () => Ut,
+       e: () => Gt,
+       h: () => kt,
+       k: () => et,
```

#### 3977. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L30512` → after: `L31002`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R31002) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L31002)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L31002) · [Before (L30512)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L30512)

```diff
-     var le = je(41299);
+     var Lt = ht(41607);
```

#### 3978. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L30516` → after: `L31006`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R31006) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L31006)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L31006) · [Before (L30516)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L30516)

```diff
-     le.l;
+     Lt.i;
```

#### 3979. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L30527` → after: `L31017`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R31017) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L31017)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L31017) · [Before (L30527)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L30527)

```diff
-       const Re = le.o;
+       const bt = Lt.j;
```

#### 3980. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L30536` → after: `L31026`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R31026) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L31026)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L31026) · [Before (L30536)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L30536)

```diff
-         for (let Qe = 0; Qe < le.r.length; Qe++) {
+         for (let pt = 0; pt < Lt.l.length; pt++) {
```

#### 3981. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L30538-L30539` → after: `L31028-L31029`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R31028) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L31028-L31029)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L31028-L31029) · [Before (L30538-L30539)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L30538-L30539)

```diff
-           for (let Me = Qe + 1; Me <= le.r.length; Me++) {
-             const ae = 1 << le.r[Me - 1];
+           for (let Rt = pt + 1; Rt <= Lt.l.length; Rt++) {
+             const At = 1 << Lt.l[Rt - 1];
```

#### 3982. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L30544` → after: `L31034`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R31034) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L31034)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L31034) · [Before (L30544)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L30544)

```diff
-               vQ: je
+               Yh: ht
```

#### 3983. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L30553` → after: `L31043`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R31043) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L31043)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L31043) · [Before (L30553)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L30553)

```diff
-       const je = le.h[Qe];
+       const ht = Lt.g[pt];
```

#### 3984. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L30559` → after: `L31049`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R31049) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L31049)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L31049) · [Before (L30559)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L30559)

```diff
-       for (let Re = 0; Re < le.l; Re++) Ae(ee, Re) > 0 && (Me |= 1 << Re);
+       for (let bt = 0; bt < Lt.i; bt++) Ot(tt, bt) > 0 && (Rt |= 1 << bt);
```

#### 3985. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L30561` → after: `L31051`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R31051) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L31051)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L31051) · [Before (L30561)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L30561)

```diff
-       if (Qe === Me) return je[0] = 0, je[1] = ee[le.f], 1;
+       if (pt === Rt) return ht[0] = 0, ht[1] = tt[Lt.d], 1;
```

#### 3986. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L30571` → after: `L31061`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R31061) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L31061)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L31061) · [Before (L30571)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L30571)

```diff
-                 vQ: ee,
+                 Yh: tt,
```

#### 3987. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L30576-L30577` → after: `L31066-L31067`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R31066) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L31066-L31067)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L31066-L31067) · [Before (L30576-L30577)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L30576-L30577)

```diff
-             if ((ae.vQ & ee) === ee && le(ae.vQ, [ae.start, ae.end]), 0 !== (ae.vQ & ee))
-               for (const Qe of Ke) Qe.start < ae.end || 0 !== (ae.vQ & Qe.vQ) || 0 === (Qe.vQ & ee) || ((ae.vQ | Qe.vQ) & ee) !== ee || le(ae.vQ | Qe.vQ, [ae.start, ae.end, Qe.start, Qe.end]);
+             if ((At.Yh & tt) === tt && Lt(At.Yh, [At.start, At.end]), 0 !== (At.Yh & tt))
+               for (const pt of mt) pt.start < At.end || 0 !== (At.Yh & pt.Yh) || 0 === (pt.Yh & tt) || ((At.Yh | pt.Yh) & tt) !== tt || Lt(At.Yh | pt.Yh, [At.start, At.end, pt.start, pt.end]);
```

#### 3988. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L30579` → after: `L31069`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R31069) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L31069)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L31069) · [Before (L30579)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L30579)

```diff
-           return Qe = Me.filter((ee => !Me.some((Qe => Qe !== ee && (Qe.vQ & ee.vQ) === Qe.vQ && Qe.windows.length <= ee.windows.length)))), ie[ee] = Qe, Qe
+           return pt = Rt.filter((tt => !Rt.some((pt => pt !== tt && (pt.Yh & tt.Yh) === pt.Yh && pt.windows.length <= tt.windows.length)))), Tt[tt] = pt, pt
```

#### 3989. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L30582-L30583` → after: `L31072-L31073`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R31072) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L31072-L31073)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L31072-L31073) · [Before (L30582-L30583)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L30582-L30583)

```diff
-         const Ye = re.vQ & ~Qe & Me;
-         for (let Qe = 0; Qe < le.l; Qe++) Ye & 1 << Qe && (je += Ae(ee, Qe));
+         const Gt = et.Yh & ~pt & Rt;
+         for (let pt = 0; pt < Lt.i; pt++) Gt & 1 << pt && (ht += Ot(tt, pt));
```

#### 3990. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L30594` → after: `L31084`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R31084) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L31084)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L31084) · [Before (L30594)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L30594)

```diff
-   41240: (ee, Qe, je) => {
+   41538: (tt, pt, ht) => {
```

#### 3991. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L30596-L30598` → after: `L31086-L31088`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R31086) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L31086-L31088)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L31086-L31088) · [Before (L30596-L30598)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L30596-L30598)

```diff
-       b: () => Re,
-       f: () => re,
-       j: () => Ye
+       e: () => bt,
+       i: () => et,
+       m: () => Gt
```

#### 3992. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L30639` → after: `L31129`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R31129) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L31129)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L31129) · [Before (L30639)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L30639)

```diff
-         this.capacity = void 0, this.count = 0, this.enabled = 0, this.matrices = void 0, this.attributes = void 0, this.rowStride = void 0, this.kinds = void 0, this.Rf = void 0, this.stale = void 0, this.released = !1, this.matrixRow = new Float32Array(16), this.attributeRow =  … [truncated]
+         this.capacity = void 0, this.count = 0, this.enabled = 0, this.matrices = void 0, this.attributes = void 0, this.rowStride = void 0, this.kinds = void 0, this.pf = void 0, this.stale = void 0, this.released = !1, this.matrixRow = new Float32Array(16), this.attributeRow =  … [truncated]
```

#### 3993. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L30647` → after: `L31137`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R31137) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L31137)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L31137) · [Before (L30647)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L30647)

```diff
-         this.capacity = ee, this.kinds = je, this.rowStride = Re, this.matrices = new Float32Array(16 * ee), this.attributes = Re > 0 ? new Float32Array(ee * Re) : null, this.attributeRow = new Float32Array(Re), this.Rf = new le(ee), this.stale = new Me(ee), ae++
+         this.capacity = tt, this.kinds = ht, this.rowStride = bt, this.matrices = new Float32Array(16 * tt), this.attributes = bt > 0 ? new Float32Array(tt * bt) : null, this.attributeRow = new Float32Array(bt), this.pf = new Lt(tt), this.stale = new Rt(tt), At++
```

#### 3994. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L30650` → after: `L31140`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R31140) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L31140)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L31140) · [Before (L30650)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L30650)

```diff
-         this.Rf.grow(this.capacity, ee), this.stale.grow(ee);
+         this.pf.grow(this.capacity, tt), this.stale.grow(tt);
```

#### 3995. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L30683` → after: `L31173`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R31173) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L31173)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L31173) · [Before (L30683)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L30683)

```diff
-   41692: (ee, Qe, je) => {
+   42021: (tt, pt, ht) => {
```

#### 3996. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L30686-L30687` → after: `L31176-L31177`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R31176) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L31176-L31177)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L31176-L31177) · [Before (L30686-L30687)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L30686-L30687)

```diff
-       d: () => Ke,
-       f: () => oe
+       f: () => mt,
+       h: () => kt
```

#### 3997. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L30689-L30693` → after: `L31179-L31183`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R31179) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L31179-L31183)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L31179-L31183) · [Before (L30689-L30693)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L30689-L30693)

```diff
-     var le = je(41158),
-       Me = je(41061),
-       ae = je(41160),
-       Re = je(41069),
-       ne = je(41077);
+     var Lt = ht(41432),
+       Rt = ht(41340),
+       At = ht(41439),
+       bt = ht(41342),
+       Ut = ht(41356);
```

#### 3998. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L30714` → after: `L31204`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R31204) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L31204)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L31204) · [Before (L30714)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L30714)

```diff
-       return `floor(${(0,Re.M)(ee,"animTick","uAnimTick")} / ${(0,Re.pb)(ee,"uTicksPerAnimState")})`
+       return `floor(${(0,bt.N)(tt,"animTick","uAnimTick")} / ${(0,bt.xb)(tt,"uTicksPerAnimState")})`
```

#### 3999. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L30721` → after: `L31211`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R31211) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L31211)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L31211) · [Before (L30721)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L30721)

```diff
-       getUniforms: ee => (0, ae.d)((0, Re.T)(ee) ? re : Ye, "vertex", ee),
+       getUniforms: tt => (0, At.b)((0, bt.V)(tt) ? et : Gt, "vertex", tt),
```

#### 4000. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L30723` → after: `L31213`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R31213) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L31213)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L31213) · [Before (L30723)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L30723)

```diff
-         ee.updateFloat("uAnimTick", (0, le.j)(Qe)), ee.updateFloat("uAnimStatesNum", this.numAnimStates), ee.updateFloat("uTicksPerAnimState", this.ticksPerAnimState)
+         tt.updateFloat("uAnimTick", (0, Lt.e)(pt)), tt.updateFloat("uAnimStatesNum", this.numAnimStates), tt.updateFloat("uTicksPerAnimState", this.ticksPerAnimState)
```

#### 4001. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L30727-L30728` → after: `L31217-L31218`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R31217) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L31217-L31218)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L31217-L31218) · [Before (L30727-L30728)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L30727-L30728)

```diff
-         const je = (0, Re.pb)(Qe, "uAnimStatesNum"),
-           le = (0, Re.zb)(Qe, "vMainUV1");
+         const ht = (0, bt.xb)(pt, "uAnimStatesNum"),
+           Lt = (0, bt.Jb)(pt, "vMainUV1");
```

#### 4002. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L30730` → after: `L31220`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R31220) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L31220)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L31220) · [Before (L30730)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L30730)

```diff
-           CUSTOM_VERTEX_MAIN_END: `\n                ${(0,Re.w)(Qe,"float","frameTick",Ke(Qe))}\n                ${(0,Re.w)(Qe,"float","animTexIndex",(0,Re.Z)(Qe,"frameTick",je))}\n                ${le}.y = (${le}.y + animTexIndex) / ${je};\n            `
+           CUSTOM_VERTEX_MAIN_END: `\n                ${(0,bt.s)(pt,"float","frameTick",mt(pt))}\n                ${(0,bt.s)(pt,"float","animTexIndex",(0,bt.X)(pt,"frameTick",ht))}\n                ${Lt}.y = (${Lt}.y + animTexIndex) / ${ht};\n            `
```

#### 4003. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L30732` → after: `L31222`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R31222) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L31222)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L31222) · [Before (L30732)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L30732)

```diff
-           [(0, Re.x)(Qe)]: `baseColor = ${(0,Re.db)(Qe,"diffuseSampler",(0,Re.J)(Qe,"vMainUV1"))};`
+           [(0, bt.v)(pt)]: `baseColor = ${(0,bt.db)(pt,"diffuseSampler",(0,bt.L)(pt,"vMainUV1"))};`
```

#### 4004. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L30736` → after: `L31226`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R31226) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L31226)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L31226) · [Before (L30736)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L30736)

```diff
-     (0, ne.l)(ie)
+     (0, Ut.j)(Tt)
```

#### 4005. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L30738` → after: `L31228`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R31228) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L31228)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L31228) · [Before (L30738)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L30738)

```diff
-   41874: (ee, Qe, je) => {
+   42218: (tt, pt, ht) => {
```

#### 4006. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L30742-L30746` → after: `L31232-L31236`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R31232) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L31232-L31236)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L31232-L31236) · [Before (L30742-L30746)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L30742-L30746)

```diff
-     var le = je(41175),
-       Me = je(41061),
-       ae = je(41160),
-       Re = je(41069),
-       ne = je(41077);
+     var Lt = ht(41463),
+       Rt = ht(41340),
+       At = ht(41439),
+       bt = ht(41342),
+       Ut = ht(41356);
```

#### 4007. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L30756` → after: `L31246`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R31246) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L31246)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L31246) · [Before (L30756)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L30756)

```diff
-         getUniforms: ee => (0, ae.d)(Ye, "vertex", ee),
+         getUniforms: tt => (0, At.b)(Gt, "vertex", tt),
```

#### 4008. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L30766` → after: `L31256`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R31256) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L31256)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L31256) · [Before (L30766)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L30766)

```diff
-             const ee = (0, Re.zb)(Qe, "vMainUV1");
+             const tt = (0, bt.Jb)(pt, "vMainUV1");
```
