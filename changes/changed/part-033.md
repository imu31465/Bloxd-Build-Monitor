# Changed — Bundle Modifications Report (Part 033 / 231)

- **Updated at**: `2026-12-07T06:03 JST`
- **Part**: `33 / 231` (**402** changed item(s) on this page)
- **Navigation**: [Index (`changes/changed.md`)](../changed.md) · [← Part 032](part-032.md) · [Part 034 →](part-034.md)

## `bloxd.io` · `bundles/bloxd.io/chunks/js/119.js` (03psyh.04fd175c → g2svyd.62c6887b · continued)

- **File**: `bundles/bloxd.io/chunks/js/119.js` (4617 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050)

#### 1119. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L7337-L7339` → after: `L7235-L7237`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R7235) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L7235-L7237)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/119.js#L7235-L7237) · [Before (L7337-L7339)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/119.js#L7337-L7339)

```diff
-         if (this.kB || ss === this.clip) return;
-         const as = this.Wd.OX.hN;
-         null === (Ms = this.playing) || void 0 === Ms || Ms.writeRest(as, this.id), this.clip = ss, this.clipStartS = Number.NaN, this.playing = null === ss ? null : null !== (qs = null === (Ps = this.cosmetic) || void 0 === Ps ? void 0 : Ps.clips.get(ss)) && void 0 !== qs ? qs : … [truncated]
+         if (this.Nf || ss === this.clip) return;
+         const os = this.mD.CD.oN;
+         null === (Cs = this.playing) || void 0 === Cs || Cs.writeRest(os, this.id), this.clip = ss, this.clipStartS = Number.NaN, this.playing = null === ss ? null : null !== (ts = null === (ks = this.cosmetic) || void 0 === ks ? void 0 : ks.clips.get(ss)) && void 0 !== ts ? ts : … [truncated]
```

#### 1120. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L7343` → after: `L7241`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R7241) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L7241)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/119.js#L7241) · [Before (L7343)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/119.js#L7343)

```diff
-         this.kB || (null === (Ms = this.cosmetic) || void 0 === Ms || Ms.perch.set(ss), this.needsPlace = !0)
+         this.Nf || (null === (Cs = this.cosmetic) || void 0 === Cs || Cs.perch.set(ss), this.needsPlace = !0)
```

#### 1121. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L7346` → after: `L7244`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R7244) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L7244)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/119.js#L7244) · [Before (L7346)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/119.js#L7346)

```diff
-         this.kB || (this.kB = !0, this.Wd.OX.hN.delete(this.id), this.onDispose(this))
+         this.Nf || (this.Nf = !0, this.mD.CD.oN.delete(this.id), this.onDispose(this))
```

#### 1122. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L7350-L7351` → after: `L7248-L7249`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R7248) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L7248-L7249)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/119.js#L7248-L7249) · [Before (L7350-L7351)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/119.js#L7350-L7351)

```diff
-         const qs = this.Wd.OX.hN;
-         if (!(this.visible && this.posed)) return void(this.needsPlace && (qs.WU(this.id, !1), this.needsPlace = !1));
+         const ts = this.mD.CD.oN;
+         if (!(this.visible && this.posed)) return void(this.needsPlace && (ts.wG(this.id, !1), this.needsPlace = !1));
```

#### 1123. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L7355-L7356` → after: `L7253-L7254`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R7253) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L7253-L7254)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/119.js#L7253-L7254) · [Before (L7355-L7356)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/119.js#L7355-L7356)

```diff
-           placedOffset: as
-         } = this, Ys = Ps[0] !== as[0] || Ps[1] !== as[1] || Ps[2] !== as[2], bs = null === (Ms = this.cosmetic) || void 0 === Ms ? void 0 : Ms.perch;
+           placedOffset: os
+         } = this, Es = ks[0] !== os[0] || ks[1] !== os[1] || ks[2] !== os[2], Ps = null === (Cs = this.cosmetic) || void 0 === Cs ? void 0 : Cs.perch;
```

#### 1124. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L7358` → after: `L7256`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R7256) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L7256)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/119.js#L7256) · [Before (L7358)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/119.js#L7358)

```diff
-           if (as[0] = Ps[0], as[1] = Ps[1], as[2] = Ps[2], bs) {
+           if (os[0] = ks[0], os[1] = ks[1], os[2] = ks[2], Ps) {
```

#### 1125. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L7366-L7367` → after: `L7264-L7265`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R7264) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L7264-L7265)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/119.js#L7264-L7265) · [Before (L7366-L7367)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/119.js#L7366-L7367)

```diff
-             const [ss, Ms, as] = this.pos;
-             qs.setPosition(this.id, ss - Ps[0], Ms - Ps[1], as - Ps[2]), qs.setRotationEulerY(this.id, this.yaw + this.yawOffset)
+             const [ss, Cs, os] = this.pos;
+             ts.setPosition(this.id, ss - ks[0], Cs - ks[1], os - ks[2]), ts.setRotationEulerY(this.id, this.yaw + this.yawOffset)
```

#### 1126. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L7369` → after: `L7267`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R7267) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L7267)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/119.js#L7267) · [Before (L7369)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/119.js#L7369)

```diff
-           qs.WU(this.id, !0), this.needsPlace = !1
+           ts.wG(this.id, !0), this.needsPlace = !1
```

#### 1127. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L7374-L7375` → after: `L7272-L7273`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R7272) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L7272-L7273)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/119.js#L7272-L7273) · [Before (L7374-L7375)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/119.js#L7374-L7375)

```diff
-         const [ss, Ms, qs] = this.pos, Ps = (0, sM.i)(this.Wd, [ss, Ms + .25, qs]), {
-           light: as
+         const [ss, Cs, ts] = this.pos, ks = (0, sC.h)(this.mD, [ss, Cs + .25, ts]), {
+           light: os
```

#### 1128. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L7380` → after: `L7278`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R7278) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L7278)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/119.js#L7278) · [Before (L7380)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/119.js#L7380)

```diff
-           as[bs] !== ss && (as[bs] = ss, Ys = !0)
+           os[Ps] !== ss && (os[Ps] = ss, Es = !0)
```

#### 1129. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L7382` → after: `L7280`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R7280) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L7280)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/119.js#L7280) · [Before (L7382)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/119.js#L7382)

```diff
-         Ys && this.writeLight(as)
+         Es && this.writeLight(os)
```

#### 1130. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L7385` → after: `L7283`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R7283) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L7283)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/119.js#L7283) · [Before (L7385)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/119.js#L7385)

```diff
-     var EF = qs(41820);
+     var Fh = ts(41910);
```

#### 1131. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L7388` → after: `L7286`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R7286) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L7286)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/119.js#L7286) · [Before (L7388)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/119.js#L7388)

```diff
-     class pF extends EF.c {
+     class ch extends Fh.d {
```

#### 1132. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L7393-L7394` → after: `L7291-L7292`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R7291) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L7291-L7292)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/119.js#L7291-L7292) · [Before (L7393-L7394)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/119.js#L7393-L7394)

```diff
-         const as = 4 * this.length;
-         this.queue[as] = ss, this.queue[as + 1] = Ms, this.queue[as + 2] = qs, this.queue[as + 3] = Ps, this.length++
+         const os = 4 * this.length;
+         this.queue[os] = ss, this.queue[os + 1] = Cs, this.queue[os + 2] = ts, this.queue[os + 3] = ks, this.length++
```

#### 1133. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L7397-L7399` → after: `L7295-L7297`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R7295) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L7295-L7297)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/119.js#L7295-L7297) · [Before (L7397-L7399)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/119.js#L7397-L7399)

```diff
-         if (this.cursor >= this.length) return this.speed = 0, void rs.uB.TransformCoordinatesFromFloatsToRef(0, -1e3, 0, ss, Ms);
-         const as = 4 * this.cursor;
-         this.cursor++, this.speed = this.queue[as + 3], rs.uB.TransformCoordinatesFromFloatsToRef(this.queue[as], this.queue[as + 1], this.queue[as + 2], ss, Ms)
+         if (this.cursor >= this.length) return this.speed = 0, void Ns.pH.TransformCoordinatesFromFloatsToRef(0, -1e3, 0, ss, Cs);
+         const os = 4 * this.cursor;
+         this.cursor++, this.speed = this.queue[os + 3], Ns.pH.TransformCoordinatesFromFloatsToRef(this.queue[os], this.queue[os + 1], this.queue[os + 2], ss, Cs)
```

#### 1134. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L7404-L7405` → after: `L7302-L7303`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R7302) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L7302-L7303)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/119.js#L7302-L7303) · [Before (L7404-L7405)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/119.js#L7404-L7405)

```diff
-           as = 2 * Math.random() - 1,
-           Ys = Math.hypot(qs, Ps, as) || 1,
+           os = 2 * Math.random() - 1,
+           Es = Math.hypot(ts, ks, os) || 1,
```

#### 1135. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L7407` → after: `L7305`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R7305) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L7305)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/119.js#L7305) · [Before (L7407)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/119.js#L7407)

```diff
-         Ms.set(qs * bs, Ps * bs, as * bs)
+         Cs.set(ts * Ps, ks * Ps, os * Ps)
```

#### 1136. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L7410` → after: `L7308`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R7308) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L7308)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/119.js#L7308) · [Before (L7410)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/119.js#L7410)

```diff
-     var HF = qs(42240);
+     var Kh = ts(42310);
```

#### 1137. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L7413` → after: `L7311`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R7311) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L7311)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/119.js#L7311) · [Before (L7413)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/119.js#L7413)

```diff
-       constructor(ss, Ms, qs, Ps, as) {
+       constructor(ss, Cs, ts, ks, os) {
```

#### 1138. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L7415-L7419` → after: `L7313-L7317`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R7313) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L7313-L7317)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/119.js#L7313-L7317) · [Before (L7415-L7419)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/119.js#L7415-L7419)

```diff
-         this.Wd = ss, this.system = Ms, this.onFree = as, this.box = void 0, this.points = null, this.boxAt = new rs.uB, this.pointsAt = new rs.uB, this.lifeMs = void 0, this.capacity = void 0, this.stopTimer = null, this.stopAt = 0, this.running = !1, this.idle = !0, this.stoppe … [truncated]
-         const vs = null !== (Ys = qs.dir1) && void 0 !== Ys ? Ys : KF,
-           Fs = null !== (bs = qs.dir2) && void 0 !== bs ? bs : KF,
-           zs = null !== (gs = Ps.half) && void 0 !== gs ? gs : [0, 0, 0];
-         this.box = Ms.createBoxEmitter(new rs.uB(vs[0], vs[1], vs[2]), new rs.uB(Fs[0], Fs[1], Fs[2]), new rs.uB(-zs[0], -zs[1], -zs[2]), new rs.uB(zs[0], zs[1], zs[2])), this.boxAt.set(Ps.pos[0], Ps.pos[1], Ps.pos[2]), Ms.emitter = this.boxAt, Ms.manualEmitCount = 0, Ms.onAnimat … [truncated]
+         this.mD = ss, this.system = Cs, this.onFree = os, this.box = void 0, this.points = null, this.boxAt = new Ns.pH, this.pointsAt = new Ns.pH, this.lifeMs = void 0, this.capacity = void 0, this.stopTimer = null, this.stopAt = 0, this.running = !1, this.idle = !0, this.stoppe … [truncated]
+         const zs = null !== (Es = ts.dir1) && void 0 !== Es ? Es : Rh,
+           hs = null !== (Ps = ts.dir2) && void 0 !== Ps ? Ps : Rh,
+           ps = null !== (Os = ks.half) && void 0 !== Os ? Os : [0, 0, 0];
+         this.box = Cs.createBoxEmitter(new Ns.pH(zs[0], zs[1], zs[2]), new Ns.pH(hs[0], hs[1], hs[2]), new Ns.pH(-ps[0], -ps[1], -ps[2]), new Ns.pH(ps[0], ps[1], ps[2])), this.boxAt.set(ks.pos[0], ks.pos[1], ks.pos[2]), Cs.emitter = this.boxAt, Cs.manualEmitCount = 0, Cs.onAnimat … [truncated]
```

#### 1139. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L7423` → after: `L7321`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R7321) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L7321)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/119.js#L7321) · [Before (L7423)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/119.js#L7423)

```diff
-         }, (0, ks.r)(ss, Ms), this.setEmitRate(qs.emitRate)
+         }, (0, cs.w)(ss, Cs), this.setEmitRate(ts.emitRate)
```

#### 1140. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L7426` → after: `L7324`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R7324) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L7324)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/119.js#L7324) · [Before (L7426)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/119.js#L7426)

```diff
-         this.stopped || (this.boxAt.set(ss[0], ss[1], ss[2]), Ms && (this.box.minEmitBox.set(-Ms[0], -Ms[1], -Ms[2]), this.box.maxEmitBox.set(Ms[0], Ms[1], Ms[2])), (0, ks.r)(this.Wd, this.system))
+         this.stopped || (this.boxAt.set(ss[0], ss[1], ss[2]), Cs && (this.box.minEmitBox.set(-Cs[0], -Cs[1], -Cs[2]), this.box.maxEmitBox.set(Cs[0], Cs[1], Cs[2])), (0, cs.w)(this.mD, this.system))
```

#### 1141. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L7429` → after: `L7327`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R7327) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L7327)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/119.js#L7327) · [Before (L7429)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/119.js#L7429)

```diff
-         this.stopped || (this.system.emitRate = ss, ss > 0 && (this.useBox(), this.system.manualEmitCount = -1, this.clearStopTimer(), this.start(), (0, ks.r)(this.Wd, this.system)))
+         this.stopped || (this.system.emitRate = ss, ss > 0 && (this.useBox(), this.system.manualEmitCount = -1, this.clearStopTimer(), this.start(), (0, cs.w)(this.mD, this.system)))
```

#### 1142. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L7438` → after: `L7336`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R7336) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L7336)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/119.js#L7336) · [Before (L7438)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/119.js#L7438)

```diff
-         const as = ss[0] - this.pointsAt.x,
+         const os = ss[0] - this.pointsAt.x,
```

#### 1143. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L7444` → after: `L7342`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R7342) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L7342)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/119.js#L7342) · [Before (L7444)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/119.js#L7444)

```diff
-           Ps.push(Ms[ss] + as, Ms[ss + 1] + Ys, Ms[ss + 2] + bs, Ms[ss + 3])
+           ks.push(Cs[ss] + os, Cs[ss + 1] + Es, Cs[ss + 2] + Ps, Cs[ss + 3])
```

#### 1144. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L7464` → after: `L7362`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R7362) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L7362)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/119.js#L7362) · [Before (L7464)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/119.js#L7464)

```diff
-         (0, ks.r)(this.Wd, this.system), this.start(), this.system.emitRate > 0 || this.stopAfterLifetime()
+         (0, cs.w)(this.mD, this.system), this.start(), this.system.emitRate > 0 || this.stopAfterLifetime()
```

#### 1145. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L7483` → after: `L7381`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R7381) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L7381)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/119.js#L7381) · [Before (L7483)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/119.js#L7483)

```diff
-         this.Wd = ss, this.live = new Set, this.textures = new Map
+         this.mD = ss, this.live = new Set, this.textures = new Map
```

#### 1146. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L7486` → after: `L7384`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R7384) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L7384)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/119.js#L7384) · [Before (L7486)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/119.js#L7486)

```diff
-         return this.Wd.OX.kN().particlesEnabled
+         return this.mD.CD.JY().particlesEnabled
```

#### 1147. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L7491-L7493` → after: `L7389-L7391`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R7389) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L7389-L7391)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/119.js#L7389-L7391) · [Before (L7491-L7493)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/119.js#L7491-L7493)

```diff
-           as = this.Wd.OX.VV(`game|${Ps}`, ss.capacity);
-         as.texture = this.texture(ss.texture, null === (qs = ss.mipmaps) || void 0 === qs || qs), (0, HF.e)(as, ss);
-         const Ys = new nF(this.Wd, as, ss, Ms, (ss => {
+           os = this.mD.CD.Qm(`game|${ks}`, ss.capacity);
+         os.texture = this.texture(ss.texture, null === (ts = ss.mipmaps) || void 0 === ts || ts), (0, Kh.e)(os, ss);
+         const Es = new Lh(this.mD, os, ss, Cs, (ss => {
```

#### 1148. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L7499` → after: `L7397`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R7397) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L7397)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/119.js#L7397) · [Before (L7499)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/119.js#L7499)

```diff
-         (0, Is.o)(this.Wd, ss)
+         (0, bs.k)(this.mD, ss)
```

#### 1149. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L7502` → after: `L7400`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R7400) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L7400)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/119.js#L7400) · [Before (L7502)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/119.js#L7502)

```diff
-         "critical" === ss && (0, Is.k)(this.Wd, Is.q, [Ms[0], Ms[1], Ms[2]], qs)
+         "critical" === ss && (0, bs.g)(this.mD, bs.o, [Cs[0], Cs[1], Cs[2]], ts)
```

#### 1150. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L7511` → after: `L7409`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R7409) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L7409)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/119.js#L7409) · [Before (L7511)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/119.js#L7511)

```diff
-         const qs = "string" === typeof ss ? `${ss}|${Ms?"mips":"flat"}` : `|${ss.kind}`;
+         const ts = "string" === typeof ss ? `${ss}|${Cs?"mips":"flat"}` : `|${ss.kind}`;
```

#### 1151. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L7514-L7515` → after: `L7412-L7413`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R7412) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L7412-L7413)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/119.js#L7412-L7413) · [Before (L7514-L7515)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/119.js#L7514-L7515)

```diff
-           const as = this.Wd.OX.kN();
-           Ps = "string" === typeof ss ? (0, Zs.w)(as, (0, Os.c)(ss), Ms) : function(ss) {
+           const os = this.mD.CD.JY();
+           ks = "string" === typeof ss ? (0, As.r)(os, (0, Hs.f)(ss), Cs) : function(ss) {
```

#### 1152. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L7521` → after: `L7419`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R7419) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L7419)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/119.js#L7419) · [Before (L7521)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/119.js#L7521)

```diff
-                 samplingMode: Zs.k.nearest,
+                 samplingMode: As.h.nearest,
```

#### 1153. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L7524-L7529` → after: `L7422-L7427`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R7422) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L7422-L7427)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/119.js#L7422-L7427) · [Before (L7524-L7529)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/119.js#L7524-L7529)

```diff
-               Ps = (0, Qs.o)(ss, "smokePuff", qs),
-               as = (0, Qs.m)(Ps);
-             return as.clearRect(0, 0, Ms, Ms), SF.forEach(((ss, Ms) => {
-               for (let qs = 0; qs < ss.length; qs++) "." !== ss[qs] && (as.fillStyle = "2" === ss[qs] ? "rgba(255, 255, 255, 1)" : "rgba(255, 255, 255, 0.45)", as.fillRect(qs, Ms, 1, 1))
-             })), (0, Qs.O)(Ps, !0, !1), (0, Zs.U)(Ps), Ps
-           }(as), this.textures.set(qs, Ps)
+               ks = (0, us.j)(ss, "smokePuff", ts),
+               os = (0, us.i)(ks);
+             return os.clearRect(0, 0, Cs, Cs), bh.forEach(((ss, Cs) => {
+               for (let ts = 0; ts < ss.length; ts++) "." !== ss[ts] && (os.fillStyle = "2" === ss[ts] ? "rgba(255, 255, 255, 1)" : "rgba(255, 255, 255, 0.45)", os.fillRect(ts, Cs, 1, 1))
+             })), (0, us.S)(ks, !0, !1), (0, As.Q)(ks), ks
+           }(os), this.textures.set(ts, ks)
```

#### 1154. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L7537-L7538` → after: `L7435-L7436`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R7435) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L7435-L7436)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/119.js#L7435-L7436) · [Before (L7537-L7538)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/119.js#L7537-L7538)

```diff
-         this.Wd = ss, this.node = null, this.material = null, this.look = "", this.offset = 0, this.slide = ss => {
-           this.offset = (this.offset + Math.min(ss, 250) / 1e3 * 1.2 * kF) % 1, (0, Qs.G)(this.material, -this.offset)
+         this.mD = ss, this.node = null, this.material = null, this.look = "", this.offset = 0, this.slide = ss => {
+           this.offset = (this.offset + Math.min(ss, 250) / 1e3 * 1.2 * Uh) % 1, (0, us.F)(this.material, -this.offset)
```

#### 1155. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L7543-L7545` → after: `L7441-L7443`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R7441) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L7441-L7443)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/119.js#L7441-L7443) · [Before (L7543-L7545)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/119.js#L7543-L7545)

```diff
-         const Ms = this.Wd.OX,
-           qs = (0, Gs.n)(Ms, "routeChevrons", function(ss) {
-             const [Ms, qs, Ps] = ss[0].pos, as = [], Ys = [], bs = [];
+         const Cs = this.mD.CD,
+           ts = (0, Xs.o)(Cs, "routeChevrons", function(ss) {
+             const [Cs, ts, ks] = ss[0].pos, os = [], Es = [], Ps = [];
```

#### 1156. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L7556-L7557` → after: `L7454-L7455`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R7454) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L7454-L7455)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/119.js#L7454-L7455) · [Before (L7556-L7557)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/119.js#L7556-L7557)

```diff
-                 ts = as.length / 3;
-               as.push(Xs - .5 * Fs + Bs, ds, os - .5 * zs + Os), as.push(Xs - .5 * Fs - Bs, ds, os - .5 * zs - Os), as.push(Xs + .5 * Fs + Bs, ds, os + .5 * zs + Os), as.push(Xs + .5 * Fs - Bs, ds, os + .5 * zs - Os), Ys.push(0, is, 1, is, 0, Ds, 1, Ds), bs.push(ts, ts + 1, ts +  … [truncated]
+                 ws = os.length / 3;
+               os.push(xs - .5 * hs + fs, Ds, qs - .5 * ps + Hs), os.push(xs - .5 * hs - fs, Ds, qs - .5 * ps - Hs), os.push(xs + .5 * hs + fs, Ds, qs + .5 * ps + Hs), os.push(xs + .5 * hs - fs, Ds, qs + .5 * ps - Hs), Es.push(0, Ts, 1, Ts, 0, Ms, 1, Ms), Ps.push(ws, ws + 1, ws +  … [truncated]
```

#### 1157. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L7559` → after: `L7457`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R7457) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L7457)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/119.js#L7457) · [Before (L7559)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/119.js#L7559)

```diff
-               positions: as,
+               positions: os,
```

#### 1158. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L7564` → after: `L7462`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R7462) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L7462)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/119.js#L7462) · [Before (L7564)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/119.js#L7564)

```diff
-         qs.material = this.materialFor(ss.colour, ss.alpha), qs.MJ = !1, qs.receiveShadows = !1, qs.NB = !0, Ms.PJ(qs, !1, ss.cells[0].pos), this.node = qs, this.Wd.on("afterRender", this.slide)
+         ts.material = this.materialFor(ss.colour, ss.alpha), ts.TT = !1, ts.receiveShadows = !1, ts.hH = !0, Cs.wT(ts, !1, ss.cells[0].pos), this.node = ts, this.mD.on("afterRender", this.slide)
```

#### 1159. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L7571` → after: `L7469`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R7469) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L7469)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/119.js#L7469) · [Before (L7571)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/119.js#L7571)

```diff
-         this.node && (this.Wd.off("afterRender", this.slide), this.node.dispose(), this.node = null)
+         this.node && (this.mD.off("afterRender", this.slide), this.node.dispose(), this.node = null)
```

#### 1160. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L7574` → after: `L7472`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R7472) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L7472)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/119.js#L7472) · [Before (L7574)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/119.js#L7574)

```diff
-         const qs = `${ss} ${Ms}`;
+         const ts = `${ss} ${Cs}`;
```

#### 1161. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L7576` → after: `L7474`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R7474) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L7474)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/119.js#L7474) · [Before (L7576)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/119.js#L7576)

```diff
-         this.material && this.look === qs || (null === (Ps = this.material) || void 0 === Ps || Ps.dispose(!0, !0), this.material = Nv(this.Wd.OX.kN(), ss, Ms), this.look = qs);
+         this.material && this.look === ts || (null === (ks = this.material) || void 0 === ks || ks.dispose(!0, !0), this.material = Nz(this.mD.CD.JY(), ss, Cs), this.look = ts);
```

#### 1162. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L7580` → after: `L7478`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R7478) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L7478)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/119.js#L7478) · [Before (L7580)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/119.js#L7580)

```diff
-     var LF = qs(39661);
+     var Wh = ts(39778);
```

#### 1163. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L7588` → after: `L7486`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R7486) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L7486)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/119.js#L7486) · [Before (L7588)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/119.js#L7588)

```diff
-       start(ss, Ms, qs, Ps, as) {
+       start(ss, Cs, ts, ks, os) {
```

#### 1164. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L7591-L7592` → after: `L7489-L7490`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R7489) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L7489-L7490)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/119.js#L7489-L7490) · [Before (L7591-L7592)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/119.js#L7591-L7592)

```diff
-         this.target.heading = Ps, this.target.pitch = as, (0, LF.o)([ss[0], ss[1], ss[2]], this.target);
-         const Ys = Ms > 0 ? Ms : 0;
+         this.target.heading = ks, this.target.pitch = os, (0, Wh.l)([ss[0], ss[1], ss[2]], this.target);
+         const Es = Cs > 0 ? Cs : 0;
```

#### 1165. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L7597` → after: `L7495`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R7495) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L7495)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/119.js#L7495) · [Before (L7597)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/119.js#L7597)

```diff
-           pitch: this.target.pitch - as,
+           pitch: this.target.pitch - os,
```

#### 1166. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L7607-L7608` → after: `L7505-L7506`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R7505) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L7505-L7506)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/119.js#L7505-L7506) · [Before (L7607-L7608)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/119.js#L7607-L7608)

```diff
-           as = Ps > 0 ? Math.max(0, Math.min(1, (ss - qs.startMs) / Ps)) : 1,
-           Ys = as >= 1 ? 1 : (0, LF.r)(as),
+           os = ks > 0 ? Math.max(0, Math.min(1, (ss - ts.startMs) / ks)) : 1,
+           Es = os >= 1 ? 1 : (0, Wh.p)(os),
```

#### 1167. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L7610` → after: `L7508`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R7508) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L7508)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/119.js#L7508) · [Before (L7610)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/119.js#L7610)

