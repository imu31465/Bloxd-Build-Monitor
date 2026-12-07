# Changed — Bundle Modifications Report (Part 023 / 165)

- **Updated at**: `2026-12-08T03:49 JST`
- **Part**: `23 / 165` (**406** changed item(s) on this page)
- **Navigation**: [Index (`changes/changed.md`)](../changed.md) · [← Part 022](part-022.md) · [Part 024 →](part-024.md)

## `bloxd.io` · `bundles/bloxd.io/chunks/js/116.js` (c6caxy.bad429cd → 0b7cto.2022fe5f · continued)

- **File**: `bundles/bloxd.io/chunks/js/116.js` (3919 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6)

#### 442. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L4135` → after: `L4033`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R4033) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L4033)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/116.js#L4033) · [Before (L4135)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/116.js#L4135)

```diff
-           return Qb >= 1 ? bb : 1 - (1 - bb) ** Qb
+           return gx >= 1 ? xx : 1 - (1 - xx) ** gx
```

#### 443. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L4143` → after: `L4041`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R4041) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L4041)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/116.js#L4041) · [Before (L4143)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/116.js#L4143)

```diff
-         return Yb < 1e-4 ? bb : Math.max(Qb + Yb * Lb, Math.min(bb, 1.2))
+         return Zx < 1e-4 ? xx : Math.max(gx + Zx * px, Math.min(xx, 1.2))
```

#### 444. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L4145` → after: `L4043`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R4043) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L4043)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/116.js#L4043) · [Before (L4145)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/116.js#L4145)

```diff
-       iLb() {
+       kxx() {
```

#### 445. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L4164` → after: `L4062`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R4062) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L4062)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/116.js#L4062) · [Before (L4164)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/116.js#L4164)

```diff
-       this.lLb = !1, this.NLb = !1, this.sLb = 1, this.xLb = 0, this.zLb = 10, this.PLb = 10, this.gLb = 0, this.JLb = .2
+       this.axx = !1, this.wxx = !1, this.Nxx = 1, this.lxx = 0, this.Ixx = 10, this.cxx = 10, this.vxx = 0, this.dxx = .2
```

#### 446. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L4170-L4173` → after: `L4068-L4071`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R4068) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L4068-L4071)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/116.js#L4068-L4071) · [Before (L4170-L4173)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/116.js#L4170-L4173)

```diff
-         Lb = Object.assign({}, new RV, Lb), this.gw = bb, this.zLb = +Lb.zLb, this.PLb = +Lb.PLb, this.lLb = !!Lb.lLb, this.NLb = !!Lb.NLb, this.sLb = Lb.sLb, this.xLb = Lb.xLb, this.heading = 0, this.pitch = 0, this.TF = 0, this.rk = ab().create(), this.eLb = this.gw.OE.KLb(["po … [truncated]
-         var Qb = .9 * bb.OE.pLb(bb.i_).height;
-         bb.OE.R_(this.eLb, "lE", {
-           XG: bb.i_,
+         px = Object.assign({}, new AP, px), this.Va = xx, this.Ixx = +px.Ixx, this.cxx = +px.cxx, this.axx = !!px.axx, this.wxx = !!px.wxx, this.Nxx = px.Nxx, this.lxx = px.lxx, this.heading = 0, this.pitch = 0, this.ws = 0, this.YI = vx().create(), this.Yxx = this.Va.ZH.qxx(["po … [truncated]
+         var gx = .9 * xx.ZH.hxx(xx.rM).height;
+         xx.ZH.iG(this.Yxx, "uC", {
+           CN: xx.rM,
```

#### 447. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L4175` → after: `L4073`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R4073) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L4073)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/116.js#L4073) · [Before (L4175)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/116.js#L4175)

```diff
-         }), this.MLb = Lb.gLb, this.JLb = Lb.JLb, this.oLb = Lb.gLb, this.mLb = {
+         }), this.nxx = px.vxx, this.dxx = px.dxx, this.oxx = px.vxx, this.gxx = {
```

#### 448. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L4178-L4187` → after: `L4076-L4085`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R4076) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L4076-L4085)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/116.js#L4076-L4085) · [Before (L4178-L4187)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/116.js#L4178-L4187)

```diff
-         }, this.jLb = null, this.targetX = 0, this.targetY = 0, this.cameraRotationOffset = [0, 0, 0], this.cameraPositionOffset = [0, 0, 0], this.ILb = new sH(this), this.ELb = ab().nT(0, 0, 1), this.OLb = ab().nT(0, 0, 1), this.wbb = !1, this.BLb = {
-           HZ: 0,
-           bZ: 0,
-           Rbb: 0,
-           bLb: 0,
-           fR: 0,
-           Vk: 0
-         }, this.hLb = NaN, this.yR = null, this.Y_ = [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0], this.tLb = new vV, this.qLb = 1 / 0, this.uLb = null, this.cLb = null, this.yLb = null, this.DLb = null
-       }
-       ULb() {
+         }, this.Lxx = null, this.targetX = 0, this.targetY = 0, this.cameraRotationOffset = [0, 0, 0], this.cameraPositionOffset = [0, 0, 0], this.Txx = new hU(this), this.Cxx = vx().pa(0, 0, 1), this.Hxx = vx().pa(0, 0, 1), this.E1 = !1, this.Bxx = {
+           vx: 0,
+           pW: 0,
+           y_: 0,
+           M_: 0,
+           iW: 0,
+           lI: 0
+         }, this.exx = NaN, this.cV = null, this.GV = [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0], this.Xxx = new RP, this.Dxx = 1 / 0, this.Jxx = null, this.Qxx = null, this.Kxx = null, this.txx = null
+       }
+       Oxx() {
```

#### 449. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L4189-L4190` → after: `L4087-L4088`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R4087) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L4087-L4088)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/116.js#L4087-L4088) · [Before (L4189-L4190)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/116.js#L4189-L4190)

```diff
-         var Lb = this.gw.OE.pLb(this.eLb);
-         ab().copy(bb, Lb.ZLb);
+         var px = this.Va.ZH.hxx(this.Yxx);
+         vx().copy(xx, px.Vxx);
```

#### 450. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L4192` → after: `L4090`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R4090) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L4090)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/116.js#L4090) · [Before (L4192)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/116.js#L4192)

```diff
-         return 0 === Qb[0] && 0 === Qb[1] && 0 === Qb[2] || 0 === this.oLb || SH(this, bb, this.heading), bb
+         return 0 === gx[0] && 0 === gx[1] && 0 === gx[2] || 0 === this.oxx || FU(this, xx, this.heading), xx
```

#### 451. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L4194` → after: `L4092`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R4092) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L4092)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/116.js#L4092) · [Before (L4194)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/116.js#L4194)

```diff
-       nLb() {
+       Mxx() {
```

#### 452. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L4196-L4199` → after: `L4094-L4097`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R4094) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L4094-L4097)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/116.js#L4094-L4097) · [Before (L4196-L4199)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/116.js#L4196-L4199)

```diff
-         var Lb = this.ULb(bb);
-         if (0 === this.oLb) return Lb;
-         const Qb = this.gw.bloxd.vLb(this.gw.i_);
-         return ab().vT(Lb, Lb, this.ELb, -this.oLb * Qb)
+         var px = this.Oxx(xx);
+         if (0 === this.oxx) return px;
+         const gx = this.Va.bloxd.Gxx(this.Va.rM);
+         return vx().wa(px, px, this.Cxx, -this.oxx * gx)
```

#### 453. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L4201-L4202` → after: `L4099-L4100`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R4099) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L4099-L4100)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/116.js#L4099-L4100) · [Before (L4201-L4202)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/116.js#L4201-L4202)

```diff
-       RLb(bb) {
-         return this.nLb(bb)
+       Sxx(xx) {
+         return this.Mxx(xx)
```

#### 454. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L4204-L4205` → after: `L4102-L4103`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R4102) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L4102-L4103)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/116.js#L4102-L4103) · [Before (L4204-L4205)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/116.js#L4204-L4205)

```diff
-       dLb() {
-         var bb = this.ULb(),
+       uxx() {
+         var xx = this.Oxx(),
```

#### 455. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L4207` → after: `L4105`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R4105) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L4105)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/116.js#L4105) · [Before (L4207)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/116.js#L4207)

```diff
-         return this.gw.bQb(bb, Lb)
+         return this.Va.ixx(xx, px)
```

#### 456. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L4210` → after: `L4108`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R4108) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L4108)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/116.js#L4108) · [Before (L4210)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/116.js#L4210)

```diff
-         var bb = this.nLb(),
+         var xx = this.Mxx(),
```

#### 457. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L4212` → after: `L4110`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R4110) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L4110)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/116.js#L4110) · [Before (L4212)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/116.js#L4212)

```diff
-         return this.gw.bQb(bb, Lb)
+         return this.Va.ixx(xx, px)
```

#### 458. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L4214-L4215` → after: `L4112-L4113`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R4112) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L4112-L4113)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/116.js#L4112-L4113) · [Before (L4214-L4215)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/116.js#L4214-L4215)

```diff
-       LQb() {
-         return (0, DV.e)(this.heading, this.pitch - Math.PI / 2)
+       rxx() {
+         return (0, rP.b)(this.heading, this.pitch - Math.PI / 2)
```

#### 459. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L4217-L4219` → after: `L4115-L4117`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R4115) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L4115-L4117)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/116.js#L4115-L4117) · [Before (L4217-L4219)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/116.js#L4217-L4219)

```diff
-       YQb = ab().create();
-       VQb() {
-         return ab().copy(this.YQb, this.OLb)
+       Exx = vx().create();
+       jxx() {
+         return vx().copy(this.Exx, this.Hxx)
```

#### 460. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L4221-L4222` → after: `L4119-L4120`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R4119) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L4119-L4120)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/116.js#L4119-L4120) · [Before (L4221-L4222)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/116.js#L4221-L4222)

```diff
-       HQb() {
-         return ab().copy(this.YQb, this.ELb)
+       Rxx() {
+         return vx().copy(this.Exx, this.Cxx)
```

#### 461. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L4224-L4226` → after: `L4122-L4124`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R4122) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L4122-L4124)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/116.js#L4122-L4124) · [Before (L4224-L4226)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/116.js#L4224-L4226)

```diff
-       SQb(bb, Lb, Qb) {
-         var Yb = this.Y_;
-         return Yb[0] = bb, Yb[1] = Lb, Yb[2] = Qb.dx, Yb[3] = Qb.dy, Yb[7] = this.BLb.HZ, Yb[8] = this.BLb.bZ, Yb[9] = function(bb) {
+       Axx(xx, px, gx) {
+         var Zx = this.GV;
+         return Zx[0] = xx, Zx[1] = px, Zx[2] = gx.dx, Zx[3] = gx.dy, Zx[7] = this.Bxx.vx, Zx[8] = this.Bxx.pW, Zx[9] = function(xx) {
```

#### 462. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L4230-L4231` → after: `L4128-L4129`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R4128) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L4128-L4129)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/116.js#L4128-L4129) · [Before (L4230-L4231)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/116.js#L4230-L4231)

```diff
-       rQb(bb, Lb, Qb, Yb) {
-         bb[4] = Qb, bb[5] = Yb, bb[6] = Lb, this.yR && this.yR(bb)
+       ppx(xx, px, gx, Zx) {
+         xx[4] = gx, xx[5] = Zx, xx[6] = px, this.cV && this.cV(xx)
```

#### 463. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L4233` → after: `L4131`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R4131) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L4131)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/116.js#L4131) · [Before (L4233)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/116.js#L4233)

```diff
-       WLb() {
+       Wxx() {
```

#### 464. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L4236-L4237` → after: `L4134-L4135`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R4134) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L4134-L4135)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/116.js#L4134-L4135) · [Before (L4236-L4237)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/116.js#L4236-L4237)

```diff
-           dx: this.mLb.dx,
-           dy: this.mLb.dy
+           dx: this.gxx.dx,
+           dy: this.gxx.dy
```

#### 465. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L4239` → after: `L4137`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R4137) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L4137)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/116.js#L4137) · [Before (L4239)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/116.js#L4239)

```diff
-         this.mLb.dx = this.mLb.dy = 0;
+         this.gxx.dx = this.gxx.dy = 0;
```

#### 466. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L4244-L4248` → after: `L4142-L4146`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R4142) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L4142-L4146)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/116.js#L4142-L4146) · [Before (L4244-L4248)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/116.js#L4244-L4248)

```diff
-           return "number" === typeof bb ? bb : performance.now()
-         }()) - this.hLb, this.hLb = Yb);
-         var Vb = !bb && this.yR ? this.SQb(Yb, Qb, Lb) : null;
-         const Hb = this.yLb ? this.yLb() : 0,
-           Sb = this.DLb ? this.DLb() : null,
+           return "number" === typeof xx ? xx : performance.now()
+         }()) - this.exx, this.exx = Zx);
+         var Px = !xx && this.cV ? this.Axx(Zx, gx, px) : null;
+         const Ux = this.Kxx ? this.Kxx() : 0,
+           bx = this.txx ? this.txx() : null,
```

#### 467. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L4250-L4254` → after: `L4148-L4152`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R4148) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L4148-L4152)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/116.js#L4148-L4152) · [Before (L4250-L4254)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/116.js#L4250-L4254)

```diff
-         var fb, mb = this.sLb;
-         if (this.gw.container.I3 && (this.gw.container.R7 || (mb *= this.xLb)), 0 === mb && 0 === Hb && !rb) return bb || tY(this.BLb), void(Vb && this.rQb(Vb, jY, 0, 0));
-         if (this.wbb) {
-           if (this.wbb = !1, bb || (tY(fb = this.BLb), fb.HZ = fb.bZ = 0), 0 === Hb && !rb) return void(Vb && this.rQb(Vb, OY, 0, 0));
-           mb = 0, Vb && this.rQb(Vb, OY, 0, 0), Vb = null
+         var fx, zx = this.Nxx;
+         if (this.Va.container.TE && (this.Va.container.qE || (zx *= this.lxx)), 0 === zx && 0 === Ux && !Fx) return xx || OZ(this.Bxx), void(Px && this.ppx(Px, DZ, 0, 0));
+         if (this.E1) {
+           if (this.E1 = !1, xx || (OZ(fx = this.Bxx), fx.vx = fx.pW = 0), 0 === Ux && !Fx) return void(Px && this.ppx(Px, KZ, 0, 0));
+           zx = 0, Px && this.ppx(Px, KZ, 0, 0), Px = null
```

#### 468. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L4262-L4263` → after: `L4160-L4161`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R4160) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L4160-L4161)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/116.js#L4160-L4161) · [Before (L4262-L4263)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/116.js#L4262-L4263)

```diff
-                 if (bb.Vk += Vb, bb.Vk <= 16) return 0 === bb.Rbb && 0 === bb.bLb || (bb.fR += Vb), !1
-               } else bb.Vk = 0;
+                 if (xx.lI += Px, xx.lI <= 16) return 0 === xx.y_ && 0 === xx.M_ || (xx.iW += Px), !1
+               } else xx.lI = 0;
```

#### 469. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L4265-L4267` → after: `L4163-L4165`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R4163) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L4163-L4165)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/116.js#L4163-L4165) · [Before (L4265-L4267)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/116.js#L4265-L4267)

```diff
-                 Sb = qY(Lb.dx, Yb, bb.HZ, Hb),
-                 rb = qY(Lb.dy, Yb, bb.bZ, Hb),
-                 fb = 0 !== Sb && Sb !== bb.Rbb || 0 !== rb && rb !== bb.bLb,
+                 bx = MZ(px.dx, Zx, xx.vx, Ux),
+                 Fx = MZ(px.dy, Zx, xx.pW, Ux),
+                 fx = 0 !== bx && bx !== xx.y_ || 0 !== Fx && Fx !== xx.M_,
```

#### 470. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L4269-L4273` → after: `L4167-L4171`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R4167) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L4167-L4171)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/116.js#L4167-L4171) · [Before (L4269-L4273)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/116.js#L4269-L4273)

```diff
-                 Ab = 0 === bb.Rbb && 0 === bb.bLb ? 0 : bb.fR + Vb;
-               return (fb || mb) && Ab <= 70 ? (bb.Rbb = Sb, bb.bLb = rb, bb.fR = Ab, Lb.dx = bb.HZ * Yb, Lb.dy = bb.bZ * Yb, !0) : (bb.Rbb = bb.bLb = 0, bb.HZ = Lb.dx / Yb, bb.bZ = Lb.dy / Yb, !1)
-             }(this.BLb, Lb, Qb);
-             Vb && this.rQb(Vb, Ab ? EY : IY, Lb.dx, Lb.dy)
-           } else tY(this.BLb), Vb && this.rQb(Vb, jY, 0, 0);
+                 kx = 0 === xx.y_ && 0 === xx.M_ ? 0 : xx.iW + Px;
+               return (fx || zx) && kx <= 70 ? (xx.y_ = bx, xx.M_ = Fx, xx.iW = kx, px.dx = xx.vx * Zx, px.dy = xx.pW * Zx, !0) : (xx.y_ = xx.M_ = 0, xx.vx = px.dx / Zx, xx.pW = px.dy / Zx, !1)
+             }(this.Bxx, px, gx);
+             Px && this.ppx(Px, kx ? QZ : JZ, px.dx, px.dy)
+           } else OZ(this.Bxx), Px && this.ppx(Px, DZ, 0, 0);
```

#### 471. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L4275-L4277` → after: `L4173-L4175`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R4173) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L4173-L4175)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/116.js#L4173-L4175) · [Before (L4275-L4277)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/116.js#L4275-L4277)

```diff
-           wb = Lb.dx * this.zLb * mb * Fb,
-           Xb = Lb.dy * this.PLb * mb * Fb;
-         this.lLb && (wb = -wb), this.NLb && (Xb = -Xb), rb && (wb += Sb.Qv, Xb += Sb.bR), (0 !== mb || rb) && (Xb += this.ILb.fQb(Xb));
+           ax = px.dx * this.Ixx * zx * sx,
+           wx = px.dy * this.cxx * zx * sx;
+         this.axx && (ax = -ax), this.wxx && (wx = -wx), Fx && (ax += bx.dW, wx += bx.DW), (0 !== zx || Fx) && (wx += this.Txx.gpx(wx));
```

#### 472. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L4279` → after: `L4177`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R4177) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L4177)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/116.js#L4177) · [Before (L4279)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/116.js#L4279)

```diff
-         this.heading += wb < 0 ? wb + Gb : wb, this.heading > Gb && (this.heading -= Gb), (0 !== Hb || rb) && (this.heading = ((this.heading + Hb) % Gb + Gb) % Gb), this.pitch = Math.max(-NH, Math.min(NH, this.pitch + Xb)), null !== this.cLb && (this.heading = this.cLb), null !== … [truncated]
+         this.heading += ax < 0 ? ax + Nx : ax, this.heading > Nx && (this.heading -= Nx), (0 !== Ux || Fx) && (this.heading = ((this.heading + Ux) % Nx + Nx) % Nx), this.pitch = Math.max(-qU, Math.min(qU, this.pitch + wx)), null !== this.Qxx && (this.heading = this.Qxx), null !== … [truncated]
```

#### 473. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L4281-L4283` → after: `L4179-L4181`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R4179) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L4179-L4181)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/116.js#L4179-L4181) · [Before (L4281-L4283)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/116.js#L4281-L4283)

```diff
-       mQb() {
-         ab().set(this.OLb, 0, 0, 1);
-         var bb = this.OLb,
+       Zpx() {
+         vx().set(this.Hxx, 0, 0, 1);
+         var xx = this.Hxx,
```

#### 474. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L4285` → after: `L4183`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R4183) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L4183)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/116.js#L4183) · [Before (L4285)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/116.js#L4285)

```diff
-         rH(this, this.heading, this.pitch, 0 !== this.oLb, this.ELb), ab().bk(bb, bb, Lb, this.pitch), ab().Lk(bb, bb, Lb, this.heading)
+         fU(this, this.heading, this.pitch, 0 !== this.oxx, this.Cxx), vx().sI(xx, xx, px, this.pitch), vx().aI(xx, xx, px, this.heading)
```

#### 475. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L4287` → after: `L4185`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R4185) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L4185)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/116.js#L4185) · [Before (L4287)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/116.js#L4287)

```diff
-       AQb(bb, Lb, Qb, Yb, Vb) {
+       Ppx(xx, px, gx, Zx, Px) {
```

#### 476. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L4291` → after: `L4189`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R4189) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L4189)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/116.js#L4189) · [Before (L4291)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/116.js#L4291)

```diff
-           Sb = this.gw.bloxd.vLb(this.gw.i_),
+           bx = this.Va.bloxd.Gxx(this.Va.rM),
```

#### 477. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L4294` → after: `L4192`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R4192) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L4192)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/116.js#L4192) · [Before (L4294)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/116.js#L4294)

```diff
-         return 0 === fb ? (ab().copy(Vb, bb), 0) : (ab().vT(Vb, Vb, Hb, -fb * Sb), fb)
+         return 0 === fx ? (vx().copy(Px, xx), 0) : (vx().wa(Px, Px, Ux, -fx * bx), fx)
```

#### 478. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L4296-L4297` → after: `L4194-L4195`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R4194) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L4194-L4195)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/116.js#L4194-L4195) · [Before (L4296-L4297)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/116.js#L4296-L4297)

```diff
-       FQb(bb, Lb, Qb) {
-         return ab().dT(iH, Lb), YH(this, bb, iH, Qb)
+       Upx(xx, px, gx) {
+         return vx().kI(vU, px), PU(this, xx, vU, gx)
```

#### 479. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L4299-L4301` → after: `L4197-L4199`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R4197) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L4197-L4199)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/116.js#L4197-L4199) · [Before (L4299-L4301)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/116.js#L4299-L4301)

```diff
-       wQb(bb) {
-         const Lb = (this.MLb - this.oLb) * this.JLb;
-         Math.abs(Lb) < 1e-4 ? this.oLb = this.MLb : this.oLb += Lb, 0 !== Lb && this.jLb && this.jLb(this.oLb, this.oLb - Lb), this.ILb.update(bb)
+       bpx(xx) {
+         const px = (this.nxx - this.oxx) * this.dxx;
+         Math.abs(px) < 1e-4 ? this.oxx = this.nxx : this.oxx += px, 0 !== px && this.Lxx && this.Lxx(this.oxx, this.oxx - px), this.Txx.update(xx)
```

#### 480. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L4303-L4305` → after: `L4201-L4203`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R4201) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L4201-L4203)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/116.js#L4201-L4203) · [Before (L4303-L4305)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/116.js#L4303-L4305)

```diff
-       CLb(bb) {
-         var Lb = HH(QH(this, aH), this.gw.bloxd.vLb(this.gw.i_));
-         if (0 === this.MLb && 0 === this.oLb || !Number.isFinite(Lb)) this.tLb.iLb();
+       yxx(xx) {
+         var px = bU(ZU(this, dU), this.Va.bloxd.Gxx(this.Va.rM));
+         if (0 === this.nxx && 0 === this.oxx || !Number.isFinite(px)) this.Xxx.kxx();
```

#### 481. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L4307-L4308` → after: `L4205-L4206`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R4205) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L4205-L4206)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/116.js#L4205-L4206) · [Before (L4307-L4308)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/116.js#L4307-L4308)

```diff
-           var Qb = ab().add(aH, aH, this.gw.uw);
-           Lb = this.tLb.aLb(Lb, this.MLb, this.HQb(), Qb, bb, this.oLb, this.JLb)
+           var gx = vx().add(dU, dU, this.Va.Pw);
+           px = this.Xxx.sxx(px, this.nxx, this.Rxx(), gx, xx, this.oxx, this.dxx)
```

#### 482. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L4310-L4311` → after: `L4208-L4209`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R4208) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L4208-L4209)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/116.js#L4208-L4209) · [Before (L4310-L4311)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/116.js#L4310-L4311)

```diff
-         this.oLb > Lb && (this.oLb = Lb), this.qLb = Number.isNaN(Lb) ? 1 / 0 : Lb;
-         var Yb = this.gw.eF.XQb().GQb;
+         this.oxx > px && (this.oxx = px), this.Dxx = Number.isNaN(px) ? 1 / 0 : px;
+         var Zx = this.Va.Ts.Fpx().fpx;
```

#### 483. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L4322-L4324` → after: `L4220-L4222`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R4220) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L4220-L4222)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/116.js#L4220-L4222) · [Before (L4322-L4324)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/116.js#L4322-L4324)

```diff
-       const Qb = bb.gw.bloxd.vLb(bb.gw.i_);
-       var Yb = Math.max(bb.MLb, bb.oLb) * Qb + .5;
-       return YH(bb, bb.ULb(Lb), bb.HQb(), Yb)
+       const gx = xx.Va.bloxd.Gxx(xx.Va.rM);
+       var Zx = Math.max(xx.nxx, xx.oxx) * gx + .5;
+       return PU(xx, xx.Oxx(px), xx.Rxx(), Zx)
```

#### 484. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L4329-L4330` → after: `L4227-L4228`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R4227) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L4227-L4228)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/116.js#L4227-L4228) · [Before (L4329-L4330)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/116.js#L4329-L4330)

```diff
-         var Vb = bb.gw.uw;
-         wH = new(cV())([0, 0, 0], ab().clone(GH)), XH = (Lb, Qb, Yb) => bb.gw.IF.Ww(Lb + Vb[0], Qb + Vb[1], Yb + Vb[2]), ab().scale(GH, GH, -.5)
+         var Px = xx.Va.Pw;
+         wU = new(SP())([0, 0, 0], vx().clone(lU)), NU = (px, gx, Zx) => xx.Va.ys.bw(px + Px[0], gx + Px[1], Zx + Px[2]), vx().scale(lU, lU, -.5)
```

#### 485. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L4347` → after: `L4245`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R4245) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L4245)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/116.js#L4245) · [Before (L4347)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/116.js#L4347)

```diff
-       return ab().set(Vb, 0, 0, 1), ab().bk(Vb, Vb, Hb, bb.rk[0]), ab().Lk(Vb, Vb, Hb, bb.rk[1]), ab().Qk(Vb, Vb, Hb, bb.rk[2]), ab().bk(Vb, Vb, Hb, Qb), ab().Lk(Vb, Vb, Hb, Lb), Yb && (ab().bk(Vb, Vb, Hb, bb.cameraRotationOffset[0]), ab().Lk(Vb, Vb, Hb, bb.cameraRotationOffset[1 … [truncated]
+       return vx().set(Px, 0, 0, 1), vx().sI(Px, Px, Ux, xx.YI[0]), vx().aI(Px, Px, Ux, xx.YI[1]), vx().wI(Px, Px, Ux, xx.YI[2]), vx().sI(Px, Px, Ux, gx), vx().aI(Px, Px, Ux, px), Zx && (vx().sI(Px, Px, Ux, xx.cameraRotationOffset[0]), vx().aI(Px, Px, Ux, xx.cameraRotationOffset[1 … [truncated]
```