```diff
-         return qs.done = Ys, Ms[0] = qs.heading * bs, Ms[1] = qs.pitch * bs, !(as >= 1) || (this.turning = null, !1)
+         return ts.done = Es, Cs[0] = ts.heading * Ps, Cs[1] = ts.pitch * Ps, !(os >= 1) || (this.turning = null, !1)
```

#### 1168. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L7619` → after: `L7517`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R7517) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L7517)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/119.js#L7517) · [Before (L7619)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/119.js#L7619)

```diff
-         this.Wd = ss, this.followsPlayer = Ms, this.now = qs, this.turn = new TF, this.by = [0, 0], this.listening = !1, this.onFrame = () => {
+         this.mD = ss, this.followsPlayer = Cs, this.now = ts, this.turn = new ih, this.by = [0, 0], this.listening = !1, this.onFrame = () => {
```

#### 1169. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L7624-L7625` → after: `L7522-L7523`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R7522) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L7522-L7523)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/119.js#L7522-L7523) · [Before (L7624-L7625)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/119.js#L7624-L7625)

```diff
-             } = this.Wd;
-           Ms.heading = (0, LF.z)(Ms.heading + this.by[0]), Ms.pitch = (0, LF.i)(Ms.pitch + this.by[1]), Ms.GMs(), ss || this.stopListening()
+             } = this.mD;
+           Cs.heading = (0, Wh.A)(Cs.heading + this.by[0]), Cs.pitch = (0, Wh.h)(Cs.pitch + this.by[1]), Cs.lCs(), ss || this.stopListening()
```

#### 1170. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L7631-L7632` → after: `L7529-L7530`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R7529) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L7529-L7530)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/119.js#L7529-L7530) · [Before (L7631-L7632)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/119.js#L7631-L7632)

```diff
-         } = this.Wd;
-         this.followsPlayer() && this.turn.start(ss, Ms, this.now(), qs.heading, qs.pitch) && (this.listening || (this.listening = !0, this.Wd.on("beforeInputs", this.onFrame)))
+         } = this.mD;
+         this.followsPlayer() && this.turn.start(ss, Cs, this.now(), ts.heading, ts.pitch) && (this.listening || (this.listening = !0, this.mD.on("beforeInputs", this.onFrame)))
```

#### 1171. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L7638` → after: `L7536`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R7536) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L7536)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/119.js#L7536) · [Before (L7638)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/119.js#L7638)

```diff
-         this.listening && (this.listening = !1, this.Wd.off("beforeInputs", this.onFrame))
+         this.listening && (this.listening = !1, this.mD.off("beforeInputs", this.onFrame))
```

#### 1172. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L7641` → after: `L7539`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R7539) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L7539)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/119.js#L7539) · [Before (L7641)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/119.js#L7641)

```diff
-     var AF = qs(40633);
+     var Zh = ts(40674);
```

#### 1173. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L7644` → after: `L7542`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R7542) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L7542)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/119.js#L7542) · [Before (L7644)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/119.js#L7644)

```diff
-         this.particles = void 0, this.meshes = void 0, this.pools = void 0, this.routeChevrons = void 0, this.entityPresentation = void 0, this.mobModels = void 0, this.cameraFar = void 0, this.cameraTurn = void 0, this.particles = new IF(ss), this.meshes = new bF(ss), this.pools … [truncated]
+         this.particles = void 0, this.meshes = void 0, this.pools = void 0, this.routeChevrons = void 0, this.entityPresentation = void 0, this.mobModels = void 0, this.cameraFar = void 0, this.cameraTurn = void 0, this.particles = new gh(ss), this.meshes = new ph(ss), this.pools … [truncated]
```

#### 1174. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L7647` → after: `L7545`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R7545) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L7545)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/119.js#L7545) · [Before (L7647)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/119.js#L7647)

```diff
-         return Boolean(Os.b.getModelOverride(ss))
+         return Boolean(Hs.d.getModelOverride(ss))
```

#### 1175. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L7679-L7682` → after: `L7577-L7580`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R7577) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L7577-L7580)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/119.js#L7577-L7580) · [Before (L7679-L7682)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/119.js#L7679-L7682)

```diff
-     var RF = qs(5788),
-       yF = qs(42105),
-       CF = qs(2227),
-       eF = qs(2200);
+     var Jh = ts(5875),
+       Ih = ts(42177),
+       Yh = ts(2194),
+       dh = ts(2157);
```

#### 1176. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L7689` → after: `L7587`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R7587) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L7587)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/119.js#L7587) · [Before (L7689)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/119.js#L7689)

```diff
-         const as = 1023 & ss | (1023 & Ms) << 10 | (1023 & qs) << 20;
+         const os = 1023 & ss | (1023 & Cs) << 10 | (1023 & ts) << 20;
```

#### 1177. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L7692-L7693` → after: `L7590-L7591`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R7590) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L7590-L7591)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/119.js#L7590-L7591) · [Before (L7692-L7693)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/119.js#L7692-L7693)

```diff
-           const ss = this.unbox(this.zeroStorage.get(as));
-           return this.zeroStorage.has(as) || this.itemCount++, this.zeroStorage.set(as, Ys), ss
+           const ss = this.unbox(this.zeroStorage.get(os));
+           return this.zeroStorage.has(os) || this.itemCount++, this.zeroStorage.set(os, Es), ss
```

#### 1178. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L7698-L7699` → after: `L7596-L7597`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R7596) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L7596-L7597)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/119.js#L7596-L7597) · [Before (L7698-L7699)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/119.js#L7698-L7699)

```diff
-         const vs = this.unbox(gs.get(as));
-         return gs.has(as) || this.itemCount++, gs.set(as, Ys), vs
+         const zs = this.unbox(Os.get(os));
+         return Os.has(os) || this.itemCount++, Os.set(os, Es), zs
```

#### 1179. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L7703-L7704` → after: `L7601-L7602`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R7601) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L7601-L7602)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/119.js#L7601-L7602) · [Before (L7703-L7704)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/119.js#L7703-L7704)

```diff
-         const as = 1023 & ss | (1023 & Ms) << 10 | (1023 & qs) << 20;
-         if (Math.abs(ss) < 512 && Math.abs(Ms) < 512 && Math.abs(qs) < 512) return this.unbox(this.zeroStorage.get(as));
+         const os = 1023 & ss | (1023 & Cs) << 10 | (1023 & ts) << 20;
+         if (Math.abs(ss) < 512 && Math.abs(Cs) < 512 && Math.abs(ts) < 512) return this.unbox(this.zeroStorage.get(os));
```

#### 1180. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L7706` → after: `L7604`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R7604) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L7604)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/119.js#L7604) · [Before (L7706)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/119.js#L7706)

```diff
-         return this.unbox(null === (Ps = this.storage.get(Ys)) || void 0 === Ps ? void 0 : Ps.get(as))
+         return this.unbox(null === (ks = this.storage.get(Es)) || void 0 === ks ? void 0 : ks.get(os))
```

#### 1181. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L7712-L7713` → after: `L7610-L7611`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R7610) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L7610-L7611)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/119.js#L7610-L7611) · [Before (L7712-L7713)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/119.js#L7712-L7713)

```diff
-         const as = ss >> 10 & 1023 | (Ms >> 10 & 1023) << 10 | (qs >> 10 & 1023) << 20,
-           Ys = this.storage.get(as);
+         const os = ss >> 10 & 1023 | (Cs >> 10 & 1023) << 10 | (ts >> 10 & 1023) << 20,
+           Es = this.storage.get(os);
```

#### 1182. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L7721` → after: `L7619`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R7619) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L7619)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/119.js#L7619) · [Before (L7721)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/119.js#L7721)

```diff
-             val: as
+             val: os
```

#### 1183. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L7724` → after: `L7622`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R7622) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L7622)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/119.js#L7622) · [Before (L7724)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/119.js#L7724)

```diff
-           ss(Ms, qs, Ps, as) && this.remove(Ms, qs, Ps)
+           ss(Cs, ts, ks, os) && this.remove(Cs, ts, ks)
```

#### 1184. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L7749-L7751` → after: `L7647-L7649`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R7647) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L7647-L7649)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/119.js#L7647-L7649) · [Before (L7749-L7751)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/119.js#L7749-L7751)

```diff
-             for (const as of rF(Ps)) {
-               if (!Ps.has(as)) continue;
-               const Ys = Ps.get(as);
+             for (const os of Cp(ks)) {
+               if (!ks.has(os)) continue;
+               const Es = ks.get(os);
```

#### 1185. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L7758-L7760` → after: `L7656-L7658`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R7656) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L7656-L7658)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/119.js#L7656-L7658) · [Before (L7758-L7760)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/119.js#L7758-L7760)

```diff
-                   x: ((1023 & qs) << 10 | 1023 & as) << 12 >> 12,
-                   y: ((qs >> 10 & 1023) << 10 | as >> 10 & 1023) << 12 >> 12,
-                   z: ((qs >> 20 & 1023) << 10 | as >> 20 & 1023) << 12 >> 12,
+                   x: ((1023 & ts) << 10 | 1023 & os) << 12 >> 12,
+                   y: ((ts >> 10 & 1023) << 10 | os >> 10 & 1023) << 12 >> 12,
+                   z: ((ts >> 20 & 1023) << 10 | os >> 20 & 1023) << 12 >> 12,
```

#### 1186. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L7806` → after: `L7704`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R7704) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L7704)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/119.js#L7704) · [Before (L7806)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/119.js#L7806)

```diff
-         super(`${hF.name} has been mutated during iteration`)
+         super(`${eh.name} has been mutated during iteration`)
```

#### 1187. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L7815-L7819` → after: `L7713-L7717`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R7713) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L7713-L7717)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/119.js#L7713-L7717) · [Before (L7815-L7819)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/119.js#L7815-L7819)

```diff
-         const as = this.cache.get(ss[0], ss[1], ss[2]);
-         if (!as) return null;
-         const Ys = (0, Vs.e)().blockDataOwner.getBlockData(ss[0], ss[1], ss[2]),
-           bs = null !== (Ms = null === Ys || void 0 === Ys || null === (qs = Ys.persisted) || void 0 === qs || null === (Ps = qs.shared) || void 0 === Ps ? void 0 : Ps.passkeyLastUpdated) && void 0 !== Ms ? Ms : 0;
-         return as.lastOpened < bs ? (this.cache.remove(ss[0], ss[1], ss[2]), null) : [...as.passkeyOnLastOpen]
+         const os = this.cache.get(ss[0], ss[1], ss[2]);
+         if (!os) return null;
+         const Es = (0, ds.c)().blockDataOwner.getBlockData(ss[0], ss[1], ss[2]),
+           Ps = null !== (Cs = null === Es || void 0 === Es || null === (ts = Es.persisted) || void 0 === ts || null === (ks = ts.shared) || void 0 === ks ? void 0 : ks.passkeyLastUpdated) && void 0 !== Cs ? Cs : 0;
+         return os.lastOpened < Ps ? (this.cache.remove(ss[0], ss[1], ss[2]), null) : [...os.passkeyOnLastOpen]
```

#### 1188. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L7828-L7836` → after: `L7726-L7734`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R7726) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L7726-L7734)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/119.js#L7726-L7734) · [Before (L7828-L7836)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/119.js#L7828-L7836)

```diff
-     var sz = qs(42257),
-       Mz = qs(42283),
-       qz = qs(42290),
-       Pz = qs(5764),
-       az = qs(5849),
-       Yz = qs(1644),
-       bz = qs(42292),
-       gz = qs(5776),
-       vz = qs(5729);
+     var op = ts(42321),
+       Ep = ts(42355),
+       Pp = ts(42360),
+       Op = ts(5857),
+       zp = ts(5937),
+       hp = ts(1610),
+       pp = ts(42363),
+       xp = ts(5865),
+       Dp = ts(5801);
```

#### 1189. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L7839-L7841` → after: `L7737-L7739`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R7737) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L7737-L7739)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/119.js#L7737-L7739) · [Before (L7839-L7841)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/119.js#L7839-L7841)

```diff
-         this.Wd = ss, this.temporaryThirdPersonTimeout = null, this.startedTemporaryThirdPersonFromFirstPerson = !1, this.locked = !1, this.lockedZoom = 0, this.deferredZoom = null, this.deferredThirdPersonEndsAt = null, this.thirdPersonHeld = !1, this.zoomKeysHeld = new Set, thi … [truncated]
-           const qs = this.Wd.camera.kss;
-           this.Wd.pE.DYs(this.Wd.iN).cameraZoomChanged(Ms, ss), 0 !== qs && 0 === this.Wd.camera.kss && this.disableFrontFacing()
+         this.mD = ss, this.temporaryThirdPersonTimeout = null, this.startedTemporaryThirdPersonFromFirstPerson = !1, this.locked = !1, this.lockedZoom = 0, this.deferredZoom = null, this.deferredThirdPersonEndsAt = null, this.thirdPersonHeld = !1, this.zoomKeysHeld = new Set, thi … [truncated]
+           const ts = this.mD.camera.Iss;
+           this.mD.jF.LEs(this.mD.RY).cameraZoomChanged(Cs, ss), 0 !== ts && 0 === this.mD.camera.Iss && this.disableFrontFacing()
```

#### 1190. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L7843` → after: `L7741`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R7741) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L7741)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/119.js#L7741) · [Before (L7843)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/119.js#L7843)

```diff
-         const Ms = is.l.subscribe("SwapCameraZoom", (() => {
+         const Cs = Ts.j.subscribe("SwapCameraZoom", (() => {
```

#### 1191. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L7846` → after: `L7744`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R7744) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L7744)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/119.js#L7744) · [Before (L7846)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/119.js#L7846)

```diff
-           qs = iv.d.subscribe("playerZoom", (ss => {
+           ts = Sz.e.subscribe("playerZoom", (ss => {
```

#### 1192. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L7849` → after: `L7747`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R7747) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L7747)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/119.js#L7747) · [Before (L7849)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/119.js#L7849)

```diff
-           Ps = iv.d.subscribe("holdThirdPerson", (ss => {
+           ks = Sz.e.subscribe("holdThirdPerson", (ss => {
```

#### 1193. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L7853` → after: `L7751`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R7751) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L7751)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/119.js#L7751) · [Before (L7853)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/119.js#L7853)

```diff
-           this.endTemporaryThirdPerson(), this.Wd.camera.Tss.reset(), is.l.unsubscribe(Ms), qs(), Ps()
+           this.endTemporaryThirdPerson(), this.mD.camera.ess.reset(), Ts.j.unsubscribe(Cs), ts(), ks()
```

#### 1194. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L7861` → after: `L7759`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R7759) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L7759)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/119.js#L7759) · [Before (L7861)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/119.js#L7861)

```diff
-         if (ss) return this.endTemporaryThirdPerson(), this.disableFrontFacing(), this.lockedZoom = this.Wd.camera.kss, void(this.locked = !0);
+         if (ss) return this.endTemporaryThirdPerson(), this.disableFrontFacing(), this.lockedZoom = this.mD.camera.Iss, void(this.locked = !0);
```

#### 1195. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L7872` → after: `L7770`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R7770) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L7770)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/119.js#L7770) · [Before (L7872)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/119.js#L7872)

```diff
-         return this.locked ? null !== (ss = null === (Ms = this.deferredZoom) || void 0 === Ms ? void 0 : Ms.zoom) && void 0 !== ss ? ss : this.lockedZoom : this.Wd.camera.kss
+         return this.locked ? null !== (ss = null === (Cs = this.deferredZoom) || void 0 === Cs ? void 0 : Cs.zoom) && void 0 !== ss ? ss : this.lockedZoom : this.mD.camera.Iss
```

#### 1196. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L7878-L7879` → after: `L7776-L7777`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R7776) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L7776-L7777)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/119.js#L7776-L7777) · [Before (L7878-L7879)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/119.js#L7878-L7879)

```diff
-             const ss = this.Wd.pE.getState(this.Wd.iN, "cameraShake").frontFacing;
-             if (!(0 === this.Wd.camera.kss && !ss)) return;
+             const ss = this.mD.jF.getState(this.mD.RY, "cameraShake").frontFacing;
+             if (!(0 === this.mD.camera.Iss && !ss)) return;
```

#### 1197. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L7891` → after: `L7789`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R7789) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L7789)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/119.js#L7789) · [Before (L7891)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/119.js#L7891)

```diff
-         Ms ? this.zoomKeysHeld.add(ss) : this.zoomKeysHeld.delete(ss), this.Wd.pE.getState(this.Wd.iN, "playerCameraAdjustment").zoomKeyPressed = this.zoomKeysHeld.size > 0, Ms && !this.Wd.eZ.canUseZoomKey && is.l.ez("showBottomMessage", {
+         Cs ? this.zoomKeysHeld.add(ss) : this.zoomKeysHeld.delete(ss), this.mD.jF.getState(this.mD.RY, "playerCameraAdjustment").zoomKeyPressed = this.zoomKeysHeld.size > 0, Cs && !this.mD.mV.canUseZoomKey && Ts.j.vx("showBottomMessage", {
```

#### 1198. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L7905` → after: `L7803`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R7803) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L7803)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/119.js#L7803) · [Before (L7905)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/119.js#L7905)

```diff
-         const Ms = ss - this.Wd.camera.kss;
+         const Cs = ss - this.mD.camera.Iss;
```

#### 1199. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L7913-L7914` → after: `L7811-L7812`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R7811) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L7811-L7812)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/119.js#L7811-L7812) · [Before (L7913-L7914)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/119.js#L7913-L7914)

```diff
-         const Ms = this.Wd.camera.kss;
-         ss < 0 ? this.Wd.camera.kss = 0 : ss > (this.Wd.eZ.maxPlayerZoom || 10) ? this.Wd.camera.kss = this.Wd.eZ.maxPlayerZoom || 10 : this.Wd.camera.kss = ss, this.onCameraZoomSet(Ms, ss)
+         const Cs = this.mD.camera.Iss;
+         ss < 0 ? this.mD.camera.Iss = 0 : ss > (this.mD.mV.maxPlayerZoom || 10) ? this.mD.camera.Iss = this.mD.mV.maxPlayerZoom || 10 : this.mD.camera.Iss = ss, this.onCameraZoomSet(Cs, ss)
```

#### 1200. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L7917` → after: `L7815`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R7815) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L7815)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/119.js#L7815) · [Before (L7917)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/119.js#L7917)

```diff
-         this.Wd.pE.DYs(this.Wd.iN).shouldChangeCameraZoom(ss) && (0 === this.Wd.camera.kss && 1 === ss ? ss++ : 2 === this.Wd.camera.kss && -1 === ss && ss--, this.setCameraZoomNoValidation(this.Wd.camera.kss + ss))
+         this.mD.jF.LEs(this.mD.RY).shouldChangeCameraZoom(ss) && (0 === this.mD.camera.Iss && 1 === ss ? ss++ : 2 === this.mD.camera.Iss && -1 === ss && ss--, this.setCameraZoomNoValidation(this.mD.camera.Iss + ss))
```

#### 1201. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L7920` → after: `L7818`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R7818) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L7818)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/119.js#L7818) · [Before (L7920)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/119.js#L7920)

```diff
-         this.locked || (this.Wd.pE.getState(this.Wd.iN, "cameraShake").frontFacing ? (this.disableFrontFacing(), this.setCameraZoom(0)) : 0 === this.Wd.camera.kss ? this.setCameraZoom(this.Wd.eZ.zoomOutDistance || 3) : (this.setCameraZoom(this.Wd.eZ.zoomOutDistance || 3), 0 !== t … [truncated]
+         this.locked || (this.mD.jF.getState(this.mD.RY, "cameraShake").frontFacing ? (this.disableFrontFacing(), this.setCameraZoom(0)) : 0 === this.mD.camera.Iss ? this.setCameraZoom(this.mD.mV.zoomOutDistance || 3) : (this.setCameraZoom(this.mD.mV.zoomOutDistance || 3), 0 !== t … [truncated]
```

#### 1202. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L7923` → after: `L7821`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R7821) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L7821)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/119.js#L7821) · [Before (L7923)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/119.js#L7923)

```diff
-         this.Wd.pE.getState(this.Wd.iN, "cameraShake").frontFacing = !1, this.Wd.camera.DJ[0] = 0, this.Wd.camera.DJ[1] = 0, this.Wd.camera.DJ[2] = 0
+         this.mD.jF.getState(this.mD.RY, "cameraShake").frontFacing = !1, this.mD.camera.KT[0] = 0, this.mD.camera.KT[1] = 0, this.mD.camera.KT[2] = 0
```

#### 1203. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L7926` → after: `L7824`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R7824) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L7824)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/119.js#L7824) · [Before (L7926)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/119.js#L7926)

```diff
-         this.Wd.pE.getState(this.Wd.iN, "cameraShake").frontFacing = !0, this.Wd.camera.DJ[0] = Math.PI, this.Wd.camera.DJ[1] = 0, this.Wd.camera.DJ[2] = Math.PI
+         this.mD.jF.getState(this.mD.RY, "cameraShake").frontFacing = !0, this.mD.camera.KT[0] = Math.PI, this.mD.camera.KT[1] = 0, this.mD.camera.KT[2] = Math.PI
```

#### 1204. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L7929` → after: `L7827`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R7827) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L7827)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/119.js#L7827) · [Before (L7929)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/119.js#L7929)

```diff
-         this.Wd.pE.DYs(this.Wd.iN).cameraZoomSet(ss, Ms), is.l.ez("cameraZoomSet", this.Wd.camera.kss), 0 === this.Wd.camera.kss && this.disableFrontFacing()
+         this.mD.jF.LEs(this.mD.RY).cameraZoomSet(ss, Cs), Ts.j.vx("cameraZoomSet", this.mD.camera.Iss), 0 === this.mD.camera.Iss && this.disableFrontFacing()
```

#### 1205. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L7932-L7933` → after: `L7830-L7831`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R7830) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L7830-L7831)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/119.js#L7830-L7831) · [Before (L7932-L7933)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/119.js#L7932-L7933)

```diff
-     var zz = qs(39539),
-       Xz = qs(42298);
+     var fp = ts(39658),
+       Hp = ts(42369);
```

#### 1206. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L7943` → after: `L7841`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R7841) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L7841)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/119.js#L7841) · [Before (L7943)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/119.js#L7943)

```diff
-         this.Wd = ss, this.pointerLockWrapper = Ms, this.active = !1, this.hasPoint = !1, this.clientX = 0, this.clientY = 0, this.tapListener = null, this.onPointerMove = ss => {
+         this.mD = ss, this.pointerLockWrapper = Cs, this.active = !1, this.hasPoint = !1, this.clientX = 0, this.clientY = 0, this.tapListener = null, this.onPointerMove = ss => {
```

#### 1207. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L7947` → after: `L7845`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R7845) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L7845)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/119.js#L7845) · [Before (L7947)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/119.js#L7947)

```diff
-           "mouse" !== ss.pointerType ? "pen" !== ss.pointerType && !iz(ss) || !this.Wd.container.element.contains(ss.target) || (0, zz.k)(ss.target) || null === (Ms = this.tapListener) || void 0 === Ms || Ms.call(this, ss.clientX, ss.clientY) : this.followPoint(ss.clientX, ss.cli … [truncated]
+           "mouse" !== ss.pointerType ? "pen" !== ss.pointerType && !Sp(ss) || !this.mD.container.element.contains(ss.target) || (0, fp.k)(ss.target) || null === (Cs = this.tapListener) || void 0 === Cs || Cs.call(this, ss.clientX, ss.clientY) : this.followPoint(ss.clientX, ss.cli … [truncated]
```

#### 1208. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L7951` → after: `L7849`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R7849) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L7849)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/119.js#L7849) · [Before (L7951)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/119.js#L7951)

```diff
-         ss !== this.active && (this.active = ss, this.Wd.container.W4(!ss), ss ? (window.addEventListener("pointermove", this.onPointerMove), window.addEventListener("pointerdown", this.onPointerDown), this.pointerLockWrapper.requestFreeCursor(Oz)) : (window.removeEventListener(" … [truncated]
+         ss !== this.active && (this.active = ss, this.mD.container.L_(!ss), ss ? (window.addEventListener("pointermove", this.onPointerMove), window.addEventListener("pointerdown", this.onPointerDown), this.pointerLockWrapper.requestFreeCursor(Xp)) : (window.removeEventListener(" … [truncated]
```

#### 1209. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L7963-L7965` → after: `L7861-L7863`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R7861) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L7861-L7863)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/119.js#L7861-L7863) · [Before (L7963-L7965)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/119.js#L7963-L7965)

```diff
-         const Ps = this.Wd.container.canvas.getBoundingClientRect();
-         return function(ss, Ms, qs, Ps, as) {
-           return !(qs <= 0 || Ps <= 0) && (as[0] = ss / qs * 2 - 1, as[1] = 1 - Ms / Ps * 2, !0)
+         const ks = this.mD.container.canvas.getBoundingClientRect();
+         return function(ss, Cs, ts, ks, os) {
+           return !(ts <= 0 || ks <= 0) && (os[0] = ss / ts * 2 - 1, os[1] = 1 - Cs / ks * 2, !0)
```

#### 1210. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L7977` → after: `L7875`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R7875) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L7875)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/119.js#L7875) · [Before (L7977)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/119.js#L7977)

```diff
-       return "mouse" === ss.pointerType || !Nb.d.get("isTouchScreen")
+       return "mouse" === ss.pointerType || !NP.c.get("isTouchScreen")
```

#### 1211. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L7979-L7982` → after: `L7877-L7880`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R7877) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L7877-L7880)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/119.js#L7877-L7880) · [Before (L7979-L7982)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/119.js#L7979-L7982)

```diff
-     var Dz = qs(8157),
-       tz = qs(2348),
-       Gz = qs(42307),
-       Zz = qs(42175);
+     var np = ts(8374),
+       vp = ts(2312),
+       lp = ts(42377),
+       Vp = ts(42242);
```

#### 1212. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L7985` → after: `L7883`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R7883) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L7883)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/119.js#L7883) · [Before (L7985)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/119.js#L7985)

```diff
-         this.Wd = ss, this.enabled = !1, this.movesFlyIt = !1, this.canUsefreeCam = !1, this.blocked = !1, this.tickHandler = null, this.inputs = {
+         this.mD = ss, this.enabled = !1, this.movesFlyIt = !1, this.canUsefreeCam = !1, this.blocked = !1, this.tickHandler = null, this.inputs = {
```

#### 1213. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L7995-L7996` → after: `L7893-L7894`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R7893) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L7893-L7894)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/119.js#L7893-L7894) · [Before (L7995-L7996)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/119.js#L7995-L7996)

```diff
-         }, this.flyAccel = new Dz.d, this.flyVertMoveDir = 0, this.toggles = new Hg.h((ss => {
-           this.canUsefreeCam = ss, this.enabled && !this.canUsefreeCam && this.WU(!1), is.l.ez("freeCameraChanged")
+         }, this.flyAccel = new np.e, this.flyVertMoveDir = 0, this.toggles = new KO.f((ss => {
+           this.canUsefreeCam = ss, this.enabled && !this.canUsefreeCam && this.wG(!1), Ts.j.vx("freeCameraChanged")
```

#### 1214. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L7998` → after: `L7896`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R7896) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L7896)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/119.js#L7896) · [Before (L7998)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/119.js#L7998)

```diff
-         const Ms = is.l.subscribe("userContextUpdated", (ss => {
+         const Cs = Ts.j.subscribe("userContextUpdated", (ss => {
```

#### 1215. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L8002` → after: `L7900`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R7900) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L7900)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/119.js#L7900) · [Before (L8002)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/119.js#L8002)

```diff
-           is.l.unsubscribe(Ms), this.WU(!1);
+           Ts.j.unsubscribe(Cs), this.wG(!1);
```

#### 1216. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L8019` → after: `L7917`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R7917) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L7917)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/119.js#L7917) · [Before (L8019)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/119.js#L8019)

```diff
-         this.WU(!this.enabled)
+         this.wG(!this.enabled)
```

#### 1217. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L8023` → after: `L7921`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R7921) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L7921)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/119.js#L7921) · [Before (L8023)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/119.js#L8023)

```diff
-         return this.panelMovesFly() || this.enabled && !(null === (ss = this.Wd.bloxd.client) || void 0 === ss || !ss.isReplayMode())
+         return this.panelMovesFly() || this.enabled && !(null === (ss = this.mD.bloxd.client) || void 0 === ss || !ss.isReplayMode())
```

#### 1218. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L8029` → after: `L7927`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R7927) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L7927)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/119.js#L7927) · [Before (L8029)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/119.js#L8029)

```diff
-         ss ? (this.WU(!0), this.enabled && !this.movesFlyIt && (this.movesFlyIt = !0, is.l.ez("freeCameraChanged"))) : this.movesFlyIt && this.WU(!1)
+         ss ? (this.wG(!0), this.enabled && !this.movesFlyIt && (this.movesFlyIt = !0, Ts.j.vx("freeCameraChanged"))) : this.movesFlyIt && this.wG(!1)
```

#### 1219. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L8032` → after: `L7930`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R7930) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L7930)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/119.js#L7930) · [Before (L8032)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/119.js#L8032)

```diff
-         ss !== this.blocked && (this.blocked = ss, ss && this.WU(!1), is.l.ez("freeCameraChanged"))
+         ss !== this.blocked && (this.blocked = ss, ss && this.wG(!1), Ts.j.vx("freeCameraChanged"))
```

#### 1220. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L8043` → after: `L7941`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R7941) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L7941)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/119.js#L7941) · [Before (L8043)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/119.js#L8043)

```diff
-           if (ss === Ps) return !(0, Zz.d)() && (this.inputs[Ps] = qs, qs);
+           if (ss === ks) return !(0, Vp.c)() && (this.inputs[ks] = ts, ts);
```

#### 1221. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L8050` → after: `L7948`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R7948) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L7948)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/119.js#L7948) · [Before (L8050)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/119.js#L8050)

```diff
-         for (const Ps of tz.p) {
+         for (const ks of vp.j) {
```

#### 1222. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L8052` → after: `L7950`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R7950) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L7950)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/119.js#L7950) · [Before (L8052)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/119.js#L8052)

```diff
-           if (null !== (qs = tz.z[Ps]) && void 0 !== qs && qs.includes(Ms)) return !0
+           if (null !== (ts = vp.p[ks]) && void 0 !== ts && ts.includes(Cs)) return !0
```

#### 1223. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L8057` → after: `L7955`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R7955) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L7955)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/119.js#L7955) · [Before (L8057)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/119.js#L8057)

```diff
-         (AF.c.isCameraDetachedFromPlayer(this.Wd) || AF.c.detachCamera(this.Wd)) && (this.tickHandler = ss => {
+         (Zh.e.isCameraDetachedFromPlayer(this.mD) || Zh.e.detachCamera(this.mD)) && (this.tickHandler = ss => {
```

#### 1224. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L8059` → after: `L7957`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R7957) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L7957)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/119.js#L7957) · [Before (L8059)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/119.js#L8059)

```diff
-         }, this.Wd.on("renderTickBegin", this.tickHandler), this.enabled = !0, this.notifyStateChanged(!0))
+         }, this.mD.on("renderTickBegin", this.tickHandler), this.enabled = !0, this.notifyStateChanged(!0))
```

#### 1225. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L8063-L8065` → after: `L7961-L7963`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R7961) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L7961-L7963)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/119.js#L7961-L7963) · [Before (L8063-L8065)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/119.js#L8063-L8065)

```diff
-         this.tickHandler && (this.Wd.off("renderTickBegin", this.tickHandler), this.tickHandler = null), !AF.c.isCameraDetachedFromPlayer(this.Wd) || null !== (ss = this.Wd.bloxd.client) && void 0 !== ss && ss.isReplayMode() || AF.c.reattachCamera(this.Wd), this.clearMovementInpu … [truncated]
-         const qs = null !== (Ms = this.Wd.bloxd.client) && void 0 !== Ms && Ms.isReplayMode() ? void 0 : this.Wd.pE.QYs();
-         for (const Ps of ["forward", "backward", "left", "right"]) qs && this.Wd.inputs.state[Ps] && (qs[Ps] = !0);
+         this.tickHandler && (this.mD.off("renderTickBegin", this.tickHandler), this.tickHandler = null), !Zh.e.isCameraDetachedFromPlayer(this.mD) || null !== (ss = this.mD.bloxd.client) && void 0 !== ss && ss.isReplayMode() || Zh.e.reattachCamera(this.mD), this.clearMovementInpu … [truncated]
+         const ts = null !== (Cs = this.mD.bloxd.client) && void 0 !== Cs && Cs.isReplayMode() ? void 0 : this.mD.jF.iEs();
+         for (const ks of ["forward", "backward", "left", "right"]) ts && this.mD.inputs.state[ks] && (ts[ks] = !0);
```

#### 1226. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L8092` → after: `L7990`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R7990) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L7990)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/119.js#L7990) · [Before (L8092)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/119.js#L8092)

```diff
-         if ((null === (Ms = this.Wd.bloxd.client) || void 0 === Ms || !Ms.isReplayMode()) && !this.Wd.pE.JYs(this.Wd.iN).isAlive) return void this.WU(!1);
+         if ((null === (Cs = this.mD.bloxd.client) || void 0 === Cs || !Cs.isReplayMode()) && !this.mD.jF.KEs(this.mD.RY).isAlive) return void this.wG(!1);
```

#### 1227. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L8095-L8096` → after: `L7993-L7994`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R7993) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L7993-L7994)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/119.js#L7993-L7994) · [Before (L8095-L8096)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/119.js#L8095-L8096)

```diff
-           as = Ps * this.Wd.uJ,
-           Ys = this.Wd.camera.heading,
+           os = ks * this.mD.zM,
+           Es = this.mD.camera.heading,
```

#### 1228. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L8113` → after: `L8011`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R8011) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L8011)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/119.js#L8011) · [Before (L8113)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/119.js#L8113)

```diff
-         const is = (0, Dz.i)(this.flyAccel, os, Bs, Os, as);
+         const Ts = (0, np.g)(this.flyAccel, qs, fs, Hs, os);
```

#### 1229. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L8115` → after: `L8013`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R8013) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L8013)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/119.js#L8013) · [Before (L8115)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/119.js#L8115)

```diff
-         const Ds = 12 * (1 + this.flyAccel.mM);
+         const Ms = 12 * (1 + this.flyAccel.kt);
```

#### 1230. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L8119` → after: `L8017`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R8017) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L8017)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/119.js#L8017) · [Before (L8119)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/119.js#L8119)

```diff
-           const ss = (ds > 1 ? 1 / ds : 1) * Ds * Ps;
+           const ss = (Ds > 1 ? 1 / Ds : 1) * Ms * ks;
```

#### 1231. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L8124-L8125` → after: `L8022-L8023`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R8022) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L8022-L8023)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/119.js#L8022-L8023) · [Before (L8124-L8125)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/119.js#L8124-L8125)

```diff
-         const Us = this.Wd.pE.wG(this.Wd.camera.Kss);
-         this.Wd.pE.setPosition(this.Wd.camera.Kss, [Us[0] + ts, Us[1] + Zs, Us[2] + Gs])
+         const Ss = this.mD.jF.cV(this.mD.camera.Zss);
+         this.mD.jF.setPosition(this.mD.camera.Zss, [Ss[0] + ws, Ss[1] + As, Ss[2] + Xs])
```

#### 1232. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L8129` → after: `L8027`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R8027) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L8027)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/119.js#L8027) · [Before (L8129)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/119.js#L8129)

```diff
-         is.l.ez("freeCameraChanged"), (0, Gz.d)(ss), null !== (Ms = this.Wd.bloxd.client) && void 0 !== Ms && Ms.isReplayMode() && is.l.ez("replayViewer|uiRefresh")
+         Ts.j.vx("freeCameraChanged"), (0, lp.b)(ss), null !== (Cs = this.mD.bloxd.client) && void 0 !== Cs && Cs.isReplayMode() && Ts.j.vx("replayViewer|uiRefresh")
```

#### 1233. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L8132-L8140` → after: `L8030-L8038`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R8030) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L8030-L8038)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/119.js#L8030-L8038) · [Before (L8132-L8140)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/119.js#L8132-L8140)

```diff
-     var Qz = qs(2326),
-       Wz = qs(42314),
-       Ez = qs(42335),
-       cz = qs(40629),
-       Sz = qs(40665),
-       pz = qs(41971),
-       Hz = qs(42330),
-       Kz = qs(42039),
-       nz = qs(1200);
+     var ap = ts(2291),
+       Fp = ts(42384),
+       Bp = ts(42403),
+       bp = ts(40668),
+       cp = ts(40707),
+       Kp = ts(42052),
+       Rp = ts(42395),
+       Lp = ts(42111),
+       gp = ts(1176);
```

#### 1234. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L8143-L8146` → after: `L8041-L8044`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R8041) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L8041-L8044)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/119.js#L8041-L8044) · [Before (L8143-L8146)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/119.js#L8143-L8146)

```diff
-     function kz(ss, Ms, qs, Ps, as) {
-       as.heading = Ms + ss.DJ[1] + (Ps ? ss.cameraRotationOffset[1] : 0);
-       const Ys = qs + ss.DJ[0] + (Ps ? ss.cameraRotationOffset[0] : 0);
-       (0, LF.o)((0, LF.g)(as.heading, Ys, Iz), as)
+     function yp(ss, Cs, ts, ks, os) {
+       os.heading = Cs + ss.KT[1] + (ks ? ss.cameraRotationOffset[1] : 0);
+       const Es = ts + ss.KT[0] + (ks ? ss.cameraRotationOffset[0] : 0);
+       (0, Wh.l)((0, Wh.f)(os.heading, Es, Up), os)
```

#### 1235. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L8152` → after: `L8050`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R8050) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L8050)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/119.js#L8050) · [Before (L8152)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/119.js#L8152)

```diff
-       return AF.c.copyReattachedTargetPosition(ss, xz) ? ss.camera.UMs(xz, Ms, qs, AF.c.getSavedZoomDistance(ss), Ps) : null
+       return Zh.e.copyReattachedTargetPosition(ss, Wp) ? ss.camera.VCs(Wp, Cs, ts, Zh.e.getSavedZoomDistance(ss), ks) : null
```

#### 1236. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L8156` → after: `L8054`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R8054) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L8054)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/119.js#L8054) · [Before (L8156)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/119.js#L8156)

```diff
-       return (0, Hz.f)(ss) ? (0, As.e)(ss) : null
+       return (0, Rp.h)(ss) ? (0, Us.b)(ss) : null
```

#### 1237. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L8160-L8161` → after: `L8058-L8059`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R8058) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L8058-L8059)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/119.js#L8058-L8059) · [Before (L8160-L8161)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/119.js#L8160-L8161)

```diff
-         this.Wd = ss, this.view = Ms, this.pickEntity = qs, this.defaultPose = (0, Xz.j)(), this.feet = [0, 0, 0], this.aim = [0, 0, 0], this.localFrom = [0, 0, 0], this.pastBlocks = [0, 0, 0], this.cameraHiddenPlayer = null, this.pickTargetedBlock = (ss, Ms, qs) => this.pickDist … [truncated]
-           var Ps, as;
+         this.mD = ss, this.view = Cs, this.pickEntity = ts, this.defaultPose = (0, Hp.k)(), this.feet = [0, 0, 0], this.aim = [0, 0, 0], this.localFrom = [0, 0, 0], this.pastBlocks = [0, 0, 0], this.cameraHiddenPlayer = null, this.pickTargetedBlock = (ss, Cs, ts) => this.pickDist … [truncated]
+           var ks, os;
```

#### 1238. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L8163-L8164` → after: `L8061-L8062`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R8061) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L8061-L8062)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/119.js#L8061-L8062) · [Before (L8163-L8164)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/119.js#L8163-L8164)

```diff
-             bs = this.Wd.OX.hN,
-             gs = null === this.cameraHiddenPlayer ? null : null !== (Ps = null === (as = this.Wd.pE.Ras(this.cameraHiddenPlayer)) || void 0 === as ? void 0 : as.mN) && void 0 !== Ps ? Ps : null,
+             Ps = this.mD.CD.oN,
+             Os = null === this.cameraHiddenPlayer ? null : null !== (ks = null === (os = this.mD.jF.OEs(this.cameraHiddenPlayer)) || void 0 === os ? void 0 : os.zN) && void 0 !== ks ? ks : null,
```

#### 1239. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L8169` → after: `L8067`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R8067) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L8067)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/119.js#L8067) · [Before (L8169)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/119.js#L8169)

```diff
-             return null !== (Fs = this.pickEntity(ss, Ms, null !== Ys && void 0 !== Ys ? Ys : qs)) && void 0 !== Fs ? Fs : Ys
+             return null !== (hs = this.pickEntity(ss, Cs, null !== Es && void 0 !== Es ? Es : ts)) && void 0 !== hs ? hs : Es
```

#### 1240. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L8173` → after: `L8071`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R8071) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L8071)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/119.js#L8071) · [Before (L8173)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/119.js#L8173)

```diff
-         }, this.isUntargeted = ss => !this.Wd.RPs(ss)
+         }, this.isUntargeted = ss => !this.mD.Oos(ss)
```

#### 1241. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L8176` → after: `L8074`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R8074) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L8074)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/119.js#L8074) · [Before (L8176)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/119.js#L8176)

```diff
-         return this.Wd.oN
+         return this.mD.bY
```

#### 1242. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L8180` → after: `L8078`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R8078) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L8078)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/119.js#L8078) · [Before (L8180)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/119.js#L8180)

```diff
-         return null !== Ms && this.Wd.pE.Iss(Ms) ? (0, bv.getDrawnPosition)(this.Wd, Ms, this.feet) : null
+         return null !== Cs && this.mD.jF.Jss(Cs) ? (0, pz.getDrawnPosition)(this.mD, Cs, this.feet) : null
```

#### 1243. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L8185-L8186` → after: `L8083-L8084`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R8083) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L8083-L8084)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/119.js#L8083-L8084) · [Before (L8185-L8186)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/119.js#L8185-L8186)

```diff
-           return ss.pE.Iss(Ms) ? ((0, bv.getDrawnPosition)(ss, Ms, qs), null !== ss.bloxd.getLifeformType(Ms) && (qs[1] += ss.bloxd.getLifeformEyeHeight(Ms)), qs) : null
-         }(this.Wd, Ms, this.aim)
+           return ss.jF.Jss(Cs) ? ((0, pz.getDrawnPosition)(ss, Cs, ts), null !== ss.bloxd.getLifeformType(Cs) && (ts[1] += ss.bloxd.getLifeformEyeHeight(Cs)), ts) : null
+         }(this.mD, Cs, this.aim)
```

#### 1244. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L8189` → after: `L8087`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R8087) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L8087)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/119.js#L8087) · [Before (L8189)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/119.js#L8189)

```diff
-         var Ms, qs, Ps, as;
+         var Cs, ts, ks, os;
```

#### 1245. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L8191` → after: `L8089`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R8089) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L8089)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/119.js#L8089) · [Before (L8191)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/119.js#L8191)

```diff
-         return null === Ys ? null : Ys === this.Wd.iN ? this.view.heading : null !== (Ms = null !== (qs = null === (Ps = (0, Mv.getCaughtUpMeshRotation)(this.Wd, Ys)) || void 0 === Ps ? void 0 : Ps.renderRotation[1]) && void 0 !== qs ? qs : null === (as = this.Wd.pE.Vas(Ys)) || v … [truncated]
+         return null === Es ? null : Es === this.mD.RY ? this.view.heading : null !== (Cs = null !== (ts = null === (ks = (0, Ez.getCaughtUpMeshRotation)(this.mD, Es)) || void 0 === ks ? void 0 : ks.renderRotation[1]) && void 0 !== ts ? ts : null === (os = this.mD.jF.qEs(Es)) || v … [truncated]
```

#### 1246. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L8196` → after: `L8094`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R8094) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L8094)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/119.js#L8094) · [Before (L8196)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/119.js#L8196)

```diff
-         return null === Ps || Ps === this.Wd.iN || null === this.Wd.bloxd.getLifeformType(Ps) ? null : null !== (Ms = null === (qs = this.Wd.pE.Vas(Ps)) || void 0 === qs ? void 0 : qs.cameraPitch) && void 0 !== Ms ? Ms : null
+         return null === ks || ks === this.mD.RY || null === this.mD.bloxd.getLifeformType(ks) ? null : null !== (Cs = null === (ts = this.mD.jF.qEs(ks)) || void 0 === ts ? void 0 : ts.cameraPitch) && void 0 !== Cs ? Cs : null
```

#### 1247. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L8201-L8203` → after: `L8099-L8101`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R8099) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L8099-L8101)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/119.js#L8099-L8101) · [Before (L8201-L8203)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/119.js#L8201-L8203)

```diff
-         if (null === Ps || Ps === this.Wd.iN || null === this.Wd.bloxd.getLifeformType(Ps)) return null;
-         const as = (0, Mv.getCaughtUpMeshRotation)(this.Wd, Ps);
-         return as ? (0, Mv.getRemoteTargetHeading)(this.Wd, as) : null !== (Ms = null === (qs = this.Wd.pE.Vas(Ps)) || void 0 === qs ? void 0 : qs.heading) && void 0 !== Ms ? Ms : null
+         if (null === ks || ks === this.mD.RY || null === this.mD.bloxd.getLifeformType(ks)) return null;
+         const os = (0, Ez.getCaughtUpMeshRotation)(this.mD, ks);
+         return os ? (0, Ez.getRemoteTargetHeading)(this.mD, os) : null !== (Cs = null === (ts = this.mD.jF.qEs(ks)) || void 0 === ts ? void 0 : ts.heading) && void 0 !== Cs ? Cs : null
```

#### 1248. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L8207` → after: `L8105`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R8105) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L8105)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/119.js#L8105) · [Before (L8207)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/119.js#L8207)

```diff
-         if (null === qs || qs === this.Wd.iN || "Player" !== this.Wd.bloxd.getLifeformType(qs)) return null;
+         if (null === ts || ts === this.mD.RY || "Player" !== this.mD.bloxd.getLifeformType(ts)) return null;
```

#### 1249. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L8209-L8212` → after: `L8107-L8110`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R8107) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L8107-L8110)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/119.js#L8107-L8110) · [Before (L8209-L8212)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/119.js#L8209-L8212)

```diff
-           as = this.Wd.pE.Iss(qs);
-         if (!Ps || !as) return null;
-         const Ys = as.width / 2;
-         return Math.abs(Ms[0] - Ps[0]) < Ys && Math.abs(Ms[2] - Ps[2]) < Ys && Ms[1] > Ps[1] && Ms[1] < Ps[1] + as.height ? qs : null
+           os = this.mD.jF.Jss(ts);
+         if (!ks || !os) return null;
+         const Es = os.width / 2;
+         return Math.abs(Cs[0] - ks[0]) < Es && Math.abs(Cs[2] - ks[2]) < Es && Cs[1] > ks[1] && Cs[1] < ks[1] + os.height ? ts : null
```

#### 1250. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L8216-L8218` → after: `L8114-L8116`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R8114) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L8114-L8116)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/119.js#L8114-L8116) · [Before (L8216-L8218)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/119.js#L8216-L8218)

```diff
-           Wd: Ps
-         } = this, as = Ps.camera.QMs(Ps.Tas(ss, null, this.localFrom), Ms, qs);
-         return as < qs - 1e-6 ? as : null
+           mD: ks
+         } = this, os = ks.camera.aCs(ks.EEs(ss, null, this.localFrom), Cs, ts);
+         return os < ts - 1e-6 ? os : null
```

#### 1251. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L8223-L8225` → after: `L8121-L8123`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R8121) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L8121-L8123)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/119.js#L8121-L8123) · [Before (L8223-L8225)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/119.js#L8223-L8225)

```diff
-         const as = this.pickDistance(ss, Ms, qs, this.isUntargeted);
-         if (null === as) return null;
-         const Ys = as + .02;
+         const os = this.pickDistance(ss, Cs, ts, this.isUntargeted);
+         if (null === os) return null;
+         const Es = os + .02;
```

#### 1252. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L8231-L8232` → after: `L8129-L8130`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R8129) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L8129-L8130)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/119.js#L8129-L8130) · [Before (L8231-L8232)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/119.js#L8231-L8232)

```diff
-         const as = this.Wd.Jo(ss, Ms, qs, Ps);
-         return as ? oz(as.position, ss, Ms) : null
+         const os = this.mD.Uq(ss, Cs, ts, ks);
+         return os ? Mp(os.position, ss, Cs) : null
```

#### 1253. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L8235` → after: `L8133`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R8133) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L8133)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/119.js#L8133) · [Before (L8235)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/119.js#L8235)

```diff
-         return (0, Qz.C)(this.Wd.OX.EMs().fov)
+         return (0, ap.C)(this.mD.CD.BCs().fov)
```

#### 1254. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L8241` → after: `L8139`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R8139) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L8139)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/119.js#L8139) · [Before (L8241)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/119.js#L8241)

```diff
-         return (0, nz.r)(this.Wd.OX.engine)
+         return (0, gp.r)(this.mD.CD.engine)
```

#### 1255. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L8245` → after: `L8143`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R8143) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L8143)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/119.js#L8143) · [Before (L8245)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/119.js#L8245)

```diff
-           Wd: ss
+           mD: ss
```

#### 1256. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L8249-L8254` → after: `L8147-L8152`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R8147) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L8147-L8152)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/119.js#L8147-L8152) · [Before (L8249-L8254)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/119.js#L8249-L8254)

```diff
-         if (qs.fov = this.getDefaultFov(), AF.c.isCameraDetachedFromPlayer(ss)) return function(ss, Ms) {
-           const qs = AF.c.getPlayerFacingHeading(ss),
-             Ps = AF.c.getPlayerFacingPitch(ss),
-             as = Tz(ss, qs, Ps, Lz),
-             Ys = null !== as && as > 0;
-           null !== as && (ss.FMs(Lz, Ms.position), (0, pz.e)(ss.camera, qs, Ps, Ys, AF.c.getSavedRigShift(ss), Ms.position)), kz(ss.camera, qs, Ps, Ys, Ms)
+         if (ts.fov = this.getDefaultFov(), Zh.e.isCameraDetachedFromPlayer(ss)) return function(ss, Cs) {
+           const ts = Zh.e.getPlayerFacingHeading(ss),
+             ks = Zh.e.getPlayerFacingPitch(ss),
+             os = rp(ss, ts, ks, ip),
+             Es = null !== os && os > 0;
+           null !== os && (ss.TCs(ip, Cs.position), (0, Kp.c)(ss.camera, ts, ks, Es, Zh.e.getSavedRigShift(ss), Cs.position)), yp(ss.camera, ts, ks, Es, Cs)
```

#### 1257. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L8256-L8257` → after: `L8154-L8155`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R8154) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L8154-L8155)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/119.js#L8154-L8155) · [Before (L8256-L8257)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/119.js#L8256-L8257)

```diff
-         const Ps = 0 !== Ms.xss;
-         return ts().copy(qs.position, Ms.wG()), (0, pz.e)(Ms, Ms.heading, Ms.pitch, Ps, ss.OX.EMs().cMs, qs.position), kz(Ms, Ms.heading, Ms.pitch, Ps, qs), qs
+         const ks = 0 !== Cs.Yss;
+         return ws().copy(ts.position, Cs.cV()), (0, Kp.c)(Cs, Cs.heading, Cs.pitch, ks, ss.CD.BCs().bCs, ts.position), yp(Cs, Cs.heading, Cs.pitch, ks, ts), ts
```

#### 1258. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L8260` → after: `L8158`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R8158) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L8158)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/119.js#L8158) · [Before (L8260)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/119.js#L8260)

```diff
-     var fz = qs(39548);
+     var Jp = ts(39661);
```

#### 1259. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L8263` → after: `L8161`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R8161) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L8161)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/119.js#L8161) · [Before (L8263)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/119.js#L8263)

```diff
-         this.Wd = ss, this.ZX = Ms, this.pointer = qs, this.eye = [0, 0, 0], this.ray = [0, 0, 0], this.screenPoint = [0, 0], this.lastPick = {
+         this.mD = ss, this.OD = Cs, this.pointer = ts, this.eye = [0, 0, 0], this.ray = [0, 0, 0], this.screenPoint = [0, 0], this.lastPick = {
```

#### 1260. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L8277-L8278` → after: `L8175-L8176`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R8175) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L8175-L8176)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/119.js#L8175-L8176) · [Before (L8277-L8278)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/119.js#L8277-L8278)

```diff
-         const Ps = Nz(this.Wd, this.eye);
-         return function(ss, Ms, qs, Ps, as) {
+         const ks = mp(this.mD, this.eye);
+         return function(ss, Cs, ts, ks, os) {
```