#### 486. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L4351-L4353` → after: `L4249-L4251`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R4249) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L4249-L4251)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/116.js#L4249-L4251) · [Before (L4351-L4353)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/116.js#L4351-L4353)

```diff
-       wH.setPosition(bb.nLb()), wH.translate(GH);
-       var Lb = Math.max(bb.targetY, bb.gw.eF.XQb().GQb[1]) + .5,
-         Qb = bb.LQb();
+       wU.setPosition(xx.Mxx()), wU.translate(lU);
+       var px = Math.max(xx.targetY, xx.Va.Ts.Fpx().fpx[1]) + .5,
+         gx = xx.rxx();
```

#### 487. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L4358-L4362` → after: `L4256-L4260`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R4256) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L4256-L4260)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/116.js#L4256-L4260) · [Before (L4358-L4362)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/116.js#L4358-L4362)

```diff
-       const Lb = bb.nLb(),
-         Qb = (0, DV.e)(bb.heading, bb.pitch - Math.PI / 2);
-       ab().vT(Lb, Lb, Qb, bb.gw.eF.XQb().GQb[1]), wH.setPosition(Lb), wH.translate(GH);
-       var Yb = Math.max(bb.targetX, bb.gw.eF.XQb().GQb[0]) + .5;
-       const Vb = (0, DV.e)(bb.heading + Math.PI / 2, 0);
+       const px = xx.Mxx(),
+         gx = (0, rP.b)(xx.heading, xx.pitch - Math.PI / 2);
+       vx().wa(px, px, gx, xx.Va.Ts.Fpx().fpx[1]), wU.setPosition(px), wU.translate(lU);
+       var Zx = Math.max(xx.targetX, xx.Va.Ts.Fpx().fpx[0]) + .5;
+       const Px = (0, rP.b)(xx.heading + Math.PI / 2, 0);
```

#### 488. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L4367-L4368` → after: `L4265-L4266`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R4265) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L4265-L4266)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/116.js#L4265-L4266) · [Before (L4367-L4368)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/116.js#L4367-L4368)

```diff
-       var Lb = bb.gw.physics?.wasm;
-       return Lb ? Lb.ubb(wH, TH, FH) : FH()
+       var px = xx.Va.physics?.wasm;
+       return px ? px.Y_(wU, IU, aU) : aU()
```

#### 489. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L4374` → after: `L4272`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R4272) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L4272)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/116.js#L4272) · [Before (L4374)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/116.js#L4374)

```diff
-     var wH, XH, GH = ab().nT(.2, .2, .2),
+     var wU, NU, lU = vx().pa(.2, .2, .2),
```

#### 490. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L4383` → after: `L4281`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R4281) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L4281)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/116.js#L4281) · [Before (L4383)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/116.js#L4383)

```diff
-         this.TQb = bb, this.MF = 0, this.kQb = 0, this.iQb = 0, this.aQb = 0, this.lQb = performance.now(), this.NQb = performance.now(), this.sQb = 0, this.xQb = 0
+         this.zpx = xx, this.Bs = 0, this.kpx = 0, this.spx = 0, this.apx = 0, this.wpx = performance.now(), this.Npx = performance.now(), this.lpx = 0, this.Ipx = 0
```

#### 491. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L4386-L4388` → after: `L4284-L4286`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R4284) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L4284-L4286)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/116.js#L4284-L4286) · [Before (L4386-L4388)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/116.js#L4386-L4388)

```diff
-         const Lb = this.kQb - this.iQb,
-           Qb = this.TQb.pitch + NH;
-         this.MF = Math.min(this.MF + bb, Lb + Qb), this.lQb = performance.now()
+         const px = this.kpx - this.spx,
+           gx = this.zpx.pitch + qU;
+         this.Bs = Math.min(this.Bs + xx, px + gx), this.wpx = performance.now()
```

#### 492. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L4390-L4391` → after: `L4288-L4289`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R4288) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L4288-L4289)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/116.js#L4288-L4289) · [Before (L4390-L4391)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/116.js#L4390-L4391)

```diff
-       zQb(bb) {
-         this.aQb = bb
+       vpx(xx) {
+         this.apx = xx
```

#### 493. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L4394` → after: `L4292`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R4292) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L4292)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/116.js#L4292) · [Before (L4394)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/116.js#L4394)

```diff
-         this.MF = 0, this.kQb = 0, this.iQb = 0, this.sQb = 0, this.xQb = 0
+         this.Bs = 0, this.kpx = 0, this.spx = 0, this.lpx = 0, this.Ipx = 0
```

#### 494. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L4396-L4401` → after: `L4294-L4299`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R4294) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L4294-L4299)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/116.js#L4294-L4299) · [Before (L4396-L4401)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/116.js#L4396-L4401)

```diff
-       fQb(bb) {
-         this.iQb > 0 && (this.xQb += this.iQb), (this.MF > 0 || this.kQb > 0) && bb > 0 && (this.sQb += bb);
-         let Lb = this.iQb;
-         this.iQb = 0;
-         if (Lb < 0 && this.xQb > 0 && this.sQb > 0) {
-           Lb *= 1 - Math.min(1, this.sQb / this.xQb)
+       gpx(xx) {
+         this.spx > 0 && (this.Ipx += this.spx), (this.Bs > 0 || this.kpx > 0) && xx > 0 && (this.lpx += xx);
+         let px = this.spx;
+         this.spx = 0;
+         if (px < 0 && this.Ipx > 0 && this.lpx > 0) {
+           px *= 1 - Math.min(1, this.lpx / this.Ipx)
```

#### 495. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L4407-L4411` → after: `L4305-L4309`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R4305) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L4305-L4309)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/116.js#L4305-L4309) · [Before (L4407-L4411)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/116.js#L4407-L4411)

```diff
-           Qb = Math.min(Lb - this.lQb, 75);
-         this.MF = Math.max(0, this.MF - this.aQb * Qb * bb);
-         const Yb = Math.min(1, .009 * (Lb - this.NQb)),
-           Vb = (this.MF - this.kQb) * Yb;
-         Math.abs(Vb) < 1e-6 ? this.kQb = this.MF : (this.iQb += Vb, this.kQb += Vb), 0 === this.MF && Math.abs(this.kQb) < 1e-6 && (this.sQb = 0, this.xQb = 0), this.NQb = Lb
+           gx = Math.min(px - this.wpx, 75);
+         this.Bs = Math.max(0, this.Bs - this.apx * gx * xx);
+         const Zx = Math.min(1, .009 * (px - this.Npx)),
+           Px = (this.Bs - this.kpx) * Zx;
+         Math.abs(Px) < 1e-6 ? this.kpx = this.Bs : (this.spx += Px, this.kpx += Px), 0 === this.Bs && Math.abs(this.kpx) < 1e-6 && (this.lpx = 0, this.Ipx = 0), this.Npx = px
```

#### 496. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L4414` → after: `L4312`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R4312) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L4312)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/116.js#L4312) · [Before (L4414)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/116.js#L4414)

```diff
-     var xH = Qb(41040),
+     var nU = gx(41093),
```

#### 497. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L4416` → after: `L4314`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R4314) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L4314)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/116.js#L4314) · [Before (L4416)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/116.js#L4416)

```diff
-         PQb: ""
+         dpx: ""
```

#### 498. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L4420` → after: `L4318`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R4318) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L4318)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/116.js#L4318) · [Before (L4420)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/116.js#L4420)

```diff
-         Lb = Object.assign({}, zH, Lb), this.gw = bb, this.JQb = Lb.PQb;
+         px = Object.assign({}, oU, px), this.Va = xx, this.qpx = px.dpx;
```

#### 499. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L4437` → after: `L4335`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R4335) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L4335)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/116.js#L4335) · [Before (L4437)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/116.js#L4437)

```diff
-         this.QT = [0, 0, 0, 0, 0, 0], this.jbb = 0;
+         this.ll = [0, 0, 0, 0, 0, 0], this.x_ = 0;
```

#### 500. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L4441-L4442` → after: `L4339-L4340`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R4339) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L4339-L4340)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/116.js#L4339-L4340) · [Before (L4441-L4442)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/116.js#L4441-L4442)

```diff
-         this.ybb = function(bb, Lb) {
-           var Qb = new eH(Lb && Lb.lX),
+         this.q_ = function(xx, px) {
+           var gx = new HU(px && px.Jw),
```

#### 501. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L4445-L4446` → after: `L4343-L4344`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R4343) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L4343-L4344)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/116.js#L4343-L4344) · [Before (L4445-L4446)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/116.js#L4445-L4446)

```diff
-           for (; bb > Vb.length;) this.ybb(Vb.length, {});
-           this.jbb++, Vb[bb] = !!lb.solid, Hb[bb] = !!lb.solid && (lb.Ak ?? !0), Sb[bb] = lb.Ak ?? null, rb[bb] = !!lb.opaque, fb[bb] = !!lb.lX, mb[bb] = !!lb.hQb, Fb[bb] = lb.hQb || null;
+           for (; xx > Px.length;) this.q_(Px.length, {});
+           this.x_++, Px[xx] = !!dx.solid, Ux[xx] = !!dx.solid && (dx.nI ?? !0), bx[xx] = dx.nI ?? null, Fx[xx] = !!dx.opaque, fx[xx] = !!dx.Jw, zx[xx] = !!dx.Jpx, sx[xx] = dx.Jpx || null;
```

#### 502. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L4456-L4459` → after: `L4354-L4357`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R4354) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L4354-L4357)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/116.js#L4354-L4357) · [Before (L4456-L4459)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/116.js#L4456-L4459)

```diff
-           for (var xb = 0; xb < 6; ++xb) this.QT[6 * bb + xb] = gH(this, Yb, Nb[xb], !0);
-           Ab[bb] = {}, fb[bb] && (Ab[bb].Cw = lb.Cw, Ab[bb].tQb = lb.tQb);
-           var Pb = lb.onLoad || lb.mq || lb.Uy || lb.Wy || lb.pC;
-           wb[bb] = Pb ? new JH(lb) : null, Gb[bb] = lb.PG?.some((bb => bb >= 1)) ? lb.PG.map((bb => Math.max(bb, 0))) : null, Tb[bb] = (lb.Fk ?? 0) >= 1 ? lb.Fk : null, rb[bb] ? kb[bb] = 15 : (lb.gG ?? 0) >= 1 ? kb[bb] = lb.gG : kb[bb] = fb[bb] ? 3 : 1, ib[bb] = lb.l_ | (rb[bb] ? … [truncated]
+           for (var hx = 0; hx < 6; ++hx) this.ll[6 * xx + hx] = TU(this, Zx, Yx[hx], !0);
+           kx[xx] = {}, fx[xx] && (kx[xx].gw = dx.gw, kx[xx].Qpx = dx.Qpx);
+           var ox = dx.onLoad || dx.Sy || dx.nD || dx.qD || dx.FX;
+           ax[xx] = ox ? new CU(dx) : null, Nx[xx] = dx.tN?.some((xx => xx >= 1)) ? dx.tN.map((xx => Math.max(xx, 0))) : null, lx[xx] = (dx.oI ?? 0) >= 1 ? dx.oI : null, Fx[xx] ? Ix[xx] = 15 : (dx.ON ?? 0) >= 1 ? Ix[xx] = dx.ON : Ix[xx] = fx[xx] ? 3 : 1, cx[xx] = dx.xG | (Fx[xx] ? … [truncated]
```

#### 503. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L4462` → after: `L4360`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R4360) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L4360)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/116.js#L4360) · [Before (L4462)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/116.js#L4462)

```diff
-         }, this.CQb = function(bb, Lb) {
+         }, this.Kpx = function(xx, px) {
```

#### 504. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L4467` → after: `L4365`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R4365) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L4365)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/116.js#L4365) · [Before (L4467)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/116.js#L4467)

```diff
-           var Sb = (Vb.pQb ?? []).map((bb => this.JQb + bb)),
+           var bx = (Px.Lpx ?? []).map((xx => this.qpx + xx)),
```

#### 505. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L4470` → after: `L4368`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R4368) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L4368)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/116.js#L4368) · [Before (L4470)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/116.js#L4470)

```diff
-           4 === fb.length && (rb = fb.pop()), !0 === Vb.qQb ? lb[Hb] = fb : lb[Hb] = null, Nb[Hb] = Vb.EQb, sb[Hb] = {
+           4 === fx.length && (Fx = fx.pop()), !0 === Px.Wpx ? dx[Ux] = fx : dx[Ux] = null, Yx[Ux] = Px.epx, qx[Ux] = {
```

#### 506. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L4473-L4482` → after: `L4371-L4380`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R4371) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L4371-L4380)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/116.js#L4371-L4380) · [Before (L4473-L4482)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/116.js#L4473-L4482)

```diff
-             pQb: Sb,
-             MQb: !!Vb.MQb,
-             oQb: !!Vb.oQb,
-             jQb: !!Vb.jQb,
-             IQb: !!Vb.IQb,
-             EQb: Vb.EQb,
-             wT: Vb.uQb,
-             wk: Vb.wk,
-             OQb: Vb.OQb,
-             BQb: Vb.BQb ?? null
+             Lpx: bx,
+             Tpx: !!Px.Tpx,
+             Cpx: !!Px.Cpx,
+             Hpx: !!Px.Hpx,
+             Bpx: !!Px.Bpx,
+             epx: Px.epx,
+             Ll: Px.Opx,
+             LI: Px.LI,
+             Xpx: Px.Xpx,
+             Dpx: Px.Dpx ?? null
```

#### 507. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L4484-L4486` → after: `L4382-L4384`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R4382) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L4382-L4384)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/116.js#L4382-L4384) · [Before (L4484-L4486)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/116.js#L4484-L4486)

```diff
-           const mb = Qb.cQb(Hb);
-           return Vb.EQb >= 0 && Vb.MQb && (0, xH.j)(Qb, Hb, Qb.OG(mb)), Hb
-         }, this.FLb = function(bb) {
+           const zx = gx.Vpx(Ux);
+           return Px.epx >= 0 && Px.Tpx && (0, nU.h)(gx, Ux, gx.jN(zx)), Ux
+         }, this.Pxx = function(xx) {
```

#### 508. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L4488` → after: `L4386`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R4386) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L4386)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/116.js#L4386) · [Before (L4488)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/116.js#L4488)

```diff
-         }, this.zX = function(bb) {
+         }, this.tw = function(xx) {
```

#### 509. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L4490` → after: `L4388`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R4388) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L4388)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/116.js#L4388) · [Before (L4490)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/116.js#L4490)

```diff
-         }, this.Ebb = function(bb) {
+         }, this.U_ = function(xx) {
```

#### 510. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L4492` → after: `L4390`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R4390) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L4390)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/116.js#L4390) · [Before (L4492)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/116.js#L4492)

```diff
-         }, this.yQb = function(bb) {
+         }, this.Mpx = function(xx) {
```

#### 511. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L4494` → after: `L4392`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R4392) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L4392)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/116.js#L4392) · [Before (L4494)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/116.js#L4494)

```diff
-         }, this.WQb = function(bb) {
+         }, this.Gpx = function(xx) {
```

#### 512. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L4496` → after: `L4394`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R4394) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L4394)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/116.js#L4394) · [Before (L4496)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/116.js#L4496)

```diff
-         }, this.DQb = function(bb) {
+         }, this.Spx = function(xx) {
```

#### 513. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L4498` → after: `L4396`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R4396) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L4396)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/116.js#L4396) · [Before (L4498)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/116.js#L4498)

```diff
-         }, this.UQb = function(bb) {
+         }, this.upx = function(xx) {
```

#### 514. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L4500-L4502` → after: `L4398-L4400`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R4398) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L4398-L4400)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/116.js#L4398-L4400) · [Before (L4500-L4502)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/116.js#L4500-L4502)

```diff
-         }, this.ZQb = function(bb, Lb) {
-           return this.QT[6 * bb + Lb]
-         }, this.FT = function(bb) {
+         }, this.ipx = function(xx, px) {
+           return this.ll[6 * xx + px]
+         }, this.ol = function(xx) {
```

#### 515. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L4504` → after: `L4402`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R4402) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L4402)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/116.js#L4402) · [Before (L4504)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/116.js#L4504)

```diff
-         }, this.nQb = function() {
+         }, this.rpx = function() {
```

#### 516. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L4506-L4507` → after: `L4404-L4405`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R4404) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L4404-L4405)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/116.js#L4404-L4405) · [Before (L4506-L4507)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/116.js#L4506-L4507)

```diff
-           return sb.some((Lb => Lb.pQb.some((Qb => Qb === bb && Lb.MQb))))
-         }, this.gX = Vb, this.LT = rb, this.PX = fb, this.Iq = mb, this.vQb = Fb, this.Gy = wb, this.pW = Xb, this.VT = lb, this.YT = Nb, this.rT = Gb, this.fT = Tb, this.mT = kb, this.qG = ib, this.RQb = ab
+           return qx.some((px => px.Lpx.some((gx => gx === xx && px.Tpx))))
+         }, this.Vw = Px, this.Nl = Fx, this.Ow = fx, this.lD = zx, this.mpx = sx, this.dD = ax, this.gJ = wx, this.cl = dx, this.Il = Yx, this.Yl = Nx, this.ql = lx, this.hl = Ix, this.gl = cx, this.Epx = vx
```

#### 517. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L4514` → after: `L4412`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R4412) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L4412)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/116.js#L4412) · [Before (L4514)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/116.js#L4514)

```diff
-       return void 0 === Vb && Yb && (Vb = bb.CQb(Qb, {})), Vb
+       return void 0 === Px && Zx && (Px = xx.Kpx(gx, {})), Px
```

#### 518. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L4518` → after: `L4416`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R4416) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L4416)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/116.js#L4416) · [Before (L4518)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/116.js#L4518)

```diff
-       this.onLoad = bb.onLoad || null, this.mq = bb.mq || null, this.Uy = bb.Uy || null, this.Wy = bb.Wy || null, this.pC = bb.pC || null
+       this.onLoad = xx.onLoad || null, this.Sy = xx.Sy || null, this.nD = xx.nD || null, this.qD = xx.qD || null, this.FX = xx.FX || null
```

#### 519. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L4523` → after: `L4421`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R4421) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L4421)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/116.js#L4421) · [Before (L4523)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/116.js#L4523)

```diff
-       this.solid = !bb, this.Ak = null, this.opaque = !bb, this.lX = !1, this.material = null, this.hQb = null, this.Cw = 1, this.tQb = .5, this.onLoad = null, this.mq = null, this.Uy = null, this.Wy = null, this.pC = null, this.PG = null, this.Fk = null, this.gG = null, this.l_  … [truncated]
+       this.solid = !xx, this.nI = null, this.opaque = !xx, this.Jw = !1, this.material = null, this.Jpx = null, this.gw = 1, this.Qpx = .5, this.onLoad = null, this.Sy = null, this.nD = null, this.qD = null, this.FX = null, this.tN = null, this.oI = null, this.ON = null, this.xG  … [truncated]
```

#### 520. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L4527` → after: `L4425`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R4425) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L4425)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/116.js#L4425) · [Before (L4527)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/116.js#L4527)

```diff
-       this.color = null, this.qQb = !0, this.pQb = [], this.MQb = !1, this.oQb = !1, this.jQb = !1, this.IQb = !1, this.EQb = -1, this.OQb = null, this.BQb = null, this.uQb = null, this.wk = null
+       this.color = null, this.Wpx = !0, this.Lpx = [], this.Tpx = !1, this.Cpx = !1, this.Hpx = !1, this.Bpx = !1, this.epx = -1, this.Xpx = null, this.Dpx = null, this.Opx = null, this.LI = null
```

#### 521. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L4529-L4532` → after: `L4427-L4430`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R4427) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L4427-L4430)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/116.js#L4427-L4430) · [Before (L4529-L4532)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/116.js#L4529-L4532)

```diff
-     Qb(4962);
-     var pH = Qb(4968),
-       MH = Qb(41432),
-       oH = Qb(43483);
+     gx(4980);
+     var eU = gx(4984),
+       XU = gx(41455),
+       yU = gx(43536);
```

#### 522. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L4535-L4537` → after: `L4433-L4435`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R4433) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L4433-L4435)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/116.js#L4433-L4435) · [Before (L4535-L4537)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/116.js#L4535-L4537)

```diff
-       this.gw = bb, this.mesh = Lb;
-       var Qb = Lb.MG();
-       this.LYb = !0 === Qb.QYb && !!bb.FG, this.LYb && (0, MH.l)(Lb), this.VYb = Qb.HYb?.(Lb, this.LYb ? OH : EH) ?? null, this.buffer = null, this.SYb = null, this.rYb = null, this.mYb = bb.KT.mYb, this.fn = !1, this.AYb = null, this.FYb = null, this.wYb = 0, this.mk = null, thi … [truncated]
+       this.Va = xx, this.mesh = px;
+       var gx = px.uN();
+       this.Apx = !0 === gx.xgx && !!xx.LN, this.Apx && (0, XU.l)(px), this.ggx = gx.Zgx?.(px, this.Apx ? KU : QU) ?? null, this.buffer = null, this.Pgx = null, this.Ugx = null, this.Fgx = xx.Ml.Fgx, this.cW = !1, this.fgx = null, this.zgx = null, this.kgx = 0, this.hI = null, thi … [truncated]
```

#### 523. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L4541-L4542` → after: `L4439-L4440`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R4439) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L4439-L4440)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/116.js#L4439-L4440) · [Before (L4541-L4542)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/116.js#L4541-L4542)

```diff
-           if (Qb.DYb && Array.isArray(Qb.DYb))
-             for (var Vb = 0; Vb < Qb.DYb.length; Vb++) Qb.DYb[Vb] && Yb.push(Qb.DYb[Vb]);
+           if (gx.Sgx && Array.isArray(gx.Sgx))
+             for (var Px = 0; Px < gx.Sgx.length; Px++) gx.Sgx[Px] && Zx.push(gx.Sgx[Px]);
```

#### 524. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L4546` → after: `L4444`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R4444) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L4444)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/116.js#L4444) · [Before (L4546)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/116.js#L4546)

```diff
-             yH.has(Hb) || ((0, MH.c)(Hb, Lb), yH.add(Hb))
+             uU.has(Ux) || ((0, XU.e)(Ux, px), uU.add(Ux))
```

#### 525. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L4548` → after: `L4446`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R4446) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L4446)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/116.js#L4446) · [Before (L4548)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/116.js#L4548)

```diff
-         }(this.mesh, bb.eF), this.gw.eF.q_(this.mesh), this.gw.emit("addingTerrainMesh", this.mesh)
+         }(this.mesh, xx.Ts), this.Va.Ts.JG(this.mesh), this.Va.emit("addingTerrainMesh", this.mesh)
```

#### 526. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L4552-L4553` → after: `L4450-L4451`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R4450) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L4450-L4451)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/116.js#L4450-L4451) · [Before (L4552-L4553)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/116.js#L4552-L4553)

```diff
-       return (null === Lb || Lb.data.length < 2 * bb.wYb) && (Lb = {
-         data: new Uint32Array(Math.max(16, 4 * bb.wYb)),
+       return (null === px || px.data.length < 2 * xx.kgx) && (px = {
+         data: new Uint32Array(Math.max(16, 4 * xx.kgx)),
```

#### 527. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L4555` → after: `L4453`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R4453) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L4453)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/116.js#L4453) · [Before (L4555)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/116.js#L4555)

```diff
-       }), Lb.count = (0, oH.F)(bb.AYb, bb.FYb, bb.wYb, Qb, oH.e, Lb.data), Lb
+       }), px.count = (0, yU.N)(xx.fgx, xx.zgx, xx.kgx, gx, yU.h, px.data), px
```

#### 528. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L4558-L4559` → after: `L4456-L4457`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R4456) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L4456-L4457)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/116.js#L4456-L4457) · [Before (L4558-L4559)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/116.js#L4558-L4559)

```diff
-       this.lG || (this.mYb.sZ.delete(this), (0, oH.C)(this.mesh, null), this.fn && (0, oH.u)(this.mesh, void 0), this.fn = !1, this.mesh.KYb = 0, this.pYb(0), this.gw.emit("removingTerrainMesh", this.mesh), this.gw.eF.MYb(this.mesh, !1), this.mesh = null, this.lYb = null, this.NY … [truncated]
-     }, jH.prototype.jYb = function(bb, Lb, Qb, Yb, Vb, Hb, Sb) {
+       this.DN || (this.Fgx.UW.delete(this), (0, yU.J)(this.mesh, null), this.cW && (0, yU.G)(this.mesh, void 0), this.cW = !1, this.mesh.Tgx = 0, this.Cgx(0), this.Va.emit("removingTerrainMesh", this.mesh), this.Va.Ts.Hgx(this.mesh, !1), this.mesh = null, this.cgx = null, this.vg … [truncated]
+     }, DU.prototype.egx = function(xx, px, gx, Zx, Px, Ux, bx) {
```

#### 529. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L4563` → after: `L4461`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R4461) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L4461)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/116.js#L4461) · [Before (L4563)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/116.js#L4563)

```diff
-         bb.pYb(Lb)
+         xx.Cgx(px)
```

#### 530. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L4566` → after: `L4464`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R4464) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L4464)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/116.js#L4464) · [Before (L4566)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/116.js#L4566)

```diff
-       this.NYb[this.count] = Lb, this.lYb.set(Lb, rb);
+       this.vgx[this.count] = px, this.cgx.set(px, Fx);
```

#### 531. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L4569-L4577` → after: `L4467-L4475`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R4467) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L4467-L4475)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/116.js#L4467-L4475) · [Before (L4569-L4577)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/116.js#L4569-L4577)