#### 1261. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L8281-L8283` → after: `L8179-L8181`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R8179) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L8179-L8181)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/119.js#L8179-L8181) · [Before (L8281-L8283)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/119.js#L8281-L8283)

```diff
-             gs = null === bs || bs <= dz ? Ys : bs;
-           for (let vs = 0; vs < 3; vs++) as[vs] = Ms[vs] + qs[vs] * gs
-         }(Ps, qs, this.copyRay(), this.ZX.pickCursorTarget, this.tapPoint), this.hasTapPoint = !0, this.faceTap(Ps), !0
+             Os = null === Ps || Ps <= Tp ? Es : Ps;
+           for (let zs = 0; zs < 3; zs++) os[zs] = Cs[zs] + ts[zs] * Os
+         }(ks, ts, this.copyRay(), this.OD.pickCursorTarget, this.tapPoint), this.hasTapPoint = !0, this.faceTap(ks), !0
```

#### 1262. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L8287` → after: `L8185`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R8185) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L8185)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/119.js#L8185) · [Before (L8287)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/119.js#L8287)

```diff
-           Wd: qs
+           mD: ts
```

#### 1263. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L8294` → after: `L8192`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R8192) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L8192)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/119.js#L8192) · [Before (L8294)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/119.js#L8294)

```diff
-           as = Nz(qs, this.eye),
+           os = mp(ts, this.eye),
```

#### 1264. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L8298` → after: `L8196`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R8196) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L8196)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/119.js#L8196) · [Before (L8298)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/119.js#L8298)

```diff
-         !(this.msSincePick >= yz) && Cz(as, Ys.eye) && Cz(ss, Ys.camera) && Cz(Ps, Ys.ray) || (! function(ss, Ms, qs, Ps, as) {
+         !(this.msSincePick >= Yp) && dp(os, Es.eye) && dp(ss, Es.camera) && dp(ks, Es.ray) || (! function(ss, Cs, ts, ks, os) {
```

#### 1265. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L8301-L8306` → after: `L8199-L8204`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R8199) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L8199-L8204)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/119.js#L8199-L8204) · [Before (L8301-L8306)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/119.js#L8301-L8306)

```diff
-           if (null === bs || bs <= dz) return (0, Xz.i)(qs, as);
-           for (let vs = 0; vs < 3; vs++) as[vs] = Ms[vs] + qs[vs] * bs - ss[vs];
-           const gs = Math.hypot(as[0], as[1], as[2]);
-           if (gs < Bz) return (0, Xz.i)(qs, as);
-           for (let vs = 0; vs < 3; vs++) as[vs] /= gs
-         }(as, ss, Ps, this.ZX.pickCursorTarget, this.cursorAim), (0, Xz.i)(as, Ys.eye), (0, Xz.i)(ss, Ys.camera), (0, Xz.i)(Ps, Ys.ray), this.msSincePick = 0), hz(qs, this.cursorAim, AF.c.getPlayerFacingHeading(qs), AF.c.getPlayerFacingPitch(qs))
+           if (null === Ps || Ps <= Tp) return (0, Hp.j)(ts, os);
+           for (let zs = 0; zs < 3; zs++) os[zs] = Cs[zs] + ts[zs] * Ps - ss[zs];
+           const Os = Math.hypot(os[0], os[1], os[2]);
+           if (Os < wp) return (0, Hp.j)(ts, os);
+           for (let zs = 0; zs < 3; zs++) os[zs] /= Os
+         }(os, ss, ks, this.OD.pickCursorTarget, this.cursorAim), (0, Hp.j)(os, Es.eye), (0, Hp.j)(ss, Es.camera), (0, Hp.j)(ks, Es.ray), this.msSincePick = 0), Np(ts, this.cursorAim, Zh.e.getPlayerFacingHeading(ts), Zh.e.getPlayerFacingPitch(ts))
```

#### 1266. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L8310` → after: `L8208`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R8208) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L8208)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/119.js#L8208) · [Before (L8310)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/119.js#L8310)

```diff
-           Wd: Ms
+           mD: Cs
```

#### 1267. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L8314` → after: `L8212`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R8212) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L8212)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/119.js#L8212) · [Before (L8314)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/119.js#L8314)

```diff
-             as = Ms[1] - ss[1],
+             os = Cs[1] - ss[1],
```

#### 1268. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L8316-L8318` → after: `L8214-L8216`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R8214) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L8214-L8216)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/119.js#L8214-L8216) · [Before (L8316-L8318)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/119.js#L8316-L8318)

```diff
-             bs = Math.hypot(Ps, as, Ys);
-           return !(bs < Bz) && (qs[0] = Ps / bs, qs[1] = as / bs, qs[2] = Ys / bs, !0)
-         })(ss, this.tapPoint, this.tapAim) && hz(Ms, this.tapAim, AF.c.getPlayerFacingHeading(Ms), AF.c.getPlayerFacingPitch(Ms))
+             Ps = Math.hypot(ks, os, Es);
+           return !(Ps < wp) && (ts[0] = ks / Ps, ts[1] = os / Ps, ts[2] = Es / Ps, !0)
+         })(ss, this.tapPoint, this.tapAim) && Np(Cs, this.tapAim, Zh.e.getPlayerFacingHeading(Cs), Zh.e.getPlayerFacingPitch(Cs))
```

#### 1269. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L8322` → after: `L8220`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R8220) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L8220)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/119.js#L8220) · [Before (L8322)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/119.js#L8322)

```diff
-           Wd: ss
+           mD: ss
```

#### 1270. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L8326` → after: `L8224`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R8224) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L8224)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/119.js#L8224) · [Before (L8326)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/119.js#L8326)

```diff
-         return function(ss, Ms, qs, Ps, as, Ys, bs, gs) {
+         return function(ss, Cs, ts, ks, os, Es, Ps, Os) {
```

#### 1271. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L8328` → after: `L8226`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R8226) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L8226)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/119.js#L8226) · [Before (L8328)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/119.js#L8328)

```diff
-             Fs = Ys * vs * as,
+             hs = Es * zs * os,
```

#### 1272. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L8343` → after: `L8241`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R8241) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L8241)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/119.js#L8241) · [Before (L8343)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/119.js#L8343)

```diff
-         }(Ms.heading + Ms.DJ[1], Ms.pitch + Ms.DJ[0], Ms.PX + Ms.DJ[2], ss.OX.EMs().fov, this.ZX.getAspectRatio(), qs, Ps, this.ray)
+         }(Cs.heading + Cs.KT[1], Cs.pitch + Cs.KT[0], Cs.yx + Cs.KT[2], ss.CD.BCs().fov, this.OD.getAspectRatio(), ts, ks, this.ray)
```

#### 1273. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L8357` → after: `L8255`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R8255) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L8255)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/119.js#L8255) · [Before (L8357)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/119.js#L8357)

```diff
-       ez.heading = qs, ez.pitch = Ps, (0, LF.o)(Ms, ez), AF.c.setPlayerFacing(ss, ez.heading, ez.pitch)
+       ep.heading = ts, ep.pitch = ks, (0, Wh.l)(Cs, ep), Zh.e.setPlayerFacing(ss, ep.heading, ep.pitch)
```

#### 1274. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L8361` → after: `L8259`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R8259) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L8259)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/119.js#L8259) · [Before (L8361)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/119.js#L8361)

```diff
-       return ts().copy(Ms, ss.bloxd.getLifeformEyePos(ss.iN, !1))
+       return ws().copy(Cs, ss.bloxd.getLifeformEyePos(ss.RY, !1))
```

#### 1275. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L8363` → after: `L8261`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R8261) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L8261)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/119.js#L8261) · [Before (L8363)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/119.js#L8363)

```diff
-     var uz = qs(42339);
+     var jp = ts(42405);
```

#### 1276. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L8375-L8377` → after: `L8273-L8275`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R8273) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L8273-L8275)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/119.js#L8273-L8275) · [Before (L8375-L8377)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/119.js#L8375-L8377)

```diff
-       readLook(ss, Ms, qs, Ps, as) {
-         if (Ps) return this.pointedAt.heading = ss, this.pointedAt.pitch = Ms, this.heading = (0, Ez.c)(this.heading, 0, 0, this.pointedAt, qs, as), as;
-         if (!this.hasWritten) return as.Sy = 0, as.Iy = 0, as.pointedAt = void 0, as;
+       readLook(ss, Cs, ts, ks, os) {
+         if (ks) return this.pointedAt.heading = ss, this.pointedAt.pitch = Cs, this.heading = (0, Bp.c)(this.heading, 0, 0, this.pointedAt, ts, os), os;
+         if (!this.hasWritten) return os.gJ = 0, os.WJ = 0, os.pointedAt = void 0, os;
```

#### 1277. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L8379` → after: `L8277`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R8277) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L8277)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/119.js#L8277) · [Before (L8379)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/119.js#L8379)

```diff
-         return this.heading = (0, Ez.c)(this.heading, Ys, Ms - this.writtenPitch, void 0, qs, as), as
+         return this.heading = (0, Bp.c)(this.heading, Es, Cs - this.writtenPitch, void 0, ts, os), os
```

#### 1278. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L8387` → after: `L8285`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R8285) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L8285)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/119.js#L8285) · [Before (L8387)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/119.js#L8387)

```diff
-     function jz(ss, Ms, qs, Ps, as, Ys) {
+     function kx(ss, Cs, ts, ks, os, Es) {
```

#### 1279. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L8392` → after: `L8290`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R8290) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L8290)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/119.js#L8290) · [Before (L8392)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/119.js#L8392)

```diff
-           let as = 0,
+           let os = 0,
```

#### 1280. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L8396` → after: `L8294`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R8294) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L8294)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/119.js#L8294) · [Before (L8396)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/119.js#L8396)

```diff
-             as += Ps * qs[gs], Ys += Ps * Ps
+             os += ks * ts[Os], Es += ks * ks
```

#### 1281. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L8398-L8399` → after: `L8296-L8297`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R8296) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L8296-L8297)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/119.js#L8296-L8297) · [Before (L8398-L8399)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/119.js#L8398-L8399)

```diff
-           const bs = as * as - Ys + Ps * Ps;
-           return bs > 0 ? Math.max(0, Math.sqrt(bs) - as) : 0
+           const Ps = os * os - Es + ks * ks;
+           return Ps > 0 ? Math.max(0, Math.sqrt(Ps) - os) : 0
```

#### 1282. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L8401-L8402` → after: `L8299-L8300`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R8299) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L8299-L8300)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/119.js#L8299-L8300) · [Before (L8401-L8402)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/119.js#L8401-L8402)

```diff
-         Fs = as(gs, qs, vs),
-         zs = null !== Fs && Fs > dz ? Fs : Math.max(dz, vs);
+         hs = os(Os, ts, zs),
+         ps = null !== hs && hs > Tp ? hs : Math.max(Tp, zs);
```

#### 1283. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L8411-L8412` → after: `L8309-L8310`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R8309) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L8309-L8310)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/119.js#L8309-L8310) · [Before (L8411-L8412)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/119.js#L8411-L8412)

```diff
-         as = Math.max(-Ps, Math.min(Ps, (0, LF.C)(ss, Ms)));
-       return (0, LF.z)(ss + as)
+         os = Math.max(-ks, Math.min(ks, (0, Wh.C)(ss, Cs)));
+       return (0, Wh.A)(ss + os)
```

#### 1284. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L8415-L8420` → after: `L8313-L8318`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R8313) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L8313-L8318)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/119.js#L8313-L8318) · [Before (L8415-L8420)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/119.js#L8415-L8420)

```diff
-       constructor(ss, Ms, qs, Ps, as, Ys) {
-         this.Wd = ss, this.cameraController = Ms, this.freeCameraController = qs, this.cursor = Ps, this.ZX = void 0, this.director = void 0, this.view = new wz, this.look = {
-           Sy: 0,
-           Iy: 0
-         }, this.cursorAim = void 0, this.screen = void 0, this.facing = "movement", this.mouseTurns = "view", this.detached = !1, this.eye = [0, 0, 0], this.Yas = [0, 0, 0], this.vas = [0, 0, 0], this.rayDirection = [0, 0, 0], this.hiddenWatched = null, this.cameraPosition = [0,  … [truncated]
-         const bs = iv.d.subscribe("gameCamera", (ss => {
+       constructor(ss, Cs, ts, ks, os, Es) {
+         this.mD = ss, this.cameraController = Cs, this.freeCameraController = ts, this.cursor = ks, this.OD = void 0, this.director = void 0, this.view = new Cx, this.look = {
+           gJ: 0,
+           WJ: 0
+         }, this.cursorAim = void 0, this.screen = void 0, this.facing = "movement", this.mouseTurns = "view", this.detached = !1, this.eye = [0, 0, 0], this.aos = [0, 0, 0], this.Fos = [0, 0, 0], this.rayDirection = [0, 0, 0], this.hiddenWatched = null, this.cameraPosition = [0,  … [truncated]
+         const Ps = Sz.e.subscribe("gameCamera", (ss => {
```

#### 1285. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L8436` → after: `L8334`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R8334) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L8334)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/119.js#L8334) · [Before (L8436)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/119.js#L8436)

```diff
-           "undefined" !== typeof document && "hidden" === document.visibilityState && performance.now() - this.lastFrameMs > 1e3 && ss.ZX.cYs([])
+           "undefined" !== typeof document && "hidden" === document.visibilityState && performance.now() - this.lastFrameMs > 1e3 && ss.OD.QEs([])
```

#### 1286. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L8438-L8439` → after: `L8336-L8337`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R8336) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L8336-L8337)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/119.js#L8336-L8337) · [Before (L8438-L8439)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/119.js#L8438-L8439)

```diff
-         ss.on("iX", zs), Ps.listenForTaps(((Ms, qs) => {
-           this.aimAtClientPoint(Ms, qs), ss.hPs()
+         ss.on("kD", ps), ks.listenForTaps(((Cs, ts) => {
+           this.aimAtClientPoint(Cs, ts), ss.Dos()
```

#### 1287. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L8441` → after: `L8339`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R8339) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L8339)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/119.js#L8339) · [Before (L8441)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/119.js#L8441)

```diff
-         const Xs = is.l.subscribe("localPlayerTeleported", (ss => {
+         const xs = Ts.j.subscribe("localPlayerTeleported", (ss => {
```

#### 1288. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L8448` → after: `L8346`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R8346) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L8346)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/119.js#L8346) · [Before (L8448)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/119.js#L8448)

```diff
-           bs(), Ps.listenForTaps(null), is.l.unsubscribe(Xs), ss.off("beforeRender", gs), ss.off("afterRender", vs), ss.off("beforePhysicsTick", Fs), ss.off("iX", zs), this.release({
+           Ps(), ks.listenForTaps(null), Ts.j.unsubscribe(xs), ss.off("beforeRender", Os), ss.off("afterRender", zs), ss.off("beforePhysicsTick", hs), ss.off("kD", ps), this.release({
```

#### 1289. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L8450` → after: `L8348`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R8348) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L8348)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/119.js#L8348) · [Before (L8450)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/119.js#L8450)

```diff
-           }), this.screen.clear(), ss.ZX.cYs([]), this.hideWatched(null)
+           }), this.screen.clear(), ss.OD.QEs([]), this.hideWatched(null)
```

#### 1290. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L8460` → after: `L8358`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R8358) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L8358)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/119.js#L8358) · [Before (L8460)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/119.js#L8460)

```diff
-         const Ms = (0, Ez.d)(ss);
+         const Cs = (0, Bp.g)(ss);
```

#### 1291. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L8474` → after: `L8372`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R8372) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L8372)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/119.js#L8372) · [Before (L8474)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/119.js#L8474)

```diff
-         if (this.lastFrameMs = performance.now(), null !== (Ms = this.Wd.bloxd.client) && void 0 !== Ms && Ms.isReplayMode()) return this.Wd.ZX.cYs([]), this.hideWatched(null), this.yieldToReplay(), void this.screen.clear();
+         if (this.lastFrameMs = performance.now(), null !== (Cs = this.mD.bloxd.client) && void 0 !== Cs && Cs.isReplayMode()) return this.mD.OD.QEs([]), this.hideWatched(null), this.yieldToReplay(), void this.screen.clear();
```

#### 1292. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L8477-L8482` → after: `L8375-L8380`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R8375) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L8375-L8380)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/119.js#L8375-L8380) · [Before (L8477-L8482)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/119.js#L8477-L8482)

```diff
-         } = this.Wd;
-         this.detached || this.view.followBody(AF.c.getPlayerFacingHeading(this.Wd));
-         const Ps = AF.c.takeLookPointed(this.Wd);
-         null !== qs.mss || null !== qs.jss || null === this.mouseTurns && !Ps ? (this.look.Sy = 0, this.look.Iy = 0, this.look.pointedAt = void 0) : this.view.readLook(qs.heading, qs.pitch, "look" === this.mouseTurns, Ps, this.look);
-         const as = this.director.update(ss, this.look);
-         if (this.Wd.ZX.cYs(this.director.getLoadingPositions()), this.syncShownSettings(), this.screen.show(this.director.getScreenFade(), this.director.getSettings()), !as) return this.hideWatched(null), void this.release();
+         } = this.mD;
+         this.detached || this.view.followBody(Zh.e.getPlayerFacingHeading(this.mD));
+         const ks = Zh.e.takeLookPointed(this.mD);
+         null !== ts.ECs || null !== ts.oCs || null === this.mouseTurns && !ks ? (this.look.gJ = 0, this.look.WJ = 0, this.look.pointedAt = void 0) : this.view.readLook(ts.heading, ts.pitch, "look" === this.mouseTurns, ks, this.look);
+         const os = this.director.update(ss, this.look);
+         if (this.mD.OD.QEs(this.director.getLoadingPositions()), this.syncShownSettings(), this.screen.show(this.director.getScreenFade(), this.director.getSettings()), !os) return this.hideWatched(null), void this.release();
```

#### 1293. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L8484` → after: `L8382`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R8382) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L8382)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/119.js#L8382) · [Before (L8484)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/119.js#L8484)

```diff
-         this.hideWatched(as.position);
+         this.hideWatched(os.position);
```

#### 1294. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L8486` → after: `L8384`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R8384) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L8384)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/119.js#L8384) · [Before (L8486)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/119.js#L8486)

```diff
-         "movement" !== this.facing || Ys || this.turnBodyTowardsMovement(ss), this.cursorAim.iX(ss), this.applyPose(as)
+         "movement" !== this.facing || Es || this.turnBodyTowardsMovement(ss), this.cursorAim.kD(ss), this.applyPose(os)
```

#### 1295. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L8492` → after: `L8390`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R8390) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L8390)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/119.js#L8390) · [Before (L8492)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/119.js#L8492)

```diff
-         return !AF.c.isCameraDetachedFromPlayer(this.Wd) && (this.setControlsLocked(!0), AF.c.detachCamera(this.Wd, {
+         return !Zh.e.isCameraDetachedFromPlayer(this.mD) && (this.setControlsLocked(!0), Zh.e.detachCamera(this.mD, {
```

#### 1296. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L8494` → after: `L8392`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R8392) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L8392)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/119.js#L8392) · [Before (L8494)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/119.js#L8494)

```diff
-         }) ? (this.detached = !0, this.Wd.Ji = this.Wd.bloxd.getBlockReach(this.Wd.iN), this.publishView(), !0) : (this.setControlsLocked(!1), !1))
+         }) ? (this.detached = !0, this.mD.iM = this.mD.bloxd.getBlockReach(this.mD.RY), this.publishView(), !0) : (this.setControlsLocked(!1), !1))
```

#### 1297. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L8500` → after: `L8398`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R8398) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L8398)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/119.js#L8398) · [Before (L8500)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/119.js#L8500)

```diff
-           Wd: qs
+           mD: ts
```

#### 1298. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L8503-L8504` → after: `L8401-L8402`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R8401) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L8401-L8402)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/119.js#L8401-L8402) · [Before (L8503-L8504)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/119.js#L8503-L8504)

```diff
-         } = qs, as = AF.c.getPlayerFacingHeading(qs), Ys = AF.c.getPlayerFacingPitch(qs), bs = null !== (Ms = Tz(qs, as, Ys, this.reattachedPosition)) && void 0 !== Ms ? Ms : AF.c.getSavedZoomDistance(qs);
-         this.giveUpView(), AF.c.reattachCamera(qs), Ps.xss = bs, Ps.heading = as, Ps.pitch = Ys, Ps.GMs(), (0, Wv.r)(qs), this.setControlsLocked(!1, ss)
+         } = ts, os = Zh.e.getPlayerFacingHeading(ts), Es = Zh.e.getPlayerFacingPitch(ts), Ps = null !== (Cs = rp(ts, os, Es, this.reattachedPosition)) && void 0 !== Cs ? Cs : Zh.e.getSavedZoomDistance(ts);
+         this.giveUpView(), Zh.e.reattachCamera(ts), ks.Yss = Ps, ks.heading = os, ks.pitch = Es, ks.lCs(), (0, az.r)(ts), this.setControlsLocked(!1, ss)
```

#### 1299. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L8507` → after: `L8405`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R8405) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L8405)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/119.js#L8405) · [Before (L8507)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/119.js#L8507)

```diff
-         var Ms, qs, Ps, as;
+         var Cs, ts, ks, os;
```

#### 1300. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L8509` → after: `L8407`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R8407) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L8407)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/119.js#L8407) · [Before (L8509)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/119.js#L8509)

```diff
-           bs = "follow" === Ys.mode && "eye" === Ys.anchor && null !== (Ms = Ys.target) && void 0 !== Ms ? Ms : null;
+           Ps = "follow" === Es.mode && "eye" === Es.anchor && null !== (Cs = Es.target) && void 0 !== Cs ? Cs : null;
```

#### 1301. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L8512` → after: `L8410`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R8410) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L8410)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/119.js#L8410) · [Before (L8512)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/119.js#L8512)

```diff
-           for (const zs of [bs, null !== (vs = null === (Fs = this.hiddenWatched) || void 0 === Fs ? void 0 : Fs.eId) && void 0 !== vs ? vs : null]) {
+           for (const ps of [Ps, null !== (zs = null === (hs = this.hiddenWatched) || void 0 === hs ? void 0 : hs.eId) && void 0 !== zs ? zs : null]) {
```

#### 1302. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L8514` → after: `L8412`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R8412) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L8412)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/119.js#L8412) · [Before (L8514)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/119.js#L8514)

```diff
-             const Ms = null === zs ? null : this.ZX.getPlayerHolding(zs, ss);
+             const Cs = null === ps ? null : this.OD.getPlayerHolding(ps, ss);
```

#### 1303. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L8523` → after: `L8421`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R8421) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L8421)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/119.js#L8421) · [Before (L8523)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/119.js#L8523)

```diff
-         null !== this.hiddenWatched && this.hiddenWatched.noaId !== (null === (qs = gs) || void 0 === qs ? void 0 : qs.noaId) && (0, cz.setCameraForceHidden)(this.Wd, this.hiddenWatched.noaId, !1), this.hiddenWatched = gs, this.ZX.cameraHiddenPlayer = null !== (Ps = null === (as  … [truncated]
+         null !== this.hiddenWatched && this.hiddenWatched.noaId !== (null === (ts = Os) || void 0 === ts ? void 0 : ts.noaId) && (0, bp.setCameraForceHidden)(this.mD, this.hiddenWatched.noaId, !1), this.hiddenWatched = Os, this.OD.cameraHiddenPlayer = null !== (ks = null === (os  … [truncated]
```

#### 1304. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L8526` → after: `L8424`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R8424) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L8424)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/119.js#L8424) · [Before (L8526)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/119.js#L8526)

```diff
-         this.detached && (this.giveUpView(), AF.c.setFacingMode(this.Wd, "frozen"), this.setControlsLocked(!1, {
+         this.detached && (this.giveUpView(), Zh.e.setFacingMode(this.mD, "frozen"), this.setControlsLocked(!1, {
```

#### 1305. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L8531` → after: `L8429`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R8429) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L8429)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/119.js#L8429) · [Before (L8531)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/119.js#L8531)

```diff
-         this.detached = !1, this.Wd.Yas = null, this.Wd.vas = null, this.publishView()
+         this.detached = !1, this.mD.aos = null, this.mD.Fos = null, this.publishView()
```

#### 1306. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L8535` → after: `L8433`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R8433) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L8433)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/119.js#L8433) · [Before (L8535)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/119.js#L8535)

```diff
-         this.cursor.setActive("cursor" === ss), "cursor" !== ss && this.cursorAim.forgetTap(), Nb.d.get("scriptedCameraFacing") !== ss && Nb.d.set({
+         this.cursor.setActive("cursor" === ss), "cursor" !== ss && this.cursorAim.forgetTap(), NP.c.get("scriptedCameraFacing") !== ss && NP.c.set({
```

#### 1307. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L8542-L8545` → after: `L8440-L8443`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R8440) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L8440-L8443)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/119.js#L8440-L8443) · [Before (L8542-L8545)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/119.js#L8542-L8545)

```diff
-           Wd: qs
-         } = this, Ps = qs.pE.Vas(qs.iN);
-         let as = AF.c.getPlayerFacingHeading(qs);
-         const Ys = null !== (Ms = Ps.ridingVehicleEId) && void 0 !== Ms ? Ms : null;
+           mD: ts
+         } = this, ks = ts.jF.qEs(ts.RY);
+         let os = Zh.e.getPlayerFacingHeading(ts);
+         const Es = null !== (Cs = ks.ridingVehicleEId) && void 0 !== Cs ? Cs : null;
```

#### 1308. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L8547-L8548` → after: `L8445-L8446`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R8445) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L8445-L8446)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/119.js#L8445-L8446) · [Before (L8547-L8548)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/119.js#L8547-L8548)

```diff
-             if (!(0, Sz.d)(ss, Ms)) return !0;
-             const qs = ss.bloxd.getResolvedPhysicsSettings(ss.iN, ss.pE.Zas(ss.iN).physicsState);
+             if (!(0, cp.c)(ss, Cs)) return !0;
+             const ts = ss.bloxd.getResolvedPhysicsSettings(ss.RY, ss.jF.Qos(ss.RY).physicsState);
```

#### 1309. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L8553-L8554` → after: `L8451-L8452`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R8451) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L8451-L8452)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/119.js#L8451-L8452) · [Before (L8553-L8554)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/119.js#L8553-L8554)

```diff
-           void 0 !== Ms && (as = mz(as, Ms, ss))
-         } else Ps.speed > 0 && (as = mz(as, Ps.heading, ss));
+           void 0 !== Cs && (os = ox(os, Cs, ss))
+         } else ks.speed > 0 && (os = ox(os, ks.heading, ss));
```

#### 1310. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L8556` → after: `L8454`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R8454) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L8454)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/119.js#L8454) · [Before (L8556)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/119.js#L8556)

```diff
-         AF.c.setPlayerFacing(qs, as, (gs = AF.c.getPlayerFacingPitch(qs), vs = ss, gs * Math.max(0, 1 - vs / 1e3 * 8)))
+         Zh.e.setPlayerFacing(ts, os, (Os = Zh.e.getPlayerFacingPitch(ts), zs = ss, Os * Math.max(0, 1 - zs / 1e3 * 8)))
```

#### 1311. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L8560` → after: `L8458`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R8458) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L8458)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/119.js#L8458) · [Before (L8560)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/119.js#L8560)

```diff
-           Wd: Ms
+           mD: Cs
```

#### 1312. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L8564` → after: `L8462`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R8462) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L8462)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/119.js#L8462) · [Before (L8564)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/119.js#L8564)

```diff
-         Ms.pE.setPosition(qs.Kss, ss.position), qs.heading = (0, LF.z)(ss.heading), qs.pitch = (0, LF.i)(ss.pitch), qs.GMs(), (0, Wv.r)(Ms), Ms.OX.EMs().fov = (0, Qz.j)(ss.fov), this.view.noteWritten(qs.heading, qs.pitch), (0, Xz.i)(ss.position, this.cameraPosition), "camera" === … [truncated]
+         Cs.jF.setPosition(ts.Zss, ss.position), ts.heading = (0, Wh.A)(ss.heading), ts.pitch = (0, Wh.h)(ss.pitch), ts.lCs(), (0, az.r)(Cs), Cs.CD.BCs().fov = (0, ap.k)(ss.fov), this.view.noteWritten(ts.heading, ts.pitch), (0, Hp.j)(ss.position, this.cameraPosition), "camera" === … [truncated]
```

#### 1313. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L8568` → after: `L8466`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R8466) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L8466)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/119.js#L8466) · [Before (L8568)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/119.js#L8568)

```diff
-           Wd: Ms
+           mD: Cs
```

#### 1314. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L8572` → after: `L8470`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R8470) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L8470)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/119.js#L8470) · [Before (L8572)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/119.js#L8572)

```diff
-         jz(Nz(Ms, this.eye), ss, (0, LF.g)(qs.heading, qs.pitch, this.rayDirection), Ms.Ji, this.ZX.pickTargetedBlock, this.aim), hz(Ms, this.aim, qs.heading, qs.pitch)
+         kx(mp(Cs, this.eye), ss, (0, Wh.f)(ts.heading, ts.pitch, this.rayDirection), Cs.iM, this.OD.pickTargetedBlock, this.aim), Np(Cs, this.aim, ts.heading, ts.pitch)
```

#### 1315. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L8576` → after: `L8474`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R8474) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L8474)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/119.js#L8474) · [Before (L8576)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/119.js#L8576)

```diff
-           Wd: ss
+           mD: ss
```

#### 1316. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L8578` → after: `L8476`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R8476) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L8476)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/119.js#L8476) · [Before (L8578)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/119.js#L8578)

```diff
-         ss.Yas = ss.Tas(Nz(ss, this.eye), null, this.Yas), ss.vas = AF.c.copyPlayerFacingDirection(ss, this.vas)
+         ss.aos = ss.EEs(mp(ss, this.eye), null, this.aos), ss.Fos = Zh.e.copyPlayerFacingDirection(ss, this.Fos)
```

#### 1317. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L8581` → after: `L8479`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R8479) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L8479)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/119.js#L8479) · [Before (L8581)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/119.js#L8581)

```diff
-     var MX = qs(36179);
+     var Px = ts(36253);
```

#### 1318. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L8588` → after: `L8486`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R8486) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L8486)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/119.js#L8486) · [Before (L8588)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/119.js#L8588)

```diff
-       return null !== (qs = null !== (Ps = ss.inclination) && void 0 !== Ps ? Ps : null === Ms || void 0 === Ms ? void 0 : Ms.inclination) && void 0 !== qs ? qs : -.2
+       return null !== (ts = null !== (ks = ss.inclination) && void 0 !== ks ? ks : null === Cs || void 0 === Cs ? void 0 : Cs.inclination) && void 0 !== ts ? ts : -.2
```

#### 1319. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L8594` → after: `L8492`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R8492) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L8492)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/119.js#L8492) · [Before (L8594)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/119.js#L8594)

```diff
-         return null !== (qs = null !== (Ps = ss.useSunPosition) && void 0 !== Ps ? Ps : null === Ms || void 0 === Ms ? void 0 : Ms.useSunPosition) && void 0 !== qs ? qs : PX
+         return null !== (ts = null !== (ks = ss.useSunPosition) && void 0 !== ks ? ks : null === Cs || void 0 === Cs ? void 0 : Cs.useSunPosition) && void 0 !== ts ? ts : zx
```

#### 1320. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L8597` → after: `L8495`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R8495) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L8495)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/119.js#L8495) · [Before (L8597)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/119.js#L8597)

```diff
-         const [Ps, as, Ys] = function(ss, Ms) {
+         const [ks, os, Es] = function(ss, Cs) {
```

#### 1321. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L8599-L8600` → after: `L8497-L8498`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R8497) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L8497-L8498)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/119.js#L8497-L8498) · [Before (L8599-L8600)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/119.js#L8599-L8600)

```diff
-           return null !== (qs = null !== (Ps = ss.sunPosition) && void 0 !== Ps ? Ps : null === Ms || void 0 === Ms ? void 0 : Ms.sunPosition) && void 0 !== qs ? qs : aX
-         }(ss, Ms), bs = new rs.uB(Ps, as, Ys);
+           return null !== (ts = null !== (ks = ss.sunPosition) && void 0 !== ks ? ks : null === Cs || void 0 === Cs ? void 0 : Cs.sunPosition) && void 0 !== ts ? ts : hx
+         }(ss, Cs), Ps = new Ns.pH(ks, os, Es);
```

#### 1322. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L8613` → after: `L8511`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R8511) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L8511)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/119.js#L8511) · [Before (L8613)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/119.js#L8613)

```diff
-       const as = null !== qs && void 0 !== qs ? qs : YX(ss, Ms),
+       const os = null !== ts && void 0 !== ts ? ts : px(ss, Cs),
```

#### 1323. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L8616` → after: `L8514`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R8514) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L8514)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/119.js#L8514) · [Before (L8616)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/119.js#L8616)

```diff
-           return null !== (qs = null !== (Ps = ss.azimuth) && void 0 !== Ps ? Ps : null === Ms || void 0 === Ms ? void 0 : Ms.azimuth) && void 0 !== qs ? qs : .55
+           return null !== (ts = null !== (ks = ss.azimuth) && void 0 !== ks ? ks : null === Cs || void 0 === Cs ? void 0 : Cs.azimuth) && void 0 !== ts ? ts : .55
```

#### 1324. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L8620` → after: `L8518`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R8518) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L8518)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/119.js#L8518) · [Before (L8620)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/119.js#L8620)

```diff
-           return null !== (qs = null !== (Ps = ss.up) && void 0 !== Ps ? Ps : null === Ms || void 0 === Ms ? void 0 : Ms.up) && void 0 !== qs ? qs : qX
+           return null !== (ts = null !== (ks = ss.up) && void 0 !== ks ? ks : null === Cs || void 0 === Cs ? void 0 : Cs.up) && void 0 !== ts ? ts : Ox
```

#### 1325. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L8622` → after: `L8520`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R8520) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L8520)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/119.js#L8520) · [Before (L8622)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/119.js#L8622)

```diff
-         gs = Math.PI * (as - .5),
+         Os = Math.PI * (os - .5),
```

#### 1326. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L8624-L8625` → after: `L8522-L8523`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R8522) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L8522-L8523)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/119.js#L8522-L8523) · [Before (L8624-L8625)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/119.js#L8624-L8625)

```diff
-         Fs = new rs.uB(Math.cos(vs) * Math.cos(gs), Math.sin(-gs), Math.sin(vs) * Math.cos(gs)),
-         zs = new rs.uB(bs[0], bs[1], bs[2]),
+         hs = new Ns.pH(Math.cos(zs) * Math.cos(Os), Math.sin(-Os), Math.sin(zs) * Math.cos(Os)),
+         ps = new Ns.pH(Ps[0], Ps[1], Ps[2]),
```

#### 1327. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L8627-L8628` → after: `L8525-L8526`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R8525) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L8525-L8526)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/119.js#L8525-L8526) · [Before (L8627-L8628)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/119.js#L8627-L8628)

```diff
-       rs.Quaternion.FromUnitVectorsToRef(rs.uB.UpReadOnly, zs, Xs);
-       const ds = new rs.uB;
+       Ns.Quaternion.FromUnitVectorsToRef(Ns.pH.UpReadOnly, ps, xs);
+       const Ds = new Ns.pH;
```

#### 1328. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L8654-L8657` → after: `L8552-L8555`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R8552) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L8552-L8555)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/119.js#L8552-L8555) · [Before (L8654-L8657)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/119.js#L8654-L8657)

```diff
-         this.Wd = ss, this.starsMesh = null, this.starsMat = null, this.sunMesh = null, this.sunMat = null, this.moonMesh = null, this.moonMat = null, this.sunOpacity = null, this.moonOpacity = null, this.earthSkyBox = null;
-         const Ms = this.Wd.eZ.skyBox;
-         "object" === typeof Ms && "earth" === Ms.type && (this.earthSkyBox = Ms), this.sunOpacity = this.Wd.eZ.dayNightSunOpacity, this.moonOpacity = this.Wd.eZ.dayNightMoonOpacity;
-         const qs = iv.d.subscribe("dayNightSunOpacity", (ss => {
+         this.mD = ss, this.starsMesh = null, this.starsMat = null, this.sunMesh = null, this.sunMat = null, this.moonMesh = null, this.moonMat = null, this.sunOpacity = null, this.moonOpacity = null, this.earthSkyBox = null;
+         const Cs = this.mD.mV.skyBox;
+         "object" === typeof Cs && "earth" === Cs.type && (this.earthSkyBox = Cs), this.sunOpacity = this.mD.mV.dayNightSunOpacity, this.moonOpacity = this.mD.mV.dayNightMoonOpacity;
+         const ts = Sz.e.subscribe("dayNightSunOpacity", (ss => {
```

#### 1329. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L8660` → after: `L8558`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R8558) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L8558)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/119.js#L8558) · [Before (L8660)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/119.js#L8660)

```diff
-           Ps = iv.d.subscribe("dayNightMoonOpacity", (ss => {
+           ks = Sz.e.subscribe("dayNightMoonOpacity", (ss => {
```

#### 1330. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L8663` → after: `L8561`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R8561) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L8561)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/119.js#L8561) · [Before (L8663)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/119.js#L8663)

```diff
-           as = iv.d.subscribe("dayNightStarOpacity", (ss => {
+           os = Sz.e.subscribe("dayNightStarOpacity", (ss => {
```

#### 1331. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L8666` → after: `L8564`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R8564) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L8564)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/119.js#L8564) · [Before (L8666)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/119.js#L8666)

```diff
-           Ys = iv.d.subscribe("skyBox", (ss => {
+           Es = Sz.e.subscribe("skyBox", (ss => {
```

#### 1332. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L8670-L8671` → after: `L8568-L8569`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R8568) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L8568-L8569)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/119.js#L8568-L8569) · [Before (L8670-L8671)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/119.js#L8670-L8671)

```diff
-           qs(), Ps(), as(), Ys(), this.dispose()
-         })), this.syncSunAndMoon(), this.setStarOpacity(this.Wd.eZ.dayNightStarOpacity)
+           ts(), ks(), os(), Es(), this.dispose()
+         })), this.syncSunAndMoon(), this.setStarOpacity(this.mD.mV.dayNightStarOpacity)
```

#### 1333. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L8673` → after: `L8571`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R8571) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L8571)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/119.js#L8571) · [Before (L8673)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/119.js#L8673)

```diff
-       WYs() {
+       rEs() {
```

#### 1334. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L8697-L8701` → after: `L8595-L8599`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R8595) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L8595-L8599)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/119.js#L8595-L8599) · [Before (L8697-L8701)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/119.js#L8697-L8701)

```diff
-           qs = this.Wd.OX.pYs;
-         var Ps, as;
-         (qs[0] = null === ss ? 0 : Math.min(ss, 1), qs[1] = null === Ms ? 0 : Math.min(Ms, 1), null === ss) && (null === (Ps = this.sunMesh) || void 0 === Ps || Ps.WU(!1));
-         null === Ms && (null === (as = this.moonMesh) || void 0 === as || as.WU(!1));
-         null === ss && null === Ms || (this.ensureCreated(), this.applySizes(), this.positionSunAndMoon(), null !== ss && ((0, hs.c)(this.sunMat, {
+           ts = this.mD.CD.IEs;
+         var ks, os;
+         (ts[0] = null === ss ? 0 : Math.min(ss, 1), ts[1] = null === Cs ? 0 : Math.min(Cs, 1), null === ss) && (null === (ks = this.sunMesh) || void 0 === ks || ks.wG(!1));
+         null === Cs && (null === (os = this.moonMesh) || void 0 === os || os.wG(!1));
+         null === ss && null === Cs || (this.ensureCreated(), this.applySizes(), this.positionSunAndMoon(), null !== ss && ((0, Qs.e)(this.sunMat, {
```

#### 1335. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L8703` → after: `L8601`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R8601) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L8601)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/119.js#L8601) · [Before (L8703)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/119.js#L8703)

```diff
-         }), this.sunMesh.WU(!0)), null !== Ms && ((0, hs.c)(this.moonMat, {
+         }), this.sunMesh.wG(!0)), null !== Cs && ((0, Qs.e)(this.moonMat, {
```

#### 1336. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L8705` → after: `L8603`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R8603) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L8603)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/119.js#L8603) · [Before (L8705)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/119.js#L8705)

```diff
-         }), this.moonMesh.WU(!0)))
+         }), this.moonMesh.wG(!0)))
```

#### 1337. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L8709` → after: `L8607`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R8607) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L8607)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/119.js#L8607) · [Before (L8709)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/119.js#L8709)

```diff
-         (this.Wd.OX.pYs[2] = vX(ss) ? Math.min(ss, 1) : 0, vX(ss)) ? (this.ensureCreated(), (0, hs.c)(this.starsMat, {
+         (this.mD.CD.IEs[2] = qx(ss) ? Math.min(ss, 1) : 0, qx(ss)) ? (this.ensureCreated(), (0, Qs.e)(this.starsMat, {
```

#### 1338. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L8711` → after: `L8609`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R8609) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L8609)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/119.js#L8609) · [Before (L8711)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/119.js#L8711)

```diff
-         }), this.starsMesh.WU(!0)) : null === (Ms = this.starsMesh) || void 0 === Ms || Ms.WU(!1)
+         }), this.starsMesh.wG(!0)) : null === (Cs = this.starsMesh) || void 0 === Cs || Cs.wG(!1)
```

#### 1339. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L8716-L8718` → after: `L8614-L8616`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R8614) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L8614-L8616)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/119.js#L8614-L8616) · [Before (L8716-L8718)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/119.js#L8716-L8718)

```diff
-           OX: ss
-         } = this.Wd, {
-           mO: Ms
+           CD: ss
+         } = this.mD, {
+           fT: Cs
```

#### 1340. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L8720-L8721` → after: `L8618-L8619`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R8618) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L8618-L8619)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/119.js#L8618-L8619) · [Before (L8720-L8721)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/119.js#L8720-L8721)

```diff
-         this.starsMesh = (0, Gs.n)(ss, "dayNightStars", (0, Us.j)()), this.starsMat = function(ss) {
-           const Ms = MX.g.map((ss => MX.j + ss)),
+         this.starsMesh = (0, Xs.o)(ss, "dayNightStars", (0, Ss.l)()), this.starsMat = function(ss) {
+           const Cs = Px.f.map((ss => Px.h + ss)),
```

#### 1341. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L8723` → after: `L8621`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R8621) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L8621)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/119.js#L8621) · [Before (L8723)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/119.js#L8723)

```diff
-               rootUrl: MX.j,
+               rootUrl: Px.h,
```

#### 1342. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L8727` → after: `L8625`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R8625) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L8625)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/119.js#L8625) · [Before (L8727)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/119.js#L8727)

```diff
-               samplingMode: Zs.k.nearest
+               samplingMode: As.h.nearest
```

#### 1343. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L8729-L8730` → after: `L8627-L8628`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R8627) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L8627-L8628)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/119.js#L8627-L8628) · [Before (L8729-L8730)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/119.js#L8729-L8730)

```diff
-             Ps = (0, Zs.u)(ss, qs),
-             as = {
+             ks = (0, As.p)(ss, ts),
+             os = {
```

#### 1344. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L8734` → after: `L8632`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R8632) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L8632)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/119.js#L8632) · [Before (L8734)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/119.js#L8734)

```diff
-               transparencyMode: Ss.q.alphaBlend
+               transparencyMode: Vs.s.alphaBlend
```

#### 1345. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L8736` → after: `L8634`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R8634) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L8634)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/119.js#L8634) · [Before (L8736)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/119.js#L8736)

```diff
-           return (0, hs.b)({
+           return (0, Qs.c)({
```

#### 1346. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L8738-L8740` → after: `L8636-L8638`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R8636) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L8636-L8638)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/119.js#L8636-L8638) · [Before (L8738-L8740)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/119.js#L8738-L8740)

```diff
-             mO: ss,
-             sets: as,
-             features: Ss.R
+             fT: ss,
+             sets: os,
+             features: Vs.X
```

#### 1347. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L8744` → after: `L8642`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R8642) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L8642)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/119.js#L8642) · [Before (L8744)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/119.js#L8744)

```diff
-         this.sunMesh = (0, Gs.n)(ss, "dayNightSun", (0, Us.i)({
+         this.sunMesh = (0, Xs.o)(ss, "dayNightSun", (0, Ss.i)({
```

#### 1348. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L8747` → after: `L8645`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R8645) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L8645)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/119.js#L8645) · [Before (L8747)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/119.js#L8747)

```diff
-         })), this.sunMat = zX(Ms, "dayNightSun", MX.k), this.sunMesh.material = this.sunMat, this.sunMesh.billboardMode = qs, this.setupSkyMesh(this.sunMesh), this.moonMesh = (0, Gs.n)(ss, "dayNightMoon", (0, Us.i)({
+         })), this.sunMat = Hx(Cs, "dayNightSun", Px.i), this.sunMesh.material = this.sunMat, this.sunMesh.billboardMode = ts, this.setupSkyMesh(this.sunMesh), this.moonMesh = (0, Xs.o)(ss, "dayNightMoon", (0, Ss.i)({
```

#### 1349. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L8750` → after: `L8648`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R8648) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L8648)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/119.js#L8648) · [Before (L8750)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/119.js#L8750)

```diff
-         })), this.moonMat = zX(Ms, "dayNightMoon", MX.c), this.moonMesh.material = this.moonMat, this.moonMesh.billboardMode = qs, this.setupSkyMesh(this.moonMesh), this.applySizes(), this.starsMesh.WU(!1), this.sunMesh.WU(!1), this.moonMesh.WU(!1)
+         })), this.moonMat = Hx(Cs, "dayNightMoon", Px.b), this.moonMesh.material = this.moonMat, this.moonMesh.billboardMode = ts, this.setupSkyMesh(this.moonMesh), this.applySizes(), this.starsMesh.wG(!1), this.sunMesh.wG(!1), this.moonMesh.wG(!1)
```

#### 1350. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L8753` → after: `L8651`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R8651) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L8651)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/119.js#L8651) · [Before (L8753)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/119.js#L8753)

```diff
-         ss.infiniteDistance = !0, ss.renderingGroupId = -1, ss.MJ = !1, ss.NB = !0, ss.wB = !0, ss.applyFog = !1, this.Wd.OX.PJ(ss, !1, this.Wd.Cd, !1)
+         ss.infiniteDistance = !0, ss.renderingGroupId = -1, ss.TT = !1, ss.hH = !0, ss.DH = !0, ss.applyFog = !1, this.mD.CD.wT(ss, !1, this.mD.Hq, !1)
```

#### 1351. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L8759-L8761` → after: `L8657-L8659`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R8657) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L8657-L8659)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/119.js#L8657-L8659) · [Before (L8759-L8761)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/119.js#L8759-L8761)

```diff
-           OX: ss
-         } = this.Wd, Ms = .8 * ss.EMs().far, qs = function() {
-           const ss = Os.b.getSkyBox("default");
+           CD: ss
+         } = this.mD, Cs = .8 * ss.BCs().far, ts = function() {
+           const ss = Hs.d.getSkyBox("default");
```

#### 1352. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L8764-L8767` → after: `L8662-L8665`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R8662) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L8662-L8665)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/119.js#L8662-L8665) · [Before (L8764-L8767)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/119.js#L8764-L8767)

```diff
-         (0, Ks.m)(this.sunMesh, Ps.x * Ms, Ps.y * Ms, Ps.z * Ms);
-         const as = YX(this.earthSkyBox, qs) + 1,
-           Ys = bX(this.earthSkyBox, qs, as);
-         (0, Ks.m)(this.moonMesh, Ys.x * Ms, Ys.y * Ms, Ys.z * Ms)
+         (0, Fs.s)(this.sunMesh, ks.x * Cs, ks.y * Cs, ks.z * Cs);
+         const os = px(this.earthSkyBox, ts) + 1,
+           Es = xx(this.earthSkyBox, ts, os);
+         (0, Fs.s)(this.moonMesh, Es.x * Cs, Es.y * Cs, Es.z * Cs)
```

#### 1353. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L8772-L8773` → after: `L8670-L8671`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R8670) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L8670-L8671)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/119.js#L8670-L8671) · [Before (L8772-L8773)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/119.js#L8772-L8773)

```diff
-           OX: ss
-         } = this.Wd, {
+           CD: ss
+         } = this.mD, {
```

#### 1354. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L8775-L8776` → after: `L8673-L8674`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R8673) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L8673-L8674)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/119.js#L8673-L8674) · [Before (L8775-L8776)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/119.js#L8775-L8776)

```diff
-         } = ss.EMs(), qs = .95 * Ms;
-         this.starsMesh.oX.set(qs, qs, qs);
+         } = ss.BCs(), ts = .95 * Cs;
+         this.starsMesh.jx.set(ts, ts, ts);
```

#### 1355. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L8778-L8779` → after: `L8676-L8677`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R8676) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L8676-L8677)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/119.js#L8676-L8677) · [Before (L8778-L8779)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/119.js#L8778-L8779)

```diff
-           as = .12 * Ps;
-         this.sunMesh.oX.set(as, as, as);
+           os = .12 * ks;
+         this.sunMesh.jx.set(os, os, os);
```

#### 1356. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L8781` → after: `L8679`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R8679) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L8679)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/119.js#L8679) · [Before (L8781)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/119.js#L8781)

```diff
-         this.moonMesh.oX.set(Ys, Ys, Ys)
+         this.moonMesh.jx.set(Es, Es, Es)
```

#### 1357. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L8785` → after: `L8683`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R8683) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L8683)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/119.js#L8683) · [Before (L8785)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/119.js#L8785)

```diff
-         null === (ss = this.starsMesh) || void 0 === ss || ss.dispose(!1, !0), null === (Ms = this.sunMesh) || void 0 === Ms || Ms.dispose(!1, !0), null === (qs = this.moonMesh) || void 0 === qs || qs.dispose(!1, !0), this.starsMesh = null, this.starsMat = null, this.sunMesh = nu … [truncated]
+         null === (ss = this.starsMesh) || void 0 === ss || ss.dispose(!1, !0), null === (Cs = this.sunMesh) || void 0 === Cs || Cs.dispose(!1, !0), null === (ts = this.moonMesh) || void 0 === ts || ts.dispose(!1, !0), this.starsMesh = null, this.starsMat = null, this.sunMesh = nu … [truncated]
```

#### 1358. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L8794` → after: `L8692`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R8692) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L8692)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/119.js#L8692) · [Before (L8794)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/119.js#L8794)

```diff
-           samplingMode: Zs.k.nearest,
+           samplingMode: As.h.nearest,
```

#### 1359. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L8799` → after: `L8697`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R8697) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L8697)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/119.js#L8697) · [Before (L8799)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/119.js#L8799)

```diff
-         as = {
+         os = {
```

#### 1360. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L8805` → after: `L8703`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R8703) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L8703)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/119.js#L8703) · [Before (L8805)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/119.js#L8805)

```diff
-       return (0, hs.b)({
+       return (0, Qs.c)({
```

#### 1361. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L8807-L8809` → after: `L8705-L8707`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R8705) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L8705-L8707)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/119.js#L8705-L8707) · [Before (L8807-L8809)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/119.js#L8807-L8809)

```diff
-         mO: ss,
-         sets: as,
-         features: Ss.P
+         fT: ss,
+         sets: os,
+         features: Vs.U
```

#### 1362. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L8812-L8824` → after: `L8710-L8722`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R8710) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L8710-L8722)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/119.js#L8710-L8722) · [Before (L8812-L8824)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/119.js#L8812-L8824)

```diff
-     var XX = qs(3373),
-       dX = qs(40945),
-       oX = qs(40278),
-       BX = qs(40529),
-       OX = qs(40341),
-       JX = qs(107),
-       iX = qs(4434),
-       DX = qs(5556),
-       tX = qs(808),
-       GX = qs(1003),
-       ZX = qs(1011),
-       UX = qs(4441),
-       QX = qs(42345);
+     var Tx = ts(3402),
+       Mx = ts(40984),
+       wx = ts(40345),
+       Xx = ts(40574),
+       Ax = ts(40400),
+       Sx = ts(108),
+       ux = ts(4528),
+       nx = ts(5629),
+       vx = ts(746),
+       lx = ts(943),
+       Vx = ts(955),
+       Gx = ts(4537),
+       ax = ts(42410);
```

#### 1363. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L8828` → after: `L8726`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R8726) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L8726)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/119.js#L8726) · [Before (L8828)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/119.js#L8828)