```diff
-       if (fb.set(Hb.matrix, rb), fb[rb + 12] = mb[0] + (bb.x - Sb[0] + Qb), fb[rb + 13] = mb[1] + (bb.y - Sb[1] + Yb), fb[rb + 14] = mb[2] + (bb.z - Sb[2] + Vb), this.fn) {
-         var Ab = (0, oH.l)(this.buffer, rb, this.bounds.min, this.bounds.max, bb.x - Sb[0] + Qb, bb.y - Sb[1] + Yb, bb.z - Sb[2] + Vb);
-         this.rYb[this.count] = Ab ? this.mYb.gC(bb) : 0
-       }
-       this.count++, this.hG = !0
-     }, jH.prototype.bYb = function(bb, Lb) {
-       return this.LYb ? (Lb | this.gw.XF.qG[bb] << 16) >>> 0 : Lb
-     }, jH.prototype.EYb = function(bb, Lb) {
-       var Qb = this.lYb.get(Lb);
+       if (fx.set(Ux.matrix, Fx), fx[Fx + 12] = zx[0] + (xx.x - bx[0] + gx), fx[Fx + 13] = zx[1] + (xx.y - bx[1] + Zx), fx[Fx + 14] = zx[2] + (xx.z - bx[2] + Px), this.cW) {
+         var kx = (0, yU.t)(this.buffer, Fx, this.bounds.min, this.bounds.max, xx.x - bx[0] + gx, xx.y - bx[1] + Zx, xx.z - bx[2] + Px);
+         this.Ugx[this.count] = kx ? this.Fgx.qB(xx) : 0
+       }
+       this.count++, this.AN = !0
+     }, DU.prototype.Rpx = function(xx, px) {
+       return this.Apx ? (px | this.Va.ks.gl[xx] << 16) >>> 0 : px
+     }, DU.prototype.ygx = function(xx, px) {
+       var gx = this.cgx.get(px);
```

#### 532. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L4579` → after: `L4477`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R4477) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L4477)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/116.js#L4477) · [Before (L4579)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/116.js#L4579)

```diff
-       this.lYb.delete(Lb);
+       this.cgx.delete(px);
```

#### 533. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L4586-L4588` → after: `L4484-L4486`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R4484) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L4484-L4486)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/116.js#L4484-L4486) · [Before (L4586-L4588)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/116.js#L4586-L4588)

```diff
-         }(this.buffer, Hb, this.buffer, Qb), this.SYb[Yb] = this.SYb[Vb], this.fn && (this.rYb[Yb] = this.rYb[Vb]);
-         var Sb = this.NYb[Vb];
-         this.lYb.set(Sb, Qb), this.NYb[Yb] = Sb
+         }(this.buffer, Ux, this.buffer, gx), this.Pgx[Zx] = this.Pgx[Px], this.cW && (this.Ugx[Zx] = this.Ugx[Px]);
+         var bx = this.vgx[Px];
+         this.cgx.set(bx, gx), this.vgx[Zx] = bx
```

#### 534. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L4590` → after: `L4488`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R4488) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L4488)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/116.js#L4488) · [Before (L4590)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/116.js#L4590)

```diff
-       this.count--, this.hG = !0,
+       this.count--, this.AN = !0,
```

#### 535. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L4594` → after: `L4492`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R4492) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L4492)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/116.js#L4492) · [Before (L4594)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/116.js#L4594)

```diff
-           bb.pYb(Math.round(bb.capacity / 2)), bb.NYb.length = Math.min(bb.NYb.length, bb.capacity)
+           xx.Cgx(Math.round(xx.capacity / 2)), xx.vgx.length = Math.min(xx.vgx.length, xx.capacity)
```

#### 536. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L4596` → after: `L4494`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R4494) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L4494)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/116.js#L4494) · [Before (L4596)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/116.js#L4596)

```diff
-     }, jH.prototype.OYb = function() {
+     }, DU.prototype.Dgx = function() {
```

#### 537. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L4598-L4600` → after: `L4496-L4498`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R4496) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L4496-L4498)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/116.js#L4496-L4498) · [Before (L4598-L4600)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/116.js#L4598-L4600)

```diff
-       this.hG ? (this.fn && (8 * cH(bb = this) > CH.length && (function(bb) {
-         for (var Lb = bb.count, Qb = bb.rYb, Yb = 0; Yb < Lb; Yb++) BH[Qb[Yb]]++;
-         qH = bb.mYb.keys, CH.sort(uH), qH = null;
+       this.AN ? (this.cW && (8 * SU(xx = this) > VU.length && (function(xx) {
+         for (var px = xx.count, gx = xx.Ugx, Zx = 0; Zx < px; Zx++) WU[gx[Zx]]++;
+         MU = xx.Fgx.keys, VU.sort(GU), MU = null;
```

#### 538. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L4605` → after: `L4503`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R4503) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L4503)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/116.js#L4503) · [Before (L4605)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/116.js#L4605)

```diff
-         for (var rb = bb.buffer.slice(0, Lb << 4), fb = bb.SYb.slice(0, Lb), mb = Qb.slice(0, Lb), Ab = bb.NYb.slice(0, Lb), Fb = 0; Fb < Lb; Fb++) {
+         for (var Fx = xx.buffer.slice(0, px << 4), fx = xx.Pgx.slice(0, px), zx = gx.slice(0, px), kx = xx.vgx.slice(0, px), sx = 0; sx < px; sx++) {
```

#### 539. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L4609` → after: `L4507`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R4507) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L4507)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/116.js#L4507) · [Before (L4609)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/116.js#L4609)

```diff
-             bb.SYb[wb] = fb[Fb], Qb[wb] = mb[Fb];
+             xx.Pgx[ax] = fx[sx], gx[ax] = zx[sx];
```

#### 540. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L4611` → after: `L4509`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R4509) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L4509)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/116.js#L4509) · [Before (L4611)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/116.js#L4611)

```diff
-             bb.NYb[wb] = kb, bb.lYb.set(kb, Gb)
+             xx.vgx[ax] = Ix, xx.cgx.set(Ix, Nx)
```

#### 541. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L4615-L4621` → after: `L4513-L4519`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R4513) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L4513-L4519)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/116.js#L4513-L4519) · [Before (L4615-L4621)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/116.js#L4615-L4621)

```diff
-       }(bb), cH(bb)), (0, oH.C)(this.mesh, null), this.XYb = !1, null !== this.GYb && (this.TYb = this.GYb, this.GYb = null, (0, oH.u)(this.mesh, null)), this.kYb = !0), this.mesh.KYb = this.count, this.VYb ? (this.VYb.BYb(this.count), this.VYb.hYb()) : (this.mesh.tYb("matrix"),  … [truncated]
-     }, jH.prototype.CYb = function(bb, Lb, Qb) {
-       if (0 !== this.wYb && ((0, oH.j)() ? (this.mk = IH(this, this.mk, bb), this.XYb = this.mk.count >= 0, (0, oH.C)(this.mesh, this.XYb ? this.mk : null)) : this.XYb && (this.XYb = !1, (0, oH.C)(this.mesh, null)), Qb || this.kYb)) {
-         this.kYb = !1;
-         var Yb = IH(this, this.TYb, Lb),
-           Vb = this.GYb;
-         Yb.count < 0 ? (this.TYb = Yb, null !== Vb && (this.GYb = null, (0, oH.u)(this.mesh, null))) : null !== Vb && function(bb, Lb) {
+       }(xx), SU(xx)), (0, yU.J)(this.mesh, null), this.sgx = !1, null !== this.agx && (this.wgx = this.agx, this.agx = null, (0, yU.G)(this.mesh, null)), this.Ngx = !0), this.mesh.Tgx = this.count, this.ggx ? (this.ggx.Jgx(this.count), this.ggx.Qgx()) : (this.mesh.Kgx("matrix"),  … [truncated]
+     }, DU.prototype.Wgx = function(xx, px, gx) {
+       if (0 !== this.kgx && ((0, yU.r)() ? (this.hI = JU(this, this.hI, xx), this.sgx = this.hI.count >= 0, (0, yU.J)(this.mesh, this.sgx ? this.hI : null)) : this.sgx && (this.sgx = !1, (0, yU.J)(this.mesh, null)), gx || this.Ngx)) {
+         this.Ngx = !1;
+         var Zx = JU(this, this.wgx, px),
+           Px = this.agx;
+         Zx.count < 0 ? (this.wgx = Zx, null !== Px && (this.agx = null, (0, yU.G)(this.mesh, null))) : null !== Px && function(xx, px) {
```

#### 542. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L4626` → after: `L4524`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R4524) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L4524)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/116.js#L4524) · [Before (L4626)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/116.js#L4626)

```diff
-         }(Vb, Yb) ? this.TYb = Yb : (this.TYb = Vb, this.GYb = Yb, (0, oH.u)(this.mesh, Yb))
+         }(Px, Zx) ? this.wgx = Zx : (this.wgx = Px, this.agx = Zx, (0, yU.G)(this.mesh, Zx))
```

#### 543. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L4628` → after: `L4526`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R4526) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L4526)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/116.js#L4526) · [Before (L4628)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/116.js#L4628)

```diff
-     }, jH.prototype.pYb = function() {
+     }, DU.prototype.Cgx = function() {
```

#### 544. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L4630` → after: `L4528`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R4528) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L4528)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/116.js#L4528) · [Before (L4630)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/116.js#L4630)

```diff
-       if (this.capacity = bb, 0 === bb) this.buffer = null, this.SYb = null, this.rYb = null;
+       if (this.capacity = xx, 0 === xx) this.buffer = null, this.Pgx = null, this.Ugx = null;
```

#### 545. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L4636-L4639` → after: `L4534-L4537`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R4534) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L4534-L4537)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/116.js#L4534-L4537) · [Before (L4636-L4639)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/116.js#L4636-L4639)

```diff
-         var Vb = this.LYb ? new Uint32Array(this.capacity) : new Float32Array(this.capacity);
-         if (this.SYb) {
-           var Hb = Math.min(this.SYb.length, Vb.length);
-           for (Yb = 0; Yb < Hb; Yb++) Vb[Yb] = this.SYb[Yb]
+         var Px = this.Apx ? new Uint32Array(this.capacity) : new Float32Array(this.capacity);
+         if (this.Pgx) {
+           var Ux = Math.min(this.Pgx.length, Px.length);
+           for (Zx = 0; Zx < Ux; Zx++) Px[Zx] = this.Pgx[Zx]
```

#### 546. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L4641` → after: `L4539`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R4539) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L4539)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/116.js#L4539) · [Before (L4641)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/116.js#L4641)

```diff
-         if (this.SYb = Vb, this.fn) {
+         if (this.Pgx = Px, this.cW) {
```

#### 547. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L4643` → after: `L4541`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R4541) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L4541)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/116.js#L4541) · [Before (L4643)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/116.js#L4643)

```diff
-           this.rYb && Sb.set(this.rYb.subarray(0, Math.min(this.rYb.length, Sb.length))), this.rYb = Sb
+           this.Ugx && bx.set(this.Ugx.subarray(0, Math.min(this.Ugx.length, bx.length))), this.Ugx = bx
```

#### 548. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L4647` → after: `L4545`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R4545) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L4545)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/116.js#L4545) · [Before (L4647)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/116.js#L4647)

```diff
-       this.VYb && 0 === bb ? this.VYb.release() : this.VYb ? this.VYb.attach(this.buffer, this.SYb) : (this.mesh.yYb("matrix", this.buffer, 16, rb), this.mesh.yYb("aPackedLightLevels", this.SYb, 1, rb)), this.OYb()
+       this.ggx && 0 === xx ? this.ggx.release() : this.ggx ? this.ggx.attach(this.buffer, this.Pgx) : (this.mesh.Mgx("matrix", this.buffer, 16, Fx), this.mesh.Mgx("aPackedLightLevels", this.Pgx, 1, Fx)), this.Dgx()
```

#### 549. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L4660-L4661` → after: `L4558-L4559`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R4558) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L4558-L4559)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/116.js#L4558-L4559) · [Before (L4660-L4661)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/116.js#L4660-L4661)

```diff
-       BH = new Uint32Array(oH.b),
-       hH = new Uint32Array(oH.b),
+       WU = new Uint32Array(yU.e),
+       tU = new Uint32Array(yU.e),
```

#### 550. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L4672-L4674` → after: `L4570-L4572`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R4570) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L4570-L4572)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/116.js#L4570-L4572) · [Before (L4672-L4674)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/116.js#L4672-L4674)

```diff
-         Qb = bb.rYb,
-         Yb = bb.mYb.keys;
-       if (null === bb.AYb || bb.AYb.length < Lb) {
+         gx = xx.Ugx,
+         Zx = xx.Fgx.keys;
+       if (null === xx.fgx || xx.fgx.length < px) {
```

#### 551. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L4676` → after: `L4574`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R4574) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L4574)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/116.js#L4574) · [Before (L4676)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/116.js#L4676)

```diff
-         bb.AYb = new Uint16Array(Vb), bb.FYb = new Uint32Array(Vb)
+         xx.fgx = new Uint16Array(Px), xx.zgx = new Uint32Array(Px)
```

#### 552. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L4678-L4679` → after: `L4576-L4577`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R4576) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L4576-L4577)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/116.js#L4576-L4577) · [Before (L4678-L4679)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/116.js#L4678-L4679)

```diff
-       var Hb = bb.AYb,
-         Sb = bb.FYb,
+       var Ux = xx.fgx,
+         bx = xx.zgx,
```

#### 553. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L4686` → after: `L4584`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R4584) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L4584)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/116.js#L4584) · [Before (L4686)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/116.js#L4686)

```diff
-       return bb.wYb = fb, mb
+       return xx.kgx = fx, zx
```

#### 554. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L4689` → after: `L4587`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R4587) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L4587)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/116.js#L4587) · [Before (L4689)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/116.js#L4689)

```diff
-     var WH = Qb(41065),
+     var iU = gx(41112),
```

#### 555. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L4693` → after: `L4591`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R4591) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L4591)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/116.js#L4591) · [Before (L4693)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/116.js#L4693)

```diff
-         oYb: null
+         Bgx: null
```

#### 556. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L4697` → after: `L4595`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R4595) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L4595)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/116.js#L4595) · [Before (L4697)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/116.js#L4697)

```diff
-       this.gJ = (0, lb.u)(bb.eF, "objectMeshRoot");
+       this.oq = (0, dx.r)(xx.Ts, "objectMeshRoot");
```

#### 557. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L4701-L4703` → after: `L4599-L4601`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R4599) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L4599-L4601)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/116.js#L4599-L4601) · [Before (L4701-L4703)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/116.js#L4701-L4703)

```diff
-           position: new nb.jG,
-           rotation: new nb.jG,
-           gF: new nb.jG
+           position: new Ex.rN,
+           rotation: new Ex.rN,
+           os: new Ex.rN
```

#### 558. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L4706` → after: `L4604`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R4604) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L4604)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/116.js#L4604) · [Before (L4706)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/116.js#L4706)

```diff
-       this.dYb = [], this.mYb = new oH.f;
+       this.Rgx = [], this.Fgx = new yU.l;
```

#### 559. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L4708-L4711` → after: `L4606-L4609`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R4606) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L4606-L4609)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/116.js#L4606-L4609) · [Before (L4708-L4711)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/116.js#L4708-L4711)

```diff
-         Sb = bb.eF.hT.MG();
-       "pG" in Sb && Sb.pG.add((() => {
-         for (var bb in Hb) Hb[bb].hG = !0;
-         this.FW()
+         bx = xx.Ts.Rl.uN();
+       "SN" in bx && bx.SN.add((() => {
+         for (var xx in Ux) Ux[xx].AN = !0;
+         this.xJ()
```

#### 560. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L4721` → after: `L4619`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R4619) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L4619)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/116.js#L4619) · [Before (L4721)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/116.js#L4721)

```diff
-         Xb = bb => (0, Kb.c)(bb) ? bb.parts.geometry : bb.geometry,
+         wx = xx => (0, Hx.g)(xx) ? xx.parts.geometry : xx.geometry,
```

#### 561. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L4724` → after: `L4622`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R4622) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L4622)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/116.js#L4622) · [Before (L4724)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/116.js#L4724)

```diff
-           var Qb = bb.XF.vQb[Lb];
+           var gx = xx.ks.mpx[px];
```

#### 562. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L4734` → after: `L4632`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R4632) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L4632)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/116.js#L4632) · [Before (L4734)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/116.js#L4734)

```diff
-             if (!(Qb = rb.get(Yb))) return mb.has(Lb) || (mb.add(Lb), bb.NT(`Building the model of block ${Lb} failed`, fb.get(Yb))), null
+             if (!(gx = Fx.get(Zx))) return zx.has(px) || (zx.add(px), xx.Dl(`Building the model of block ${px} failed`, fx.get(Zx))), null
```

#### 563. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L4740` → after: `L4638`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R4638) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L4638)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/116.js#L4638) · [Before (L4740)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/116.js#L4740)

```diff
-           return this.dYb.includes(Qb) || this.dYb.push(Qb), Qb.metadata || (Qb.metadata = {}), Qb.metadata[eY.q] = !0, Hb[Lb] = new jH(bb, Qb)
+           return this.Rgx.includes(gx) || this.Rgx.push(gx), gx.metadata || (gx.metadata = {}), gx.metadata[HZ.n] = !0, Ux[px] = new DU(xx, gx)
```

#### 564. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L4755-L4756` → after: `L4653-L4654`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R4653) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L4653-L4654)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/116.js#L4653-L4654) · [Before (L4755-L4756)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/116.js#L4755-L4756)

```diff
-             if (fb.LVb && fb.get(Xb, Gb, Tb) === mb) try {
-               this.vy(fb, mb, Xb, Gb, Tb)
+             if (fx.xZx && fx.get(wx, Nx, lx) === zx) try {
+               this.rD(fx, zx, wx, Nx, lx)
```

#### 565. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L4760` → after: `L4658`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R4658) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L4658)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/116.js#L4658) · [Before (L4760)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/116.js#L4760)

```diff
-           Sb && bb.NT("Placing the blocks of a built model failed", Sb)
+           bx && xx.Dl("Placing the blocks of a built model failed", bx)
```

#### 566. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L4762-L4763` → after: `L4660-L4661`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R4660) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L4660-L4661)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/116.js#L4660-L4661) · [Before (L4762-L4763)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/116.js#L4762-L4763)

```diff
-       this.MT = function(bb) {
-         bb.LVb = new Map;
+       this.Sl = function(xx) {
+         xx.xZx = new Map;
```

#### 567. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L4765-L4766` → after: `L4663-L4664`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R4663) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L4663-L4664)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/116.js#L4663-L4664) · [Before (L4765-L4766)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/116.js#L4765-L4766)

```diff
-         bb.QVb = kb.length > 0 ? kb.pop() : Lb * Lb * Lb * ib++
-       }, this.vy = function(Qb, Hb, Sb, rb, fb) {
+         xx.pZx = Ix.length > 0 ? Ix.pop() : px * px * px * cx++
+       }, this.rD = function(gx, Ux, bx, Fx, fx) {
```

#### 568. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L4769-L4770` → after: `L4667-L4668`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R4667) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L4667-L4668)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/116.js#L4667-L4668) · [Before (L4769-L4770)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/116.js#L4769-L4770)

```diff
-           wb = Qb.QVb + Fb,
-           Xb = Qb.LVb.get(Fb) || 0;
+           ax = gx.pZx + sx,
+           wx = gx.xZx.get(sx) || 0;
```

#### 569. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L4772` → after: `L4670`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R4670) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L4670)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/116.js#L4670) · [Before (L4772)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/116.js#L4772)

```diff
-           if (Xb > 0) Gb(Xb).EYb(Qb, wb);
+           if (wx > 0) Nx(wx).ygx(gx, ax);
```

#### 570. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L4775-L4778` → after: `L4673-L4676`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R4673) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L4673-L4676)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/116.js#L4673-L4676) · [Before (L4775-L4778)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/116.js#L4775-L4778)

```diff
-             if (!Tb) return Ab.get(bb.XF.vQb[Hb])?.push([Qb, Hb, Sb, rb, fb]), void Qb.LVb.delete(Fb);
-             Tb.jYb(Qb, wb, Sb, rb, fb, (Lb => {
-               var Qb = bb.XF.Gy[Lb],
-                 Hb = Qb && Qb.pC || null,
+             if (!lx) return kx.get(xx.ks.mpx[Ux])?.push([gx, Ux, bx, Fx, fx]), void gx.xZx.delete(sx);
+             lx.egx(gx, ax, bx, Fx, fx, (px => {
+               var gx = xx.ks.dD[px],
+                 Ux = gx && gx.FX || null,
```

#### 571. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L4780-L4781` → after: `L4678-L4679`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R4678) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L4678-L4679)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/116.js#L4678-L4679) · [Before (L4780-L4781)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/116.js#L4780-L4781)

```diff
-               if (Sb && Sb.oYb === Hb) return Sb;
-               for (var rb = bb.XF.Gy.length; Vb.length < rb;) Vb.push(null);
+               if (bx && bx.Bgx === Ux) return bx;
+               for (var Fx = xx.ks.dD.length; Px.length < Fx;) Px.push(null);
```

#### 572. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L4783` → after: `L4681`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R4681) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L4681)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/116.js#L4681) · [Before (L4783)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/116.js#L4783)

```diff
-               Yb.position.vYb(.5, .5, .5), Yb.gF.sYb(1), Yb.rotation.sYb(0), Hb(Yb, Lb);
+               Zx.position.Egx(.5, .5, .5), Zx.os.dgx(1), Zx.rotation.dgx(0), Ux(Zx, px);
```

#### 573. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L4786` → after: `L4684`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R4684) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L4684)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/116.js#L4684) · [Before (L4786)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/116.js#L4786)

```diff
-                 matrix: Float32Array.from((0, WH.i)(Yb)),
+                 matrix: Float32Array.from((0, iU.d)(Zx)),
```

#### 574. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L4788` → after: `L4686`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R4686) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L4686)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/116.js#L4686) · [Before (L4788)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/116.js#L4788)

```diff
-                 oYb: Hb
+                 Bgx: Ux
```

#### 575. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L4791-L4792` → after: `L4689-L4690`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R4689) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L4689-L4690)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/116.js#L4689-L4690) · [Before (L4791-L4792)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/116.js#L4791-L4792)

```diff
-             var kb = Tb.lYb.get(wb);
-             Qb.GG ? Tb.SYb[kb >> 4] = Tb.bYb(Hb, (0, pH.s)(Qb.GG, Qb.iG, Fb)) : Tb.SYb[kb >> 4] = Tb.bYb(Hb, pH.i)
+             var Ix = lx.cgx.get(ax);
+             gx.HN ? lx.Pgx[Ix >> 4] = lx.Rpx(Ux, (0, eU.t)(gx.HN, gx.XN, sx)) : lx.Pgx[Ix >> 4] = lx.Rpx(Ux, eU.h)
```

#### 576. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L4794` → after: `L4692`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R4692) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L4692)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/116.js#L4692) · [Before (L4794)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/116.js#L4794)

```diff
-           Xb > 0 && !Hb && Qb.LVb.delete(Fb), Hb > 0 && Qb.LVb.set(Fb, Hb)
+           wx > 0 && !Ux && gx.xZx.delete(sx), Ux > 0 && gx.xZx.set(sx, Ux)
```

#### 577. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L4796` → after: `L4694`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R4694) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L4694)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/116.js#L4694) · [Before (L4796)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/116.js#L4796)

```diff
-       }, this.FW = function() {
+       }, this.xJ = function() {
```

#### 578. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L4799-L4809` → after: `L4697-L4707`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R4697) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L4697-L4707)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/116.js#L4697-L4707) · [Before (L4799-L4809)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/116.js#L4799-L4809)

```diff
-           Lb.OYb(), 0 === Lb.count && Lb.dispose(), Lb.lG && delete Hb[bb]
-         }
-         this.mYb.uploaded(), ZH("rebuilt"), ZH("end")
-       }, this.WG = function(bb) {
-         var Lb = bb.QVb;
-         for (var [Yb, Vb] of bb.LVb) Gb(Vb).EYb(bb, Lb + Yb);
-         kb.push(Lb), bb.LVb = null, this.mYb.release(bb), Qb = !0
-       }, this.pF = function() {
-         Qb && (this.FW(), Qb = !1)
-       }, this.YVb = function(bb) {
-         for (var Yb in Lb[0] += bb[0], Lb[1] += bb[1], Lb[2] += bb[2], Hb) Hb[Yb].aYb = !1;
+           px.Dgx(), 0 === px.count && px.dispose(), px.DN && delete Ux[xx]
+         }
+         this.Fgx.uploaded(), EU("rebuilt"), EU("end")
+       }, this.bl = function(xx) {
+         var px = xx.pZx;
+         for (var [Zx, Px] of xx.xZx) Nx(Px).ygx(xx, px + Zx);
+         Ix.push(px), xx.xZx = null, this.Fgx.release(xx), gx = !0
+       }, this.Hs = function() {
+         gx && (this.xJ(), gx = !1)
+       }, this.gZx = function(xx) {
+         for (var Zx in px[0] += xx[0], px[1] += xx[1], px[2] += xx[2], Ux) Ux[Zx].Igx = !1;
```

#### 579. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L4812` → after: `L4710`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R4710) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L4710)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/116.js#L4710) · [Before (L4812)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/116.js#L4812)

```diff
-           if (!Sb.aYb) {
+           if (!bx.Igx) {
```

#### 580. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L4817` → after: `L4715`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R4715) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L4715)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/116.js#L4715) · [Before (L4817)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/116.js#L4817)

```diff
-             Sb.aYb = !0, Sb.hG = !0
+             bx.Igx = !0, bx.AN = !0
```

#### 581. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L4821-L4826` → after: `L4719-L4724`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R4719) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L4719-L4724)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/116.js#L4719-L4724) · [Before (L4821-L4826)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/116.js#L4821-L4826)

```diff
-       }, this.pT = function(bb) {
-         if (bb.LVb) {
-           var Lb = bb.GG,
-             Yb = bb.iG,
-             Vb = bb.QVb;
-           bb.LVb.forEach(((bb, Sb) => {
+       }, this.Gl = function(xx) {
+         if (xx.xZx) {
+           var px = xx.HN,
+             Zx = xx.XN,
+             Px = xx.pZx;
+           xx.xZx.forEach(((xx, bx) => {
```

#### 582. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L4828-L4830` → after: `L4726-L4728`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R4726) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L4726-L4728)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/116.js#L4726-L4728) · [Before (L4828-L4830)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/116.js#L4828-L4830)

```diff
-               fb = rb.lYb.get(Vb + Sb) >> 4,
-               mb = rb.bYb(bb, Lb ? (0, pH.s)(Lb, Yb, Sb) : pH.i);
-             rb.SYb[fb] !== mb && (rb.SYb[fb] = mb, rb.iYb = !0, Qb = !0)
+               fx = Fx.cgx.get(Px + bx) >> 4,
+               zx = Fx.Rpx(xx, px ? (0, eU.t)(px, Zx, bx) : eU.h);
+             Fx.Pgx[fx] !== zx && (Fx.Pgx[fx] = zx, Fx.lgx = !0, gx = !0)
```

#### 583. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L4836-L4842` → after: `L4734-L4740`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R4734) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L4734-L4740)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/116.js#L4734-L4740) · [Before (L4836-L4842)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/116.js#L4836-L4842)