```diff
-       return (0, ZX.h)() ? "shaderPack:failedWebGpuDisabledUntilRestart" : "shaderPack:failedNoWebGpu"
+       return (0, Vx.n)() ? "shaderPack:failedWebGpuDisabledUntilRestart" : "shaderPack:failedNoWebGpu"
```

#### 1364. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L8832` → after: `L8730`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R8730) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L8730)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/119.js#L8730) · [Before (L8832)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/119.js#L8832)

```diff
-       return `${ss.getMode()}|${ss.uO()}`
+       return `${ss.getMode()}|${ss.hT()}`
```

#### 1365. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L8836` → after: `L8734`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R8734) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L8734)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/119.js#L8734) · [Before (L8836)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/119.js#L8836)

```diff
-       return `${ss}|${Ms}|${qs}`
+       return `${ss}|${Cs}|${ts}`
```

#### 1366. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L8844` → after: `L8742`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R8742) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L8742)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/119.js#L8742) · [Before (L8844)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/119.js#L8844)

```diff
-         this.page = ss, this.lastPassedCheck = null, this.checkGeneration = 0, this.checksRunning = 0, this.heldFailures = [], this.inGame = !1, this.joinKind = "live", this.failedTerrainCode = new Set, this.game = 0, this.notifiedFallbacks = new Set, this.failedFallbackCode = ne … [truncated]
+         this.page = ss, this.lastPassedCheck = null, this.checkGeneration = 0, this.checksRunning = 0, this.heldFailures = [], this.inGame = !1, this.joinKind = "live", this.failedTerrainCode = new Set, this.game = 0, this.notifiedFallbacks = new Set, this.failedFallbackCode = ne … [truncated]
```

#### 1367. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L8850` → after: `L8748`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R8748) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L8748)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/119.js#L8748) · [Before (L8850)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/119.js#L8850)

```diff
-           Ms === this.game && this.inGame && is.l.ez("chat", (0, DX.n)(qs, Ps))
+           Cs === this.game && this.inGame && Ts.j.vx("chat", (0, nx.m)(ts, ks))
```

#### 1368. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L8855-L8856` → after: `L8753-L8754`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R8753) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L8753-L8754)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/119.js#L8753-L8754) · [Before (L8855-L8856)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/119.js#L8855-L8856)

```diff
-         const as = this.startCheck(),
-           Ys = () => qs() || as(),
+         const os = this.startCheck(),
+           Es = () => ts() || os(),
```

#### 1369. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L8858` → after: `L8756`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R8756) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L8756)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/119.js#L8756) · [Before (L8858)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/119.js#L8858)

```diff
-         if ((0, Jg.r)("webgpuloss")) {
+         if ((0, AO.p)("webgpuloss")) {
```

#### 1370. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L8860` → after: `L8758`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R8758) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L8758)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/119.js#L8758) · [Before (L8860)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/119.js#L8860)

```diff
-             status: "PM"
+             status: "kC"
```

#### 1371. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L8865` → after: `L8763`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R8763) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L8763)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/119.js#L8763) · [Before (L8865)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/119.js#L8865)

```diff
-           status: "PM"
+           status: "kC"
```

#### 1372. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L8867-L8868` → after: `L8765-L8766`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R8765) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L8765-L8766)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/119.js#L8765-L8766) · [Before (L8867-L8868)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/119.js#L8867-L8868)

```diff
-         if (is.l.ez("matchmakeAndPlayStepCompleted", {
-             step: ZM.h.SHADER_PACK,
+         if (Ts.j.vx("matchmakeAndPlayStepCompleted", {
+             step: SC.j.SHADER_PACK,
```

#### 1373. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L8885` → after: `L8783`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R8783) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L8783)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/119.js#L8783) · [Before (L8885)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/119.js#L8885)

```diff
-         })), Ps = (Ms, Ps, as, Ys) => {
+         })), ks = (Cs, ks, os, Es) => {
```

#### 1374. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L8906-L8907` → after: `L8804-L8805`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R8804) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L8804-L8805)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/119.js#L8804-L8805) · [Before (L8906-L8907)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/119.js#L8906-L8907)

```diff
-           const vs = null !== (bs = null !== Ys && void 0 !== Ys ? Ys : null === as || void 0 === as ? void 0 : as.message) && void 0 !== bs ? bs : as,
-             Fs = () => gs.packVariant === ss.defineFor(gs.program) && (!("lighting" in gs) || gs.lighting === ss.uO());
+           const zs = null !== (Ps = null !== Es && void 0 !== Es ? Es : null === os || void 0 === os ? void 0 : os.message) && void 0 !== Ps ? Ps : os,
+             hs = () => Os.packVariant === ss.defineFor(Os.program) && (!("lighting" in Os) || Os.lighting === ss.hT());
```

#### 1375. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L8909` → after: `L8807`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R8807) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L8807)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/119.js#L8807) · [Before (L8909)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/119.js#L8909)

```diff
-               return ss in DX.k
+               return ss in nx.j
```

#### 1376. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L8915` → after: `L8813`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R8813) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L8813)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/119.js#L8813) · [Before (L8915)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/119.js#L8915)

```diff
-               Ms || (Ms = new Set, this.failedFallbackCode.set(ss, Ms)), Ms.add(gs.packVariant), this.inGame && Fs() && (console.error(`Shader pack program ${Ps} failed in game, so ${DX.k[ss].draws} drawn without the pack:`, vs), this.notifyFallback(ss))
+               Cs || (Cs = new Set, this.failedFallbackCode.set(ss, Cs)), Cs.add(Os.packVariant), this.inGame && hs() && (console.error(`Shader pack program ${ks} failed in game, so ${nx.j[ss].draws} drawn without the pack:`, zs), this.notifyFallback(ss))
```

#### 1377. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L8921` → after: `L8819`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R8819) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L8819)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/119.js#L8819) · [Before (L8921)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/119.js#L8921)

```diff
-               console.error(`Shader pack program ${Ps} failed in game:`, vs)
+               console.error(`Shader pack program ${ks} failed in game:`, zs)
```

#### 1378. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L8942` → after: `L8840`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R8840) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L8840)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/119.js#L8840) · [Before (L8942)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/119.js#L8942)

```diff
-         var as;
+         var os;
```

#### 1379. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L8947` → after: `L8845`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R8845) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L8845)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/119.js#L8845) · [Before (L8947)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/119.js#L8947)

```diff
-         const bs = null !== (as = (0, UX.harnessShaderPackMode)()) && void 0 !== as ? as : (0, JX.i)(Ms);
+         const Ps = null !== (os = (0, Gx.harnessShaderPackMode)()) && void 0 !== os ? os : (0, Sx.j)(Cs);
```

#### 1380. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L8949` → after: `L8847`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R8847) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L8847)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/119.js#L8847) · [Before (L8949)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/119.js#L8949)

```diff
-           if ((0, Mb.n)(Ys.variants, bs)) {
+           if ((0, EP.p)(Es.variants, Ps)) {
```

#### 1381. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L8961` → after: `L8859`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R8859) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L8859)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/119.js#L8859) · [Before (L8961)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/119.js#L8961)

```diff
-           if (!(0, Mb.n)(Ys.pack.variants, bs)) return {
+           if (!(0, EP.p)(Es.pack.variants, Ps)) return {
```

#### 1382. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L8968-L8969` → after: `L8866-L8867`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R8866) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L8866-L8867)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/119.js#L8866-L8867) · [Before (L8968-L8969)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/119.js#L8968-L8969)

```diff
-               const ss = (0, iX.i)();
-               if ("default" === (null === ss || void 0 === ss ? void 0 : ss.source)) return (0, ZX.h)() && !(0, GX.g)() ? "shaderPack:failedWebGpuOff" : "shaderPack:failedNoWebGpu";
+               const ss = (0, ux.e)();
+               if ("default" === (null === ss || void 0 === ss ? void 0 : ss.source)) return (0, Vx.n)() && !(0, lx.e)() ? "shaderPack:failedWebGpuOff" : "shaderPack:failedNoWebGpu";
```

#### 1383. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L8971-L8973` → after: `L8869-L8871`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R8869) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L8869-L8871)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/119.js#L8869-L8871) · [Before (L8971-L8973)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/119.js#L8971-L8973)

```diff
-               return !0 === (null === Ms || void 0 === Ms ? void 0 : Ms.endsWith(tX.j)) || !0 === (null === Ms || void 0 === Ms ? void 0 : Ms.endsWith(GX.d)) ? "shaderPack:failedNoWebGpu" : null
-             }()) && void 0 !== gs ? gs : function() {
-               const ss = (0, iX.i)();
+               return !0 === (null === Cs || void 0 === Cs ? void 0 : Cs.endsWith(vx.i)) || !0 === (null === Cs || void 0 === Cs ? void 0 : Cs.endsWith(lx.c)) ? "shaderPack:failedNoWebGpu" : null
+             }()) && void 0 !== Os ? Os : function() {
+               const ss = (0, ux.e)();
```

#### 1384. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L8993-L8994` → after: `L8891-L8892`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R8891) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L8891-L8892)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/119.js#L8891-L8892) · [Before (L8993-L8994)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/119.js#L8993-L8994)

```diff
-         return "PM" === Fs.status ? {
-           status: "PM"
+         return "kC" === hs.status ? {
+           status: "kC"
```

#### 1385. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L9027` → after: `L8925`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R8925) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L8925)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/119.js#L8925) · [Before (L9027)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/119.js#L9027)

```diff
-               message: `The check failed: ${Ps instanceof Error?Ps.message:String(Ps)}`
+               message: `The check failed: ${ks instanceof Error?ks.message:String(ks)}`
```

#### 1386. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L9044` → after: `L8942`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R8942) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L8942)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/119.js#L8942) · [Before (L9044)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/119.js#L9044)

```diff
-         return ["terrain", "liquid"].some((Ms => this.failedTerrainCode.has(SX(Ms, ss.defineFor(Ms), ss.uO()))))
+         return ["terrain", "liquid"].some((Cs => this.failedTerrainCode.has(cx(Cs, ss.defineFor(Cs), ss.hT()))))
```

#### 1387. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L9047` → after: `L8945`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R8945) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L8945)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/119.js#L8945) · [Before (L9047)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/119.js#L9047)

```diff
-         this.lastPassedCheck = null, this.endGame(), "live" === this.joinKind && (0, QX.reportShaderPackFailedInGame)(), is.l.ez(DX.h, "shaderPack:failedToCompile")
+         this.lastPassedCheck = null, this.endGame(), "live" === this.joinKind && (0, ax.reportShaderPackFailedInGame)(), Ts.j.vx(nx.g, "shaderPack:failedToCompile")
```

#### 1388. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L9050` → after: `L8948`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R8948) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L8948)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/119.js#L8948) · [Before (L9050)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/119.js#L9050)

```diff
-         this.notifiedFallbacks.has(ss) || (this.notifiedFallbacks.add(ss), this.notify(DX.k[ss].notice))
+         this.notifiedFallbacks.has(ss) || (this.notifiedFallbacks.add(ss), this.notify(nx.j[ss].notice))
```

#### 1389. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L9058` → after: `L8956`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R8956) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L8956)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/119.js#L8956) · [Before (L9058)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/119.js#L9058)

```diff
-         is.l.ez(WX, qs, !0)
+         Ts.j.vx(Fx, ts, !0)
```

#### 1390. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L9061-L9062` → after: `L8959-L8960`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R8959) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L8959-L8960)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/119.js#L8959-L8960) · [Before (L9061-L9062)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/119.js#L9061-L9062)

```diff
-     var KX = qs(41837),
-       nX = qs(42348);
+     var Lx = ts(41932),
+       gx = ts(42416);
```

#### 1391. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L9065` → after: `L8963`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R8963) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L8963)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/119.js#L8963) · [Before (L9065)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/119.js#L9065)

```diff
-         this.Wd = ss, this.skyBoxMesh = null, this.earthSkyKey = null, this.skyBoxRequestId = 0, this.dayAndNightSky = void 0, this.dayAndNightSky = new FX(ss), this.setupSkyBox(), this.setupFog(), this.setupLighting()
+         this.mD = ss, this.skyBoxMesh = null, this.earthSkyKey = null, this.skyBoxRequestId = 0, this.dayAndNightSky = void 0, this.dayAndNightSky = new fx(ss), this.setupSkyBox(), this.setupFog(), this.setupLighting()
```

#### 1392. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L9068` → after: `L8966`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R8966) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L8966)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/119.js#L8966) · [Before (L9068)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/119.js#L9068)

```diff
-         const ss = iv.d.subscribe("skyBox", (ss => {
+         const ss = Sz.e.subscribe("skyBox", (ss => {
```

#### 1393. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L9071-L9072` → after: `L8969-L8970`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R8969) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L8969-L8970)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/119.js#L8969-L8970) · [Before (L9071-L9072)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/119.js#L9071-L9072)

```diff
-         this.Wd.OX.WYs = () => {
-           this.updateSkyboxSize(), this.dayAndNightSky.WYs()
+         this.mD.CD.rEs = () => {
+           this.updateSkyboxSize(), this.dayAndNightSky.rEs()
```

#### 1394. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L9075` → after: `L8973`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R8973) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L8973)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/119.js#L8973) · [Before (L9075)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/119.js#L9075)

```diff
-           ss(), this.Wd.OX.WYs = null, this.skyBoxRequestId++, null === (Ms = this.skyBoxMesh) || void 0 === Ms || Ms.dispose(!1, !0), this.skyBoxMesh = null, this.earthSkyKey = null, this.Wd.OX.sunDirection = null, this.Wd.OX.model.earthSky = null, this.Wd.OX.model.skyCube = nul … [truncated]
+           ss(), this.mD.CD.rEs = null, this.skyBoxRequestId++, null === (Cs = this.skyBoxMesh) || void 0 === Cs || Cs.dispose(!1, !0), this.skyBoxMesh = null, this.earthSkyKey = null, this.mD.CD.sunDirection = null, this.mD.CD.model.earthSky = null, this.mD.CD.model.skyCube = nul … [truncated]
```

#### 1395. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L9081-L9082` → after: `L8979-L8980`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R8979) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L8979-L8980)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/119.js#L8979-L8980) · [Before (L9081-L9082)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/119.js#L9081-L9082)

```diff
-           OX: ss
-         } = this.Wd, {
+           CD: ss
+         } = this.mD, {
```

#### 1396. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L9084-L9085` → after: `L8982-L8983`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R8982) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L8982-L8983)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/119.js#L8982-L8983) · [Before (L9084-L9085)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/119.js#L9084-L9085)

```diff
-         } = ss.EMs();
-         this.skyBoxMesh.oX.set(Ms, Ms, Ms)
+         } = ss.BCs();
+         this.skyBoxMesh.jx.set(Cs, Cs, Cs)
```

#### 1397. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L9088` → after: `L8986`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R8986) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L8986)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/119.js#L8986) · [Before (L9088)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/119.js#L9088)

```diff
-         if (this.Wd.WB)
+         if (this.mD.Wf)
```

#### 1398. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L9090` → after: `L8988`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R8988) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L8988)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/119.js#L8988) · [Before (L9090)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/119.js#L9090)

```diff
-             const ss = "object" === typeof Ms ? Ms : {
+             const ss = "object" === typeof Cs ? Cs : {
```

#### 1399. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L9095` → after: `L8993`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R8993) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L8993)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/119.js#L8993) · [Before (L9095)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/119.js#L9095)

```diff
-                 y: as,
+                 y: os,
```

#### 1400. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L9097-L9099` → after: `L8995-L8997`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R8995) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L8995-L8997)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/119.js#L8995-L8997) · [Before (L9097-L9099)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/119.js#L9097-L9099)

```diff
-               } = bX(ss, "earth" === (null === qs || void 0 === qs ? void 0 : qs.type) ? qs : void 0);
-             this.Wd.OX.sunDirection = [Ps, as, Ys]
-           } else this.Wd.OX.sunDirection = null
+               } = xx(ss, "earth" === (null === ts || void 0 === ts ? void 0 : ts.type) ? ts : void 0);
+             this.mD.CD.sunDirection = [ks, os, Es]
+           } else this.mD.CD.sunDirection = null
```

#### 1401. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L9103-L9104` → after: `L9001-L9002`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R9001) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L9001-L9002)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/119.js#L9001-L9002) · [Before (L9103-L9104)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/119.js#L9103-L9104)

```diff
-           qs = Os.b.getSkyBox(Ms);
-         if (void 0 === qs && "earth" !== Ms) return void console.error(`Skybox "${Ms}" not found, ignoring update...`);
+           ts = Hs.d.getSkyBox(Cs);
+         if (void 0 === ts && "earth" !== Cs) return void console.error(`Skybox "${Cs}" not found, ignoring update...`);
```

#### 1402. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L9108` → after: `L9006`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R9006) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L9006)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/119.js#L9006) · [Before (L9108)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/119.js#L9108)

```diff
-           var as;
+           var os;
```

#### 1403. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L9110` → after: `L9008`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R9008) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L9008)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/119.js#L9008) · [Before (L9110)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/119.js#L9110)

```diff
-           if (TX(ss, Ms) === (null === (as = (0, oX.f)(this.earthSkyKey)) || void 0 === as ? void 0 : as.dithering)) return void LX(this.skyBoxMesh, this.earthSkyKey, ss, Ms)
+           if (rx(ss, Cs) === (null === (os = (0, wx.g)(this.earthSkyKey)) || void 0 === os ? void 0 : os.dithering)) return void ix(this.skyBoxMesh, this.earthSkyKey, ss, Cs)
```

#### 1404. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L9113-L9115` → after: `L9011-L9013`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R9011) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L9011-L9013)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/119.js#L9011-L9013) · [Before (L9113-L9115)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/119.js#L9113-L9115)

```diff
-           mO: Ys,
-           dO: bs
-         } = this.Wd.OX, gs = "earth" === Ms || "earth" === qs.type;
+           fT: Es,
+           aH: Ps
+         } = this.mD.CD, Os = "earth" === Cs || "earth" === ts.type;
```

#### 1405. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L9117` → after: `L9015`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R9015) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L9015)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/119.js#L9015) · [Before (L9117)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/119.js#L9117)

```diff
-           (0, dX.b)();
+           (0, Mx.d)();
```

#### 1406. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L9121-L9122` → after: `L9019-L9020`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R9019) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L9019-L9020)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/119.js#L9019-L9020) · [Before (L9121-L9122)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/119.js#L9121-L9122)

```diff
-         const vs = (0, Gs.n)(this.Wd.OX, XX.b.SKYBOX, (0, Us.j)()),
-           Fs = gs ? (0, KX.d)(Ys) : null;
+         const zs = (0, Xs.o)(this.mD.CD, Tx.e.SKYBOX, (0, Ss.l)()),
+           hs = Os ? (0, Lx.k)(Es) : null;
```

#### 1407. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L9127-L9129` → after: `L9025-L9027`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R9025) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L9025-L9027)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/119.js#L9025-L9027) · [Before (L9127-L9129)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/119.js#L9127-L9129)

```diff
-             Ms = (0, nX.c)(Nb.d.get("clientEscMenuOptions").pixelScale),
-             Ps = (0, nX.j)(ss, Ms, (0, Kz.getSettingsFov)()),
-             as = (0, Zs.u)(Ys, {
+             Cs = (0, gx.d)(NP.c.get("clientEscMenuOptions").pixelScale),
+             ks = (0, gx.g)(ss, Cs, (0, Lp.getSettingsFov)()),
+             os = (0, As.p)(Es, {
```

#### 1408. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L9138` → after: `L9036`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R9036) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L9036)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/119.js#L9036) · [Before (L9138)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/119.js#L9138)

```diff
-               reflectionTexture: as
+               reflectionTexture: os
```

#### 1409. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L9140` → after: `L9038`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R9038) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L9038)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/119.js#L9038) · [Before (L9140)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/119.js#L9140)

```diff
-           vs.material = (0, hs.b)({
+           zs.material = (0, Qs.c)({
```

#### 1410. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L9142` → after: `L9040`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R9040) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L9040)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/119.js#L9040) · [Before (L9142)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/119.js#L9142)

```diff
-             mO: Ys,
+             fT: Es,
```

#### 1411. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L9145` → after: `L9043`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R9043) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L9043)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/119.js#L9043) · [Before (L9145)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/119.js#L9145)

```diff
-           }).mirror, vs.infiniteDistance = !0, zs = as
+           }).mirror, zs.infiniteDistance = !0, ps = os
```

#### 1412. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L9147` → after: `L9045`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R9045) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L9045)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/119.js#L9045) · [Before (L9147)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/119.js#L9147)

```diff
-         vs.MJ = !1, vs.wB = !0, vs.NB = !0, vs.applyFog = this.shouldApplyFogToSkyBox(), vs.renderingGroupId = -1, vs.jB();
+         zs.TT = !1, zs.DH = !0, zs.hH = !0, zs.applyFog = this.shouldApplyFogToSkyBox(), zs.renderingGroupId = -1, zs.fH();
```

#### 1413. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L9149` → after: `L9047`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R9047) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L9047)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/119.js#L9047) · [Before (L9149)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/119.js#L9149)

```diff
-         (0, hs.c)(Xs, {
+         (0, Qs.e)(xs, {
```

#### 1414. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L9154` → after: `L9052`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R9052) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L9052)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/119.js#L9052) · [Before (L9154)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/119.js#L9154)

```diff
-         }), (0, bM.d)(Xs), (0, KX.b)(vs, (() => {
+         }), (0, PC.f)(xs), (0, Lx.e)(zs, (() => {
```

#### 1415. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L9160-L9161` → after: `L9058-L9059`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R9058) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L9058-L9059)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/119.js#L9058-L9059) · [Before (L9160-L9161)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/119.js#L9160-L9161)

```diff
-         let as = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
-         null === (qs = this.skyBoxMesh) || void 0 === qs || qs.dispose(!1, !0), this.skyBoxMesh = ss, this.earthSkyKey = Ms, this.updateSkyboxSize(), ss && this.Wd.OX.PJ(ss, !1, this.Wd.Cd, !1), this.Wd.OX.model.earthSky = null !== (Ps = Ms && (0, oX.f)(Ms)) && void 0 !== Ps ? Ps … [truncated]
+         let os = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
+         null === (ts = this.skyBoxMesh) || void 0 === ts || ts.dispose(!1, !0), this.skyBoxMesh = ss, this.earthSkyKey = Cs, this.updateSkyboxSize(), ss && this.mD.CD.wT(ss, !1, this.mD.Hq, !1), this.mD.CD.model.earthSky = null !== (ks = Cs && (0, wx.g)(Cs)) && void 0 !== ks ? ks … [truncated]
```

#### 1416. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L9165` → after: `L9063`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R9063) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L9063)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/119.js#L9063) · [Before (L9165)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/119.js#L9165)

```diff
-         const ss = is.l.subscribe("fogChunkDistanceChanged", (() => {
+         const ss = Ts.j.subscribe("fogChunkDistanceChanged", (() => {
```

#### 1417. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L9168` → after: `L9066`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R9066) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L9066)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/119.js#L9066) · [Before (L9168)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/119.js#L9168)

```diff
-           Ms = iv.d.subscribe("fogChunkDistanceOverride", (() => {
+           Cs = Sz.e.subscribe("fogChunkDistanceOverride", (() => {
```

#### 1418. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L9171` → after: `L9069`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R9069) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L9069)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/119.js#L9069) · [Before (L9171)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/119.js#L9171)

```diff
-           qs = iv.d.subscribe("fogBlockDistanceOverride", (() => {
+           ts = Sz.e.subscribe("fogBlockDistanceOverride", (() => {
```

#### 1419. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L9174` → after: `L9072`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R9072) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L9072)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/119.js#L9072) · [Before (L9174)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/119.js#L9174)

```diff
-           Ps = iv.d.subscribe("fogColourOverride", (() => {
+           ks = Sz.e.subscribe("fogColourOverride", (() => {
```

#### 1420. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L9177` → after: `L9075`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R9075) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L9075)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/119.js#L9075) · [Before (L9177)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/119.js#L9177)

```diff
-           as = iv.d.subscribe("fogOnSkybox", (() => {
+           os = Sz.e.subscribe("fogOnSkybox", (() => {
```

#### 1421. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L9181` → after: `L9079`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R9079) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L9079)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/119.js#L9079) · [Before (L9181)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/119.js#L9181)

```diff
-           is.l.unsubscribe(ss), Ms(), qs(), Ps(), as()
+           Ts.j.unsubscribe(ss), Cs(), ts(), ks(), os()
```

#### 1422. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L9185` → after: `L9083`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R9083) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L9083)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/119.js#L9083) · [Before (L9185)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/119.js#L9185)

```diff
-         return !0 === this.Wd.eZ.fogOnSkybox
+         return !0 === this.mD.mV.fogOnSkybox
```

#### 1423. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L9189` → after: `L9087`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R9087) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L9087)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/119.js#L9087) · [Before (L9189)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/119.js#L9189)

```diff
-         const qs = null !== (ss = this.Wd.eZ.fogChunkDistanceOverride) && void 0 !== ss ? ss : Nb.d.get("clientEscMenuOptions").fogChunkDistance,
+         const ts = null !== (ss = this.mD.mV.fogChunkDistanceOverride) && void 0 !== ss ? ss : NP.c.get("clientEscMenuOptions").fogChunkDistance,
```

#### 1424. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L9191` → after: `L9089`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R9089) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L9089)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/119.js#L9089) · [Before (L9191)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/119.js#L9191)

```diff
-           as = this.shouldApplyFogToSkyBox(),
+           os = this.shouldApplyFogToSkyBox(),
```

#### 1425. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L9195-L9197` → after: `L9093-L9095`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R9093) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L9093-L9095)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/119.js#L9093-L9095) · [Before (L9195-L9197)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/119.js#L9195-L9197)

```diff
-         Ys && (null === (Ms = (0, oX.f)(Ys)) || void 0 === Ms ? void 0 : Ms.fog) !== as && (0, Qs.U)(Ys, {
-           fog: as
-         }), Ps && Ps.applyFog !== as && (Ps.applyFog = as, (0, KX.b)(Ps, (() => {
+         Es && (null === (Cs = (0, wx.g)(Es)) || void 0 === Cs ? void 0 : Cs.fog) !== os && (0, us.$)(Es, {
+           fog: os
+         }), ks && ks.applyFog !== os && (ks.applyFog = os, (0, Lx.e)(ks, (() => {
```