```diff
-       nH = Qb(40953),
-       vH = Qb(40877),
-       RH = Qb(41056);
-     var dH = Qb(41410),
-       bS = Qb(8663),
-       LS = Qb(42430),
-       QS = Qb(42446);
+       jU = gx(41019),
+       RU = gx(40933),
+       AU = gx(41103);
+     var xb = gx(41428),
+       pb = gx(8713),
+       gb = gx(42481),
+       Zb = gx(42494);
```

#### 584. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L4850` → after: `L4748`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R4748) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L4748)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/116.js#L4748) · [Before (L4850)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/116.js#L4850)

```diff
-         this.gw = bb, this.options = Lb, this.mode = "off", this.defines = new Map(bS.c.map((bb => [bb, 0]))), this.skyCellsCode = 0, this.readsReach = !1
+         this.Va = xx, this.options = px, this.mode = "off", this.defines = new Map(pb.e.map((xx => [xx, 0]))), this.skyCellsCode = 0, this.readsReach = !1
```

#### 585. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L4859` → after: `L4757`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R4757) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L4757)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/116.js#L4757) · [Before (L4859)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/116.js#L4859)

```diff
-         return bS.c.some((bb => 0 !== this.defineFor(bb)))
+         return pb.e.some((xx => 0 !== this.defineFor(xx)))
```

#### 586. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L4862` → after: `L4760`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R4760) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L4760)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/116.js#L4760) · [Before (L4862)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/116.js#L4862)

```diff
-         return bS.c.some((bb => {
+         return pb.e.some((xx => {
```

#### 587. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L4868` → after: `L4766`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R4766) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L4766)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/116.js#L4766) · [Before (L4868)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/116.js#L4868)

```diff
-         return bS.c.some((Lb => {
+         return pb.e.some((px => {
```

#### 588. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L4876` → after: `L4774`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R4774) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L4774)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/116.js#L4774) · [Before (L4876)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/116.js#L4876)

```diff
-         for (const Qb of bS.c) {
+         for (const gx of pb.e) {
```

#### 589. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L4887` → after: `L4785`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R4785) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L4785)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/116.js#L4785) · [Before (L4887)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/116.js#L4887)

```diff
-         return !(!this.options.keepCircleShadows && null !== (bb = this.gw.eF.dG) && void 0 !== bb && bb.castsEntitySunShadows) || !this.sunShadowReach().sunShadow
+         return !(!this.options.keepCircleShadows && null !== (xx = this.Va.Ts.al) && void 0 !== xx && xx.castsEntitySunShadows) || !this.sunShadowReach().sunShadow
```

#### 590. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L4890` → after: `L4788`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R4788) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L4788)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/116.js#L4788) · [Before (L4890)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/116.js#L4890)

```diff
-         return this.gw.eF.jT
+         return this.Va.Ts.il
```

#### 591. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L4895-L4897` → after: `L4793-L4795`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R4793) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L4793-L4795)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/116.js#L4793-L4795) · [Before (L4895-L4897)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/116.js#L4895-L4897)

```diff
-         for (const Yb of bS.c) {
-           const Qb = (0, LS.i)(this.options.variants, bb, Yb),
-             Vb = Qb ? (0, LS.l)(Qb) : 0;
+         for (const Zx of pb.e) {
+           const gx = (0, gb.f)(this.options.variants, xx, Zx),
+             Px = gx ? (0, gb.i)(gx) : 0;
```

#### 592. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L4900` → after: `L4798`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R4798) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L4798)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/116.js#L4798) · [Before (L4900)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/116.js#L4900)

```diff
-         const Qb = bS.c.find((bb => {
+         const gx = pb.e.find((xx => {
```

#### 593. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L4904` → after: `L4802`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R4802) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L4802)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/116.js#L4802) · [Before (L4904)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/116.js#L4904)

```diff
-         return this.skyCellsCode = Qb ? this.defineFor(Qb) : 0, this.readsReach = bS.c.some((bb => {
+         return this.skyCellsCode = gx ? this.defineFor(gx) : 0, this.readsReach = pb.e.some((xx => {
```

#### 594. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L4911` → after: `L4809`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R4809) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L4809)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/116.js#L4809) · [Before (L4911)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/116.js#L4911)

```diff
-         return null !== (Lb = this.defines.get(bb)) && void 0 !== Lb ? Lb : 0
+         return null !== (px = this.defines.get(xx)) && void 0 !== px ? px : 0
```

#### 595. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L4923` → after: `L4821`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R4821) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L4821)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/116.js#L4821) · [Before (L4923)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/116.js#L4923)

```diff
-         return this.gw.uw
+         return this.Va.Pw
```

#### 596. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L4927` → after: `L4825`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R4825) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L4825)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/116.js#L4825) · [Before (L4927)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/116.js#L4927)

```diff
-         return null !== (bb = this.gw.eF.sunDirection) && void 0 !== bb ? bb : rS
+         return null !== (xx = this.Va.Ts.sunDirection) && void 0 !== xx ? xx : fb
```

#### 597. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L4930` → after: `L4828`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R4828) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L4828)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/116.js#L4828) · [Before (L4930)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/116.js#L4930)

```diff
-         const bb = (0, QS.n)(this.sunDirection());
+         const xx = (0, Zb.u)(this.sunDirection());
```

#### 598. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L4937` → after: `L4835`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R4835) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L4835)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/116.js#L4835) · [Before (L4937)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/116.js#L4937)

```diff
-           status: "Hb"
+           status: "Fx"
```

#### 599. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L4940-L4941` → after: `L4838-L4839`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R4838) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L4838-L4839)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/116.js#L4838-L4839) · [Before (L4940-L4941)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/116.js#L4940-L4941)

```diff
-           eF: Qb
-         } = this.gw, Yb = null === (bb = Qb.dG) || void 0 === bb ? void 0 : bb.terrain;
+           Ts: gx
+         } = this.Va, Zx = null === (xx = gx.al) || void 0 === xx ? void 0 : xx.terrain;
```

#### 600. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L4943` → after: `L4841`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R4841) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L4841)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/116.js#L4841) · [Before (L4943)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/116.js#L4943)

```diff
-           materials: this.gw.SVb.allMaterials.filter((bb => !(0, dH.h)(bb))),
+           materials: this.Va.UZx.allMaterials.filter((xx => !(0, xb.g)(xx))),
```

#### 601. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L4945-L4946` → after: `L4843-L4844`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R4843) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L4843-L4844)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/116.js#L4843-L4844) · [Before (L4945-L4946)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/116.js#L4945-L4946)

```diff
-           lighting: Qb.jT,
-           dirLightCount: (0, vH.x)(Qb.model.view),
+           lighting: gx.il,
+           dirLightCount: (0, RU.G)(gx.model.view),
```

#### 602. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L4960-L4974` → after: `L4858-L4872`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R4858) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L4858-L4872)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/116.js#L4858-L4872) · [Before (L4960-L4974)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/116.js#L4960-L4974)

```diff
-       fVb: !1,
-       Xi: 1.8,
-       wi: .6,
-       mVb: [0, 10, 0],
-       Gi: !1,
-       AVb: !0,
-       Uk: 30,
-       W8: 0,
-       Ti: 10,
-       Sbb: !0,
-       Lbb: !1,
-       FVb: !0,
-       rbb: !1,
-       wVb: !1,
-       XVb: 25
+       bZx: !1,
+       hc: 1.8,
+       qc: .6,
+       FZx: [0, 10, 0],
+       nc: !1,
+       zZx: !0,
+       Pc: 30,
+       WE: 0,
+       oc: 10,
+       oR: !0,
+       OE: !1,
+       kZx: !0,
+       yR: !1,
+       sZx: !1,
+       aZx: 25
```

#### 603. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L4981` → after: `L4879`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R4879) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L4879)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/116.js#L4879) · [Before (L4981)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/116.js#L4981)

```diff
-           console.log(`noa-engine v${this.version}${Lb}`)
+           console.log(`noa-engine v${this.version}${px}`)
```

#### 604. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L4983` → after: `L4881`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R4881) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L4881)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/116.js#L4881) · [Before (L4983)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/116.js#L4983)

```diff
-         this.KF = !1, this.GVb = bb.XVb, this.uw = [0, 0, 0], this.TVb = 0, this.KU = 0, this.kVb = "default", this.iVb = 1, this.container = new KL(this, bb), this.IF = new KY.e(this, bb);
+         this.Cs = !1, this.wZx = xx.aZx, this.Pw = [0, 0, 0], this.NZx = 0, this.NK = 0, this.lZx = "default", this.IZx = 1, this.container = new Hp(this, xx), this.ys = new BZ.e(this, xx);
```

#### 605. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L4985` → after: `L4883`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R4883) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L4883)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/116.js#L4883) · [Before (L4985)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/116.js#L4985)

```diff
-           this.eF = new eY.d(this, bb, this.container.canvas)
+           this.Ts = new HZ.d(this, xx, this.container.canvas)
```

#### 606. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L4987-L4994` → after: `L4885-L4892`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R4885) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L4885-L4892)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/116.js#L4885-L4892) · [Before (L4987-L4994)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/116.js#L4987-L4994)

```diff
-           throw this.rU(!0), this.container.YB.jF = () => {}, Sb
-         }
-         this.Uk = this.container.YB.Uk, this.W8 = this.container.YB.W8, this.FG = bb.FG ? new fS(this, bb.FG) : null, this.SVb = new dH.d(this), this.inputs = new yY(this, bb, this.container.element), this.XF = new PH(this, bb, this.SVb), this.IF.JC = bb.aVb ? lY.create(bb.aVb.wa … [truncated]
-           this.NT(bb.message, bb)
-         })) : null, bb.aVb && (this.IF.vG = TY.e.wasm(this.IF.lF, bb.aVb.wasm, (bb => {
-           this.NT(bb.message, bb)
-         })), this.IF.NVb = JY.create(bb.aVb.wasm, this.XF, (bb => {
-           this.NT(bb.message, bb)
+           throw this.bK(!0), this.container.DH.Xs = () => {}, bx
+         }
+         this.Pc = this.container.DH.Pc, this.WE = this.container.DH.WE, this.LN = xx.LN ? new zb(this, xx.LN) : null, this.UZx = new xb.b(this), this.inputs = new uZ(this, xx, this.container.element), this.ks = new LU(this, xx, this.UZx), this.ys.uB = xx.cZx ? YZ.create(xx.cZx.wa … [truncated]
+           this.Dl(xx.message, xx)
+         })) : null, xx.cZx && (this.ys.sl = IZ.c.wasm(this.ys.cs, xx.cZx.wasm, (xx => {
+           this.Dl(xx.message, xx)
+         })), this.ys.dZx = CZ.create(xx.cZx.wasm, this.ks, (xx => {
+           this.Dl(xx.message, xx)
```

#### 607. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L4997` → after: `L4895`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R4895) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L4895)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/116.js#L4895) · [Before (L4997)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/116.js#L4997)

```diff
-         bb.fVb && (console.log = () => {}), bb.fVb && (console.log = Qb), this.physics = new qV(this, bb), this.physics.wasm = bb.xG ? new GY(this, this.physics, bb.xG) : null, this.entities = new gL.c(this, bb), this.OE = this.entities;
+         xx.bZx && (console.log = () => {}), xx.bZx && (console.log = gx), this.physics = new MP(this, xx), this.physics.wasm = xx.KN ? new lZ(this, this.physics, xx.KN) : null, this.entities = new Lp.c(this, xx), this.ZH = this.entities;
```

#### 608. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L4999-L5005` → after: `L4897-L4903`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R4897) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L4897-L4903)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/116.js#L4897-L4903) · [Before (L4999-L5005)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/116.js#L4999-L5005)

```diff
-         this.i_ = Yb.add(bb.mVb, bb.wi, bb.Xi, null, null, !0, bb.AVb), Yb.R_(this.i_, Yb.names.collideTerrain), Yb.R_(this.i_, Yb.names.collideEntities);
-         var Vb = Yb.sVb(this.i_).body;
-         if (Vb.gravityMultiplier = 2, Vb.zbb = bb.Gi, this.camera = new LH(this, bb), this.Ti = bb.Ti, this.zVb = this.XF.FLb, this.PVb = null, this.gVb = !1, this.KVb = null, this.pVb = null, this.oVb = null, this.IVb = !1, bb.wVb || (this.BVb = bb => {
-             if (this.IVb) return void this.eF.hVb(!1);
-             const Lb = this.oVb;
-             Lb ? this.eF.hVb(!0, Lb.position, Lb.normal) : !bb || !this.dJ.canChange && !this.IF.tVb(bb.position[0], bb.position[1], bb.position[2]) && !this.IF.tVb(bb.fk[0], bb.fk[1], bb.fk[2]) || this.entities.CVb(this.i_, "TE") && !1 === this.entities.getState(this.i_, "TE").T … [truncated]
-           }, this.on("miningTargetBlockChanged", this.BVb)), this.bloxd = void 0, this.NT = (bb, Lb) => {
+         this.rM = Zx.add(xx.FZx, xx.qc, xx.hc, null, null, !0, xx.zZx), Zx.iG(this.rM, Zx.names.collideTerrain), Zx.iG(this.rM, Zx.names.collideEntities);
+         var Px = Zx.YZx(this.rM).body;
+         if (Px.gravityMultiplier = 2, Px.B5 = xx.nc, this.camera = new gU(this, xx), this.oc = xx.oc, this.hZx = this.ks.Pxx, this.nZx = null, this.oZx = !1, this.CZx = null, this.HZx = null, this.eZx = null, this.yZx = !1, xx.sZx || (this.DZx = xx => {
+             if (this.yZx) return void this.Ts.JZx(!1);
+             const px = this.eZx;
+             px ? this.Ts.JZx(!0, px.position, px.normal) : !xx || !this.lL.canChange && !this.ys.QZx(xx.position[0], xx.position[1], xx.position[2]) && !this.ys.QZx(xx.qI[0], xx.qI[1], xx.qI[2]) || this.entities.KZx(this.rM, "WC") && !1 === this.entities.getState(this.rM, "WC").W … [truncated]
+           }, this.on("miningTargetBlockChanged", this.DZx)), this.bloxd = void 0, this.Dl = (xx, px) => {
```

#### 609. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L5007-L5013` → after: `L4905-L4911`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R4905) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L4905-L4911)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/116.js#L4905-L4911) · [Before (L5007-L5013)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/116.js#L5007-L5013)

```diff
-           }, this.sT = () => {}, this.dJ = {}, this.Wk = {
-             [this.i_]: {}
-           }, this.T_ = void 0, this.uVb = null, this.cVb = null, this.yVb = null, this.sounds = {
-             WVb: null,
-             DVb: null
-           }, this.room = null, this.eZ = null, this.UVb = null, this.Iw = bb.Iw, this.LO = new nH.c(this, this.SVb, this.eF.dG?.terrain ? null : (0, RH.d)(), bb), this.KT = new UH(this), this.ZVb = {
-             eQb: 0,
+           }, this.Jl = () => {}, this.lL = {}, this.gc = {
+             [this.rM]: {}
+           }, this.pM = void 0, this.tZx = null, this.OZx = null, this.VZx = null, this.sounds = {
+             MZx: null,
+             GZx: null
+           }, this.room = null, this.FW = null, this.uZx = null, this.Ea = xx.Ea, this.YH = new jU.d(this, this.UZx, this.Ts.al?.terrain ? null : (0, AU.e)(), xx), this.Ml = new mU(this), this.iZx = {
+             hpx: 0,
```

#### 610. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L5016-L5019` → after: `L4914-L4917`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R4914) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L4914-L4917)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/116.js#L4914-L4917) · [Before (L5016-L5019)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/116.js#L5016-L5019)

```diff
-             fk: ab().create(),
-             lbb: ab().create()
-           }, this.nVb = new Float64Array(8), this.vVb = {
-             eQb: 0,
+             qI: vx().create(),
+             W8: vx().create()
+           }, this.rZx = new Float64Array(8), this.mZx = {
+             hpx: 0,
```

#### 611. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L5022-L5025` → after: `L4920-L4923`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R4920) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L4920-L4923)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/116.js#L4920-L4923) · [Before (L5022-L5025)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/116.js#L5022-L5025)

```diff
-             fk: ab().create(),
-             lbb: ab().create()
-           }, this.RVb = new Float64Array(8), this.dVb = ab().create(), this.bHb = {
-             LHb: ab().create(),
+             qI: vx().create(),
+             W8: vx().create()
+           }, this.EZx = new Float64Array(8), this.jZx = vx().create(), this.RZx = {
+             AZx: vx().create(),
```

#### 612. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L5028` → after: `L4926`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R4926) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L4926)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/116.js#L4926) · [Before (L5028)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/116.js#L5028)

```diff
-             QHb: [0, 0, 0]
+             xPx: [0, 0, 0]
```

#### 613. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L5030` → after: `L4928`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R4928) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L4928)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/116.js#L4928) · [Before (L5030)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/116.js#L5030)

```diff
-           this.vec3 = ab(), this.Hk = IL(), Yb.YHb(1).VHb = 999;
+           this.vec3 = vx(), this.cI = Dp(), Zx.pPx(1).gPx = 999;
```

#### 614. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L5032` → after: `L4930`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R4930) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L4930)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/116.js#L4930) · [Before (L5032)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/116.js#L5032)

```diff
-           Hb.gw = this, Hb.vec3 = ab(), Hb.Hk = IL(), Hb.hT = this.eF.hT
+           Ux.Va = this, Ux.vec3 = vx(), Ux.cI = Dp(), Ux.Rl = this.Ts.Rl
```

#### 615. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L5037` → after: `L4935`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R4935) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L4935)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/116.js#L4935) · [Before (L5037)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/116.js#L5037)

```diff
-           if (bb *= this.iVb || 1, this.KF) return void(this.IF.HHb && this.IF.pF());
+           if (xx *= this.IZx || 1, this.Cs) return void(this.ys.ZPx && this.ys.Hs());
```

#### 616. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L5039-L5047` → after: `L4937-L4945`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R4937) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L4937-L4945)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/116.js#L4937-L4945) · [Before (L5039-L5047)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/116.js#L5039-L5047)

```diff
-               var Lb = bb.OE.pLb(bb.i_).LHb,
-                 Qb = bb.GVb;
-               if (ab().RT(Lb) < Qb * Qb) return;
-               for (var Yb = [], Vb = 0; Vb < 3; Vb++) Yb[Vb] = Math.floor(Lb[Vb]), bb.uw[Vb] += Yb[Vb];
-               bb.eF.YVb(Yb), bb.entities.YVb(Yb), bb.KT.YVb(Yb)
-             }(this), this.IF.pF(), kS("world"), this.Iw && this.Iw(this.OE.Cbb(this.i_)) || !this.IF.SHb) return void this.eF.pF(bb);
-           this.Tbb("beforePhysicsTick", bb), this.physics.pF(bb), kS("physics"), this.KT.pF(), this.eF.pF(bb), kS("eF"), this.eVb(), kS("targets"), this.entities.pF(bb), kS("entities"), this.Tbb("pF", bb), kS("tick event"), kS("end");
-           var Lb = this.inputs.mLb;
-           Lb.rHb = Lb.fHb = Lb.mHb = 0
+               var px = xx.ZH.hxx(xx.rM).AZx,
+                 gx = xx.wZx;
+               if (vx().ta(px) < gx * gx) return;
+               for (var Zx = [], Px = 0; Px < 3; Px++) Zx[Px] = Math.floor(px[Px]), xx.Pw[Px] += Zx[Px];
+               xx.Ts.gZx(Zx), xx.entities.gZx(Zx), xx.Ml.gZx(Zx)
+             }(this), this.ys.Hs(), cb("world"), this.Ea && this.Ea(this.ZH.k_(this.rM)) || !this.ys.PPx) return void this.Ts.Hs(xx);
+           this.J9("beforePhysicsTick", xx), this.physics.Hs(xx), cb("physics"), this.Ml.Hs(), this.Ts.Hs(xx), cb("Ts"), this.TZx(), cb("targets"), this.entities.Hs(xx), cb("entities"), this.J9("Hs", xx), cb("tick event"), cb("end");
+           var px = this.inputs.gxx;
+           px.UPx = px.bPx = px.FPx = 0
```

#### 617. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L5050` → after: `L4948`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R4948) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L4948)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/116.js#L4948) · [Before (L5050)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/116.js#L5050)

```diff
-             this.NT("Error in noa tickloop", Qb)
+             this.Dl("Error in noa tickloop", gx)
```

#### 618. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L5058-L5059` → after: `L4956-L4957`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R4956) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L4956-L4957)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/116.js#L4956-L4957) · [Before (L5058-L5059)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/116.js#L5058-L5059)

```diff
-           if ((0, vH.m)(), this.KU = performance.now(), this.Tbb("renderTickBegin", bb), bb *= this.iVb || 1, this.TVb = Lb, this.KF) return void(this.IF.HHb && this.IF.render());
-           iS("start"), this.Tbb("beforeInputs", bb), this.camera.WLb(), this.Tbb("afterInputs", bb), iS("init"), this.IF.render(), iS("meshing"), this.camera.wQb(bb), this.entities.render(bb), this.camera.CLb(bb), kS("entities"), this.Tbb("beforeRender", bb), iS("before render"), … [truncated]
+           if ((0, RU.s)(), this.NK = performance.now(), this.J9("renderTickBegin", xx), xx *= this.IZx || 1, this.NZx = px, this.Cs) return void(this.ys.ZPx && this.ys.render());
+           vb("start"), this.J9("beforeInputs", xx), this.camera.Wxx(), this.J9("afterInputs", xx), vb("init"), this.ys.render(), vb("meshing"), this.camera.bpx(xx), this.entities.render(xx), this.camera.yxx(xx), cb("entities"), this.J9("beforeRender", xx), vb("before render"), th … [truncated]
```

#### 619. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L5061` → after: `L4959`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R4959) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L4959)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/116.js#L4959) · [Before (L5061)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/116.js#L5061)

```diff
-           this.NT("Error in noa renderloop", Qb)
+           this.Dl("Error in noa renderloop", gx)
```

#### 620. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L5066` → after: `L4964`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R4964) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L4964)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/116.js#L4964) · [Before (L5066)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/116.js#L5066)

```diff
-         this.KF = !!bb, bb || (this.camera.mLb.dx = this.camera.mLb.dy = 0)
+         this.Cs = !!xx, xx || (this.camera.gxx.dx = this.camera.gxx.dy = 0)
```

#### 621. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L5071` → after: `L4969`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R4969) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L4969)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/116.js#L4969) · [Before (L5071)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/116.js#L5071)

```diff
-         return bb.length ? this.IF.ALb(bb[0], bb[1], bb[2]) : this.IF.ALb(bb, Lb, Qb)
+         return xx.length ? this.ys.Zxx(xx[0], xx[1], xx[2]) : this.ys.Zxx(xx, px, gx)
```

#### 622. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L5076` → after: `L4974`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R4974) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L4974)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/116.js#L4974) · [Before (L5076)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/116.js#L5076)

```diff
-         return Qb = Lb.length ? this.IF.Dbb(bb, Lb[0], Lb[1], Lb[2]) : this.IF.Dbb(bb, Lb, Yb, Vb), this.JVb(), Qb
+         return gx = px.length ? this.ys.n_(xx, px[0], px[1], px[2]) : this.ys.n_(xx, px, Zx, Px), this.LZx(), gx
```

#### 623. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L5078` → after: `L4976`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R4976) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L4976)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/116.js#L4976) · [Before (L5078)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/116.js#L5078)

```diff
-       wHb(bb, Lb) {
+       kPx(xx, px) {
```

#### 624. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L5082-L5083` → after: `L4980-L4981`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R4980) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L4980-L4981)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/116.js#L4980-L4981) · [Before (L5082-L5083)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/116.js#L5082-L5083)

```diff
-           if (this.entities.GHb(Lb[0], Lb[1], Lb[2])) return;
-           return this.IF.Dbb(bb, Lb[0], Lb[1], Lb[2]), bb
+           if (this.entities.sPx(px[0], px[1], px[2])) return;
+           return this.ys.n_(xx, px[0], px[1], px[2]), xx
```

#### 625. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L5085` → after: `L4983`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R4983) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L4983)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/116.js#L4983) · [Before (L5085)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/116.js#L5085)

```diff
-         if (!this.entities.GHb(Lb, Qb, Yb)) return this.IF.Dbb(bb, Lb, Qb, Yb), bb
+         if (!this.entities.sPx(px, gx, Zx)) return this.ys.n_(xx, px, gx, Zx), xx
```

#### 626. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L5087-L5088` → after: `L4985-L4986`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R4985) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L4985-L4986)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/116.js#L4985-L4986) · [Before (L5087-L5088)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/116.js#L5087-L5088)

```diff
-       THb(bb, Lb, Qb) {
-         var Yb = this.uw;
+       aPx(xx, px, gx) {
+         var Zx = this.Pw;
```

#### 627. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L5098` → after: `L4996`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R4996) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L4996)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/116.js#L4996) · [Before (L5098)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/116.js#L5098)

```diff
-       bQb(bb, Lb) {
+       ixx(xx, px) {
```

#### 628. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L5100` → after: `L4998`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R4998) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L4998)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/116.js#L4998) · [Before (L5100)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/116.js#L5100)

```diff
-         var Yb = this.uw;
+         var Zx = this.Pw;
```

#### 629. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L5116-L5117` → after: `L5014-L5015`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R5014) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L5014-L5015)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/116.js#L5014-L5015) · [Before (L5116-L5117)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/116.js#L5116-L5117)

```diff
-         var Vb = this.dVb;
-         return bb && (this.THb(bb, null, Vb), bb = Vb), this.tbb(bb, Lb, Qb, Yb)
+         var Px = this.jZx;
+         return xx && (this.aPx(xx, null, Px), xx = Px), this.f_(xx, px, gx, Zx)
```

#### 630. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L5119` → after: `L5017`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R5017) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L5017)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/116.js#L5017) · [Before (L5119)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/116.js#L5119)

```diff
-       tbb() {
+       f_() {
```

#### 631. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L5124` → after: `L5022`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R5022) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L5022)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/116.js#L5022) · [Before (L5124)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/116.js#L5124)

```diff
-           Vb = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : this.bHb;
+           Px = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : this.RZx;
```

#### 632. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L5126-L5127` → after: `L5024-L5025`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R5024) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L5024-L5025)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/116.js#L5024-L5025) · [Before (L5126-L5127)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/116.js#L5126-L5127)

```diff
-         bb || (bb = this.camera.ULb()), Lb = Lb || this.camera.VQb(), Qb = Qb || -1, Qb < 0 && (Qb = this.Ti);
-         var Hb, Sb = Vb.LHb,
+         xx || (xx = this.camera.Oxx()), px = px || this.camera.jxx(), gx = gx || -1, gx < 0 && (gx = this.oc);
+         var Ux, bx = Px.AZx,
```

#### 633. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L5130` → after: `L5028`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R5028) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L5028)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/116.js#L5028) · [Before (L5130)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/116.js#L5130)

```diff
-           mb = this.uw;
+           zx = this.Pw;
```

#### 634. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L5132-L5133` → after: `L5030-L5031`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R5030) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L5030-L5031)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/116.js#L5030-L5031) · [Before (L5132-L5133)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/116.js#L5132-L5133)

```diff
-           var Ab = null === wS.engine ? wS : FS();
-           Ab.engine = this, Ab.test = Yb, Ab.origin = bb, Ab.direction = Lb, Ab.maxDistance = Qb, Ab.offset = mb, Ab.lbb = Sb, Ab.Nbb = rb, Ab.sbb = Vb.QHb;
+           var kx = null === wb.engine ? wb : ab();
+           kx.engine = this, kx.test = Zx, kx.origin = xx, kx.direction = px, kx.maxDistance = gx, kx.offset = zx, kx.W8 = bx, kx.Y5 = Fx, kx.o5 = Px.xPx;
```

#### 635. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L5135` → after: `L5033`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R5033) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L5033)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/116.js#L5033) · [Before (L5135)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/116.js#L5135)

```diff
-             Hb = fb.wX(Ab)
+             Ux = fx.Cw(kx)
```

#### 636. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L5139-L5140` → after: `L5037-L5038`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R5037) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L5037-L5038)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/116.js#L5037-L5038) · [Before (L5139-L5140)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/116.js#L5139-L5140)

```diff
-         } else Hb = XS(this, Yb, bb, Lb, Qb, Sb, rb, Vb.QHb);
-         return Hb ? (ab().add(Vb.QHb, Vb.QHb, mb), ab().vT(Sb, Sb, rb, .01), this.bQb(Sb, Vb.position), Vb) : null
+         } else Ux = Nb(this, Zx, xx, px, gx, bx, Fx, Px.xPx);
+         return Ux ? (vx().add(Px.xPx, Px.xPx, zx), vx().wa(bx, bx, Fx, .01), this.ixx(bx, Px.position), Px) : null
```

#### 637. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L5148` → after: `L5046`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R5046) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L5046)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/116.js#L5046) · [Before (L5148)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/116.js#L5148)

```diff
-             eQb: 0,
+             hpx: 0,
```

#### 638. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L5151-L5152` → after: `L5049-L5050`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R5049) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L5049-L5050)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/116.js#L5049-L5050) · [Before (L5151-L5152)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/116.js#L5151-L5152)

```diff
-             fk: [],
-             lbb: []
+             qI: [],
+             W8: []
```

#### 639. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L5154` → after: `L5052`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R5052) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L5052)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/116.js#L5052) · [Before (L5154)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/116.js#L5154)

```diff
-           Hb = this.wX(bb, Lb, Qb, Yb);
+           Ux = this.Cw(xx, px, gx, Zx);
```

#### 640. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L5157` → after: `L5055`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R5055) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L5055)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/116.js#L5055) · [Before (L5157)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/116.js#L5157)

```diff
-       eVb() {
+       TZx() {
```

#### 641. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L5159-L5163` → after: `L5057-L5061`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R5057) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L5057-L5061)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/116.js#L5057-L5061) · [Before (L5159-L5163)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/116.js#L5159-L5163)

```diff
-         this.gVb = !1;
-         var Lb = this.zVb || this.XF.FLb;
-         let Qb = this.uVb,
-           Yb = this.cVb;
-         var Vb = this.tbb(Qb, Yb, null, Lb);
+         this.oZx = !1;
+         var px = this.hZx || this.ks.Pxx;
+         let gx = this.tZx,
+           Zx = this.OZx;
+         var Px = this.f_(gx, Zx, null, px);
```

#### 642. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L5165-L5178` → after: `L5063-L5076`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R5063) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L5063-L5076)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/116.js#L5063-L5076) · [Before (L5165-L5178)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/116.js#L5165-L5178)

```diff
-           var Hb = this.ZVb;
-           TS(this, Vb, Hb), this.PVb = Hb
-         } else this.PVb = null;
-         const Sb = this.kHb(),
-           rb = this.PVb;
-         if (rb && !Sb(rb.eQb, rb.position[0], rb.position[1], rb.position[2]) && (Vb = this.tbb(Qb, Yb, null, Sb)), Vb) {
-           const bb = this.vVb;
-           TS(this, Vb, bb), this.KVb = bb
-         } else this.KVb = null;
-         (GS(this.nVb, this.PVb) || bb) && this.emit("targetBlockChanged", this.PVb), (GS(this.RVb, this.KVb) || bb) && this.emit("miningTargetBlockChanged", this.KVb)
-       }
-       JVb() {
-         if (this.ZVb.eQb = this.IF.ALb(this.ZVb.position[0], this.ZVb.position[1], this.ZVb.position[2]), 0 === this.ZVb.eQb && (this.PVb = null, this.gVb = !0), this.KVb) {
-           const bb = this.KVb,
+           var Ux = this.iZx;
+           Ib(this, Px, Ux), this.nZx = Ux
+         } else this.nZx = null;
+         const bx = this.wPx(),
+           Fx = this.nZx;
+         if (Fx && !bx(Fx.hpx, Fx.position[0], Fx.position[1], Fx.position[2]) && (Px = this.f_(gx, Zx, null, bx)), Px) {
+           const xx = this.mZx;
+           Ib(this, Px, xx), this.CZx = xx
+         } else this.CZx = null;
+         (lb(this.rZx, this.nZx) || xx) && this.emit("targetBlockChanged", this.nZx), (lb(this.EZx, this.CZx) || xx) && this.emit("miningTargetBlockChanged", this.CZx)
+       }
+       LZx() {
+         if (this.iZx.hpx = this.ys.Zxx(this.iZx.position[0], this.iZx.position[1], this.iZx.position[2]), 0 === this.iZx.hpx && (this.nZx = null, this.oZx = !0), this.CZx) {
+           const xx = this.CZx,
```

#### 643. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L5180-L5181` → after: `L5078-L5079`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R5078) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L5078-L5079)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/116.js#L5078-L5079) · [Before (L5180-L5181)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/116.js#L5180-L5181)

```diff
-           bb.eQb = this.IF.ALb(Lb[0], Lb[1], Lb[2]);
-           this.kHb()(bb.eQb, Lb[0], Lb[1], Lb[2]) || (this.KVb = null)
+           xx.hpx = this.ys.Zxx(px[0], px[1], px[2]);
+           this.wPx()(xx.hpx, px[0], px[1], px[2]) || (this.CZx = null)
```

#### 644. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L5184-L5185` → after: `L5082-L5083`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R5082) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L5082-L5083)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/116.js#L5082-L5083) · [Before (L5184-L5185)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/116.js#L5184-L5185)

```diff
-       MVb(bb) {
-         this.oVb = bb, this.BVb(this.KVb)
+       BZx(xx) {
+         this.eZx = xx, this.DZx(this.CZx)
```

#### 645. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L5187-L5188` → after: `L5085-L5086`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R5085) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L5085-L5086)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/116.js#L5085-L5086) · [Before (L5187-L5188)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/116.js#L5187-L5188)

```diff
-       jVb(bb) {
-         this.IVb = bb, this.BVb?.(this.KVb)
+       XZx(xx) {
+         this.yZx = xx, this.DZx?.(this.CZx)
```

#### 646. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L5190-L5191` → after: `L5088-L5089`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R5088) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L5088-L5089)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/116.js#L5088-L5089) · [Before (L5190-L5191)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/116.js#L5190-L5191)

```diff
-       kHb() {
-         return this.pVb || this.zVb || this.XF.FLb
+       wPx() {
+         return this.HZx || this.hZx || this.ks.Pxx
```

#### 647. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L5203-L5206` → after: `L5101-L5104`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R5101) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L5101-L5104)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/116.js#L5101-L5104) · [Before (L5203-L5206)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/116.js#L5203-L5206)

```diff
-         lbb: null,
-         Nbb: null,
-         sbb: null,
-         Ibb: () => XS(bb.engine, bb.test, bb.origin, bb.direction, bb.maxDistance, bb.lbb, bb.Nbb, bb.sbb)
+         W8: null,
+         Y5: null,
+         o5: null,
+         p_: () => Nb(xx.engine, xx.test, xx.origin, xx.direction, xx.maxDistance, xx.W8, xx.Y5, xx.o5)
```

#### 648. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L5213-L5214` → after: `L5111-L5112`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R5111) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L5111-L5112)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/116.js#L5111-L5112) · [Before (L5213-L5214)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/116.js#L5213-L5214)

```diff
-       var fb = bb.IF,
-         mb = bb.uw,
+       var fx = xx.ys,
+         zx = xx.Pw,
```

#### 649. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L5216-L5217` → after: `L5114-L5115`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R5114) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L5114-L5115)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/116.js#L5114-L5115) · [Before (L5216-L5217)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/116.js#L5216-L5217)

```diff
-           var Hb = fb.ALb(Qb + mb[0], Yb + mb[1], Vb + mb[2]);
-           return Lb(Hb, Qb + mb[0], Yb + mb[1], Vb + mb[2]) && (bb.XF.Ebb(Hb) ?? !0)
+           var Ux = fx.Zxx(gx + zx[0], Zx + zx[1], Px + zx[2]);
+           return px(Ux, gx + zx[0], Zx + zx[1], Px + zx[2]) && (xx.ks.U_(Ux) ?? !0)
```

#### 650. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L5219-L5220` → after: `L5117-L5118`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R5117) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L5117-L5118)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/116.js#L5117-L5118) · [Before (L5219-L5220)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/116.js#L5219-L5220)

```diff
-           var Vb = fb.ALb(Lb + mb[0], Qb + mb[1], Yb + mb[2]);
-           return bb.XF.zX(Vb)
+           var Px = fx.Zxx(px + zx[0], gx + zx[1], Zx + zx[2]);
+           return xx.ks.tw(Px)
```

#### 651. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L5273-L5274` → after: `L5171-L5172`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R5171) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L5171-L5172)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/116.js#L5171-L5172) · [Before (L5273-L5274)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/116.js#L5273-L5274)

```diff
-       } = Lb, Vb = 1 !== bb[0] || bb[1] !== Qb[0] || bb[2] !== Qb[1] || bb[3] !== Qb[2] || bb[4] !== Lb.eQb || bb[5] !== Yb[0] || bb[6] !== Yb[1] || bb[7] !== Yb[2];
-       return bb[0] = 1, bb[1] = Qb[0], bb[2] = Qb[1], bb[3] = Qb[2], bb[4] = Lb.eQb, bb[5] = Yb[0], bb[6] = Yb[1], bb[7] = Yb[2], Vb
+       } = px, Px = 1 !== xx[0] || xx[1] !== gx[0] || xx[2] !== gx[1] || xx[3] !== gx[2] || xx[4] !== px.hpx || xx[5] !== Zx[0] || xx[6] !== Zx[1] || xx[7] !== Zx[2];
+       return xx[0] = 1, xx[1] = gx[0], xx[2] = gx[1], xx[3] = gx[2], xx[4] = px.hpx, xx[5] = Zx[0], xx[6] = Zx[1], xx[7] = Zx[2], Px
```

#### 652. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L5278` → after: `L5176`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R5176) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L5176)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/116.js#L5176) · [Before (L5278)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/116.js#L5278)

```diff
-       ab().copy(Qb.position, Lb.QHb), ab().copy(Qb.normal, Lb.normal), ab().add(Qb.fk, Qb.position, Qb.normal), ab().copy(Qb.lbb, Lb.position), Qb.eQb = bb.IF.ALb(Qb.position[0], Qb.position[1], Qb.position[2])
+       vx().copy(gx.position, px.xPx), vx().copy(gx.normal, px.normal), vx().add(gx.qI, gx.position, gx.normal), vx().copy(gx.W8, px.position), gx.hpx = xx.ys.Zxx(gx.position[0], gx.position[1], gx.position[2])
```

#### 653. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L5282-L5292` → after: `L5180-L5189`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R5180) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L5180-L5189)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/116.js#L5180-L5189) · [Before (L5282-L5292)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/116.js#L5282-L5292)

```diff
-       aS = Qb(2975),
-       lS = Qb(42402),
-       NS = Qb(39127),
-       sS = Qb(39122),
-       xS = Qb(2979),
-       zS = Qb(2997),
-       PS = Qb(39132),
-       gS = Qb(39114),
-       JS = Qb(39112),
-       eS = Qb(3012),
-       KS = Qb(6655),
+       db = gx(3027),
+       Yb = gx(42462),
+       qb = gx(39226),
+       hb = gx(39212),
+       nb = gx(3032),
+       ob = gx(3038),
+       Lb = gx(39228),
+       Tb = gx(39199),
+       Cb = gx(39193),
+       Hb = gx(3053),
```

#### 654. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L5294-L5302` → after: `L5191-L5200`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R5191) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L5191-L5200)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/116.js#L5191-L5200) · [Before (L5294-L5302)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/116.js#L5294-L5302)

```diff
-       MS = Qb(39095),
-       oS = Qb(2972),
-       jS = Qb(5026),
-       IS = Qb(2219),
-       ES = Qb(36587),
-       OS = Qb(1057),
-       BS = Qb(42404),
-       hS = Qb(4832),
-       tS = Qb(40336);
+       eb = gx(6663),
+       Xb = gx(39169),
+       yb = gx(3019),
+       Db = gx(5025),
+       Jb = gx(2215),
+       Qb = gx(36737),
+       Kb = gx(1052),
+       Wb = gx(42469),
+       tb = gx(4856),
+       Ob = gx(40349);
```

#### 655. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L5309` → after: `L5207`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R5207) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L5207)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/116.js#L5207) · [Before (L5309)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/116.js#L5309)

```diff
-           } = await Promise.all([Qb.e(665), Qb.e(276)]).then((() => Qb(57273)));
+           } = await Promise.all([gx.e(665), gx.e(276)]).then((() => gx(57078)));
```

#### 656. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L5321-L5322` → after: `L5219-L5220`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R5219) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L5219-L5220)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/116.js#L5219-L5220) · [Before (L5321-L5322)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/116.js#L5321-L5322)

```diff
-                 LJ: Lb,
-                 dG: bb,
+                 EY: px,
+                 al: xx,
```

#### 657. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L5329` → after: `L5227`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R5227) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L5227)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/116.js#L5227) · [Before (L5329)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/116.js#L5329)

```diff
-                   return null !== (Lb = null === (Qb = bb.skyProgramName) || void 0 === Qb ? void 0 : Qb.call(bb)) && void 0 !== Lb ? Lb : null
+                   return null !== (px = null === (gx = xx.skyProgramName) || void 0 === gx ? void 0 : gx.call(xx)) && void 0 !== px ? px : null
```

#### 658. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L5336` → after: `L5234`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R5234) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L5234)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/116.js#L5234) · [Before (L5336)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/116.js#L5336)

```diff
-                   (0, hS.w)(bb.gpuDevice);
+                   (0, tb.v)(xx.gpuDevice);
```

#### 659. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L5349` → after: `L5247`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R5247) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L5247)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/116.js#L5247) · [Before (L5349)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/116.js#L5349)

```diff
-                   bb.gpuDevice && (0, hS.d)(bb.gpuDevice)
+                   xx.gpuDevice && (0, tb.b)(xx.gpuDevice)
```

#### 660. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L5370-L5371` → after: `L5268-L5269`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R5268) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L5268-L5269)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/116.js#L5268-L5269) · [Before (L5370-L5371)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/116.js#L5370-L5371)

```diff
-           Sb = null !== (Vb = null !== Yb && void 0 !== Yb ? Yb : null === Qb || void 0 === Qb ? void 0 : Qb.message) && void 0 !== Vb ? Vb : String(Qb);
-         (0, tS.d)("Lite pipeline failed", new Error(`${bb}${Hb?` ${Hb}`:""}: ${Sb} [${Lb}]`))
+           bx = null !== (Px = null !== Zx && void 0 !== Zx ? Zx : null === gx || void 0 === gx ? void 0 : gx.message) && void 0 !== Px ? Px : String(gx);
+         (0, Ob.b)("Lite pipeline failed", new Error(`${xx}${Ux?` ${Ux}`:""}: ${bx} [${px}]`))
```

#### 661. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L5375-L5391` → after: `L5273-L5289`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R5273) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L5273-L5289)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/116.js#L5273-L5289) · [Before (L5375-L5391)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/116.js#L5375-L5391)

```diff
-     var yS = Qb(1024),
-       WS = Qb(42424),
-       DS = Qb(23),
-       US = Qb(4931),
-       ZS = Qb(5944),
-       nS = Qb(1016),
-       vS = Qb(36682),
-       RS = Qb(1676),
-       dS = Qb(810),
-       br = Qb(5781),
-       Lr = Qb(2159),
-       Qr = Qb(5951),
-       Yr = Qb(5942),
-       Vr = Qb(4819),
-       Hr = Qb(4983),
-       Sr = Qb(39379),
- ... (1 more removed lines; see GitHub link above)
+     var ub = gx(1031),
+       ib = gx(42478),
+       rb = gx(24),
+       mb = gx(4951),
+       Eb = gx(5950),
+       jb = gx(1025),
+       Rb = gx(36835),
+       Ab = gx(1626),
+       xF = gx(825),
+       pF = gx(5794),
+       gF = gx(2126),
+       ZF = gx(5952),
+       PF = gx(5946),
+       UF = gx(4845),
+       bF = gx(4998),
+       FF = gx(39475),
+ ... (1 more added lines; see GitHub link above)
```

#### 662. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L5402` → after: `L5300`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R5300) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L5300)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/116.js#L5300) · [Before (L5402)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/116.js#L5402)

```diff
-               } = (0, OS.n)(), Sb = null === (bb = (0, Ub.i)()) || void 0 === bb ? void 0 : bb.eF, rb = null === Sb || void 0 === Sb ? void 0 : Sb.engine, fb = rb ? (0, Hr.e)(rb) : null, mb = (0, nS.e)();
+               } = (0, Kb.r)(), bx = null === (xx = (0, rx.g)()) || void 0 === xx ? void 0 : xx.Ts, Fx = null === bx || void 0 === bx ? void 0 : bx.engine, fx = Fx ? (0, bF.h)(Fx) : null, zx = (0, jb.g)();
```

#### 663. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L5407-L5412` → after: `L5305-L5310`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R5305) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L5305-L5310)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/116.js#L5305-L5310) · [Before (L5407-L5412)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/116.js#L5407-L5412)

```diff
-                 budgetBasis: (0, Sr.i)(),
-                 renderBackend: Sb && rb ? (0, rr.d)(Sb) : null,
-                 antiAliasing: (0, Hr.d)(Vr.b.getRendererMsaa(), !1),
-                 pixelScale: (0, Hr.m)(),
-                 canvasSizeLargest: null !== (Lb = null === fb || void 0 === fb ? void 0 : fb.largest) && void 0 !== Lb ? Lb : null,
-                 canvasSizeSmallest: null !== (Qb = null === fb || void 0 === fb ? void 0 : fb.smallest) && void 0 !== Qb ? Qb : null,
+                 budgetBasis: (0, FF.j)(),
+                 renderBackend: bx && Fx ? (0, fF.c)(bx) : null,
+                 antiAliasing: (0, bF.e)(UF.c.getRendererMsaa(), !1),
+                 pixelScale: (0, bF.p)(),
+                 canvasSizeLargest: null !== (px = null === fx || void 0 === fx ? void 0 : fx.largest) && void 0 !== px ? px : null,
+                 canvasSizeSmallest: null !== (gx = null === fx || void 0 === fx ? void 0 : fx.smallest) && void 0 !== gx ? gx : null,
```

#### 664. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L5424` → after: `L5322`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R5322) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L5322)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/116.js#L5322) · [Before (L5424)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/116.js#L5424)

```diff
-       (0, Qr.e)(bb, Lb, Qb, (0, Yr.d)(Yb), Vb)
+       (0, ZF.e)(xx, px, gx, (0, PF.c)(Zx), Px)
```

#### 665. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L5430-L5431` → after: `L5328-L5329`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R5328) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L5328-L5329)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/116.js#L5328-L5329) · [Before (L5430-L5431)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/116.js#L5430-L5431)

```diff
-       const Lb = iL.m.getItem(Ar);
-       return !("number" === typeof Lb && Date.now() - Lb < 3e5) && bb.canRejoin() && iL.m.setItem(Ar, Date.now())
+       const px = cp.g.getItem(sF);
+       return !("number" === typeof px && Date.now() - px < 3e5) && xx.canRejoin() && cp.g.setItem(sF, Date.now())
```

#### 666. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L5434` → after: `L5332`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R5332) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L5332)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/116.js#L5332) · [Before (L5434)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/116.js#L5434)

```diff
-       FF(bb, Lb) {
+       Fs(xx, px) {
```

#### 667. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L5443` → after: `L5341`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R5341) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L5341)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/116.js#L5341) · [Before (L5443)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/116.js#L5443)

```diff
-         return !0 === (null === (bb = (0, Ub.e)()) || void 0 === bb ? void 0 : bb.client.isConnectedToServer())
+         return !0 === (null === (xx = (0, rx.c)()) || void 0 === xx ? void 0 : xx.client.isConnectedToServer())
```

#### 668. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L5447` → after: `L5345`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R5345) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L5345)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/116.js#L5345) · [Before (L5447)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/116.js#L5447)

```diff
-         return !0 === (null === (bb = (0, Ub.e)()) || void 0 === bb ? void 0 : bb.client.isReplayMode())
+         return !0 === (null === (xx = (0, rx.c)()) || void 0 === xx ? void 0 : xx.client.isReplayMode())
```

#### 669. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L5451` → after: `L5349`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R5349) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L5349)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/116.js#L5349) · [Before (L5451)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/116.js#L5451)

```diff
-         return !(0, dS.isDiscordClient)() && !(0, RS.l)() && null !== (null !== (bb = null === (Lb = (0, Ub.e)().client.getConnectionInfo()) || void 0 === Lb ? void 0 : Lb.lobbyName) && void 0 !== bb ? bb : null)
+         return !(0, xF.isDiscordClient)() && !(0, Ab.h)() && null !== (null !== (xx = null === (px = (0, rx.c)().client.getConnectionInfo()) || void 0 === px ? void 0 : px.lobbyName) && void 0 !== xx ? xx : null)
```

#### 670. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L5454` → after: `L5352`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R5352) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L5352)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/116.js#L5352) · [Before (L5454)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/116.js#L5454)

```diff
-         (0, br.f)(), (0, Ub.e)().client.leaveGameUnwanted({
+         (0, pF.e)(), (0, rx.c)().client.leaveGameUnwanted({
```

#### 671. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L5465` → after: `L5363`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R5363) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L5363)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/116.js#L5363) · [Before (L5465)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/116.js#L5465)

```diff
-         (0, US.e)(mr)
+         (0, mb.d)(kF)
```

#### 672. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L5471` → after: `L5369`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R5369) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L5369)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/116.js#L5369) · [Before (L5471)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/116.js#L5471)

```diff
-         const Lb = (0, nS.e)();
+         const px = (0, jb.g)();
```

#### 673. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L5475` → after: `L5373`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R5373) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L5373)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/116.js#L5373) · [Before (L5475)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/116.js#L5475)

```diff
-         return (0, Lr.s)(bb)
+         return (0, gF.r)(xx)
```

#### 674. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L5498` → after: `L5396`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R5396) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L5396)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/116.js#L5396) · [Before (L5498)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/116.js#L5498)

```diff
-         this.actions.FF(`webgl_restored_${Lb}_${(0,ZS.m)(bb-this.lostAt)}`, `WebGL${this.webGlVersion} context restored (${Lb})`), this.lostAt = null, this.restoredAt = bb, this.clearTimers()
+         this.actions.Fs(`webgl_restored_${px}_${(0,Eb.n)(xx-this.lostAt)}`, `WebGL${this.webGlVersion} context restored (${px})`), this.lostAt = null, this.restoredAt = xx, this.clearTimers()
```

#### 675. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L5509-L5510` → after: `L5407-L5408`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R5407) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L5407-L5408)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/116.js#L5407-L5408) · [Before (L5509-L5510)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/116.js#L5509-L5510)

```diff
-         } = (0, ZS.D)("webgl_lost", this.startedAt, bb), Vb = `webgl${this.webGlVersion} ${Qb} up${(0,ZS.h)(bb-this.startedAt)}: ${Lb}`;
-         (0, tS.d)(ZS.e.WebGL2, new Error(Vb)), this.actions.reportLoss(Yb, `WebGL${this.webGlVersion} context lost: ${Vb}`)
+         } = (0, Eb.B)("webgl_lost", this.startedAt, xx), Px = `webgl${this.webGlVersion} ${gx} up${(0,Eb.g)(xx-this.startedAt)}: ${px}`;
+         (0, Ob.b)(Eb.e.WebGL2, new Error(Px)), this.actions.reportLoss(Zx, `WebGL${this.webGlVersion} context lost: ${Px}`)
```

#### 676. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L5540` → after: `L5438`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R5438) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L5438)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/116.js#L5438) · [Before (L5540)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/116.js#L5540)

```diff
-         if (!this.actions.inGame()) return this.waiting || (this.waiting = !0, this.actions.FF(`webgl_waiting_${Lb}`, `WebGL${this.webGlVersion} context not restored: waiting for a game`)), this.restoreDidNotHold = !1, void this.armTimers(bb);
+         if (!this.actions.inGame()) return this.waiting || (this.waiting = !0, this.actions.Fs(`webgl_waiting_${px}`, `WebGL${this.webGlVersion} context not restored: waiting for a game`)), this.restoreDidNotHold = !1, void this.armTimers(xx);
```

#### 677. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L5542-L5544` → after: `L5440-L5442`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R5440) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L5440-L5442)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/116.js#L5440-L5442) · [Before (L5542-L5544)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/116.js#L5542-L5544)

```diff
-         const Qb = (0, ZS.m)(performance.now() - bb);
-         if (Fr(this.actions)) return this.actions.FF(`webgl_rejoin_${Lb}_${Qb}`, `WebGL${this.webGlVersion} context not restored: rejoining`), void this.actions.rejoin();
-         this.actions.FF(`webgl_end_${Lb}_${Qb}`, `WebGL${this.webGlVersion} context not restored: game ended`), this.actions.end()
+         const gx = (0, Eb.n)(performance.now() - xx);
+         if (aF(this.actions)) return this.actions.Fs(`webgl_rejoin_${px}_${gx}`, `WebGL${this.webGlVersion} context not restored: rejoining`), void this.actions.rejoin();
+         this.actions.Fs(`webgl_end_${px}_${gx}`, `WebGL${this.webGlVersion} context not restored: game ended`), this.actions.end()
```