#### 1426. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L9199-L9205` → after: `L9097-L9103`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R9097) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L9097-L9103)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/119.js#L9097-L9103) · [Before (L9199-L9205)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/119.js#L9199-L9205)

```diff
-         }), this.Wd.OX.dO));
-         const bs = this.Wd.eZ.fogColourOverride,
-           vs = bs ? (0, gs.V)(bs) : kX;
-         let Fs = 100 * Bs.f.bX,
-           zs = 101 * Bs.f.bX;
-         const Xs = this.Wd.eZ.fogBlockDistanceOverride;
-         (0, Ts.F)(Xs) ? !Nb.d.get("clientEscMenuOptions").showFog && (0, Ts.F)(this.Wd.eZ.fogChunkDistanceOverride) || (Fs = Bs.f.bX * qs, zs = 0 === qs ? 5 : Bs.f.bX * (qs + 1)): (Fs = 0, zs = Xs), (0, BX.l)(this.Wd.OX, Fs, zs, vs)
+         }), this.mD.CD.aH));
+         const Ps = this.mD.mV.fogColourOverride,
+           zs = Ps ? (0, Os.X)(Ps) : yx;
+         let hs = 100 * fs.f.Zx,
+           ps = 101 * fs.f.Zx;
+         const xs = this.mD.mV.fogBlockDistanceOverride;
+         (0, Ls.N)(xs) ? !NP.c.get("clientEscMenuOptions").showFog && (0, Ls.N)(this.mD.mV.fogChunkDistanceOverride) || (hs = fs.f.Zx * ts, ps = 0 === ts ? 5 : fs.f.Zx * (ts + 1)): (hs = 0, ps = xs), (0, Xx.t)(this.mD.CD, hs, ps, zs)
```

#### 1427. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L9209` → after: `L9107`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R9107) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L9107)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/119.js#L9107) · [Before (L9209)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/119.js#L9209)

```diff
-         const ss = iv.d.subscribe("lightingOverride", (() => {
+         const ss = Sz.e.subscribe("lightingOverride", (() => {
```

#### 1428. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L9212` → after: `L9110`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R9110) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L9110)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/119.js#L9110) · [Before (L9212)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/119.js#L9212)

```diff
-           Ms = iv.d.subscribe("skyLightColourOverride", (() => {
+           Cs = Sz.e.subscribe("skyLightColourOverride", (() => {
```

#### 1429. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L9215` → after: `L9113`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R9113) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L9113)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/119.js#L9113) · [Before (L9215)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/119.js#L9215)

```diff
-           qs = iv.d.subscribe("ambientLightColourOverride", (() => {
+           ts = Sz.e.subscribe("ambientLightColourOverride", (() => {
```

#### 1430. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L9218` → after: `L9116`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R9116) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L9116)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/119.js#L9116) · [Before (L9218)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/119.js#L9218)

```diff
-           Ps = iv.d.subscribe("visionMinLightColour", (() => {
+           ks = Sz.e.subscribe("visionMinLightColour", (() => {
```

#### 1431. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L9221` → after: `L9119`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R9119) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L9119)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/119.js#L9119) · [Before (L9221)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/119.js#L9221)

```diff
-           as = is.l.subscribe("appManagerUpdated|clientEscMenuOptions", (() => {
+           os = Ts.j.subscribe("appManagerUpdated|clientEscMenuOptions", (() => {
```

#### 1432. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L9225` → after: `L9123`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R9123) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L9123)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/119.js#L9123) · [Before (L9225)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/119.js#L9225)

```diff
-           ss(), Ms(), qs(), Ps(), is.l.unsubscribe(as)
+           ss(), Cs(), ts(), ks(), Ts.j.unsubscribe(os)
```

#### 1433. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L9231-L9232` → after: `L9129-L9130`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R9129) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L9129-L9130)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/119.js#L9129-L9130) · [Before (L9231-L9232)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/119.js#L9231-L9232)

```diff
-         } = this.Wd.eZ, Ms = Nb.d.get("clientEscMenuOptions").enableLighting, qs = null !== ss && void 0 !== ss ? ss : Ms, Ps = this.Wd.OX.uO !== qs;
-         this.Wd.OX.uO = qs, Ps && ((0, OX.g)(), qs && this.Wd.uE.requeueChunksForLighting(), HX.lightingChanged(this.Wd.WB));
+         } = this.mD.mV, Cs = NP.c.get("clientEscMenuOptions").enableLighting, ts = null !== ss && void 0 !== ss ? ss : Cs, ks = this.mD.CD.hT !== ts;
+         this.mD.CD.hT = ts, ks && ((0, Ax.d)(), ts && this.mD.uB.requeueChunksForLighting(), Rx.lightingChanged(this.mD.Wf));
```

#### 1434. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L9234` → after: `L9132`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R9132) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L9132)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/119.js#L9132) · [Before (L9234)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/119.js#L9234)

```diff
-           skyLightColourOverride: as,
+           skyLightColourOverride: os,
```

#### 1435. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L9237-L9238` → after: `L9135-L9136`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R9135) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L9135-L9136)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/119.js#L9135-L9136) · [Before (L9237-L9238)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/119.js#L9237-L9238)

```diff
-         } = this.Wd.eZ;
-         this.Wd.OX.skyLightColourOverride = as ? (0, gs.V)(as) : null, this.Wd.OX.ambientLightColourOverride = Ys ? (0, gs.V)(Ys) : null, this.Wd.OX.visionMinLightColour = bs ? (0, gs.V)(bs) : null
+         } = this.mD.mV;
+         this.mD.CD.skyLightColourOverride = os ? (0, Os.X)(os) : null, this.mD.CD.ambientLightColourOverride = Es ? (0, Os.X)(Es) : null, this.mD.CD.visionMinLightColour = Ps ? (0, Os.X)(Ps) : null
```

#### 1436. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L9245-L9246` → after: `L9143-L9144`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R9143) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L9143-L9144)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/119.js#L9143-L9144) · [Before (L9245-L9246)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/119.js#L9245-L9246)

```diff
-       var as, Ys, bs, gs, vs, Fs, zs, Xs, ds, os, Bs, Os, is, Ds, ts, Gs, Zs, Us, Ws, Es, cs, Ss, ps, Hs, Ks, ns, Is, ks, xs, Ls, Ts, ls, As, fs, Rs, ys;
-       const Cs = null === (as = null !== (Ys = qs.infiniteDistance) && void 0 !== Ys ? Ys : null === Ps || void 0 === Ps ? void 0 : Ps.infiniteDistance) || void 0 === as || as;
+       var os, Es, Ps, Os, zs, hs, ps, xs, Ds, qs, fs, Hs, Ts, Ms, ws, Xs, As, Ss, ns, vs, ls, Vs, Gs, as, Fs, Bs, bs, cs, Ks, Rs, Ls, gs, Us, ys, Ws, is;
+       const rs = null === (os = null !== (Es = ts.infiniteDistance) && void 0 !== Es ? Es : null === ks || void 0 === ks ? void 0 : ks.infiniteDistance) || void 0 === os || os;
```

#### 1437. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L9248-L9250` → after: `L9146-L9148`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R9146) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L9146-L9148)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/119.js#L9146-L9148) · [Before (L9248-L9250)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/119.js#L9248-L9250)

```diff
-       const es = null !== (bs = qs.sunPosition) && void 0 !== bs ? bs : null === Ps || void 0 === Ps ? void 0 : Ps.sunPosition,
-         hs = null !== (gs = qs.up) && void 0 !== gs ? gs : null === Ps || void 0 === Ps ? void 0 : Ps.up;
-       (0, Qs.U)(Ms, {
+       const Zs = null !== (Ps = ts.sunPosition) && void 0 !== Ps ? Ps : null === ks || void 0 === ks ? void 0 : ks.sunPosition,
+         Qs = null !== (Os = ts.up) && void 0 !== Os ? Os : null === ks || void 0 === ks ? void 0 : ks.up;
+       (0, us.$)(Cs, {
```

#### 1438. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L9252-L9259` → after: `L9150-L9157`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R9150) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L9150-L9157)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/119.js#L9150-L9157) · [Before (L9252-L9259)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/119.js#L9252-L9259)

```diff
-         inclination: null !== (vs = null !== (Fs = qs.inclination) && void 0 !== Fs ? Fs : null === Ps || void 0 === Ps ? void 0 : Ps.inclination) && void 0 !== vs ? vs : -.2,
-         turbidity: null !== (zs = null !== (Xs = qs.turbidity) && void 0 !== Xs ? Xs : null === Ps || void 0 === Ps ? void 0 : Ps.turbidity) && void 0 !== zs ? zs : 10,
-         luminance: null !== (ds = null !== (os = qs.luminance) && void 0 !== os ? os : null === Ps || void 0 === Ps ? void 0 : Ps.luminance) && void 0 !== ds ? ds : .1,
-         rayleigh: null !== (Bs = null !== (Os = qs.rayleigh) && void 0 !== Os ? Os : null === Ps || void 0 === Ps ? void 0 : Ps.rayleigh) && void 0 !== Bs ? Bs : 2,
-         mieCoefficient: null !== (is = null !== (Ds = qs.mieCoefficient) && void 0 !== Ds ? Ds : null === Ps || void 0 === Ps ? void 0 : Ps.mieCoefficient) && void 0 !== is ? is : .005,
-         mieDirectionalG: null !== (ts = null !== (Gs = qs.mieDirectionalG) && void 0 !== Gs ? Gs : null === Ps || void 0 === Ps ? void 0 : Ps.mieDirectionalG) && void 0 !== ts ? ts : .8,
-         distance: null !== (Zs = null !== (Us = qs.distance) && void 0 !== Us ? Us : null === Ps || void 0 === Ps ? void 0 : Ps.distance) && void 0 !== Zs ? Zs : 500,
-         useSunPosition: null !== (Ws = null !== (Es = qs.useSunPosition) && void 0 !== Es ? Es : null === Ps || void 0 === Ps ? void 0 : Ps.useSunPosition) && void 0 !== Ws ? Ws : PX,
+         inclination: null !== (zs = null !== (hs = ts.inclination) && void 0 !== hs ? hs : null === ks || void 0 === ks ? void 0 : ks.inclination) && void 0 !== zs ? zs : -.2,
+         turbidity: null !== (ps = null !== (xs = ts.turbidity) && void 0 !== xs ? xs : null === ks || void 0 === ks ? void 0 : ks.turbidity) && void 0 !== ps ? ps : 10,
+         luminance: null !== (Ds = null !== (qs = ts.luminance) && void 0 !== qs ? qs : null === ks || void 0 === ks ? void 0 : ks.luminance) && void 0 !== Ds ? Ds : .1,
+         rayleigh: null !== (fs = null !== (Hs = ts.rayleigh) && void 0 !== Hs ? Hs : null === ks || void 0 === ks ? void 0 : ks.rayleigh) && void 0 !== fs ? fs : 2,
+         mieCoefficient: null !== (Ts = null !== (Ms = ts.mieCoefficient) && void 0 !== Ms ? Ms : null === ks || void 0 === ks ? void 0 : ks.mieCoefficient) && void 0 !== Ts ? Ts : .005,
+         mieDirectionalG: null !== (ws = null !== (Xs = ts.mieDirectionalG) && void 0 !== Xs ? Xs : null === ks || void 0 === ks ? void 0 : ks.mieDirectionalG) && void 0 !== ws ? ws : .8,
+         distance: null !== (As = null !== (Ss = ts.distance) && void 0 !== Ss ? Ss : null === ks || void 0 === ks ? void 0 : ks.distance) && void 0 !== As ? As : 500,
+         useSunPosition: null !== (ns = null !== (vs = ts.useSunPosition) && void 0 !== vs ? vs : null === ks || void 0 === ks ? void 0 : ks.useSunPosition) && void 0 !== ns ? ns : zx,
```

#### 1439. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L9261-L9264` → after: `L9159-L9162`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R9159) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L9159-L9162)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/119.js#L9159-L9162) · [Before (L9261-L9264)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/119.js#L9261-L9264)

```diff
-         cameraOffset: [null !== (cs = null !== (Ss = qs.xCameraOffset) && void 0 !== Ss ? Ss : null === Ps || void 0 === Ps ? void 0 : Ps.xCameraOffset) && void 0 !== cs ? cs : 0, null !== (ps = null !== (Hs = qs.yCameraOffset) && void 0 !== Hs ? Hs : null === Ps || void 0 === Ps … [truncated]
-         azimuth: null !== (Is = null !== (ks = qs.azimuth) && void 0 !== ks ? ks : null === Ps || void 0 === Ps ? void 0 : Ps.azimuth) && void 0 !== Is ? Is : .55,
-         sunPosition: [null !== (xs = null === es || void 0 === es ? void 0 : es[0]) && void 0 !== xs ? xs : aX[0], null !== (Ls = null === es || void 0 === es ? void 0 : es[1]) && void 0 !== Ls ? Ls : aX[1], null !== (Ts = null === es || void 0 === es ? void 0 : es[2]) && void 0  … [truncated]
-         up: [null !== (ls = null === hs || void 0 === hs ? void 0 : hs[0]) && void 0 !== ls ? ls : qX[0], null !== (As = null === hs || void 0 === hs ? void 0 : hs[1]) && void 0 !== As ? As : qX[1], null !== (fs = null === hs || void 0 === hs ? void 0 : hs[2]) && void 0 !== fs ?  … [truncated]
+         cameraOffset: [null !== (ls = null !== (Vs = ts.xCameraOffset) && void 0 !== Vs ? Vs : null === ks || void 0 === ks ? void 0 : ks.xCameraOffset) && void 0 !== ls ? ls : 0, null !== (Gs = null !== (as = ts.yCameraOffset) && void 0 !== as ? as : null === ks || void 0 === ks … [truncated]
+         azimuth: null !== (bs = null !== (cs = ts.azimuth) && void 0 !== cs ? cs : null === ks || void 0 === ks ? void 0 : ks.azimuth) && void 0 !== bs ? bs : .55,
+         sunPosition: [null !== (Ks = null === Zs || void 0 === Zs ? void 0 : Zs[0]) && void 0 !== Ks ? Ks : hx[0], null !== (Rs = null === Zs || void 0 === Zs ? void 0 : Zs[1]) && void 0 !== Rs ? Rs : hx[1], null !== (Ls = null === Zs || void 0 === Zs ? void 0 : Zs[2]) && void 0  … [truncated]
+         up: [null !== (gs = null === Qs || void 0 === Qs ? void 0 : Qs[0]) && void 0 !== gs ? gs : Ox[0], null !== (Us = null === Qs || void 0 === Qs ? void 0 : Qs[1]) && void 0 !== Us ? Us : Ox[1], null !== (ys = null === Qs || void 0 === Qs ? void 0 : Qs[2]) && void 0 !== ys ?  … [truncated]
```

#### 1440. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L9274` → after: `L9172`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R9172) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L9172)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/119.js#L9172) · [Before (L9274)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/119.js#L9274)

```diff
-           }(0, Qs.U)(Ms, {
+           }(0, us.$)(Cs, {
```

#### 1441. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L9278` → after: `L9176`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R9176) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L9176)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/119.js#L9176) · [Before (L9278)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/119.js#L9278)

```diff
-       }(ss, Ms, null !== (Rs = null !== (ys = qs.vertexTint) && void 0 !== ys ? ys : null === Ps || void 0 === Ps ? void 0 : Ps.vertexTint) && void 0 !== Rs ? Rs : [255, 255, 255])
+       }(ss, Cs, null !== (Ws = null !== (is = ts.vertexTint) && void 0 !== is ? is : null === ks || void 0 === ks ? void 0 : ks.vertexTint) && void 0 !== Ws ? Ws : [255, 255, 255])
```

#### 1442. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L9283` → after: `L9181`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R9181) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L9181)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/119.js#L9181) · [Before (L9283)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/119.js#L9283)

```diff
-       return null !== (qs = null !== (Ps = ss.dithering) && void 0 !== Ps ? Ps : null === Ms || void 0 === Ms ? void 0 : Ms.dithering) && void 0 !== qs && qs
+       return null !== (ts = null !== (ks = ss.dithering) && void 0 !== ks ? ks : null === Cs || void 0 === Cs ? void 0 : Cs.dithering) && void 0 !== ts && ts
```

#### 1443. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L9285-L9286` → after: `L9183-L9184`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R9183) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L9183-L9184)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/119.js#L9183-L9184) · [Before (L9285-L9286)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/119.js#L9285-L9286)

```diff
-     var lX = qs(40180);
-     const AX = Ts.t / 8,
+     var Zx = ts(40264);
+     const Qx = Ls.y / 8,
```

#### 1444. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L9290` → after: `L9188`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R9188) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L9188)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/119.js#L9188) · [Before (L9290)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/119.js#L9290)

```diff
-         for (let Ms = 0; Ms <= Ts.t; Ms += AX) ss.push({
+         for (let Cs = 0; Cs <= Ls.y; Cs += Qx) ss.push({
```

#### 1445. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L9292` → after: `L9190`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R9190) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L9190)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/119.js#L9190) · [Before (L9292)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/119.js#L9292)

```diff
-           isChunkBound: Ms % Ts.t === 0
+           isChunkBound: Cs % Ls.y === 0
```

#### 1446. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L9299` → after: `L9197`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R9197) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L9197)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/119.js#L9197) · [Before (L9299)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/119.js#L9299)

```diff
-         this.Wd = ss, this.rendererId = Ms, this.config = qs, this.tornDown = !1, this.borderMesh = null, this.subdivMesh = null, this.borderMaterial = null, this.subdivMaterial = null, this.lastChunkI = NaN, this.lastChunkJ = NaN, this.lastChunkK = NaN, this.planeThickness = voi … [truncated]
+         this.mD = ss, this.rendererId = Cs, this.config = ts, this.tornDown = !1, this.borderMesh = null, this.subdivMesh = null, this.borderMaterial = null, this.subdivMaterial = null, this.lastChunkI = NaN, this.lastChunkJ = NaN, this.lastChunkK = NaN, this.planeThickness = voi … [truncated]
```

#### 1447. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L9301` → after: `L9199`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R9199) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L9199)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/119.js#L9199) · [Before (L9301)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/119.js#L9301)

```diff
-         })), yX.registerRenderer(this.Wd, this)
+         })), Yx.registerRenderer(this.mD, this)
```

#### 1448. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L9304` → after: `L9202`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R9202) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L9202)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/119.js#L9202) · [Before (L9304)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/119.js#L9304)

```diff
-         this.tornDown || (this.tornDown = !0, this.disposeMeshes(), yX.unregisterRenderer(this.Wd, this))
+         this.tornDown || (this.tornDown = !0, this.disposeMeshes(), Yx.unregisterRenderer(this.mD, this))
```

#### 1449. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L9312` → after: `L9210`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R9210) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L9210)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/119.js#L9210) · [Before (L9312)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/119.js#L9312)

```diff
-         }, ss.on("iX", yX.tickHandler))
+         }, ss.on("kD", Yx.tickHandler))
```

#### 1450. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L9315` → after: `L9213`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R9213) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L9213)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/119.js#L9213) · [Before (L9315)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/119.js#L9315)

```diff
-         delete yX.allRenderers[Ms.rendererId], yX.tickHandler && 0 === Object.keys(yX.allRenderers).length && (ss.off("iX", yX.tickHandler), yX.tickHandler = null)
+         delete Yx.allRenderers[Cs.rendererId], Yx.tickHandler && 0 === Object.keys(Yx.allRenderers).length && (ss.off("kD", Yx.tickHandler), Yx.tickHandler = null)
```

#### 1451. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L9326-L9327` → after: `L9224-L9225`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R9224) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L9224-L9225)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/119.js#L9224-L9225) · [Before (L9326-L9327)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/119.js#L9326-L9327)

```diff
-         const Ps = [(0, Ts.r)(ss), (0, Ts.r)(Ms), (0, Ts.r)(qs)],
-           [as, Ys] = function(ss) {
+         const ks = [(0, Ls.x)(ss), (0, Ls.x)(Cs), (0, Ls.x)(ts)],
+           [os, Es] = function(ss) {
```

#### 1452. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L9331` → after: `L9229`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R9229) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L9229)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/119.js#L9229) · [Before (L9331)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/119.js#L9331)

```diff
-               for (const as of RX)
+               for (const os of Ix)
```

#### 1453. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L9333-L9334` → after: `L9231-L9232`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R9231) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L9231-L9232)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/119.js#L9231-L9232) · [Before (L9333-L9334)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/119.js#L9333-L9334)

```diff
-                   if (as.isChunkBound || Ys.isChunkBound) {
-                     (as.isChunkBound && Ys.isChunkBound ? Ms : qs).push(...Ps(ss, NX(as.offset), NX(Ys.offset)))
+                   if (os.isChunkBound || Es.isChunkBound) {
+                     (os.isChunkBound && Es.isChunkBound ? Cs : ts).push(...ks(ss, mx(os.offset), mx(Es.offset)))
```

#### 1454. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L9337` → after: `L9235`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R9235) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L9235)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/119.js#L9235) · [Before (L9337)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/119.js#L9337)

```diff
-         this.borderMaterial = this.createPlaneMaterial(`chunkBorderMat-${ss}-${Ms}-${qs}`, this.config.borderColor), this.borderMesh = this.addPlanes("chunkBorders", as, this.borderMaterial, Ps), this.subdivMaterial = this.createPlaneMaterial(`chunkSubdivMat-${ss}-${Ms}-${qs}`, t … [truncated]
+         this.borderMaterial = this.createPlaneMaterial(`chunkBorderMat-${ss}-${Cs}-${ts}`, this.config.borderColor), this.borderMesh = this.addPlanes("chunkBorders", os, this.borderMaterial, ks), this.subdivMaterial = this.createPlaneMaterial(`chunkSubdivMat-${ss}-${Cs}-${ts}`, t … [truncated]
```

#### 1455. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L9340-L9341` → after: `L9238-L9239`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R9238) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L9238-L9239)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/119.js#L9238-L9239) · [Before (L9340-L9341)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/119.js#L9340-L9341)

```diff
-         const as = (0, Gs.n)(this.Wd.OX, ss, function(ss) {
-           return (0, lX.g)(ss.map((ss => {
+         const os = (0, Xs.o)(this.mD.CD, ss, function(ss) {
+           return (0, Zx.e)(ss.map((ss => {
```

#### 1456. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L9349` → after: `L9247`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R9247) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L9247)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/119.js#L9247) · [Before (L9349)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/119.js#L9349)

```diff
-         return as.material = qs, as.MJ = !1, this.Wd.OX.PJ(as, !0, Ps), as
+         return os.material = ts, os.TT = !1, this.mD.CD.wT(os, !0, ks), os
```

#### 1457. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L9352-L9353` → after: `L9250-L9251`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R9250) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L9250-L9251)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/119.js#L9250-L9251) · [Before (L9352-L9353)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/119.js#L9352-L9353)

```diff
-         let [qs, Ps, as, Ys] = Ms;
-         return (0, hs.b)({
+         let [ts, ks, os, Es] = Cs;
+         return (0, Qs.c)({
```

#### 1458. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L9355` → after: `L9253`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R9253) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L9253)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/119.js#L9253) · [Before (L9355)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/119.js#L9355)

```diff
-           mO: this.Wd.OX.mO,
+           fT: this.mD.CD.fT,
```

#### 1459. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L9359` → after: `L9257`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R9257) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L9257)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/119.js#L9257) · [Before (L9359)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/119.js#L9359)

```diff
-             emissiveColor: [qs, Ps, as],
+             emissiveColor: [ts, ks, os],
```

#### 1460. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L9362` → after: `L9260`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R9260) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L9260)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/119.js#L9260) · [Before (L9362)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/119.js#L9362)

```diff
-             transparencyMode: Ss.q.alphaBlend
+             transparencyMode: Vs.s.alphaBlend
```

#### 1461. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L9372` → after: `L9270`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R9270) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L9270)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/119.js#L9270) · [Before (L9372)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/119.js#L9372)

```diff
-     const CX = Ts.t / 2,
+     const dx = Ls.y / 2,
```

#### 1462. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L9375-L9376` → after: `L9273-L9274`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R9273) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L9273-L9274)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/119.js#L9273-L9274) · [Before (L9375-L9376)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/119.js#L9375-L9376)

```diff
-         [ss, Ts.t, Ms, CX, qs, 0, 0],
-         [ss, Ts.t, Ms, CX, qs, eX, 0]
+         [ss, Ls.y, Cs, dx, ts, 0, 0],
+         [ss, Ls.y, Cs, dx, ts, ex, 0]
```

#### 1463. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L9378-L9379` → after: `L9276-L9277`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R9276) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L9276-L9277)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/119.js#L9276-L9277) · [Before (L9378-L9379)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/119.js#L9378-L9379)

```diff
-         [Ts.t, ss, CX, Ms, qs, 0, 0],
-         [Ts.t, ss, CX, Ms, qs, 0, eX]
+         [Ls.y, ss, dx, Cs, ts, 0, 0],
+         [Ls.y, ss, dx, Cs, ts, 0, ex]
```

#### 1464. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L9381-L9382` → after: `L9279-L9280`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R9279) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L9279-L9280)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/119.js#L9279-L9280) · [Before (L9381-L9382)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/119.js#L9381-L9382)

```diff
-         [ss, Ts.t, qs, Ms, CX, 0, eX],
-         [Ts.t, ss, qs, Ms, CX, eX, 0]
+         [ss, Ls.y, ts, Cs, dx, 0, ex],
+         [Ls.y, ss, ts, Cs, dx, ex, 0]
```

#### 1465. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L9386` → after: `L9284`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R9284) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L9284)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/119.js#L9284) · [Before (L9386)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/119.js#L9386)

```diff
-       return 0 === ss ? -.01 : ss === Ts.t ? Ts.t + fX : ss + fX
+       return 0 === ss ? -.01 : ss === Ls.y ? Ls.y + Jx : ss + Jx
```

#### 1466. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L9392` → after: `L9290`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R9290) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L9290)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/119.js#L9290) · [Before (L9392)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/119.js#L9392)