#### 678. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L5552-L5554` → after: `L5450-L5452`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R5450) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L5450-L5452)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/116.js#L5450-L5452) · [Before (L5552-L5554)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/116.js#L5552-L5554)

```diff
-     var Tr = Qb(1231),
-       kr = Qb(4419),
-       ir = Qb(6088);
+     var IF = gx(1233),
+       cF = gx(4468),
+       vF = gx(6082);
```

#### 679. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L5566` → after: `L5464`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R5464) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L5464)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/116.js#L5464) · [Before (L5566)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/116.js#L5566)

```diff
-       } = bb.dG;
+       } = xx.al;
```

#### 680. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L5568-L5569` → after: `L5466-L5467`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R5466) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L5466-L5467)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/116.js#L5466-L5467) · [Before (L5568-L5569)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/116.js#L5568-L5569)

```diff
-         (0, hS.g)(Qb) || ((0, vS.d)(), (0, kr.p)("webgpuloss") && (0, ir.e)((bb => {
-           bb.noteWebGpuLoss("js", !0 === Yb.framesRefused ? `${Yb.reason} frames refused` : Yb.reason, Yb.message)
+         (0, tb.d)(gx) || ((0, Rb.g)(), (0, cF.k)("webgpuloss") && (0, vF.b)((xx => {
+           xx.noteWebGpuLoss("js", !0 === Zx.framesRefused ? `${Zx.reason} frames refused` : Zx.reason, Zx.message)
```

#### 681. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L5574` → after: `L5472`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R5472) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L5472)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/116.js#L5472) · [Before (L5574)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/116.js#L5574)

```diff
-             Sb = (0, ZS.t)(!0 === Qb.framesRefused, Qb.message, "destroyed" === Qb.reason),
+             bx = (0, Eb.s)(!0 === gx.framesRefused, gx.message, "destroyed" === gx.reason),
```

#### 682. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L5579` → after: `L5477`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R5477) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L5477)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/116.js#L5477) · [Before (L5579)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/116.js#L5579)

```diff
-           DS.c.turnOffWebGpuAfterDeviceLoss(void 0, !1, (0, yS.s)(!0 === Qb.framesRefused ? "frames_refused" : Qb.reason, Qb.message)), fb || (lr.gaveUp = !0);
+           rb.e.turnOffWebGpuAfterDeviceLoss(void 0, !1, (0, ub.r)(!0 === gx.framesRefused ? "frames_refused" : gx.reason, gx.message)), fx || (YF.gaveUp = !0);
```

#### 683. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L5587` → after: `L5485`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R5485) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L5485)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/116.js#L5485) · [Before (L5587)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/116.js#L5587)

```diff
-             } = (0, ZS.D)(Qb, Yb, Vb);
+             } = (0, Eb.B)(gx, Zx, Px);
```

#### 684. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L5589` → after: `L5487`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R5487) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L5487)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/116.js#L5487) · [Before (L5589)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/116.js#L5589)

```diff
-               detail: `${Qb} ${Hb} up${(0,ZS.h)(Vb-Yb)} ${(0,ZS.p)(bb.adapterInfo)}: ${Lb}`,
+               detail: `${gx} ${Ux} up${(0,Eb.g)(Px-Zx)} ${(0,Eb.p)(xx.adapterInfo)}: ${px}`,
```

#### 685. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L5593` → after: `L5491`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R5491) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L5491)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/116.js#L5491) · [Before (L5593)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/116.js#L5593)

```diff
-           if ((0, tS.d)(ZS.e.WebGPU, Fb), fr(Fb, Ab), fb) return lr.restores++, void
+           if ((0, Ob.b)(Eb.e.WebGPU, sx), zF(sx, kx), fx) return YF.restores++, void
```

#### 686. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L5596` → after: `L5494`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R5494) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L5494)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/116.js#L5494) · [Before (L5596)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/116.js#L5596)

```diff
-               "no_adapter" === (0, WS.c)(Lb) ? (console.warn("Lite could not be built again: no WebGPU adapter"), bb.FF(`${Yb}_restore_no_adapter`, "WebGPU device lost to the browser: no adapter to restore on", !0)) : Lb instanceof Tr.g ? (console.warn(Lb.message), bb.FF(`${Yb}_r … [truncated]
+               "no_adapter" === (0, ib.e)(px) ? (console.warn("Lite could not be built again: no WebGPU adapter"), xx.Fs(`${Zx}_restore_no_adapter`, "WebGPU device lost to the browser: no adapter to restore on", !0)) : px instanceof IF.c ? (console.warn(px.message), xx.Fs(`${Zx}_r … [truncated]
```

#### 687. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L5599` → after: `L5497`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R5497) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L5497)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/116.js#L5497) · [Before (L5599)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/116.js#L5599)

```diff
-               (0, Tr.m)(Qb(), ar, "Lite was not built again in 15 s", (bb => {
+               (0, IF.k)(gx(), dF, "Lite was not built again in 15 s", (xx => {
```

#### 688. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L5615` → after: `L5513`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R5513) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L5513)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/116.js#L5513) · [Before (L5615)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/116.js#L5615)

```diff
-                   bb.FF(`${Yb}_restored_${(0,ZS.m)(rb-Vb)}_t${(0,ZS.m)(Lb-rb)}`, "WebGPU device lost to the browser: restored")
+                   xx.Fs(`${Zx}_restored_${(0,Eb.n)(Fx-Px)}_t${(0,Eb.n)(px-Fx)}`, "WebGPU device lost to the browser: restored")
```

#### 689. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L5623` → after: `L5521`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R5521) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L5521)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/116.js#L5521) · [Before (L5623)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/116.js#L5623)

```diff
-           (0, US.e)(mr)
+           (0, mb.d)(kF)
```

#### 690. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L5633` → after: `L5531`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R5531) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L5531)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/116.js#L5531) · [Before (L5633)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/116.js#L5633)

```diff
-         if (!Vb && !bb.replaying()) return Yb || bb.FF(`${Lb}_waiting`, "WebGPU device lost to the browser: waiting for a game", !0), void setTimeout((() => {
+         if (!Px && !xx.replaying()) return Zx || xx.Fs(`${px}_waiting`, "WebGPU device lost to the browser: waiting for a game", !0), void setTimeout((() => {
```

#### 691. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L5636-L5638` → after: `L5534-L5536`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R5534) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L5534-L5536)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/116.js#L5534-L5536) · [Before (L5636-L5638)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/116.js#L5636-L5638)

```diff
-         const Hb = (0, ZS.m)(performance.now() - Qb);
-         if (Vb && Fr(bb)) return bb.FF(`${Lb}_rejoin_${Hb}`, "WebGPU device lost to the browser: rejoining", !0), void bb.rejoin();
-         bb.FF(`${Lb}_end_${Hb}`, "WebGPU device lost to the browser: game ended", !0), bb.end()
+         const Ux = (0, Eb.n)(performance.now() - gx);
+         if (Px && aF(xx)) return xx.Fs(`${px}_rejoin_${Ux}`, "WebGPU device lost to the browser: rejoining", !0), void xx.rejoin();
+         xx.Fs(`${px}_end_${Ux}`, "WebGPU device lost to the browser: game ended", !0), xx.end()
```

#### 692. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L5653` → after: `L5551`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R5551) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L5551)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/116.js#L5551) · [Before (L5653)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/116.js#L5653)

```diff
-     var Pr = Qb(40820);
+     var LF = gx(40837);
```

#### 693. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L5663` → after: `L5561`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R5561) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L5561)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/116.js#L5561) · [Before (L5663)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/116.js#L5663)

```diff
-       const Lb = null === (bb = (0, Ub.e)()) || void 0 === bb ? void 0 : bb.client;
+       const px = null === (xx = (0, rx.c)()) || void 0 === xx ? void 0 : xx.client;
```

#### 694. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L5674` → after: `L5572`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R5572) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L5572)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/116.js#L5572) · [Before (L5674)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/116.js#L5674)

```diff
-       kb.i.YF("unrecoverableError", gr)
+       Ix.m.Ak("unrecoverableError", TF)
```

#### 695. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L5676-L5677` → after: `L5574-L5575`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R5574) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L5574-L5575)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/116.js#L5574-L5575) · [Before (L5676-L5677)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/116.js#L5676-L5677)

```diff
-     var pr = Qb(42025),
-       Mr = Qb(39829);
+     var eF = gx(42085),
+       XF = gx(39846);
```

#### 696. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L5709-L5710` → after: `L5607-L5608`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R5607) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L5607-L5608)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/116.js#L5607-L5608) · [Before (L5709-L5710)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/116.js#L5709-L5710)

```diff
-         pE: function(Lb, Qb) {
-           Qb.speedMultiplier = new Mr.f, Qb.jumpMultiplier = new Mr.f, Qb.cameraDirection = ab().create(),
+         mC: function(px, gx) {
+           gx.speedMultiplier = new XF.m, gx.jumpMultiplier = new XF.m, gx.cameraDirection = vx().create(),
```

#### 697. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L5714` → after: `L5612`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R5612) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L5612)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/116.js#L5612) · [Before (L5714)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/116.js#L5714)

```diff
-                 Qb.pose = Lb, Yb && ab().set(Qb.meshOffset, Yb[0], Yb[1], Yb[2]), Vb && bb.bloxd.removeFromEyeHeightCache(Qb.n_)
+                 gx.pose = px, Zx && vx().set(gx.meshOffset, Zx[0], Zx[1], Zx[2]), Px && xx.bloxd.removeFromEyeHeightCache(gx.WG)
```

#### 698. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L5717` → after: `L5615`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R5615) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L5615)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/116.js#L5615) · [Before (L5717)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/116.js#L5717)

```diff
-                 ab().set(Qb.meshOffset, Lb, Yb, Vb), Hb && bb.bloxd.removeFromEyeHeightCache(Qb.n_)
+                 vx().set(gx.meshOffset, px, Zx, Px), Ux && xx.bloxd.removeFromEyeHeightCache(gx.WG)
```

#### 699. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L5719` → after: `L5617`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R5617) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L5617)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/116.js#L5617) · [Before (L5719)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/116.js#L5719)

```diff
-                 Qb.crouching !== Lb && (Qb.crouching = Lb, bb.bloxd.removeFromEyeHeightCache(Qb.n_))
+                 gx.crouching !== px && (gx.crouching = px, xx.bloxd.removeFromEyeHeightCache(gx.WG))
```

#### 700. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L5721` → after: `L5619`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R5619) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L5619)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/116.js#L5619) · [Before (L5721)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/116.js#L5721)

```diff
-                 Lb === bb.i_ && (Qb.armSwinging = !0, Qb._armSwungLastTick = !0, Qb._renderTickSinceSwing = !1, Qb._tickSinceSwing = !1)
+                 px === xx.rM && (gx.armSwinging = !0, gx._armSwungLastTick = !0, gx._renderTickSinceSwing = !1, gx._tickSinceSwing = !1)
```

#### 701. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L5725` → after: `L5623`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R5623) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L5623)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/116.js#L5623) · [Before (L5725)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/116.js#L5725)

```diff
-         uZ: null,
+         fW: null,
```

#### 702. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L5727` → after: `L5625`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R5625) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L5625)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/116.js#L5625) · [Before (L5727)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/116.js#L5727)

```diff
-           for (const Yb of Qb) Yb.n_ === bb.i_ && (!Yb._armSwungLastTick && Yb._tickSinceSwing && Yb._renderTickSinceSwing && (Yb.armSwinging = !1), Yb._tickSinceSwing = !0, Yb._armSwungLastTick = !1, Yb.hitInPrevTick = !1)
+           for (const Zx of gx) Zx.WG === xx.rM && (!Zx._armSwungLastTick && Zx._tickSinceSwing && Zx._renderTickSinceSwing && (Zx.armSwinging = !1), Zx._tickSinceSwing = !0, Zx._armSwungLastTick = !1, Zx.hitInPrevTick = !1)
```

#### 703. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L5729-L5730` → after: `L5627-L5628`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R5627) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L5627-L5628)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/116.js#L5627-L5628) · [Before (L5729-L5730)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/116.js#L5729-L5730)

```diff
-         qE: function(Lb, Qb) {
-           for (const Yb of Qb) Yb.n_ === bb.i_ && (Yb._renderTickSinceSwing = !0)
+         UH: function(px, gx) {
+           for (const Zx of gx) Zx.WG === xx.rM && (Zx._renderTickSinceSwing = !0)
```

#### 704. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L5734-L5735` → after: `L5632-L5633`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R5632) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L5632-L5633)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/116.js#L5632-L5633) · [Before (L5734-L5735)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/116.js#L5734-L5735)

```diff
-     var jr = Qb(41789),
-       Ir = Qb(41586);
+     var DF = gx(41831),
+       JF = gx(41620);
```

#### 705. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L5748-L5749` → after: `L5646-L5647`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R5646) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L5646-L5647)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/116.js#L5646-L5647) · [Before (L5748-L5749)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/116.js#L5748-L5749)

```diff
-         pE: function(Lb, Qb) {
-           if (Qb.inventory || (Qb.inventory = new Ir.b(bb, Qb, Ob.t)), !Qb.opWrapper) {
+         mC: function(px, gx) {
+           if (gx.inventory || (gx.inventory = new JF.b(xx, gx, Qx.w)), !gx.opWrapper) {
```

#### 706. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L5753` → after: `L5651`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R5651) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L5651)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/116.js#L5651) · [Before (L5753)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/116.js#L5753)

```diff
-             Qb.opWrapper = new jr.c(bb, Qb.inventory, {
+             gx.opWrapper = new DF.e(xx, gx.inventory, {
```

#### 707. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L5758` → after: `L5656`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R5656) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L5656)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/116.js#L5656) · [Before (L5758)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/116.js#L5758)

```diff
-         uZ: null,
+         fW: null,
```

#### 708. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L5772` → after: `L5670`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R5670) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L5670)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/116.js#L5670) · [Before (L5772)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/116.js#L5772)

```diff
-           vL: !1,
+           Fg: !1,
```

#### 709. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L5778-L5781` → after: `L5676-L5679`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R5676) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L5676-L5679)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/116.js#L5676-L5679) · [Before (L5778-L5781)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/116.js#L5778-L5781)

```diff
-     var Br = Qb(4991),
-       hr = Qb(42419),
-       tr = Qb(802),
-       Cr = Qb(983);
+     var WF = gx(5004),
+       tF = gx(42475),
+       OF = gx(819),
+       VF = gx(988);
```

#### 710. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L5897` → after: `L5795`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R5795) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L5795)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/116.js#L5795) · [Before (L5897)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/116.js#L5897)

```diff
-           return !0 === (null === bb || void 0 === bb ? void 0 : bb[nH.i]) ? "terrain" : !0 === (null === bb || void 0 === bb ? void 0 : bb[eY.q]) ? "objectBlocks" : !0 === (null === bb || void 0 === bb ? void 0 : bb[eY.y]) ? "textPlanes" : -1 === Lb ? "sky" : "other"
+           return !0 === (null === xx || void 0 === xx ? void 0 : xx[jU.l]) ? "terrain" : !0 === (null === xx || void 0 === xx ? void 0 : xx[HZ.n]) ? "objectBlocks" : !0 === (null === xx || void 0 === xx ? void 0 : xx[HZ.z]) ? "textPlanes" : -1 === px ? "sky" : "other"
```

#### 711. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L5899` → after: `L5797`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R5797) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L5797)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/116.js#L5797) · [Before (L5899)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/116.js#L5899)

```diff
-         "other" === wb && Fb.oHb && (wb = "entityParts");
+         "other" === ax && sx.CPx && (ax = "entityParts");
```

#### 712. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L5901` → after: `L5799`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R5799) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L5799)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/116.js#L5799) · [Before (L5901)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/116.js#L5901)

```diff
-             return "terrain" === bb ? Qb ? `${null===Yb||void 0===Yb?void 0:Yb[nH.d]}:${null===Yb||void 0===Yb?void 0:Yb[nH.f]}` : "(all)" : "textPlanes" === bb ? "(all)" : "objectBlocks" === bb || "entityParts" === bb ? Lb : (Vb = Lb).split(/[|:#]/)[0].replace(/\d+$/, "") || Vb;
+             return "terrain" === xx ? gx ? `${null===Zx||void 0===Zx?void 0:Zx[jU.f]}:${null===Zx||void 0===Zx?void 0:Zx[jU.i]}` : "(all)" : "textPlanes" === xx ? "(all)" : "objectBlocks" === xx || "entityParts" === xx ? px : (Px = px).split(/[|:#]/)[0].replace(/\d+$/, "") || Px;
```

#### 713. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L5904` → after: `L5802`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R5802) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L5802)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/116.js#L5802) · [Before (L5904)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/116.js#L5904)

```diff
-           Gb = `${wb}\0${Xb}`;
+           Nx = `${ax}\0${wx}`;
```

#### 714. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L5915` → after: `L5813`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R5813) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L5813)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/116.js#L5813) · [Before (L5915)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/116.js#L5915)

```diff
-         const kb = null !== (Vb = Fb.KYb) && void 0 !== Vb ? Vb : 0;
+         const Ix = null !== (Px = sx.Tgx) && void 0 !== Px ? Px : 0;
```

#### 715. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L5917-L5918` → after: `L5815-L5816`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R5815) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L5815-L5816)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/116.js#L5815-L5816) · [Before (L5917-L5918)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/116.js#L5917-L5918)

```diff
-           mb++, rb.add(`${null===Ab||void 0===Ab?void 0:Ab[nH.d]}:${null===Ab||void 0===Ab?void 0:Ab[nH.f]}`);
-           const bb = null === Ab || void 0 === Ab ? void 0 : Ab[eY.s];
+           zx++, Fx.add(`${null===kx||void 0===kx?void 0:kx[jU.f]}:${null===kx||void 0===kx?void 0:kx[jU.i]}`);
+           const xx = null === kx || void 0 === kx ? void 0 : kx[HZ.o];
```

#### 716. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L5920` → after: `L5818`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R5818) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L5818)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/116.js#L5818) · [Before (L5920)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/116.js#L5920)

```diff
-           if (bb) fb.set(bb, (null !== (ib = fb.get(bb)) && void 0 !== ib ? ib : 0) + 1)
+           if (xx) fx.set(xx, (null !== (cx = fx.get(xx)) && void 0 !== cx ? cx : 0) + 1)
```

#### 717. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L5937` → after: `L5835`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R5835) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L5835)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/116.js#L5835) · [Before (L5937)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/116.js#L5937)

```diff
-       return (0, rr.g)(bb.eF).backendName
+       return (0, fF.f)(xx.Ts).backendName
```

#### 718. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L5964` → after: `L5862`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R5862) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L5862)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/116.js#L5862) · [Before (L5964)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/116.js#L5964)

```diff
-       return null !== (Lb = null === (Qb = bb.eF.dG) || void 0 === Qb ? void 0 : Qb.zYb) && void 0 !== Lb ? Lb : null
+       return null !== (px = null === (gx = xx.Ts.al) || void 0 === gx ? void 0 : gx.Ygx) && void 0 !== px ? px : null
```

#### 719. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L5969` → after: `L5867`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R5867) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L5867)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/116.js#L5867) · [Before (L5969)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/116.js#L5969)

```diff
-       return null !== (Lb = null === (Qb = bb.eF.dG) || void 0 === Qb ? void 0 : Qb.modelMeshes) && void 0 !== Lb ? Lb : null
+       return null !== (px = null === (gx = xx.Ts.al) || void 0 === gx ? void 0 : gx.modelMeshes) && void 0 !== px ? px : null
```

#### 720. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L5974` → after: `L5872`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R5872) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L5872)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/116.js#L5872) · [Before (L5974)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/116.js#L5974)

```diff
-       return bb.eF.N_().getActiveMeshes().length + (null !== (Lb = null === (Qb = vr(bb)) || void 0 === Qb ? void 0 : Qb.drawStats().selected) && void 0 !== Lb ? Lb : 0) + (null !== (Yb = null === (Vb = Rr(bb)) || void 0 === Vb ? void 0 : Vb.selectedCount) && void 0 !== Yb ? Yb : … [truncated]
+       return xx.Ts.pG().getActiveMeshes().length + (null !== (px = null === (gx = RF(xx)) || void 0 === gx ? void 0 : gx.drawStats().selected) && void 0 !== px ? px : 0) + (null !== (Zx = null === (Px = AF(xx)) || void 0 === Px ? void 0 : Px.selectedCount) && void 0 !== Zx ? Zx : … [truncated]
```

#### 721. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L5978-L5979` → after: `L5876-L5877`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R5876) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L5876-L5877)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/116.js#L5876-L5877) · [Before (L5978-L5979)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/116.js#L5978-L5979)

```diff
-       const Lb = bb.eF.N_(),
-         Qb = ur(bb.eF.engine),
+       const px = xx.Ts.pG(),
+         gx = GF(xx.Ts.engine),
```

#### 722. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L5993` → after: `L5891`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R5891) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L5891)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/116.js#L5891) · [Before (L5993)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/116.js#L5993)

```diff
-         return null !== (bb = (0, BS.o)(Ur)) && void 0 !== bb && bb
+         return null !== (xx = (0, Wb.q)(mF)) && void 0 !== xx && xx
```

#### 723. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L5995` → after: `L5893`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R5893) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L5893)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/116.js#L5893) · [Before (L5995)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/116.js#L5995)

```diff
-       Lb && !bb.eF.dG && function(bb) {
+       px && !xx.Ts.al && function(xx) {
```

#### 724. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L6024` → after: `L5922`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R5922) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L5922)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/116.js#L5922) · [Before (L6024)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/116.js#L6024)

```diff
-       }(bb.eF.engine);
+       }(xx.Ts.engine);
```

#### 725. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L6029` → after: `L5927`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R5927) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L5927)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/116.js#L5927) · [Before (L6029)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/116.js#L6029)

```diff
-         const Vb = Dr(bb.eF.N_(), null !== (Lb = Yb.terrainByChunk) && void 0 !== Lb && Lb, vr(bb), Rr(bb));
+         const Px = rF(xx.Ts.pG(), null !== (px = Zx.terrainByChunk) && void 0 !== px && px, RF(xx), AF(xx));
```

#### 726. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L6034-L6036` → after: `L5932-L5934`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R5932) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L5932-L5934)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/116.js#L5932-L5934) · [Before (L6034-L6036)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/116.js#L6034-L6036)

```diff
-           } = Lb, Sb = null === Qb.residual ? "not counted (?drawcalls=1)" : `${Qb.residual>=0?"+":""}${Qb.residual}`;
-           console.info(`${Qb.backend} \xb7 ${Lb.dispatched.total} dispatched \xb7 ${Qb.activeMeshes} active meshes \xb7 residual ${Sb}`), console.table(Lb.rows.slice(0, Yb));
-           const rb = bb.KT.dYb.length,
+           } = px, bx = null === gx.residual ? "not counted (?drawcalls=1)" : `${gx.residual>=0?"+":""}${gx.residual}`;
+           console.info(`${gx.backend} \xb7 ${px.dispatched.total} dispatched \xb7 ${gx.activeMeshes} active meshes \xb7 residual ${bx}`), console.table(px.rows.slice(0, Zx));
+           const Fx = xx.Ml.Rgx.length,
```

#### 727. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L6038-L6039` → after: `L5936-L5937`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R5936) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L5936-L5937)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/116.js#L5936-L5937) · [Before (L6038-L6039)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/116.js#L6038-L6039)

```diff
-           console.info([`terrain      ${Vb.meshes} meshes \xb7 ${Vb.chunkColumns} chunk columns \xb7 ${Vb.octreeBlocks} octree blocks \xb7 max ${Vb.maxMeshesPerOctreeBlock}/block \xb7 ${fb} meshes/block`, `objectBlocks ${Hb.objectBlocks.draws} of ${rb} base meshes drawn \xb7 ${Hb … [truncated]
-         }(bb, Vb, bf(bb), null !== (Qb = Yb.limit) && void 0 !== Qb ? Qb : 20), Vb
+           console.info([`terrain      ${Px.meshes} meshes \xb7 ${Px.chunkColumns} chunk columns \xb7 ${Px.octreeBlocks} octree blocks \xb7 max ${Px.maxMeshesPerOctreeBlock}/block \xb7 ${fx} meshes/block`, `objectBlocks ${Ux.objectBlocks.draws} of ${Fx} base meshes drawn \xb7 ${Ux … [truncated]
+         }(xx, Px, pf(xx), null !== (gx = Zx.limit) && void 0 !== gx ? gx : 20), Px
```

#### 728. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L6048` → after: `L5946`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R5946) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L5946)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/116.js#L5946) · [Before (L6048)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/116.js#L6048)

```diff
-             mb = null !== (Yb = null === (Vb = ur(bb.eF.engine)) || void 0 === Vb ? void 0 : Vb.draws) && void 0 !== Yb ? Yb : 0;
+             zx = null !== (Zx = null === (Px = GF(xx.Ts.engine)) || void 0 === Px ? void 0 : Px.draws) && void 0 !== Zx ? Zx : 0;
```

#### 729. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L6050-L6051` → after: `L5948-L5949`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R5948) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L5948-L5949)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/116.js#L5948-L5949) · [Before (L6050-L6051)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/116.js#L6050-L6051)

```diff
-             fb++, Hb.add(Wr(bb.eF.N_(), vr(bb), Rr(bb)).total), rb.add(dr(bb));
-             const Lb = ur(bb.eF.engine);
+             fx++, Ux.add(iF(xx.Ts.pG(), RF(xx), AF(xx)).total), Fx.add(xf(xx));
+             const px = GF(xx.Ts.engine);
```

#### 730. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L6063` → after: `L5961`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R5961) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L5961)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/116.js#L5961) · [Before (L6063)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/116.js#L6063)

```diff
-             0 === Yb.frames && console.warn(`drawCalls.watch(${Lb}) saw no frames - the tab was hidden or noa was paused. Nothing measured.`), console.info(`drawCalls.watch(${Lb}) over ${Yb.frames} frames on ${Yb.backend}`, Yb), Qb(Yb)
+             0 === Zx.frames && console.warn(`drawCalls.watch(${px}) saw no frames - the tab was hidden or noa was paused. Nothing measured.`), console.info(`drawCalls.watch(${px}) over ${Zx.frames} frames on ${Zx.backend}`, Zx), gx(Zx)
```

#### 731. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L6066` → after: `L5964`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R5964) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L5964)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/116.js#L5964) · [Before (L6066)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/116.js#L6066)

```diff
-       }, window.drawCalls = Qb, Ub.j.drawCallDebugEntries = () => function(bb) {
+       }, window.drawCalls = gx, rx.h.drawCallDebugEntries = () => function(xx) {
```

#### 732. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L6072` → after: `L5970`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R5970) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L5970)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/116.js#L5970) · [Before (L6072)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/116.js#L6072)

```diff
-         } = Dr(bb.eF.N_(), !1, vr(bb), Rr(bb)), {
+         } = rF(xx.Ts.pG(), !1, RF(xx), AF(xx)), {
```

#### 733. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L6077` → after: `L5975`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R5975) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L5975)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/116.js#L5975) · [Before (L6077)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/116.js#L6077)

```diff
-         } = bf(bb), Fb = null === (Lb = bb.eF.dG) || void 0 === Lb || null === (Qb = Lb.terrain) || void 0 === Qb ? void 0 : Qb.drawStats(), wb = null === (Yb = vr(bb)) || void 0 === Yb ? void 0 : Yb.drawStats(), Xb = Object.entries(Vb.byGroup).map((bb => {
+         } = pf(xx), sx = null === (px = xx.Ts.al) || void 0 === px || null === (gx = px.terrain) || void 0 === gx ? void 0 : gx.drawStats(), ax = null === (Zx = RF(xx)) || void 0 === Zx ? void 0 : Zx.drawStats(), wx = Object.entries(Px.byGroup).map((xx => {
```

#### 734. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L6079` → after: `L5977`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R5977) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L5977)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/116.js#L5977) · [Before (L6079)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/116.js#L6079)

```diff
-           return `${Lb}:${Qb.total}`
+           return `${px}:${gx.total}`
```

#### 735. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L6086` → after: `L5984`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R5984) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L5984)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/116.js#L5984) · [Before (L6086)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/116.js#L6086)

```diff
-           value: `${Vb.total}`
+           value: `${Px.total}`
```

#### 736. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L6089` → after: `L5987`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R5987) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L5987)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/116.js#L5987) · [Before (L6089)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/116.js#L6089)

```diff
-           value: `${Vb.opaque} / ${Vb.alphaTest} / ${Vb.transparent}`
+           value: `${Px.opaque} / ${Px.alphaTest} / ${Px.transparent}`
```

#### 737. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L6095` → after: `L5993`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R5993) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L5993)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/116.js#L5993) · [Before (L6095)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/116.js#L6095)

```diff
-           value: `${Fb.drawn} of ${Fb.loaded} meshes (${rb})`
+           value: `${sx.drawn} of ${sx.loaded} meshes (${Fx})`
```

#### 738. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L6098` → after: `L5996`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R5996) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L5996)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/116.js#L5996) · [Before (L6098)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/116.js#L6098)

```diff
-           value: `${Hb.meshes} (${Hb.chunkColumns} chunks, ${Hb.octreeBlocks} blocks, max ${Hb.maxMeshesPerOctreeBlock})`
+           value: `${Ux.meshes} (${Ux.chunkColumns} chunks, ${Ux.octreeBlocks} blocks, max ${Ux.maxMeshesPerOctreeBlock})`
```

#### 739. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L6101` → after: `L5999`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R5999) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L5999)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/116.js#L5999) · [Before (L6101)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/116.js#L6101)

```diff
-           value: `${Sb.objectBlocks.draws} (${Sb.objectBlocks.instances} inst)`
+           value: `${bx.objectBlocks.draws} (${bx.objectBlocks.instances} inst)`
```

#### 740. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L6104` → after: `L6002`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R6002) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L6002)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/116.js#L6002) · [Before (L6104)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/116.js#L6104)

```diff
-           value: `${Sb.entityParts.draws} / ${Sb.textPlanes.draws}`
+           value: `${bx.entityParts.draws} / ${bx.textPlanes.draws}`
```

#### 741. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L6107` → after: `L6005`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R6005) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L6005)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/116.js#L6005) · [Before (L6107)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/116.js#L6107)

```diff
-           value: `${wb.drawn} draws of ${wb.zA} meshes (${rb})`
+           value: `${ax.drawn} draws of ${ax.vk} meshes (${Fx})`
```

#### 742. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L6110` → after: `L6008`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R6008) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L6008)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/116.js#L6008) · [Before (L6110)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/116.js#L6110)

```diff
-           value: `${Sb.sky.draws} / ${Sb.other.draws}`
+           value: `${bx.sky.draws} / ${bx.other.draws}`
```

#### 743. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L6113` → after: `L6011`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R6011) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L6011)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/116.js#L6011) · [Before (L6113)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/116.js#L6113)

```diff
-           value: `${fb}`
+           value: `${fx}`
```

#### 744. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L6116` → after: `L6014`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R6014) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L6014)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/116.js#L6014) · [Before (L6116)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/116.js#L6116)

```diff
-           value: mb ? `${mb.lastFrameDraws} (${Ab} residual)` : "- (?drawcalls=1)"
+           value: zx ? `${zx.lastFrameDraws} (${kx} residual)` : "- (?drawcalls=1)"
```

#### 745. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L6118-L6129` → after: `L6016-L6027`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R6016) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L6016-L6027)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/116.js#L6016-L6027) · [Before (L6118-L6129)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/116.js#L6118-L6129)

```diff
-       }(bb), Lb && console.info(`Draw call counting on via ?${Ur}=1; call drawCalls(), drawCalls.why() or drawCalls.watch(10).`)
-     }
-     var Qf = Qb(41215),
-       Yf = Qb(41964),
-       Vf = Qb(41340),
-       Hf = Qb(42448),
-       Sf = Qb(42450),
-       rf = Qb(41343),
-       ff = Qb(42459),
-       mf = Qb(42466),
-       Af = Qb(40609);
-     var Ff = Qb(3067);
+       }(xx), px && console.info(`Draw call counting on via ?${mF}=1; call drawCalls(), drawCalls.why() or drawCalls.watch(10).`)
+     }
+     var Zf = gx(41240),
+       Pf = gx(42021),
+       Uf = gx(41363),
+       bf = gx(42500),
+       Ff = gx(42508),
+       ff = gx(41371),
+       zf = gx(42517),
+       kf = gx(42522),
+       sf = gx(40653);
+     var af = gx(3107);
```

#### 746. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L6131` → after: `L6029`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R6029) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L6029)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/116.js#L6029) · [Before (L6131)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/116.js#L6131)

```diff
-     var Xf = Qb(42490);
+     var Nf = gx(42538);
```

#### 747. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L6134` → after: `L6032`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R6032) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L6032)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/116.js#L6032) · [Before (L6134)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/116.js#L6134)

```diff
-       const Lb = bb.eF.N_();
+       const px = xx.Ts.pG();
```

#### 748. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L6138-L6139` → after: `L6036-L6037`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R6036) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L6036-L6037)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/116.js#L6036-L6037) · [Before (L6138-L6139)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/116.js#L6138-L6139)

```diff
-             OE: Qb
-           } = bb, Yb = Qb.U_(Qb.names.lE), Vb = Qb.U_("lineToEntity");
+             ZH: gx
+           } = xx, Zx = gx.QG(gx.names.uC), Px = gx.QG("lineToEntity");
```

#### 749. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L6141-L6143` → after: `L6039-L6041`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R6039) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L6039-L6041)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/116.js#L6039-L6041) · [Before (L6141-L6143)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/116.js#L6141-L6143)

```diff
-             if (!(0, rf.chainSkipsSmoothing)(bb, Hb.XG)) continue;
-             const Yb = Qb.iHb(Hb.n_);
-             null === (null === Yb || void 0 === Yb ? void 0 : Yb.p_) && (0, rf.meshOnScreen)(Yb.mesh, Lb) && (0, rf.catchUpSkippedSmoothing)(bb, Hb.XG)
+             if (!(0, ff.chainSkipsSmoothing)(xx, Ux.CN)) continue;
+             const Zx = gx.NPx(Ux.WG);
+             null === (null === Zx || void 0 === Zx ? void 0 : Zx.vG) && (0, ff.meshOnScreen)(Zx.mesh, px) && (0, ff.catchUpSkippedSmoothing)(xx, Ux.CN)
```

#### 750. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L6145` → after: `L6043`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R6043) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L6043)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/116.js#L6043) · [Before (L6145)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/116.js#L6145)

```diff
-           for (const Hb of Vb)((0, rf.chainSkipsSmoothing)(bb, Hb.n_) || (0, rf.chainSkipsSmoothing)(bb, Hb._targetEId)) && (0, rf.meshOnScreen)(Hb._line, Lb) && ((0, rf.catchUpSkippedSmoothing)(bb, Hb.n_), (0, rf.catchUpSkippedSmoothing)(bb, Hb._targetEId), (0, Xf.updateLineTran … [truncated]
+           for (const Ux of Px)((0, ff.chainSkipsSmoothing)(xx, Ux.WG) || (0, ff.chainSkipsSmoothing)(xx, Ux._targetEId)) && (0, ff.meshOnScreen)(Ux._line, px) && ((0, ff.catchUpSkippedSmoothing)(xx, Ux.WG), (0, ff.catchUpSkippedSmoothing)(xx, Ux._targetEId), (0, Nf.updateLineTran … [truncated]
```

#### 751. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L6149-L6153` → after: `L6047-L6051`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R6047) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L6047-L6051)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/116.js#L6047-L6051) · [Before (L6149-L6153)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/116.js#L6149-L6153)

```diff
-     var Tf = Qb(41375),
-       kf = Qb(2087),
-       af = Qb(41283),
-       lf = Qb(2454),
-       Nf = Qb(36726);
+     var If = gx(41404),
+       vf = gx(2064),
+       df = gx(41304),
+       Yf = gx(2431),
+       qf = gx(36855);
```

#### 752. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L6157` → after: `L6055`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R6055) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L6055)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/116.js#L6055) · [Before (L6157)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/116.js#L6157)

```diff
-       bb.eF.uHb = bb => {
+       xx.Ts.WPx = xx => {
```

#### 753. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L6159` → after: `L6057`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R6057) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L6057)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/116.js#L6057) · [Before (L6159)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/116.js#L6159)

```diff
-         Lb && (0, yb.q)(bb), (0, ub.d)(bb), Lb && (0, yb.g)(bb)
+         px && (0, Sx.q)(xx), (0, Mx.e)(xx), px && (0, Sx.g)(xx)
```

#### 754. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L6161` → after: `L6059`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R6059) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L6059)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/116.js#L6059) · [Before (L6161)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/116.js#L6161)

```diff
-         dJ: lf.b.values
+         lL: Yf.d.values
```

#### 755. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L6163-L6166` → after: `L6061-L6064`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R6061) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L6061-L6064)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/116.js#L6061-L6064) · [Before (L6163-L6166)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/116.js#L6163-L6166)

```diff
-       let Yb = bb.Ti;
-       lf.b.subscribe("blockReach", (() => {
-           const Lb = bb.bloxd.getBlockReach(bb.i_);
-           bb.Ti === Yb && (bb.Ti = Lb), Yb = Lb
+       let Zx = xx.oc;
+       Yf.d.subscribe("blockReach", (() => {
+           const px = xx.bloxd.getBlockReach(xx.rM);
+           xx.oc === Zx && (xx.oc = px), Zx = px
```

#### 756. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L6169-L6171` → after: `L6067-L6069`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R6067) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L6067-L6069)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/116.js#L6067-L6069) · [Before (L6169-L6171)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/116.js#L6169-L6171)

```diff
-           for (const Qb of [pr.d, or, Er, Or]) {
-             const Lb = bb.OE.yHb(Qb(bb));
-             bb.OE.names[Lb] = Lb
+           for (const gx of [eF.b, yF, QF, KF]) {
+             const px = xx.ZH.OPx(gx(xx));
+             xx.ZH.names[px] = px
```

#### 757. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L6175-L6177` → after: `L6073-L6075`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R6073) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L6073-L6075)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/116.js#L6073-L6075) · [Before (L6175-L6177)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/116.js#L6175-L6177)

```diff
-             const Lb = null !== (bb = kb.i.zN.playerKilled > 1 ? 1 : void 0) && void 0 !== bb ? bb : 5;
-             (0, Bb.sendColyMessage)(Ff.Bg, {
-               NA: Lb
+             const px = null !== (xx = Ix.m.FY.playerKilled > 1 ? 1 : void 0) && void 0 !== xx ? xx : 5;
+             (0, Kx.sendColyMessage)(af.ng, {
+               lk: px
```

#### 758. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L6180` → after: `L6078`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R6078) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L6078)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/116.js#L6078) · [Before (L6180)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/116.js#L6180)

```diff
-           const Lb = Qb(42493);
+           const px = gx(42546);
```

#### 759. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L6183` → after: `L6081`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R6081) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L6081)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/116.js#L6081) · [Before (L6183)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/116.js#L6183)

```diff
-             if (Yb.default && (Yb = Yb.default), "function" !== typeof Yb) throw new Error(`components/${Qb.replace(/^\.\//,"")} is under components/ but does not export a component factory - move it elsewhere`);
+             if (Zx.default && (Zx = Zx.default), "function" !== typeof Zx) throw new Error(`components/${gx.replace(/^\.\//,"")} is under components/ but does not export a component factory - move it elsewhere`);
```

#### 760. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L6185-L6186` → after: `L6083-L6084`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R6083) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L6083-L6084)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/116.js#L6083-L6084) · [Before (L6185-L6186)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/116.js#L6185-L6186)

```diff
-               Hb = bb.OE.yHb(Vb);
-             bb.OE.names[Hb] = Hb
+               Ux = xx.ZH.OPx(Px);
+             xx.ZH.names[Ux] = Ux
```

#### 761. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L6189` → after: `L6087`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R6087) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L6087)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/116.js#L6087) · [Before (L6189)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/116.js#L6189)

```diff
-             OE: Yb
+             ZH: Zx
```

#### 762. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L6191-L6193` → after: `L6089-L6091`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R6089) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L6089-L6091)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/116.js#L6089-L6091) · [Before (L6191-L6193)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/116.js#L6191-L6193)

```diff
-           Yb.CHb = Yb.xHb("genericLifeform"), Yb.WHb = Yb.xHb("genericLifeformState");
-           const Vb = Yb.xHb("TE");
-           Yb.DHb = Vb, Yb.UHb = bb => {
+           Zx.QPx = Zx.dPx("genericLifeform"), Zx.VPx = Zx.dPx("genericLifeformState");
+           const Px = Zx.dPx("WC");
+           Zx.MPx = Px, Zx.GPx = xx => {
```

#### 763. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L6195-L6198` → after: `L6093-L6096`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R6093) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L6093-L6096)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/116.js#L6093-L6096) · [Before (L6195-L6198)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/116.js#L6195-L6198)

```diff
-             return null === (Lb = Vb(bb)) || void 0 === Lb ? void 0 : Lb.TE
-           }, Yb.ZHb = Yb.xHb("entityName"), Yb.nHb = Yb.xHb("humanoidMesh"), Yb.vHb = Yb.xHb("fourLeggedMesh"), Yb.RHb = Yb.xHb("proximityFade");
-           const Hb = Yb.xHb("movementInputs");
-           Yb.dHb = () => Hb(bb.i_)
+             return null === (px = Px(xx)) || void 0 === px ? void 0 : px.WC
+           }, Zx.SPx = Zx.dPx("entityName"), Zx.uPx = Zx.dPx("humanoidMesh"), Zx.iPx = Zx.dPx("fourLeggedMesh"), Zx.rPx = Zx.dPx("proximityFade");
+           const Ux = Zx.dPx("movementInputs");
+           Zx.mPx = () => Ux(xx.rM)
```

#### 764. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L6201` → after: `L6099`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R6099) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L6099)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/116.js#L6099) · [Before (L6201)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/116.js#L6201)

```diff
-           bb.eF.e_.onCatchUpCulled = (Lb, Qb) => {
+           xx.Ts.lG.onCatchUpCulled = (px, gx) => {
```

#### 765. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L6204-L6206` → after: `L6102-L6104`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R6102) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L6102-L6104)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/116.js#L6102-L6104) · [Before (L6204-L6206)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/116.js#L6204-L6206)

```diff
-               if ((0, rf.catchUpSkippedSmoothing)(bb, Lb), (null === (Yb = bb.OE.getState(Lb, bb.OE.names.oF)) || void 0 === Yb ? void 0 : Yb._thinObjectId) === Qb) return;
-               (0, ff.catchUpAutoRotate)(bb, Lb, Qb), (0, Qf.getCaughtUpMeshRotation)(bb, Lb), (0, Vf.catchUpWalkingState)(bb, Lb), (0, Hf.catchUpHumanoidPose)(bb, Lb), (0, Sf.catchUpFourLeggedPose)(bb, Lb), null === (Vb = bb.OE.getState(Lb, "animator")) || void 0 === Vb || Vb.cat … [truncated]
-               const Hb = bb.OE.CHb(Lb);
+               if ((0, ff.catchUpSkippedSmoothing)(xx, px), (null === (Zx = xx.ZH.getState(px, xx.ZH.names.es)) || void 0 === Zx ? void 0 : Zx._thinObjectId) === gx) return;
+               (0, zf.catchUpAutoRotate)(xx, px, gx), (0, Zf.getCaughtUpMeshRotation)(xx, px), (0, Uf.catchUpWalkingState)(xx, px), (0, bf.catchUpHumanoidPose)(xx, px), (0, Ff.catchUpFourLeggedPose)(xx, px), null === (Px = xx.ZH.getState(px, "animator")) || void 0 === Px || Px.cat … [truncated]
+               const Ux = xx.ZH.QPx(px);
```

#### 766. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L6212` → after: `L6110`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R6110) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L6110)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/116.js#L6110) · [Before (L6212)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/116.js#L6212)

```diff
-           bb.zVb = Lb => 0 !== Lb && !bb.XF.WQb(Lb), (0, WL.c)(bb.zVb);
+           xx.hZx = px => 0 !== px && !xx.ks.Gpx(px), (0, ip.f)(xx.hZx);
```

#### 767. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L6214` → after: `L6112`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R6112) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L6112)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/116.js#L6112) · [Before (L6214)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/116.js#L6214)

```diff
-             OE: Lb
+             ZH: px
```

#### 768. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L6216-L6218` → after: `L6114-L6116`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R6114) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L6114-L6116)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/116.js#L6114-L6116) · [Before (L6216-L6218)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/116.js#L6216-L6218)

```diff
-           Lb.YHb = Lb.xHb("movement"), Lb.zHb = Lb.xHb("moveState");
-           const Qb = Lb.xHb("inventory");
-           Lb.PHb = Qb, Lb.gHb = bb => {
+           px.pPx = px.dPx("movement"), px.YPx = px.dPx("moveState");
+           const gx = px.dPx("inventory");
+           px.qPx = gx, px.hPx = xx => {
```

#### 769. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L6221-L6222` → after: `L6119-L6120`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R6119) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L6119-L6120)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/116.js#L6119-L6120) · [Before (L6221-L6222)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/116.js#L6221-L6222)

```diff
-           }, Lb.JHb = bb => Qb(bb).opWrapper, Lb.eHb = Lb.KHb("inventory")
-         }(bb), bb.pVb = (Lb, Qb, Yb, Vb) => bb.zVb(Lb) && (bb.XF.FLb(Lb) || bb.IF.tVb(Qb, Yb, Vb)),
+           }, px.nPx = xx => gx(xx).opWrapper, px.oPx = px.LPx("inventory")
+         }(xx), xx.HZx = (px, gx, Zx, Px) => xx.hZx(px) && (xx.ks.Pxx(px) || xx.ys.QZx(gx, Zx, Px)),
```

#### 770. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L6227-L6228` → after: `L6125-L6126`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R6125) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L6125-L6126)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/116.js#L6125-L6126) · [Before (L6227-L6228)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/116.js#L6227-L6228)

```diff
-             } = bb.eF,
-             Yb = (0, hr.d)(Lb),
+             } = xx.Ts,
+             Zx = (0, tF.h)(px),
```

#### 771. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L6230` → after: `L6128`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R6128) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L6128)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/116.js#L6128) · [Before (L6230)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/116.js#L6230)

```diff
-               bb.eF.resize()
+               xx.Ts.resize()
```

#### 772. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L6236-L6237` → after: `L6134-L6135`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R6134) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L6134-L6135)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/116.js#L6134-L6135) · [Before (L6236-L6237)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/116.js#L6236-L6237)

```diff
-             } = DS.c.get("clientEscMenuOptions");
-             Lb.style.imageRendering = (0, Br.N)((0, Br.u)(Hb));
+             } = rb.e.get("clientEscMenuOptions");
+             px.style.imageRendering = (0, WF.G)((0, WF.q)(Ux));
```

#### 773. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L6239` → after: `L6137`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R6137) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L6137)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/116.js#L6137) · [Before (L6239)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/116.js#L6239)

```diff
-               const bb = (0, hr.b)(Yb, Vb);
+               const xx = (0, tF.d)(Zx, Px);
```

#### 774. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L6243-L6244` → after: `L6141-L6142`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R6141) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L6141-L6142)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/116.js#L6141-L6142) · [Before (L6243-L6244)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/116.js#L6243-L6244)

```diff
-                   Lb.style.width = `${bb.width}px`, Lb.style.height = `${bb.height}px`
-                 } else(0, Br.f)(Lb, bb.grid);
+                   px.style.width = `${xx.width}px`, px.style.height = `${xx.height}px`
+                 } else(0, WF.c)(px, xx.grid);
```

#### 775. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L6248` → after: `L6146`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R6146) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L6146)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/116.js#L6146) · [Before (L6248)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/116.js#L6248)

```diff
-             bb.eF.resize = Sb, bb.container.YB.xJ = Sb, Sb()
+             xx.Ts.resize = bx, xx.container.DH.wq = bx, bx()
```

#### 776. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L6250-L6254` → after: `L6148-L6152`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R6148) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L6148-L6152)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/116.js#L6148-L6152) · [Before (L6250-L6254)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/116.js#L6250-L6254)

```diff
-           Nf.b.onRelease((() => {
-             bb.eF.resize()
-           })), (0, Cr.n)((() => {
-             bb.eF.resize()
-           })), Hb(), kb.i.subscribe("appManagerUpdated|clientEscMenuOptions", (() => {
+           qf.d.onRelease((() => {
+             xx.Ts.resize()
+           })), (0, VF.m)((() => {
+             xx.Ts.resize()
+           })), Ux(), Ix.m.subscribe("appManagerUpdated|clientEscMenuOptions", (() => {
```

#### 777. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L6258-L6267` → after: `L6156-L6165`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R6156) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L6156-L6165)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/116.js#L6156-L6165) · [Before (L6258-L6267)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/116.js#L6258-L6267)

```diff
-       const Vb = bb.eF.engine.getInfo();
-       (0, Ib.seedGpuVendor)(Vb.vendor), "webgl2" === (0, rr.f)() && (0, tr.J)(Vb.vendor, Vb.renderer), Lf(bb), (0, Tf.A)(bb), null === (Lb = af.d.noaReady) || void 0 === Lb || Lb.call(af.d, bb)
-     }
-     var xf = Qb(6305),
-       zf = Qb(41291),
-       Pf = Qb(41289),
-       gf = Qb(42655),
-       Jf = Qb(41276),
-       ef = Qb(41296),
-       Kf = Qb(42749);
+       const Px = xx.Ts.engine.getInfo();
+       (0, Dx.seedGpuVendor)(Px.vendor), "webgl2" === (0, fF.e)() && (0, OF.O)(Px.vendor, Px.renderer), gf(xx), (0, If.z)(xx), null === (px = df.c.noaReady) || void 0 === px || px.call(df.c, xx)
+     }
+     var nf = gx(6294),
+       of = gx(41318),
+       Lf = gx(41310),
+       Tf = gx(42710),
+       Cf = gx(41299),
+       Hf = gx(41322),
+       Bf = gx(42800);
```

#### 778. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L6269-L6270` → after: `L6167-L6168`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R6167) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L6167-L6168)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/116.js#L6167-L6168) · [Before (L6269-L6270)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/116.js#L6269-L6270)

```diff
-     kb.i.subscribe("noaTick", (() => {
-       Date.now() - pf > 9200 && ((0, Bb.sendColyMessage)(Ff.Mg, (0, hb.i)(), !0), pf = Date.now())
+     Ix.m.subscribe("noaTick", (() => {
+       Date.now() - ef > 9200 && ((0, Kx.sendColyMessage)(af.wg, (0, Wx.i)(), !0), ef = Date.now())
```

#### 779. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L6272-L6281` → after: `L6170-L6179`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R6170) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L6170-L6179)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/116.js#L6170-L6179) · [Before (L6272-L6281)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/116.js#L6272-L6281)

```diff
-     var Mf = Qb(42802),
-       of = Qb(1124),
-       jf = Qb(39758),
-       If = Qb(5088),
-       Ef = Qb(41693),
-       Of = Qb(39823),
-       Bf = Qb(40718),
-       hf = Qb(41783),
-       tf = Qb(41169),
-       Cf = Qb(42808);
+     var Xf = gx(42838),
+       yf = gx(1122),
+       Df = gx(39780),
+       Jf = gx(5080),
+       Qf = gx(41738),
+       Kf = gx(39836),
+       Wf = gx(40755),
+       tf = gx(41828),
+       Of = gx(41200),
+       Vf = gx(42840);
```

#### 780. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L6284` → after: `L6182`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R6182) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L6182)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/116.js#L6182) · [Before (L6284)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/116.js#L6284)

```diff
-         this.IF = bb, this.seen = new WeakMap, this.lastToken = 0
+         this.ys = xx, this.seen = new WeakMap, this.lastToken = 0
```

#### 781. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L6287` → after: `L6185`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R6185) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L6185)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/116.js#L6185) · [Before (L6287)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/116.js#L6287)

```diff
-         const Yb = this.IF.kT.iT(bb, Lb, Qb);
+         const Zx = this.ys.Bl.el(xx, px, gx);
```

#### 782. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L6293` → after: `L6191`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R6191) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L6191)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/116.js#L6191) · [Before (L6293)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/116.js#L6293)

```diff
-             voxelVersion: Yb.UG,
+             voxelVersion: Zx.fl,
```

#### 783. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L6297` → after: `L6195`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R6195) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L6195)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/116.js#L6195) · [Before (L6297)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/116.js#L6297)

```diff
-         return Vb.voxelVersion !== Yb.UG && (Vb.voxelVersion = Yb.UG, Vb.token = ++this.lastToken), Vb.token
+         return Px.voxelVersion !== Zx.fl && (Px.voxelVersion = Zx.fl, Px.token = ++this.lastToken), Px.token
```

#### 784. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L6300-L6301` → after: `L6198-L6199`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R6198) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L6198-L6199)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/116.js#L6198-L6199) · [Before (L6300-L6301)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/116.js#L6300-L6301)

```diff
-         const mb = this.IF.kT;
-         (0, Cf.e)(((bb, Lb, Qb) => mb.iT(bb, Lb, Qb)), 65535, bb, Lb, Qb, Yb, Vb, Hb, Sb, rb, fb)
+         const zx = this.ys.Bl;
+         (0, Vf.c)(((xx, px, gx) => zx.el(xx, px, gx)), 65535, xx, px, gx, Zx, Px, Ux, bx, Fx, fx)
```

#### 785. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L6304-L6305` → after: `L6202-L6203`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R6202) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L6202-L6203)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/116.js#L6202-L6203) · [Before (L6304-L6305)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/116.js#L6304-L6305)

```diff
-         const fb = Gb.f.aF,
-           mb = this.IF.kT;
+         const fx = Nx.f.Is,
+           zx = this.ys.Bl;
```

#### 786. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L6314` → after: `L6212`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R6212) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L6212)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/116.js#L6212) · [Before (L6314)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/116.js#L6314)

```diff
-               const kb = mb.iT(Vb, Fb, Yb);
+               const Ix = zx.el(Px, sx, Zx);
```

#### 787. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L6320-L6321` → after: `L6218-L6219`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R6218) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L6218-L6219)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/116.js#L6218-L6219) · [Before (L6320-L6321)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/116.js#L6320-L6321)

```diff
-                 sb = kb.uX,
-                 xb = kb.Uw,
+                 qx = Ix.PN,
+                 hx = Ix.fw,
```

#### 788. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L6347-L6349` → after: `L6245-L6247`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R6245) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L6245-L6247)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/116.js#L6245-L6247) · [Before (L6347-L6349)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/116.js#L6347-L6349)

```diff
-     var uf = Qb(40210),
-       yf = Qb(36742),
-       Wf = Qb(42812);
+     var Gf = gx(40229),
+       Sf = gx(36876),
+       uf = gx(42847);
```

#### 789. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L6352` → after: `L6250`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R6250) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L6250)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/116.js#L6250) · [Before (L6352)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/116.js#L6352)

```diff
-         this.gw = bb, this.bloxd = Lb, this.userContext = Qb, this.output = Yb, this.sounds = Vb, this.chunks = void 0, this.actionRay = {
+         this.Va = xx, this.bloxd = px, this.userContext = gx, this.output = Zx, this.sounds = Px, this.chunks = void 0, this.actionRay = {
```

#### 790. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L6355-L6357` → after: `L6253-L6255`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R6253) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L6253-L6255)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/116.js#L6253-L6255) · [Before (L6355-L6357)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/116.js#L6355-L6357)

```diff
-         }, this.gameMessages = new Wf.e((bb => {
-           (0, Bb.sendColyMessage)(Ff.zh, bb)
-         }), Bb.isConnectionSuspended, Wf.h), this.chunks = new qf(bb.IF)
+         }, this.gameMessages = new uf.c((xx => {
+           (0, Kx.sendColyMessage)(af.ch, xx)
+         }), Kx.isConnectionSuspended, uf.f), this.chunks = new Mf(xx.ys)
```

#### 791. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L6364-L6365` → after: `L6262-L6263`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R6262) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L6262-L6263)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/116.js#L6262-L6263) · [Before (L6364-L6365)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/116.js#L6364-L6365)

```diff
-         const Qb = null === (Lb = this.gw.OE.pLb(this.toLocalId(bb))) || void 0 === Lb ? void 0 : Lb.position;
-         if (!Qb) throw new Error(`Entity ${bb} has no replicated position`);
+         const gx = null === (px = this.Va.ZH.hxx(this.toLocalId(xx))) || void 0 === px ? void 0 : px.position;
+         if (!gx) throw new Error(`Entity ${xx} has no replicated position`);
```

#### 792. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L6369` → after: `L6267`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R6267) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L6267)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/116.js#L6267) · [Before (L6369)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/116.js#L6369)

```diff
-         return !!this.bloxd.client.isClientGameSessionActive() && (null === bb || void 0 === bb || Boolean(this.gw.OE.pLb(this.toLocalId(bb))))
+         return !!this.bloxd.client.isClientGameSessionActive() && (null === xx || void 0 === xx || Boolean(this.Va.ZH.hxx(this.toLocalId(xx))))
```

#### 793. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L6373` → after: `L6271`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R6271) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L6271)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/116.js#L6271) · [Before (L6373)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/116.js#L6373)

```diff
-         return !1 !== (null === (Lb = this.gw.OE.WHb(this.toLocalId(bb))) || void 0 === Lb ? void 0 : Lb.isAlive)
+         return !1 !== (null === (px = this.Va.ZH.VPx(this.toLocalId(xx))) || void 0 === px ? void 0 : px.isAlive)
```

#### 794. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L6377` → after: `L6275`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R6275) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L6275)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/116.js#L6275) · [Before (L6377)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/116.js#L6377)

```diff
-         return null === Yb || Yb !== this.gw.i_ && "Player" !== this.getEntityType(Yb) ? this.bloxd.getDefaultItemStat(Lb, Qb) : this.bloxd.getItemStat(Yb, Lb, Qb)
+         return null === Zx || Zx !== this.Va.rM && "Player" !== this.getEntityType(Zx) ? this.bloxd.getDefaultItemStat(px, gx) : this.bloxd.getItemStat(Zx, px, gx)
```

#### 795. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L6380` → after: `L6278`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R6278) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L6278)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/116.js#L6278) · [Before (L6380)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/116.js#L6380)

```diff
-         if (bb !== this.gw.i_ && bb !== this.gw.T_) throw new Error("Attempted to get a client option for a player that is not the local player");
+         if (xx !== this.Va.rM && xx !== this.Va.pM) throw new Error("Attempted to get a client option for a player that is not the local player");
```

#### 796. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L6386` → after: `L6284`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R6284) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L6284)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/116.js#L6284) · [Before (L6386)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/116.js#L6386)

```diff
-         this.assertLocalPlayer(bb, "open shop"), kb.i.YF("showShopFromServer", {
+         this.assertLocalPlayer(xx, "open shop"), Ix.m.Ak("showShopFromServer", {
```

#### 797. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L6388` → after: `L6286`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R6286) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L6286)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/116.js#L6286) · [Before (L6388)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/116.js#L6388)

```diff
-           BH: Qb
+           SU: gx
```

#### 798. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L6397` → after: `L6295`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R6295) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L6295)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/116.js#L6295) · [Before (L6397)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/116.js#L6397)

```diff
-         }]), kb.i.YF("chat", {
+         }]), Ix.m.Ak("chat", {
```

#### 799. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L6423` → after: `L6321`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R6321) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L6321)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/116.js#L6321) · [Before (L6423)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/116.js#L6423)

```diff
-         this.assertLocalPlayer(bb, "set an other-entity setting"), (0, Bf.d)(Lb), (0, Bf.b)(Lb, Qb, Yb)
+         this.assertLocalPlayer(xx, "set an other-entity setting"), (0, Wf.e)(px), (0, Wf.b)(px, gx, Zx)
```

#### 800. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L6426` → after: `L6324`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R6324) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L6324)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/116.js#L6324) · [Before (L6426)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/116.js#L6426)

```diff
-         return this.gw.OE.KJ(bb)
+         return this.Va.ZH.Qq(xx)
```

#### 801. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L6430` → after: `L6328`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R6328) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L6328)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/116.js#L6328) · [Before (L6430)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/116.js#L6430)

```diff
-         const Yb = null === (Qb = this.gw.OE.pLb(this.toLocalId(bb))) || void 0 === Qb ? void 0 : Qb.ZLb;
+         const Zx = null === (gx = this.Va.ZH.hxx(this.toLocalId(xx))) || void 0 === gx ? void 0 : gx.Vxx;
```

#### 802. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L6432` → after: `L6330`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R6330) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L6330)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/116.js#L6330) · [Before (L6432)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/116.js#L6432)

```diff
-         const Vb = this.gw.uw;
+         const Px = this.Va.Pw;
```

#### 803. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L6439` → after: `L6337`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R6337) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L6337)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/116.js#L6337) · [Before (L6439)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/116.js#L6439)

```diff
-         return this.gw.OE.pLb(Yb) && null !== (Lb = null === (Qb = (0, Qf.getCaughtUpMeshRotation)(this.gw, Yb)) || void 0 === Qb ? void 0 : Qb.renderRotation[1]) && void 0 !== Lb ? Lb : null
+         return this.Va.ZH.hxx(Zx) && null !== (px = null === (gx = (0, Zf.getCaughtUpMeshRotation)(this.Va, Zx)) || void 0 === gx ? void 0 : gx.renderRotation[1]) && void 0 !== px ? px : null
```

#### 804. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L6443` → after: `L6341`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R6341) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L6341)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/116.js#L6341) · [Before (L6443)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/116.js#L6443)

```diff
-         return this.gw.OE.WHb(Lb) && this.gw.OE.pLb(Lb) ? this.bloxd.getLifeformEyeHeight(Lb) : null
+         return this.Va.ZH.VPx(px) && this.Va.ZH.hxx(px) ? this.bloxd.getLifeformEyeHeight(px) : null
```

#### 805. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L6447` → after: `L6345`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R6345) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L6345)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/116.js#L6345) · [Before (L6447)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/116.js#L6447)

```diff
-         return Boolean(null === (Qb = (0, Mb.f)(this.toLocalId(bb))[Lb]) || void 0 === Qb ? void 0 : Qb.itemName)
+         return Boolean(null === (gx = (0, ex.i)(this.toLocalId(xx))[px]) || void 0 === gx ? void 0 : gx.itemName)
```

#### 806. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L6452-L6453` → after: `L6350-L6351`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R6350) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L6350-L6351)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/116.js#L6350-L6351) · [Before (L6452-L6453)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/116.js#L6452-L6453)

```diff
-           Hb = this.gw.OE.WHb(Vb);
-         return !(!Hb || !1 === (null === (Lb = Hb.meshEnabledCombinator) || void 0 === Lb ? void 0 : Lb._getTotalBooleanVal()) || Hb.drawnHidden) && !0 !== (null === (Qb = this.gw.Wk[this.gw.i_]) || void 0 === Qb || null === (Yb = Qb[Vb]) || void 0 === Yb ? void 0 : Yb._invisible … [truncated]
+           Ux = this.Va.ZH.VPx(Px);
+         return !(!Ux || !1 === (null === (px = Ux.meshEnabledCombinator) || void 0 === px ? void 0 : px._getTotalBooleanVal()) || Ux.drawnHidden) && !0 !== (null === (gx = this.Va.gc[this.Va.rM]) || void 0 === gx || null === (Zx = gx[Px]) || void 0 === Zx ? void 0 : Zx._invisible … [truncated]
```

#### 807. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L6460` → after: `L6358`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R6358) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L6358)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/116.js#L6358) · [Before (L6460)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/116.js#L6460)

```diff
-         return null !== (Lb = Ef.c[bb]) && void 0 !== Lb ? Lb : null
+         return null !== (px = Qf.e[xx]) && void 0 !== px ? px : null
```

#### 808. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L6464` → after: `L6362`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R6362) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L6362)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/116.js#L6362) · [Before (L6464)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/116.js#L6464)

```diff
-         const Lb = this.gw.OE.YHb(this.gw.i_);
+         const px = this.Va.ZH.pPx(this.Va.rM);
```

#### 809. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L6467` → after: `L6365`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R6365) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L6365)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/116.js#L6365) · [Before (L6467)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/116.js#L6467)

```diff
-           jumpHeld: !0 === (null === (bb = this.gw.OE.zHb(this.gw.i_)) || void 0 === bb ? void 0 : bb.jumping)
+           jumpHeld: !0 === (null === (xx = this.Va.ZH.YPx(this.Va.rM)) || void 0 === xx ? void 0 : xx.jumping)
```

#### 810. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L6471` → after: `L6369`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R6369) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L6369)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/116.js#L6369) · [Before (L6471)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/116.js#L6471)

```diff
-         const bb = this.gw.OE.YHb(this.gw.i_);
+         const xx = this.Va.ZH.pPx(this.Va.rM);
```

#### 811. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L6474` → after: `L6372`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R6372) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L6372)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/116.js#L6372) · [Before (L6474)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/116.js#L6474)

```diff
-       UHb(bb) {
+       GPx(xx) {
```

#### 812. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L6476` → after: `L6374`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R6374) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L6374)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/116.js#L6374) · [Before (L6476)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/116.js#L6476)

```diff
-         return this.isLocalPlayer(bb) && null !== (Lb = null === (Qb = this.gw.OE.PHb(this.gw.i_)) || void 0 === Qb ? void 0 : Qb.selectedItem) && void 0 !== Lb ? Lb : null
+         return this.isLocalPlayer(xx) && null !== (px = null === (gx = this.Va.ZH.qPx(this.Va.rM)) || void 0 === gx ? void 0 : gx.selectedItem) && void 0 !== px ? px : null
```

#### 813. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L6479` → after: `L6377`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R6377) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L6377)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/116.js#L6377) · [Before (L6479)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/116.js#L6479)

```diff
-         return this.gw.OE.gHb(this.gw.i_).getItems()
+         return this.Va.ZH.hPx(this.Va.rM).getItems()
```

#### 814. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L6483-L6484` → after: `L6381-L6382`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R6381) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L6381-L6382)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/116.js#L6381-L6382) · [Before (L6483-L6484)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/116.js#L6483-L6484)

```diff
-         const Yb = null === (bb = this.gw.OE.DHb(this.gw.i_)) || void 0 === bb ? void 0 : bb.TE;
-         return null !== Yb && void 0 !== Yb && Yb.isGun() ? null !== (Lb = null === (Qb = Yb.inaccuracyCalculator) || void 0 === Qb ? void 0 : Qb.getInaccuracy()) && void 0 !== Lb ? Lb : 0 : null
+         const Zx = null === (xx = this.Va.ZH.MPx(this.Va.rM)) || void 0 === xx ? void 0 : xx.WC;
+         return null !== Zx && void 0 !== Zx && Zx.isGun() ? null !== (px = null === (gx = Zx.inaccuracyCalculator) || void 0 === gx ? void 0 : gx.getInaccuracy()) && void 0 !== px ? px : 0 : null
```

#### 815. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L6488` → after: `L6386`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R6386) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L6386)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/116.js#L6386) · [Before (L6488)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/116.js#L6488)

```diff
-         const Yb = (0, uf.b)(DS.c.get("crosshairGameView"), DS.c.get("crosshairShownOverride"));
+         const Zx = (0, Gf.d)(rb.e.get("crosshairGameView"), rb.e.get("crosshairShownOverride"));
```

#### 816. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L6490-L6491` → after: `L6388-L6389`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R6388) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L6388-L6389)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/116.js#L6388-L6389) · [Before (L6490-L6491)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/116.js#L6490-L6491)

```diff
-         const Vb = null === (bb = this.gw.OE.DHb(this.gw.i_)) || void 0 === bb ? void 0 : bb.TE,
-           Hb = this.bloxd.getClientPredictedOption(this.gw.i_, "gunshotOrigin"),
+         const Px = null === (xx = this.Va.ZH.MPx(this.Va.rM)) || void 0 === xx ? void 0 : xx.WC,
+           Ux = this.bloxd.getClientPredictedOption(this.Va.rM, "gunshotOrigin"),
```

#### 817. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L6494` → after: `L6392`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R6392) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L6392)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/116.js#L6392) · [Before (L6494)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/116.js#L6494)

```diff
-         return (0, uf.g)({
+         return (0, Gf.h)({
```

#### 818. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L6497` → after: `L6395`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R6395) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L6395)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/116.js#L6395) · [Before (L6497)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/116.js#L6497)

```diff
-         }, this.gw.camera.MLb > 1, (0, yf.b)(), Hb)
+         }, this.Va.camera.nxx > 1, (0, Sf.d)(), Ux)
```

#### 819. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L6500` → after: `L6398`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R6398) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L6398)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/116.js#L6398) · [Before (L6500)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/116.js#L6500)

```diff
-         DS.c.set({
+         rb.e.set({
```

#### 820. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L6505` → after: `L6403`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R6403) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L6403)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/116.js#L6403) · [Before (L6505)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/116.js#L6505)

```diff
-         return this.isLocalPlayer(bb) ? this.gw.OE.gHb(this.gw.i_).getFreeSlotCount() : null
+         return this.isLocalPlayer(xx) ? this.Va.ZH.hPx(this.Va.rM).getFreeSlotCount() : null
```

#### 821. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L6508` → after: `L6406`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R6406) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L6406)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/116.js#L6406) · [Before (L6508)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/116.js#L6508)

```diff
-         return this.isLocalPlayer(bb) ? this.gw.OE.gHb(this.gw.i_).getSelectedSlotIndex() : null
+         return this.isLocalPlayer(xx) ? this.Va.ZH.hPx(this.Va.rM).getSelectedSlotIndex() : null
```

#### 822. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L6511` → after: `L6409`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R6409) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L6409)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/116.js#L6409) · [Before (L6511)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/116.js#L6511)

```diff
-         return this.isLocalPlayer(bb) ? this.gw.OE.JHb(this.gw.i_).getItemAtIdx(Lb) : null
+         return this.isLocalPlayer(xx) ? this.Va.ZH.nPx(this.Va.rM).getItemAtIdx(px) : null
```

#### 823. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L6514` → after: `L6412`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R6412) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L6412)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/116.js#L6412) · [Before (L6514)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/116.js#L6514)

```diff
-         return hf.b.swapPosClient(this.gw.OE.JHb(this.gw.i_), bb, Lb)
+         return tf.d.swapPosClient(this.Va.ZH.nPx(this.Va.rM), xx, px)
```

#### 824. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L6517` → after: `L6415`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R6415) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L6415)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/116.js#L6415) · [Before (L6517)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/116.js#L6517)

```diff
-         return this.gw.OE.zHb(this.toLocalId(bb)).crouching
+         return this.Va.ZH.YPx(this.toLocalId(xx)).crouching
```

#### 825. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L6521` → after: `L6419`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R6419) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L6419)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/116.js#L6419) · [Before (L6521)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/116.js#L6521)

```diff
-         const Lb = null === (bb = this.gw.OE.DHb(this.gw.i_)) || void 0 === bb ? void 0 : bb.fistItem;
+         const px = null === (xx = this.Va.ZH.MPx(this.Va.rM)) || void 0 === xx ? void 0 : xx.fistItem;
```

#### 826. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L6526` → after: `L6424`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R6424) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L6424)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/116.js#L6424) · [Before (L6526)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/116.js#L6526)

```diff
-         return !0 === (null === (bb = this.gw.OE.DHb(this.gw.i_)) || void 0 === bb || null === (Lb = bb.fistItem) || void 0 === Lb ? void 0 : Lb.attemptingToBreak)
+         return !0 === (null === (xx = this.Va.ZH.MPx(this.Va.rM)) || void 0 === xx || null === (px = xx.fistItem) || void 0 === px ? void 0 : px.attemptingToBreak)
```

#### 827. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L6529` → after: `L6427`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R6427) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L6427)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/116.js#L6427) · [Before (L6529)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/116.js#L6529)

```diff
-         return this.gw.PVb
+         return this.Va.nZx
```

#### 828. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L6533-L6534` → after: `L6431-L6432`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R6431) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L6431-L6432)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/116.js#L6431-L6432) · [Before (L6533-L6534)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/116.js#L6533-L6534)

```diff
-         this.gw.bQb(null !== (bb = this.gw.uVb) && void 0 !== bb ? bb : this.gw.camera.ULb(), this.actionRay.origin);
-         const Qb = null !== (Lb = this.gw.cVb) && void 0 !== Lb ? Lb : this.gw.camera.VQb();
+         this.Va.ixx(null !== (xx = this.Va.tZx) && void 0 !== xx ? xx : this.Va.camera.Oxx(), this.actionRay.origin);
+         const gx = null !== (px = this.Va.OZx) && void 0 !== px ? px : this.Va.camera.jxx();
```

#### 829. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L6539` → after: `L6437`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R6437) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L6437)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/116.js#L6437) · [Before (L6539)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/116.js#L6539)

```diff
-         return this.bloxd.posSatisfiesModifyConstraints(this.gw.i_, bb, Lb, Qb)
+         return this.bloxd.posSatisfiesModifyConstraints(this.Va.rM, xx, px, gx)
```

#### 830. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L6542` → after: `L6440`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R6440) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L6440)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/116.js#L6440) · [Before (L6542)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/116.js#L6542)

```diff
-         return this.gw.XF.FLb(bb) && !this.gw.IF.Obb.has(bb)
+         return this.Va.ks.Pxx(xx) && !this.Va.ys.b_.has(xx)
```

#### 831. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L6549` → after: `L6447`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R6447) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L6447)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/116.js#L6447) · [Before (L6549)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/116.js#L6549)

```diff
-         return (0, Ab.c)(bb)
+         return (0, kx.h)(xx)
```

#### 832. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L6551-L6552` → after: `L6449-L6450`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R6449) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L6449-L6450)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/116.js#L6449-L6450) · [Before (L6551-L6552)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/116.js#L6551-L6552)

```diff
-       GHb(bb, Lb, Qb, Yb, Vb) {
-         return this.gw.OE.GHb(bb, Lb, Qb, this.gw.XF.Ebb(Yb), Vb)
+       sPx(xx, px, gx, Zx, Px) {
+         return this.Va.ZH.sPx(xx, px, gx, this.Va.ks.U_(Zx), Px)
```

#### 833. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L6567` → after: `L6465`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R6465) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L6465)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/116.js#L6465) · [Before (L6567)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/116.js#L6567)

```diff
-         return this.bloxd.GLb(bb, Lb, Qb)
+         return this.bloxd.bxx(xx, px, gx)
```

#### 834. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L6570` → after: `L6468`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R6468) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L6468)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/116.js#L6468) · [Before (L6570)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/116.js#L6570)

```diff
-         return this.bloxd.bJ(bb, Lb, Qb)
+         return this.bloxd.rY(xx, px, gx)
```

#### 835. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L6575-L6576` → after: `L6473-L6474`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R6473) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L6473-L6474)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/116.js#L6473-L6474) · [Before (L6575-L6576)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/116.js#L6575-L6576)

```diff
-         const Sb = this.sounds.play(Lb, Qb, null === Vb || void 0 === Vb ? void 0 : Vb.Jb, null === Vb || void 0 === Vb ? void 0 : Vb.maxHearDist, null === Vb || void 0 === Vb ? void 0 : Vb.refDistance, Hb);
-         return 1 === Yb ? Sb : Sb.rate(Yb)
+         const bx = this.sounds.play(px, gx, null === Px || void 0 === Px ? void 0 : Px.Jx, null === Px || void 0 === Px ? void 0 : Px.maxHearDist, null === Px || void 0 === Px ? void 0 : Px.refDistance, Ux);
+         return 1 === Zx ? bx : bx.rate(Zx)
```

#### 836. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L6582` → after: `L6480`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R6480) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L6480)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/116.js#L6480) · [Before (L6582)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/116.js#L6582)

```diff
-         (0, Of.g)(bb)
+         (0, Kf.f)(xx)
```

#### 837. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L6585` → after: `L6483`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R6483) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L6483)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/116.js#L6483) · [Before (L6585)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/116.js#L6585)

```diff
-         this.bloxd.Dk(bb, Lb, Qb, Yb)
+         this.bloxd.Zc(xx, px, gx, Zx)
```

#### 838. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L6639` → after: `L6537`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R6537) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L6537)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/116.js#L6537) · [Before (L6639)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/116.js#L6639)

```diff
-         return (0, tf.g)(bb)
+         return (0, Of.f)(xx)
```

#### 839. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L6642` → after: `L6540`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R6540) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L6540)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/116.js#L6540) · [Before (L6642)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/116.js#L6642)

```diff
-         return null !== bb && void 0 !== bb && this.toLocalId(bb) === this.gw.i_
+         return null !== xx && void 0 !== xx && this.toLocalId(xx) === this.Va.rM
```

#### 840. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L6646-L6647` → after: `L6544-L6545`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R6544) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L6544-L6545)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/116.js#L6544-L6545) · [Before (L6646-L6647)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/116.js#L6646-L6647)

```diff
-         const Qb = this.gw.OE.getState(bb, "lineToEntity");
-         return null !== (Lb = null === Qb || void 0 === Qb ? void 0 : Qb.lineToEId) && void 0 !== Lb ? Lb : null
+         const gx = this.Va.ZH.getState(xx, "lineToEntity");
+         return null !== (px = null === gx || void 0 === gx ? void 0 : gx.lineToEId) && void 0 !== px ? px : null
```

#### 841. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L6650` → after: `L6548`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R6548) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L6548)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/116.js#L6548) · [Before (L6650)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/116.js#L6650)

```diff
-         return this.gw.camera.KJ()
+         return this.Va.camera.Qq()
```

#### 842. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L6653` → after: `L6551`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R6551) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L6551)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/116.js#L6551) · [Before (L6653)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/116.js#L6653)

```diff
-         return this.gw.eF.XQb().far
+         return this.Va.Ts.Fpx().far
```

#### 843. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L6662` → after: `L6560`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R6560) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L6560)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/116.js#L6560) · [Before (L6662)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/116.js#L6662)

```diff
-         const Lb = this.gw.OE.getState(bb, "itemState");
+         const px = this.Va.ZH.getState(xx, "itemState");
```

#### 844. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L6669` → after: `L6567`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R6567) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L6567)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/116.js#L6567) · [Before (L6669)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/116.js#L6669)

```diff
-         return bb === this.gw.T_ ? this.gw.i_ : bb
+         return xx === this.Va.pM ? this.Va.rM : xx
```

#### 845. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L6672` → after: `L6570`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R6570) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L6570)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/116.js#L6570) · [Before (L6672)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/116.js#L6672)

```diff
-         if (bb !== this.gw.i_) throw new Error(`Attempted to ${Lb} for a player that is not the local player`)
+         if (xx !== this.Va.rM) throw new Error(`Attempted to ${px} for a player that is not the local player`)
```

#### 846. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L6675` → after: `L6573`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R6573) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L6573)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/116.js#L6573) · [Before (L6675)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/116.js#L6675)

```diff
-     var Uf = Qb(42821);
+     var mf = gx(42853);
```

#### 847. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L6680` → after: `L6578`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R6578) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L6578)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/116.js#L6578) · [Before (L6680)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/116.js#L6680)

```diff
-         const Lb = (0, xb.k)(bb, "groundArrowPathTex", {
+         const px = (0, hx.n)(xx, "groundArrowPathTex", {
```