```diff
-         this.Wd = ss, this.config = null, this.renderCallback = null, this.sampleX = new Float64Array(uX), this.sampleZ = new Float64Array(uX), this.sampleY = new Float64Array(uX), this.sampleAirborne = new Uint8Array(uX), this.worldOffset = [0, 0, 0], this.playerPos = [0, 0, 0], … [truncated]
+         this.mD = ss, this.config = null, this.renderCallback = null, this.sampleX = new Float64Array(jx), this.sampleZ = new Float64Array(jx), this.sampleY = new Float64Array(jx), this.sampleAirborne = new Uint8Array(jx), this.worldOffset = [0, 0, 0], this.playerPos = [0, 0, 0], … [truncated]
```

#### 1467. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L9401` → after: `L9299`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R9299) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L9299)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/119.js#L9299) · [Before (L9401)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/119.js#L9401)

```diff
-         const Ms = iv.d.subscribe("groundArrowPath", (ss => {
+         const Cs = Sz.e.subscribe("groundArrowPath", (ss => {
```

#### 1468. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L9410` → after: `L9308`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R9308) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L9308)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/119.js#L9308) · [Before (L9410)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/119.js#L9410)

```diff
-         this.config = ss, this.renderer.setColour(ss.colour), this.renderCallback || (this.renderCallback = ss => this.onBeforeRender(ss), this.Wd.on("beforeRender", this.renderCallback))
+         this.config = ss, this.renderer.setColour(ss.colour), this.renderCallback || (this.renderCallback = ss => this.onBeforeRender(ss), this.mD.on("beforeRender", this.renderCallback))
```

#### 1469. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L9418` → after: `L9316`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R9316) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L9316)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/119.js#L9316) · [Before (L9418)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/119.js#L9418)

```diff
-         const ss = this.Wd.pE.Iss(this.Wd.iN);
+         const ss = this.mD.jF.Jss(this.mD.RY);
```

#### 1470. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L9420` → after: `L9318`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R9318) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L9318)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/119.js#L9318) · [Before (L9420)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/119.js#L9420)

```diff
-         ts().copy(this.worldOffset, this.Wd.Cd), ts().add(this.playerPos, ss.aMs, this.worldOffset);
+         ws().copy(this.worldOffset, this.mD.Hq), ws().add(this.playerPos, ss.xCs, this.worldOffset);
```

#### 1471. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L9424-L9425` → after: `L9322-L9323`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R9322) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L9322-L9323)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/119.js#L9322-L9323) · [Before (L9424-L9425)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/119.js#L9424-L9425)

```diff
-           as = Ms[2] - this.playerPos[2],
-           Ys = qs * qs + as * as;
+           os = Cs[2] - this.playerPos[2],
+           Es = ts * ts + os * os;
```

#### 1472. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L9429-L9430` → after: `L9327-L9328`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R9327) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L9327-L9328)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/119.js#L9327-L9328) · [Before (L9429-L9430)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/119.js#L9429-L9430)

```diff
-         if (Vv.endAtSolidFace && this.Wd.ZX.dss(Math.floor(Ms[0]), Math.floor(Ms[1]), Math.floor(Ms[2]))) {
-           if (bs -= .5 * this.horizontalDist / Math.max(Math.abs(qs), Math.abs(as)) + .15, bs < .3) return this.renderer.hide(), null
+         if (jz.endAtSolidFace && this.mD.OD.Ass(Math.floor(Cs[0]), Math.floor(Cs[1]), Math.floor(Cs[2]))) {
+           if (Ps -= .5 * this.horizontalDist / Math.max(Math.abs(ts), Math.abs(os)) + .15, Ps < .3) return this.renderer.hide(), null
```

#### 1473. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L9432` → after: `L9330`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R9330) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L9330)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/119.js#L9330) · [Before (L9432)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/119.js#L9432)

```diff
-         return this.clampedDist = Math.min(bs, 100), this.direction[0] = qs / this.horizontalDist, this.direction[1] = as / this.horizontalDist, this.perp[0] = -this.direction[1], this.perp[1] = this.direction[0], this.sampleCount = Math.max(2, Math.ceil(this.clampedDist / 1) + 1 … [truncated]
+         return this.clampedDist = Math.min(Ps, 100), this.direction[0] = ts / this.horizontalDist, this.direction[1] = os / this.horizontalDist, this.perp[0] = -this.direction[1], this.perp[1] = this.direction[0], this.sampleCount = Math.max(2, Math.ceil(this.clampedDist / 1) + 1 … [truncated]
```

#### 1474. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L9436` → after: `L9334`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R9334) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L9334)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/119.js#L9334) · [Before (L9436)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/119.js#L9436)

```diff
-           [qs, Ps, as] = this.playerPos,
+           [ts, ks, os] = this.playerPos,
```

#### 1475. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L9448` → after: `L9346`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R9346) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L9346)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/119.js#L9346) · [Before (L9448)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/119.js#L9448)

```diff
-           is = gs.e.lerp(Bs, Ms[1], Os),
+           Ts = Os.d.lerp(fs, Cs[1], Hs),
```

#### 1476. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L9450` → after: `L9348`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R9348) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L9348)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/119.js#L9348) · [Before (L9450)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/119.js#L9450)

```diff
-         zs[0] = qs, Xs[0] = as, ds[0] = Ps, os[0] = 1;
+         ps[0] = ts, xs[0] = os, Ds[0] = ks, qs[0] = 1;
```

#### 1477. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L9454` → after: `L9352`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R9352) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L9352)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/119.js#L9352) · [Before (L9454)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/119.js#L9454)

```diff
-           zs[gs] = qs + Ys * Ms * ss, Xs[gs] = as + bs * Ms * ss;
+           ps[Os] = ts + Es * Cs * ss, xs[Os] = os + Ps * Cs * ss;
```

#### 1478. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L9461-L9462` → after: `L9359-L9360`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R9359) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L9359-L9360)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/119.js#L9359-L9360) · [Before (L9461-L9462)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/119.js#L9461-L9462)

```diff
-       findSurfaceY(ss, Ms, qs, Ps, as) {
-         const Ys = Math.round(qs + (Ps - qs) * as),
+       findSurfaceY(ss, Cs, ts, ks, os) {
+         const Es = Math.round(ts + (ks - ts) * os),
```

#### 1479. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L9476` → after: `L9374`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R9374) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L9374)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/119.js#L9374) · [Before (L9476)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/119.js#L9476)

```diff
-         return this.Wd.ZX.dss(ss, Ms, qs) && !this.Wd.ZX.dss(ss, Ms + 1, qs)
+         return this.mD.OD.Ass(ss, Cs, ts) && !this.mD.OD.Ass(ss, Cs + 1, ts)
```

#### 1480. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L9479` → after: `L9377`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R9377) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L9377)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/119.js#L9377) · [Before (L9479)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/119.js#L9479)

```diff
-         this.renderCallback && (this.Wd.off("beforeRender", this.renderCallback), this.renderCallback = null), this.renderer.dispose()
+         this.renderCallback && (this.mD.off("beforeRender", this.renderCallback), this.renderCallback = null), this.renderer.dispose()
```

#### 1481. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L9482-L9483` → after: `L9380-L9381`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R9380) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L9380-L9381)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/119.js#L9380-L9381) · [Before (L9482-L9483)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/119.js#L9482-L9483)

```diff
-     var rX = qs(39760),
-       jX = qs(40851);
+     var tD = ts(39877),
+       kD = ts(40887);
```

#### 1482. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L9486-L9488` → after: `L9384-L9386`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R9384) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L9384-L9386)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/119.js#L9384-L9386) · [Before (L9486-L9488)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/119.js#L9486-L9488)

```diff
-         this.Wd = void 0, this.bloxd = void 0, this.bloxdSetBlockNoMulti = (ss, Ms, qs, Ps, as) => {
-           this.bloxd.setBlockNoMulti(ss, Ms, qs, Ps, as)
-         }, this.Wd = ss, this.bloxd = Ms
+         this.mD = void 0, this.bloxd = void 0, this.bloxdSetBlockNoMulti = (ss, Cs, ts, ks, os) => {
+           this.bloxd.setBlockNoMulti(ss, Cs, ts, ks, os)
+         }, this.mD = ss, this.bloxd = Cs
```

#### 1483. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L9490-L9491` → after: `L9388-L9389`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R9388) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L9388-L9389)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/119.js#L9388-L9389) · [Before (L9490-L9491)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/119.js#L9490-L9491)

```diff
-       playerCanPlaceItem(ss, Ms, qs, Ps, as) {
-         if (!(as in jX.g)) return console.error(`Called for non multiblock ${as}`), !1;
+       playerCanPlaceItem(ss, Cs, ts, ks, os) {
+         if (!(os in kD.g)) return console.error(`Called for non multiblock ${os}`), !1;
```

#### 1484. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L9498-L9500` → after: `L9396-L9398`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R9396) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L9396-L9398)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/119.js#L9396-L9398) · [Before (L9498-L9500)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/119.js#L9498-L9500)

```diff
-           of jX.g[as].positions) {
-           const as = this.bloxd.vG(Ms + bs, qs + gs, Ps + vs);
-           if (this.Wd.RPs(as) || !this.bloxd.playerCanChangePos(ss, Ms + bs, qs + gs, Ps + vs, zs.i[Ys].id)) return !1
+           of kD.g[os].positions) {
+           const os = this.bloxd.Av(Cs + Ps, ts + Os, ks + zs);
+           if (this.mD.Oos(os) || !this.bloxd.playerCanChangePos(ss, Cs + Ps, ts + Os, ks + zs, ps.g[Es].id)) return !1
```

#### 1485. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L9508` → after: `L9406`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R9406) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L9406)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/119.js#L9406) · [Before (L9508)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/119.js#L9508)

```diff
-             x: as,
+             x: os,
```

#### 1486. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L9512` → after: `L9410`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R9410) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L9410)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/119.js#L9410) · [Before (L9512)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/119.js#L9512)

```diff
-           of jX.g[Ms].positions) qs.push([ss[0] + as, ss[1] + Ys, ss[2] + bs]);
+           of kD.g[Cs].positions) ts.push([ss[0] + os, ss[1] + Es, ss[2] + Ps]);
```

#### 1487. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L9521` → after: `L9419`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R9419) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L9419)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/119.js#L9419) · [Before (L9521)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/119.js#L9521)

```diff
-               mainMultiblock: as,
+               mainMultiblock: os,
```

#### 1488. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L9533-L9534` → after: `L9431-L9432`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R9431) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L9431-L9432)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/119.js#L9431-L9432) · [Before (L9533-L9534)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/119.js#L9533-L9534)

```diff
-             of jX.g[as].positions) {
-             const as = Ys + vs,
+             of kD.g[os].positions) {
+             const os = Es + zs,
```

#### 1489. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L9537` → after: `L9435`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R9435) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L9435)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/119.js#L9435) · [Before (L9537)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/119.js#L9537)

```diff
-               os = this.bloxd.vG(as, Xs, ds);
+               qs = this.bloxd.Av(os, xs, Ds);
```

#### 1490. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L9541` → after: `L9439`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R9439) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L9439)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/119.js#L9439) · [Before (L9541)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/119.js#L9541)

```diff
-               x: as,
+               x: os,
```

#### 1491. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L9550` → after: `L9448`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R9448) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L9448)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/119.js#L9448) · [Before (L9550)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/119.js#L9550)

```diff
-             block: (0, zs.g)(ss),
+             block: (0, ps.e)(ss),
```

#### 1492. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L9560` → after: `L9458`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R9458) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L9458)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/119.js#L9458) · [Before (L9560)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/119.js#L9560)

```diff
-           mainMultiblock: as,
+           mainMultiblock: os,
```

#### 1493. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L9564` → after: `L9462`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R9462) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L9462)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/119.js#L9462) · [Before (L9564)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/119.js#L9564)

```diff
-         } = jX.c[ss], vs = Ms - Ys, Fs = qs - bs, zs = Ps - gs, Xs = this.bloxd.vG(vs, Fs, zs);
+         } = kD.c[ss], zs = Cs - Es, hs = ts - Ps, ps = ks - Os, xs = this.bloxd.Av(zs, hs, ps);
```

#### 1494. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L9580` → after: `L9478`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R9478) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L9478)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/119.js#L9478) · [Before (L9580)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/119.js#L9580)

```diff
-           mainMultiblock: as,
+           mainMultiblock: os,
```

#### 1495. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L9587` → after: `L9485`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R9485) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L9485)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/119.js#L9485) · [Before (L9587)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/119.js#L9587)

```diff
-         var as;
+         var os;
```

#### 1496. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L9590-L9591` → after: `L9488-L9489`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R9488) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L9488-L9489)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/119.js#L9488-L9489) · [Before (L9590-L9591)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/119.js#L9590-L9591)

```diff
-         const gs = this.bloxd.vG(ss, Ms, qs),
-           vs = null !== (as = this.getRestoredTop(ss, Ms, qs, gs, Ps, bs)) && void 0 !== as ? as : Ps;
+         const Os = this.bloxd.Av(ss, Cs, ts),
+           zs = null !== (os = this.getRestoredTop(ss, Cs, ts, Os, ks, Ps)) && void 0 !== os ? os : ks;
```

#### 1497. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L9595` → after: `L9493`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R9493) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L9493)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/119.js#L9493) · [Before (L9595)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/119.js#L9595)

```diff
-             rootX: as,
+             rootX: os,
```

#### 1498. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L9606` → after: `L9504`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R9504) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L9504)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/119.js#L9504) · [Before (L9606)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/119.js#L9606)

```diff
-             const Ps = as + Ms,
+             const ks = os + Cs,
```

#### 1499. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L9609` → after: `L9507`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R9507) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L9507)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/119.js#L9507) · [Before (L9609)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/119.js#L9609)

```diff
-             this.bloxd.vG(Ps, Fs, zs) === ss && Ys(Ps, Fs, zs, 0, !0)
+             this.bloxd.Av(ks, hs, ps) === ss && Es(ks, hs, ps, 0, !0)
```

#### 1500. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L9615` → after: `L9513`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R9513) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L9513)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/119.js#L9513) · [Before (L9615)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/119.js#L9615)

```diff
-             compX: as,
+             compX: os,
```

#### 1501. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L9626` → after: `L9524`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R9524) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L9524)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/119.js#L9524) · [Before (L9626)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/119.js#L9626)

```diff
-             const Ps = ss + Fs - as,
+             const ks = ss + hs - os,
```

#### 1502. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L9629-L9632` → after: `L9527-L9530`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R9527) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L9527-L9530)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/119.js#L9527-L9530) · [Before (L9629-L9632)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/119.js#L9629-L9632)

```diff
-             if (!this.bloxd.Oss(Ps, os, Bs)) continue;
-             const Os = this.bloxd.vG(Ps, os, Bs),
-               is = !this.Wd.MX.dss(Os);
-             Ys(Ps, os, Bs, zs.i[vs].id, is)
+             if (!this.bloxd.nss(ks, qs, fs)) continue;
+             const Hs = this.bloxd.Av(ks, qs, fs),
+               Ts = !this.mD.gx.Ass(Hs);
+             Es(ks, qs, fs, ps.g[zs].id, Ts)
```

#### 1503. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L9638-L9640` → after: `L9536-L9538`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R9536) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L9536-L9538)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/119.js#L9536-L9538) · [Before (L9638-L9640)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/119.js#L9638-L9640)

```diff
-         var as, Ys;
-         const bs = null === (as = zs.i[Ps]) || void 0 === as ? void 0 : as.attachedTop;
-         return !!bs && (null === (Ys = zs.i[this.bloxd.vG(ss, Ms, qs)]) || void 0 === Ys ? void 0 : Ys.meta.rootId) === zs.i[bs].meta.rootId
+         var os, Es;
+         const Ps = null === (os = ps.g[ks]) || void 0 === os ? void 0 : os.attachedTop;
+         return !!Ps && (null === (Es = ps.g[this.bloxd.Av(ss, Cs, ts)]) || void 0 === Es ? void 0 : Es.meta.rootId) === ps.g[Ps].meta.rootId
```

#### 1504. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L9642` → after: `L9540`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R9540) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L9540)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/119.js#L9540) · [Before (L9642)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/119.js#L9642)

```diff
-       getRestoredTop(ss, Ms, qs, Ps, as, Ys) {
+       getRestoredTop(ss, Cs, ts, ks, os, Es) {
```

#### 1505. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L9644-L9651` → after: `L9542-L9549`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R9542) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L9542-L9549)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/119.js#L9542-L9549) · [Before (L9644-L9651)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/119.js#L9644-L9651)

```diff
-         const gs = zs.i[as],
-           vs = (null === gs || void 0 === gs ? void 0 : gs.attachedTop) && zs.i[gs.attachedTop],
-           Fs = null === (bs = zs.i[Ps]) || void 0 === bs ? void 0 : bs.meta.rootId;
-         if (null === Ys || !vs || Fs === gs.meta.rootId || Fs === vs.meta.rootId || !this.bloxd.Oss(ss, Ms - 1, qs)) return null;
-         const Xs = zs.i[this.bloxd.vG(ss, Ms - 1, qs)];
-         return (null === Xs || void 0 === Xs ? void 0 : Xs.meta.rootId) === gs.meta.rootId ? zs.i[Xs.attachedTop].id : null
-       }
-       updateAttachedTop(ss, Ms, qs, Ps, as, Ys, bs) {
+         const Os = ps.g[os],
+           zs = (null === Os || void 0 === Os ? void 0 : Os.attachedTop) && ps.g[Os.attachedTop],
+           hs = null === (Ps = ps.g[ks]) || void 0 === Ps ? void 0 : Ps.meta.rootId;
+         if (null === Es || !zs || hs === Os.meta.rootId || hs === zs.meta.rootId || !this.bloxd.nss(ss, Cs - 1, ts)) return null;
+         const xs = ps.g[this.bloxd.Av(ss, Cs - 1, ts)];
+         return (null === xs || void 0 === xs ? void 0 : xs.meta.rootId) === Os.meta.rootId ? ps.g[xs.attachedTop].id : null
+       }
+       updateAttachedTop(ss, Cs, ts, ks, os, Es, Ps) {
```

#### 1506. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L9653-L9659` → after: `L9551-L9557`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R9551) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L9551-L9557)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/119.js#L9551-L9557) · [Before (L9653-L9659)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/119.js#L9653-L9659)

```diff
-         const Xs = null === (gs = zs.i[Ps]) || void 0 === gs ? void 0 : gs.attachedTop,
-           ds = null === (vs = zs.i[as]) || void 0 === vs ? void 0 : vs.attachedTop;
-         if (!Xs && !ds || !this.bloxd.Oss(ss, Ms + 1, qs)) return;
-         const os = this.bloxd.vG(ss, Ms + 1, qs),
-           Bs = !!Xs && (null === (Fs = zs.i[os]) || void 0 === Fs ? void 0 : Fs.meta.rootId) === zs.i[Xs].meta.rootId,
-           Os = ds ? zs.i[ds].id : 0;
-         Xs && ds && zs.i[Ps].meta.rootId === zs.i[as].meta.rootId ? Bs && os !== Os && Ys(ss, Ms + 1, qs, Os, !0) : !ds || !Bs && 0 !== os || null !== bs && !this.placerCanAddTop(bs, ss, Ms + 1, qs, Os) ? Bs && Ys(ss, Ms + 1, qs, 0, !0) : Ys(ss, Ms + 1, qs, Os, !0)
+         const xs = null === (Os = ps.g[ks]) || void 0 === Os ? void 0 : Os.attachedTop,
+           Ds = null === (zs = ps.g[os]) || void 0 === zs ? void 0 : zs.attachedTop;
+         if (!xs && !Ds || !this.bloxd.nss(ss, Cs + 1, ts)) return;
+         const qs = this.bloxd.Av(ss, Cs + 1, ts),
+           fs = !!xs && (null === (hs = ps.g[qs]) || void 0 === hs ? void 0 : hs.meta.rootId) === ps.g[xs].meta.rootId,
+           Hs = Ds ? ps.g[Ds].id : 0;
+         xs && Ds && ps.g[ks].meta.rootId === ps.g[os].meta.rootId ? fs && qs !== Hs && Es(ss, Cs + 1, ts, Hs, !0) : !Ds || !fs && 0 !== qs || null !== Ps && !this.placerCanAddTop(Ps, ss, Cs + 1, ts, Hs) ? fs && Es(ss, Cs + 1, ts, 0, !0) : Es(ss, Cs + 1, ts, Hs, !0)
```

#### 1507. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L9661-L9662` → after: `L9559-L9560`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R9559) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L9559-L9560)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/119.js#L9559-L9560) · [Before (L9661-L9662)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/119.js#L9661-L9662)

```diff
-       placerCanAddTop(ss, Ms, qs, Ps, as) {
-         return this.bloxd.playerCanChangePos(ss, Ms, qs, Ps, as) && !this.bloxd.placementOverlapsOwnBody(ss, Ms, qs, Ps, as)
+       placerCanAddTop(ss, Cs, ts, ks, os) {
+         return this.bloxd.playerCanChangePos(ss, Cs, ts, ks, os) && !this.bloxd.placementOverlapsOwnBody(ss, Cs, ts, ks, os)
```

#### 1508. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L9665` → after: `L9563`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R9563) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L9563)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/119.js#L9563) · [Before (L9665)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/119.js#L9665)

```diff
-     var sd = qs(11341);
+     var ED = ts(11610);
```

#### 1509. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L9669` → after: `L9567`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R9567) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L9567)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/119.js#L9567) · [Before (L9669)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/119.js#L9669)

```diff
-       (null === ss || void 0 === ss ? void 0 : ss.chestStr) !== Ts.e || Object.isFrozen(ss) || (ss.chestStr = (0, Ts.B)(ss.chestStr))
+       (null === ss || void 0 === ss ? void 0 : ss.chestStr) !== Ls.g || Object.isFrozen(ss) || (ss.chestStr = (0, Ls.J)(ss.chestStr))
```

#### 1510. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L9680-L9682` → after: `L9578-L9580`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R9578) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L9578-L9580)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/119.js#L9578-L9580) · [Before (L9680-L9682)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/119.js#L9680-L9682)

```diff
-         if (this.storage.get(ss, Ms, qs) && console.error(new Error(`adding chunk x y z ${ss} ${Ms} ${qs} to dataowner that already exists`).stack), 0 === Ps.length) return void this.storage.set(ss, Ms, qs, Md);
-         const as = {};
-         this.storage.set(ss, Ms, qs, as);
+         if (this.storage.get(ss, Cs, ts) && console.error(new Error(`adding chunk x y z ${ss} ${Cs} ${ts} to dataowner that already exists`).stack), 0 === ks.length) return void this.storage.set(ss, Cs, ts, PD);
+         const os = {};
+         this.storage.set(ss, Cs, ts, os);
```

#### 1511. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L9690-L9691` → after: `L9588-L9589`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R9588) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L9588-L9589)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/119.js#L9588-L9589) · [Before (L9690-L9691)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/119.js#L9690-L9691)

```diff
-           const ss = (0, Ts.K)(Ys),
-             Ms = null !== bs && void 0 !== bs ? bs : {
+           const ss = (0, Ls.R)(Es),
+             Cs = null !== Ps && void 0 !== Ps ? Ps : {
```

#### 1512. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L9695` → after: `L9593`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R9593) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L9593)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/119.js#L9593) · [Before (L9695)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/119.js#L9695)

```diff
-           qd(Ms.persisted), as[`${ss[0]}|${ss[1]}|${ss[2]}`] = Ms
+           OD(Cs.persisted), os[`${ss[0]}|${ss[1]}|${ss[2]}`] = Cs
```

#### 1513. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L9703-L9705` → after: `L9601-L9603`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R9601) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L9601-L9603)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/119.js#L9601-L9603) · [Before (L9703-L9705)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/119.js#L9703-L9705)

```diff
-           as = this.storage.get(ss, Ms, qs);
-         for (const Ys in as) {
-           const ss = as[Ys];
+           os = this.storage.get(ss, Cs, ts);
+         for (const Es in os) {
+           const ss = os[Es];
```

#### 1514. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L9707` → after: `L9605`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R9605) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L9605)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/119.js#L9605) · [Before (L9707)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/119.js#L9707)

```diff
-             const [Ms, qs, as] = Ys.split("|"), bs = [Number(Ms), Number(qs), Number(as)];
+             const [Cs, ts, os] = Es.split("|"), Ps = [Number(Cs), Number(ts), Number(os)];
```

#### 1515. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L9718` → after: `L9616`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R9616) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L9616)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/119.js#L9616) · [Before (L9718)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/119.js#L9718)

```diff
-         const as = [],
+         const os = [],
```

#### 1516. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L9724` → after: `L9622`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R9622) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L9622)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/119.js#L9622) · [Before (L9724)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/119.js#L9724)

```diff
-           if ((0, Ts.F)(ss)) console.error("ChunkInfo block at local pos", bs, "was nullish:", ss);
+           if ((0, Ls.N)(ss)) console.error("ChunkInfo block at local pos", Ps, "was nullish:", ss);
```

#### 1517. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L9727` → after: `L9625`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R9625) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L9625)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/119.js#L9625) · [Before (L9727)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/119.js#L9727)

```diff
-             !Ms || Ps && !Ps(vs) || as.push({
+             !Cs || ks && !ks(zs) || os.push({
```

#### 1518. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L9733` → after: `L9631`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R9631) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L9631)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/119.js#L9631) · [Before (L9733)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/119.js#L9733)

```diff
-         return as
+         return os
```

#### 1519. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L9736-L9738` → after: `L9634-L9636`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R9634) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L9634-L9636)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/119.js#L9634-L9636) · [Before (L9736-L9738)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/119.js#L9736-L9738)

```diff
-         const as = this.storage.get(ss, Ms, qs),
-           Ys = [ss * Bs.f.bX, Ms * Bs.f.bX, qs * Bs.f.bX];
-         for (const bs in as) {
+         const os = this.storage.get(ss, Cs, ts),
+           Es = [ss * fs.f.Zx, Cs * fs.f.Zx, ts * fs.f.Zx];
+         for (const Ps in os) {
```

#### 1520. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L9742-L9743` → after: `L9640-L9641`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R9640) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L9640-L9641)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/119.js#L9640-L9641) · [Before (L9742-L9743)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/119.js#L9742-L9743)

```diff
-             as = this.bloxd.vG(qs[0], qs[1], qs[2]);
-           this.bloxd.onBlockRemoved(qs[0], qs[1], qs[2], as, 0, Ps)
+             os = this.bloxd.Av(ts[0], ts[1], ts[2]);
+           this.bloxd.onBlockRemoved(ts[0], ts[1], ts[2], os, 0, ks)
```
