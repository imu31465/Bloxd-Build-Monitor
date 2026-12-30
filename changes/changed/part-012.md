# Changed — Bundle Modifications Report (Part 012 / 135)

- **Updated at**: `2026-12-30T17:22 JST`
- **Part**: `12 / 135` (**426** changed item(s) on this page)
- **Navigation**: [Index (`changes/changed.md`)](../changed.md) · [← Part 011](part-011.md) · [Part 013 →](part-013.md)

## `bloxd.io` · `bundles/bloxd.io/chunks/js/119.js` (49qi7v.a32b8f7a → damc28.c01b215b · continued)

- **File**: `bundles/bloxd.io/chunks/js/119.js` (2827 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050)

#### 298. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L3724-L3727` → after: `L3724-L3727`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R3724) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L3724-L3727)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/119.js#L3724-L3727) · [Before (L3724-L3727)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/119.js#L3724-L3727)

```diff
-                 labelCentreX: null !== (iK = vK.x) && void 0 !== iK ? iK : 0,
-                 labelCentreY: null !== (pK = vK.y) && void 0 !== pK ? pK : 0,
-                 labelWidth: null !== (aK = vK.width) && void 0 !== aK ? aK : 0,
-                 labelHeight: null !== (AK = vK.height) && void 0 !== AK ? AK : 0
+                 labelCentreX: null !== (xw = bw.x) && void 0 !== xw ? xw : 0,
+                 labelCentreY: null !== (sw = bw.y) && void 0 !== sw ? sw : 0,
+                 labelWidth: null !== (Kw = bw.width) && void 0 !== Kw ? Kw : 0,
+                 labelHeight: null !== (ow = bw.height) && void 0 !== ow ? ow : 0
```

#### 299. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L3735-L3736` → after: `L3735-L3736`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R3735) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L3735-L3736)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/119.js#L3735-L3736) · [Before (L3735-L3736)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/119.js#L3735-L3736)

```diff
-             width: null !== (wK = bK.width) && void 0 !== wK ? wK : 0,
-             height: null !== (iK = bK.height) && void 0 !== iK ? iK : 0
+             width: null !== (dw = Tw.width) && void 0 !== dw ? dw : 0,
+             height: null !== (xw = Tw.height) && void 0 !== xw ? xw : 0
```

#### 300. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L3765` → after: `L3765`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R3765) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L3765)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/119.js#L3765) · [Before (L3765)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/119.js#L3765)

```diff
-             transform: `translate(${iK.x} ${iK.y}) scale(${iK.scale})`,
+             transform: `translate(${xw.x} ${xw.y}) scale(${xw.scale})`,
```

#### 301. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L3772` → after: `L3772`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R3772) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L3772)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/119.js#L3772) · [Before (L3772)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/119.js#L3772)

```diff
-                     wK += void 0 === aK ? `M ${iK.x1} ${iK.y}` : np(aK.x2, aK.y, iK.x1, iK.y), wK += ` H ${iK.x2}`
+                     dw += void 0 === Kw ? `M ${xw.x1} ${xw.y}` : wK(Kw.x2, Kw.y, xw.x1, xw.y), dw += ` H ${xw.x2}`
```

#### 302. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L3803` → after: `L3803`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R3803) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L3803)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/119.js#L3803) · [Before (L3803)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/119.js#L3803)

```diff
-               }, `StudioEventGraphEdge-${KK.fromKey}-${KK.toKey}`)
+               }, `StudioEventGraphEdge-${ww.fromKey}-${ww.toKey}`)
```

#### 303. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L3834` → after: `L3834`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R3834) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L3834)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/119.js#L3834) · [Before (L3834)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/119.js#L3834)

```diff
-             }, `StudioEventGraphEdgeLabel-${KK.fromKey}-${KK.toKey}`))), null !== AK && (0, DK.jsx)("path", {
+             }, `StudioEventGraphEdgeLabel-${ww.fromKey}-${ww.toKey}`))), null !== ow && (0, iw.jsx)("path", {
```

#### 304. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L3884-L3885` → after: `L3884-L3885`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R3884) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L3884-L3885)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/119.js#L3884-L3885) · [Before (L3884-L3885)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/119.js#L3884-L3885)

```diff
-           } = (0, tK.C)();
-           return (0, Rp.h)() ? (0, DK.jsx)(vw, {
+           } = (0, Yw.I)();
+           return (0, ts.j)() ? (0, iw.jsx)(md, {
```

#### 305. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L3899` → after: `L3899`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R3899) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L3899)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/119.js#L3899) · [Before (L3899)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/119.js#L3899)

```diff
-               const aK = null !== (pK = KK.nodesByKey.get(wK.key)) && void 0 !== pK ? pK : wK;
+               const Kw = null !== (sw = ww.nodesByKey.get(dw.key)) && void 0 !== sw ? sw : dw;
```

#### 306. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L3912` → after: `L3912`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R3912) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L3912)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/119.js#L3912) · [Before (L3912)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/119.js#L3912)

```diff
-               const VK = null !== (XK = AK.get(aK(pK))) && void 0 !== XK ? XK : function(KK, wK, iK) {
+               const Ow = null !== (vw = ow.get(Kw(sw))) && void 0 !== vw ? vw : function(ww, dw, xw) {
```

#### 307. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L3916-L3917` → after: `L3916-L3917`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R3916) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L3916-L3917)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/119.js#L3916-L3917) · [Before (L3916-L3917)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/119.js#L3916-L3917)

```diff
-                     VK = null !== (pK = iK.nodesByKey.get(KK.fromKey)) && void 0 !== pK ? pK : AK,
-                     rK = null !== (aK = iK.nodesByKey.get(KK.toKey)) && void 0 !== aK ? aK : XK,
+                     Ow = null !== (sw = xw.nodesByKey.get(ww.fromKey)) && void 0 !== sw ? sw : ow,
+                     Ww = null !== (Kw = xw.nodesByKey.get(ww.toKey)) && void 0 !== Kw ? Kw : vw,
```

#### 308. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L4051` → after: `L4051`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R4051) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L4051)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/119.js#L4051) · [Before (L4051)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/119.js#L4051)

```diff
-             vK = null !== iK && void 0 !== iK ? iK : UK,
+             bw = null !== xw && void 0 !== xw ? xw : Hw,
```

#### 309. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L4053` → after: `L4053`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R4053) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L4053)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/119.js#L4053) · [Before (L4053)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/119.js#L4053)

```diff
-             jK = (tK = VK) < .5 ? 4 * tK * tK * tK : 1 - (-2 * tK + 2) ** 3 / 2;
+             Dw = (Yw = Ow) < .5 ? 4 * Yw * Yw * Yw : 1 - (-2 * Yw + 2) ** 3 / 2;
```

#### 310. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L4055` → after: `L4055`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R4055) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L4055)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/119.js#L4055) · [Before (L4055)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/119.js#L4055)

```diff
-           const RK = (0, pK.useMemo)((() => null === KK || null === AK ? KK : Aa(AK.from, KK, jK)), [KK, AK, jK]),
+           const tw = (0, sw.useMemo)((() => null === ww || null === ow ? ww : OK(ow.from, ww, Dw)), [ww, ow, Dw]),
```

#### 311. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L4139` → after: `L4139`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R4139) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L4139)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/119.js#L4139) · [Before (L4139)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/119.js#L4139)

```diff
-               return null !== (pK = KK.nodes.find((KK => Math.abs(wK - KK.centreX) <= KK.width / 2 && Math.abs(iK - KK.centreY) <= KK.height / 2))) && void 0 !== pK ? pK : null
+               return null !== (sw = ww.nodes.find((ww => Math.abs(dw - ww.centreX) <= ww.width / 2 && Math.abs(xw - ww.centreY) <= ww.height / 2))) && void 0 !== sw ? sw : null
```

#### 312. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L4141` → after: `L4141`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R4141) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L4141)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/119.js#L4141) · [Before (L4141)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/119.js#L4141)

```diff
-             OK = null !== MK && MK.key !== (null === YK || void 0 === YK ? void 0 : YK.fromKey) ? MK : null,
+             jw = null !== Aw && Aw.key !== (null === Iw || void 0 === Iw ? void 0 : Iw.fromKey) ? Aw : null,
```

#### 313. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L4153` → after: `L4153`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R4153) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L4153)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/119.js#L4153) · [Before (L4153)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/119.js#L4153)

```diff
-             fK = `M ${KK} ${wK}${np(KK,wK,dK&&null!==OK?OK.centreX-OK.width/2:YK.toX,dK&&null!==OK?OK.centreY:YK.toY)}`
+             qw = `M ${ww} ${dw}${wK(ww,dw,hw&&null!==jw?jw.centreX-jw.width/2:Iw.toX,hw&&null!==jw?jw.centreY:Iw.toY)}`
```

#### 314. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L4164` → after: `L4164`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R4164) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L4164)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/119.js#L4164) · [Before (L4164)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/119.js#L4164)

```diff
-                 return null !== (iK = null === aK || void 0 === aK ? void 0 : aK.toKey) && void 0 !== iK ? iK : null
+                 return null !== (xw = null === Kw || void 0 === Kw ? void 0 : Kw.toKey) && void 0 !== xw ? xw : null
```

#### 315. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L4175` → after: `L4175`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R4175) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L4175)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/119.js#L4175) · [Before (L4175)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/119.js#L4175)

```diff
-             edgeDraftFromKey: null !== (wK = null === YK || void 0 === YK ? void 0 : YK.fromKey) && void 0 !== wK ? wK : null,
+             edgeDraftFromKey: null !== (dw = null === Iw || void 0 === Iw ? void 0 : Iw.fromKey) && void 0 !== dw ? dw : null,
```

#### 316. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L4197` → after: `L4197`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R4197) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L4197)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/119.js#L4197) · [Before (L4197)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/119.js#L4197)

```diff
-                 const QK = null !== (wK = null === (pK = XK.closest("[data-node-key]")) || void 0 === pK ? void 0 : pK.getAttribute("data-node-key")) && void 0 !== wK ? wK : null;
+                 const Sw = null !== (dw = null === (sw = vw.closest("[data-node-key]")) || void 0 === sw ? void 0 : sw.getAttribute("data-node-key")) && void 0 !== dw ? dw : null;
```

#### 317. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L4211` → after: `L4211`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R4211) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L4211)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/119.js#L4211) · [Before (L4211)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/119.js#L4211)

```diff
-                 const WK = null !== (aK = null === (AK = XK.closest("[data-edge-index]")) || void 0 === AK ? void 0 : AK.getAttribute("data-edge-index")) && void 0 !== aK ? aK : null,
+                 const Cw = null !== (Kw = null === (ow = vw.closest("[data-edge-index]")) || void 0 === ow ? void 0 : ow.getAttribute("data-edge-index")) && void 0 !== Kw ? Kw : null,
```

#### 318. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L4287` → after: `L4287`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R4287) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L4287)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/119.js#L4287) · [Before (L4287)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/119.js#L4287)

```diff
-           } = (0, tK.C)(), YK = (0, pK.useMemo)((() => null === AK || 0 === AK.nodes.length ? null : Ka(AK)), [AK]), [gK, IK] = (0, pK.useState)(null), [LK, HK] = (0, pK.useState)(null), [hK, NK] = (0, pK.useState)({
+           } = (0, Yw.I)(), Iw = (0, sw.useMemo)((() => null === ow || 0 === ow.nodes.length ? null : xK(ow)), [ow]), [Pw, yw] = (0, sw.useState)(null), [Ew, fw] = (0, sw.useState)(null), [Jw, pw] = (0, sw.useState)({
```

#### 319. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L4290` → after: `L4290`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R4290) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L4290)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/119.js#L4290) · [Before (L4290)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/119.js#L4290)

```diff
-           }), [bK, CK] = (0, pK.useState)(!1), [JK, MK] = (0, pK.useState)(null), OK = (0, pK.useRef)(null), dK = (0, Rp.B)(), fK = Ua(YK, hK), {
+           }), [Tw, Uw] = (0, sw.useState)(!1), [aw, Aw] = (0, sw.useState)(null), jw = (0, sw.useRef)(null), hw = (0, ts.G)(), qw = mK(Iw, Jw), {
```

#### 320. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L4356` → after: `L4356`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R4356) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L4356)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/119.js#L4356) · [Before (L4356)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/119.js#L4356)

```diff
-                     (0, cp.c)(OK.current)
+                     (0, cs.g)(jw.current)
```

#### 321. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L4391` → after: `L4391`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R4391) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L4391)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/119.js#L4391) · [Before (L4391)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/119.js#L4391)

```diff
-           const kK = bK ? jK : void 0;
+           const Bw = Tw ? Dw : void 0;
```

#### 322. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L4417` → after: `L4417`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R4417) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L4417)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/119.js#L4417) · [Before (L4417)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/119.js#L4417)

```diff
-                 children: bK ? sK : vK
+                 children: Tw ? mw : bw
```

#### 323. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L4449` → after: `L4449`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R4449) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L4449)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/119.js#L4449) · [Before (L4449)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/119.js#L4449)

```diff
-           return KK.nodes.length < sp.m && !ua(wK) && !KK.nodes.some((KK => gp(KK, wK)))
+           return ww.nodes.length < ms.i && !IK(dw) && !ww.nodes.some((ww => Is(ww, dw)))
```

#### 324. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L4453` → after: `L4453`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R4453) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L4453)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/119.js#L4453) · [Before (L4453)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/119.js#L4453)

```diff
-           return [KK.game_category_id, KK.event_type, KK.event_value].some((KK => KK.length > sp.i))
+           return [ww.game_category_id, ww.event_type, ww.event_value].some((ww => ww.length > ms.h))
```

#### 325. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L4506` → after: `L4506`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R4506) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L4506)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/119.js#L4506) · [Before (L4506)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/119.js#L4506)

```diff
-           } = "object" === typeof pK && null !== pK ? pK : {};
+           } = "object" === typeof sw && null !== sw ? sw : {};
```

#### 326. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L4529` → after: `L4529`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R4529) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L4529)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/119.js#L4529) · [Before (L4529)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/119.js#L4529)

```diff
-             } = "object" === typeof WK && null !== WK ? WK : {}, aK = Ia(KK), AK = Ia(pK);
+             } = "object" === typeof Cw && null !== Cw ? Cw : {}, Kw = EK(ww), ow = EK(sw);
```

#### 327. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L4544-L4546` → after: `L4544-L4546`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R4544) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L4544-L4546)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/119.js#L4544-L4546) · [Before (L4544-L4546)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/119.js#L4544-L4546)

```diff
-           return XK.length > sp.m || rK.length > sp.g ? iK(wK("studioEventFlow:importTooLarge", {
-             maxNodes: sp.m,
-             maxEdges: sp.g
+           return vw.length > ms.i || Ww.length > ms.d ? xw(dw("studioEventFlow:importTooLarge", {
+             maxNodes: ms.i,
+             maxEdges: ms.d
```

#### 328. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L4663` → after: `L4663`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R4663) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L4663)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/119.js#L4663) · [Before (L4663)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/119.js#L4663)

```diff
-           const wK = ("" === KK.event_value ? KK.event_type : `${KK.event_type}_${KK.event_value}`).toLowerCase().replace(/[\s-]+/g, "_"),
+           const dw = ("" === ww.event_value ? ww.event_type : `${ww.event_type}_${ww.event_value}`).toLowerCase().replace(/[\s-]+/g, "_"),
```

#### 329. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L4686` → after: `L4686`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R4686) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L4686)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/119.js#L4686) · [Before (L4686)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/119.js#L4686)

```diff
-           return Math.max(0, null !== (pK = null === (aK = KK[wK]) || void 0 === aK ? void 0 : aK[iK]) && void 0 !== pK ? pK : 0)
+           return Math.max(0, null !== (sw = null === (Kw = ww[dw]) || void 0 === Kw ? void 0 : Kw[xw]) && void 0 !== sw ? sw : 0)
```

#### 330. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L4746-L4749` → after: `L4746-L4749`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R4746) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L4746-L4749)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/119.js#L4746-L4749) · [Before (L4746-L4749)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/119.js#L4746-L4749)

```diff
-             AK = pK.map(sp.o),
-             XK = (0, sp.s)(AK, aK.map((KK => ({
-               fromKey: (0, sp.o)(KK.from),
-               toKey: (0, sp.o)(KK.to)
+             ow = sw.map(ms.j),
+             vw = (0, ms.k)(ow, Kw.map((ww => ({
+               fromKey: (0, ms.j)(ww.from),
+               toKey: (0, ms.j)(ww.to)
```

#### 331. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L4760` → after: `L4760`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R4760) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L4760)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/119.js#L4760) · [Before (L4760)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/119.js#L4760)

```diff
-             resultKeys: AK.map((KK => `${VK}|${XK.get(KK)}`))
+             resultKeys: ow.map((ww => `${Ow}|${vw.get(ww)}`))
```

#### 332. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L4784` → after: `L4784`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R4784) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L4784)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/119.js#L4784) · [Before (L4784)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/119.js#L4784)

```diff
-           return Array.from(wK.keys()).every((KK => iK.has(KK))) ? wK : new Map(Array.from(wK).filter((KK => {
+           return Array.from(dw.keys()).every((ww => xw.has(ww))) ? dw : new Map(Array.from(dw).filter((ww => {
```

#### 333. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L4810` → after: `L4810`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R4810) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L4810)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/119.js#L4810) · [Before (L4810)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/119.js#L4810)

```diff
-             return wK.size > 1 ? `${KK.game_category_id} / ${iK}` : iK
+             return dw.size > 1 ? `${ww.game_category_id} / ${xw}` : xw
```

#### 334. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L4816` → after: `L4816`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R4816) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L4816)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/119.js#L4816) · [Before (L4816)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/119.js#L4816)

```diff
-             const iK = wK.get((0, sp.o)(KK));
+             const xw = dw.get((0, ms.j)(ww));
```

#### 335. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L4824` → after: `L4824`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R4824) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L4824)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/119.js#L4824) · [Before (L4824)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/119.js#L4824)

```diff
-               edgeCounts: null !== (wK = null === (pK = iK(KK.to)) || void 0 === pK ? void 0 : pK.incomingEdges.get((0, sp.o)(KK.from))) && void 0 !== wK ? wK : null
+               edgeCounts: null !== (dw = null === (sw = xw(ww.to)) || void 0 === sw ? void 0 : sw.incomingEdges.get((0, ms.j)(ww.from))) && void 0 !== dw ? dw : null
```

#### 336. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L4840` → after: `L4840`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R4840) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L4840)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/119.js#L4840) · [Before (L4840)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/119.js#L4840)

```diff
-           const iK = (KK, wK) => null !== wK && Object.hasOwn(KK, wK) ? wK : Object.keys(KK).sort()[0];
+           const xw = (ww, dw) => null !== dw && Object.hasOwn(ww, dw) ? dw : Object.keys(ww).sort()[0];
```

#### 337. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L4864` → after: `L4864`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R4864) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L4864)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/119.js#L4864) · [Before (L4864)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/119.js#L4864)

```diff
-           return void 0 !== AK ? AK : iK && null !== wK ? {
+           return void 0 !== ow ? ow : xw && null !== dw ? {
```

#### 338. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L4867` → after: `L4867`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R4867) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L4867)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/119.js#L4867) · [Before (L4867)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/119.js#L4867)

```diff
-           } : null !== (aK = KK[0]) && void 0 !== aK ? aK : null
+           } : null !== (Kw = ww[0]) && void 0 !== Kw ? Kw : null
```

#### 339. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L4879` → after: `L4879`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R4879) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L4879)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/119.js#L4879) · [Before (L4879)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/119.js#L4879)

```diff
-             cD: WK,
+             gJ: Cw,
```

#### 340. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L4886` → after: `L4886`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R4886) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L4886)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/119.js#L4886) · [Before (L4886)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/119.js#L4886)

```diff
-           } = (0, tK.C)(), RK = jK("general:default"), cK = (0, pK.useCallback)((KK => "" === KK ? RK : KK), [RK]), PK = (0, pK.useCallback)((KK => Za(KK, jK)), [jK]);
+           } = (0, Yw.I)(), tw = Dw("general:default"), Mw = (0, sw.useCallback)((ww => "" === ww ? tw : ww), [tw]), nw = (0, sw.useCallback)((ww => QK(ww, Dw)), [Dw]);
```

#### 341. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L4899` → after: `L4899`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R4899) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L4899)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/119.js#L4899) · [Before (L4899)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/119.js#L4899)

```diff
-             LK = null === IK ? null : null !== (wK = null === aK || void 0 === aK ? void 0 : aK[IK.value]) && void 0 !== wK ? wK : null,
+             Ew = null === yw ? null : null !== (dw = null === Kw || void 0 === Kw ? void 0 : Kw[yw.value]) && void 0 !== dw ? dw : null,
```

#### 342. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L4902` → after: `L4902`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R4902) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L4902)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/119.js#L4902) · [Before (L4902)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/119.js#L4902)

```diff
-             NK = null === hK ? null : null !== (iK = null === LK || void 0 === LK ? void 0 : LK[hK.value]) && void 0 !== iK ? iK : null,
+             pw = null === Jw ? null : null !== (xw = null === Ew || void 0 === Ew ? void 0 : Ew[Jw.value]) && void 0 !== xw ? xw : null,
```

#### 343. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L4918` → after: `L4918`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R4918) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L4918)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/119.js#L4918) · [Before (L4918)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/119.js#L4918)

```diff
-           const dK = KK => (0, DK.jsx)(yK.d, {
+           const hw = ww => (0, iw.jsx)(Rw.g, {
```

#### 344. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L4931` → after: `L4931`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R4931) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L4931)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/119.js#L4931) · [Before (L4931)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/119.js#L4931)

```diff
-             children: [dK((0, DK.jsx)(BK.d, {
+             children: [hw((0, iw.jsx)(wd.c, {
```

#### 345. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L4945` → after: `L4945`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R4945) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L4945)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/119.js#L4945) · [Before (L4945)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/119.js#L4945)

```diff
-             })), OK(HK, uK.eventType, qK) && dK((0, DK.jsx)(BK.d, {
+             })), jw(fw, Vw.eventType, Nw) && hw((0, iw.jsx)(wd.c, {
```

#### 346. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L4956` → after: `L4956`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R4956) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L4956)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/119.js#L4956) · [Before (L4956)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/119.js#L4956)

```diff
-             })), OK(bK, uK.eventValue, VK) && (0, DK.jsx)(BK.d, {
+             })), jw(Tw, Vw.eventValue, Ow) && (0, iw.jsx)(wd.c, {
```

#### 347. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L4965` → after: `L4965`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R4965) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L4965)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/119.js#L4965) · [Before (L4965)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/119.js#L4965)

```diff
-             }), void 0 !== WK && (0, DK.jsx)(YK._, {
+             }), void 0 !== Cw && (0, iw.jsx)(Iw.Y, {
```

#### 348. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L4971` → after: `L4971`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R4971) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L4971)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/119.js#L4971) · [Before (L4971)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/119.js#L4971)

```diff
-             }), void 0 !== vK && (0, DK.jsx)(YK._, {
+             }), void 0 !== bw && (0, iw.jsx)(Iw.Y, {
```

#### 349. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L5029` → after: `L5029`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R5029) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L5029)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/119.js#L5029) · [Before (L5029)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/119.js#L5029)

```diff
-           } = (0, tK.C)(), {
+           } = (0, Yw.I)(), {
```

#### 350. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L5031` → after: `L5031`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R5031) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L5031)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/119.js#L5031) · [Before (L5031)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/119.js#L5031)

```diff
-           } = (0, RK.c)(), PK = function(KK) {
+           } = (0, tw.b)(), nw = function(ww) {
```

#### 351. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L5040` → after: `L5040`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R5040) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L5040)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/119.js#L5040) · [Before (L5040)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/119.js#L5040)

```diff
-             } = (0, RK.c)(), VK = (0, pK.useMemo)((() => Ma(wK, iK, aK)), [wK, iK, aK]), [rK, QK] = (0, pK.useState)(new Map), [WK, UK] = (0, pK.useState)(null), [vK, sK] = (0, pK.useState)(!1), jK = (0, pK.useRef)(VK), tK = (0, pK.useRef)(null);
+             } = (0, tw.b)(), Ow = (0, sw.useMemo)((() => jK(dw, xw, Kw)), [dw, xw, Kw]), [Ww, Sw] = (0, sw.useState)(new Map), [Cw, Hw] = (0, sw.useState)(null), [bw, mw] = (0, sw.useState)(!1), Dw = (0, sw.useRef)(Ow), Yw = (0, sw.useRef)(null);
```

#### 352. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L5051` → after: `L5051`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R5051) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L5051)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/119.js#L5051) · [Before (L5051)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/119.js#L5051)

```diff
-                 sK(!0), xK.c.getGameEventFlow(XK, {
+                 mw(!0), Qw.e.getGameEventFlow(vw, {
```

#### 353. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L5057` → after: `L5057`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R5057) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L5057)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/119.js#L5057) · [Before (L5057)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/119.js#L5057)

```diff
-                   tK.current = KK.countsVersion, QK((KK => da(jK.current, new Map([...iK ? KK : [], ...wK]))))
+                   Yw.current = ww.countsVersion, Sw((ww => qK(Dw.current, new Map([...xw ? ww : [], ...dw]))))
```

#### 354. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L5110` → after: `L5110`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R5110) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L5110)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/119.js#L5110) · [Before (L5110)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/119.js#L5110)

```diff
-             NK = rK.nodes.some((KK => KK.game_category_id === sp.e)),
+             pw = Ww.nodes.some((ww => ww.game_category_id === ms.b)),
```

#### 355. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L5114` → after: `L5114`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R5114) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L5114)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/119.js#L5114) · [Before (L5114)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/119.js#L5114)

```diff
-                 return wK !== sp.e && wK !== pp
+                 return dw !== ms.b && dw !== ss
```

#### 356. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L5121` → after: `L5121`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R5121) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L5121)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/119.js#L5121) · [Before (L5121)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/119.js#L5121)

```diff
-               cD: KK => {
+               gJ: ww => {
```

#### 357. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L5131` → after: `L5131`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R5131) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L5131)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/119.js#L5131) · [Before (L5131)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/119.js#L5131)

```diff
-             JK = rK.nodes.length >= sp.m,
+             aw = Ww.nodes.length >= ms.i,
```

#### 358. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L5137` → after: `L5137`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R5137) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L5137)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/119.js#L5137) · [Before (L5137)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/119.js#L5137)

```diff
-                     maxNodes: sp.m
+                     maxNodes: ms.i
```

#### 359. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L5142` → after: `L5142`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R5142) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L5142)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/119.js#L5142) · [Before (L5142)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/119.js#L5142)

```diff
-                 }), (0, DK.jsx)(YK._, {
+                 }), (0, iw.jsx)(Iw.Y, {
```

#### 360. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L5150` → after: `L5150`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R5150) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L5150)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/119.js#L5150) · [Before (L5150)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/119.js#L5150)

```diff
-                     }), xK.c.getGameEventPairCounts(cK, {
+                     }), Qw.e.getGameEventPairCounts(Mw, {
```

#### 361. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L5175` → after: `L5175`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R5175) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L5175)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/119.js#L5175) · [Before (L5175)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/119.js#L5175)

```diff
-                           edges: wK.slice(0, sp.g)
+                           edges: dw.slice(0, ms.d)
```

#### 362. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L5198` → after: `L5198`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R5198) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L5198)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/119.js#L5198) · [Before (L5198)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/119.js#L5198)

```diff
-                 }), (0, DK.jsx)(YK._, {
+                 }), (0, iw.jsx)(Iw.Y, {
```

#### 363. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L5219` → after: `L5219`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R5219) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L5219)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/119.js#L5219) · [Before (L5219)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/119.js#L5219)

```diff
-                 }), (0, DK.jsx)(YK._, {
+                 }), (0, iw.jsx)(Iw.Y, {
```

#### 364. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L5247-L5248` → after: `L5247-L5248`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R5247) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L5247-L5248)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/119.js#L5247-L5248) · [Before (L5247-L5248)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/119.js#L5247-L5248)

```diff
-                   const wK = ((KK, wK) => `${wK>=Ga?"~":""}${(0,QK.I)(KK)}`)(KK.playerCount, KK.relativeError);
-                   return null === KK.medianFirstPlaytimeMs ? wK : `${wK} \xb7 ${(0,Aw.A)(KK.medianFirstPlaytimeMs)}`
+                   const dw = ((ww, dw) => `${dw>=XK?"~":""}${(0,Sw.J)(ww)}`)(ww.playerCount, ww.relativeError);
+                   return null === ww.medianFirstPlaytimeMs ? dw : `${dw} \xb7 ${(0,vd.t)(ww.medianFirstPlaytimeMs)}`
```

#### 365. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L5253` → after: `L5253`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R5253) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L5253)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/119.js#L5253) · [Before (L5253)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/119.js#L5253)

```diff
-                       time: (0, Aw.A)(wK.medianFirstPlaytimeMs)
+                       time: (0, vd.t)(dw.medianFirstPlaytimeMs)
```

#### 366. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L5257` → after: `L5257`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R5257) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L5257)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/119.js#L5257) · [Before (L5257)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/119.js#L5257)

```diff
-                       return iK < Ea ? pK : `${pK} ${jK("studioEventFlow:uncertain",{error:ka(iK)})}`
+                       return xw < BK ? sw : `${sw} ${Dw("studioEventFlow:uncertain",{error:LK(xw)})}`
```

#### 367. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L5259` → after: `L5259`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R5259) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L5259)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/119.js#L5259) · [Before (L5259)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/119.js#L5259)

```diff
-                   return null === pK ? aK : `${aK} ${pK}`
+                   return null === sw ? Kw : `${Kw} ${sw}`
```

#### 368. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L5261` → after: `L5261`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R5261) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L5261)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/119.js#L5261) · [Before (L5261)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/119.js#L5261)

```diff
-                 edgeLabel: KK => null === KK ? "\u2026" : null === KK.medianDeltaMs ? "\u2013" : (0, Aw.A)(KK.medianDeltaMs),
+                 edgeLabel: ww => null === ww ? "\u2026" : null === ww.medianDeltaMs ? "\u2013" : (0, vd.t)(ww.medianDeltaMs),
```

#### 369. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L5265` → after: `L5265`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R5265) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L5265)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/119.js#L5265) · [Before (L5265)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/119.js#L5265)

```diff
-                   return null !== iK && !iK.isStale && null !== iK.playerCount && iK.playerCount > 0 && (pK = `${pK} ${jK("studioEventFlow:edgeShare",{share:ka(wK.playerCount/iK.playerCount)})}`), null === wK.medianDeltaMs ? pK : `${pK} ${jK("studioEventFlow:edgeTime",{time:(0,Aw … [truncated]
+                   return null !== xw && !xw.isStale && null !== xw.playerCount && xw.playerCount > 0 && (sw = `${sw} ${Dw("studioEventFlow:edgeShare",{share:LK(dw.playerCount/xw.playerCount)})}`), null === dw.medianDeltaMs ? sw : `${sw} ${Dw("studioEventFlow:edgeTime",{time:(0,vd … [truncated]
```

#### 370. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L5273` → after: `L5273`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R5273) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L5273)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/119.js#L5273) · [Before (L5273)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/119.js#L5273)

```diff
-                   return null !== (iK = wK.get((0, sp.o)(KK))) && void 0 !== iK ? iK : null
+                   return null !== (xw = dw.get((0, ms.j)(ww))) && void 0 !== xw ? xw : null
```

#### 371. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L5289` → after: `L5289`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R5289) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L5289)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/119.js#L5289) · [Before (L5289)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/119.js#L5289)

```diff
-                       XK = null !== (wK = null === AK || void 0 === AK ? void 0 : AK.incomingEdges.get((0, sp.o)(KK.from))) && void 0 !== wK ? wK : null;
+                       vw = null !== (dw = null === ow || void 0 === ow ? void 0 : ow.incomingEdges.get((0, ms.j)(ww.from))) && void 0 !== dw ? dw : null;
```

#### 372. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L5292` → after: `L5292`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R5292) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L5292)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/119.js#L5292) · [Before (L5292)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/119.js#L5292)

```diff
-                       value: null !== (aK = null === XK || void 0 === XK ? void 0 : XK.playerCount) && void 0 !== aK ? aK : null,
+                       value: null !== (Kw = null === vw || void 0 === vw ? void 0 : vw.playerCount) && void 0 !== Kw ? Kw : null,
```

#### 373. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L5300` → after: `L5300`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R5300) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L5300)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/119.js#L5300) · [Before (L5300)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/119.js#L5300)

```diff
-               return null === sK ? KK : {
+               return null === mw ? ww : {
```

#### 374. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L5311` → after: `L5311`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R5311) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L5311)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/119.js#L5311) · [Before (L5311)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/119.js#L5311)

```diff
-             status: (0, rp.d)(AK),
+             status: (0, Ws.b)(ow),
```

#### 375. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L5317` → after: `L5317`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R5317) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L5317)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/119.js#L5317) · [Before (L5317)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/119.js#L5317)

```diff
-                   children: [(0, DK.jsx)(tp.d, {
+                   children: [(0, iw.jsx)(Ys.e, {
```

#### 376. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L5324` → after: `L5324`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R5324) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L5324)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/119.js#L5324) · [Before (L5324)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/119.js#L5324)

```diff
-                 }), (0, DK.jsx)(yK.b, {
+                 }), (0, iw.jsx)(Rw.e, {
```

#### 377. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L5337` → after: `L5337`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R5337) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L5337)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/119.js#L5337) · [Before (L5337)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/119.js#L5337)

```diff
-                 }), (0, DK.jsx)(YK._, {
+                 }), (0, iw.jsx)(Iw.Y, {
```

#### 378. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L5350` → after: `L5350`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R5350) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L5350)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/119.js#L5350) · [Before (L5350)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/119.js#L5350)

```diff
-               }), `${wK} event flow.json`)
+               }), `${dw} event flow.json`)
```

#### 379. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L5364-L5365` → after: `L5364-L5365`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R5364) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L5364-L5365)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/119.js#L5364-L5365) · [Before (L5364-L5365)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/119.js#L5364-L5365)

```diff
-                     const rK = null !== (wK = null === VK || void 0 === VK ? void 0 : VK.playerCount) && void 0 !== wK ? wK : null,
-                       QK = null !== (pK = null === XK || void 0 === XK ? void 0 : XK.playerCount) && void 0 !== pK ? pK : null,
+                     const Ww = null !== (dw = null === Ow || void 0 === Ow ? void 0 : Ow.playerCount) && void 0 !== dw ? dw : null,
+                       Sw = null !== (sw = null === vw || void 0 === vw ? void 0 : vw.playerCount) && void 0 !== sw ? sw : null,
```

#### 380. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L5367` → after: `L5367`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R5367) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L5367)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/119.js#L5367) · [Before (L5367)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/119.js#L5367)

```diff
-                     return [iK(AK.from), iK(AK.to), null !== (aK = null === VK || void 0 === VK ? void 0 : VK.medianDeltaMs) && void 0 !== aK ? aK : null, WK]
+                     return [xw(ow.from), xw(ow.to), null !== (Kw = null === Ow || void 0 === Ow ? void 0 : Ow.medianDeltaMs) && void 0 !== Kw ? Kw : null, Cw]
```

#### 381. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L5379` → after: `L5379`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R5379) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L5379)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/119.js#L5379) · [Before (L5379)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/119.js#L5379)

```diff
-                 return KK.edges.length >= sp.g ? KK : {
+                 return ww.edges.length >= ms.d ? ww : {
```

#### 382. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L5431` → after: `L5431`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R5431) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L5431)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/119.js#L5431) · [Before (L5431)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/119.js#L5431)

```diff
-             if (Math.abs(wK) >= iK) return `${Number((wK/pK).toPrecision(3)).toLocaleString("en-GB")}${aK}`;
+             if (Math.abs(dw) >= xw) return `${Number((dw/sw).toPrecision(3)).toLocaleString("en-GB")}${Kw}`;
```

#### 383. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L5438` → after: `L5438`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R5438) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L5438)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/119.js#L5438) · [Before (L5438)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/119.js#L5438)

```diff
-           return wK >= 60 ? `${KK} min-${wK/60} h` : `${KK}-${wK} min`
+           return dw >= 60 ? `${ww} min-${dw/60} h` : `${ww}-${dw} min`
```

#### 384. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L5447` → after: `L5447`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R5447) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L5447)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/119.js#L5447) · [Before (L5447)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/119.js#L5447)

```diff
-           return `${KK} / ${""===wK?iK:wK}`
+           return `${ww} / ${""===dw?xw:dw}`
```

#### 385. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L5457` → after: `L5457`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R5457) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L5457)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/119.js#L5457) · [Before (L5457)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/119.js#L5457)

```diff
-           if (void 0 !== wK) return (0, Aw.J)(wK, aA);
+           if (void 0 !== dw) return (0, vd.G)(dw, Oo);
```

#### 386. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L5463` → after: `L5463`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R5463) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L5463)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/119.js#L5463) · [Before (L5463)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/119.js#L5463)

```diff
-           return (0, Aw.K)(pK, aA, !0) + (iK ? WA : 0)
+           return (0, vd.H)(sw, Oo, !0) + (xw ? mo : 0)
```

#### 387. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L5500` → after: `L5500`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R5500) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L5500)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/119.js#L5500) · [Before (L5500)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/119.js#L5500)

```diff
-           return (0, DK.jsxs)(uw.d, {
+           return (0, iw.jsxs)(nd.e, {
```

#### 388. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L5517` → after: `L5517`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R5517) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L5517)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/119.js#L5517) · [Before (L5517)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/119.js#L5517)

```diff
-           } = (0, tK.C)();
+           } = (0, Yw.I)();
```

#### 389. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L5523` → after: `L5523`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R5523) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L5523)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/119.js#L5523) · [Before (L5523)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/119.js#L5523)

```diff
-         var tA = iK(10080);
+         var Mo = xw(9905);
```

#### 390. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L5549` → after: `L5549`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R5549) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L5549)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/119.js#L5549) · [Before (L5549)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/119.js#L5549)

```diff
-           } = (0, tK.C)();
+           } = (0, Yw.I)();
```

#### 391. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L5564` → after: `L5564`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R5564) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L5564)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/119.js#L5564) · [Before (L5564)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/119.js#L5564)

```diff
-           return [null !== (wK = null === KK || void 0 === KK ? void 0 : KK.median) && void 0 !== wK ? wK : null, null !== (iK = null === KK || void 0 === KK ? void 0 : KK.p25) && void 0 !== iK ? iK : null, null !== (pK = null === KK || void 0 === KK ? void 0 : KK.p75) && void 0  … [truncated]
+           return [null !== (dw = null === ww || void 0 === ww ? void 0 : ww.median) && void 0 !== dw ? dw : null, null !== (xw = null === ww || void 0 === ww ? void 0 : ww.p25) && void 0 !== xw ? xw : null, null !== (sw = null === ww || void 0 === ww ? void 0 : ww.p75) && void 0  … [truncated]
```

#### 392. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L5575-L5576` → after: `L5575-L5576`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R5575) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L5575-L5576)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/119.js#L5575-L5576) · [Before (L5575-L5576)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/119.js#L5575-L5576)

```diff
-               VK = null !== (iK = [...PA].reverse().find((KK => KK <= aK))) && void 0 !== iK ? iK : 0,
-               rK = null !== (pK = PA.find((KK => KK >= AK))) && void 0 !== pK ? pK : AK;
+               Ow = null !== (xw = [...Io].reverse().find((ww => ww <= Kw))) && void 0 !== xw ? xw : 0,
+               Ww = null !== (sw = Io.find((ww => ww >= ow))) && void 0 !== sw ? sw : ow;
```

#### 393. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L5596` → after: `L5596`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R5596) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L5596)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/119.js#L5596) · [Before (L5596)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/119.js#L5596)

```diff
-           } = (0, tK.C)(), XK = [{
+           } = (0, Yw.I)(), vw = [{
```

#### 394. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L5626` → after: `L5626`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R5626) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L5626)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/119.js#L5626) · [Before (L5626)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/119.js#L5626)

```diff
-           } = (0, tK.C)(), VK = iK.length - 1, rK = iK.map(((KK, wK) => {
+           } = (0, Yw.I)(), Ow = xw.length - 1, Ww = xw.map(((ww, dw) => {
```

#### 395. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L5639` → after: `L5639`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R5639) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L5639)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/119.js#L5639) · [Before (L5639)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/119.js#L5639)

```diff
-               partialWhisker: QK ? rK : null,
+               partialWhisker: Sw ? Ww : null,
```

#### 396. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L5643` → after: `L5643`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R5643) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L5643)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/119.js#L5643) · [Before (L5643)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/119.js#L5643)

```diff
-           return (0, DK.jsx)(zK.d, {
+           return (0, iw.jsx)(zw.b, {
```

#### 397. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L5649` → after: `L5649`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R5649) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L5649)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/119.js#L5649) · [Before (L5649)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/119.js#L5649)

```diff
-               children: [(0, DK.jsx)(mK.d, {
+               children: [(0, iw.jsx)(Gw.c, {
```

#### 398. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L5657` → after: `L5657`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R5657) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L5657)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/119.js#L5657) · [Before (L5657)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/119.js#L5657)

```diff
-                 wv: {
+                 rb: {
```

#### 399. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L5662` → after: `L5662`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R5662) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L5662)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/119.js#L5662) · [Before (L5662)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/119.js#L5662)

```diff
-               }), (0, DK.jsx)(GK.b, {
+               }), (0, iw.jsx)(Zw.e, {
```

#### 400. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L5664` → after: `L5664`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R5664) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L5664)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/119.js#L5664) · [Before (L5664)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/119.js#L5664)

```diff
-                 wv: {
+                 rb: {
```

#### 401. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L5671` → after: `L5671`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R5671) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L5671)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/119.js#L5671) · [Before (L5671)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/119.js#L5671)

```diff
-               }), (0, DK.jsx)(EK.c, {
+               }), (0, iw.jsx)(Xw.b, {
```

#### 402. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L5693` → after: `L5693`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R5693) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L5693)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/119.js#L5693) · [Before (L5693)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/119.js#L5693)

```diff
-               }), (0, DK.jsx)(kK.d, {
+               }), (0, iw.jsx)(Bw.c, {
```

#### 403. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L5701` → after: `L5701`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R5701) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L5701)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/119.js#L5701) · [Before (L5701)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/119.js#L5701)

```diff
-               }), (0, DK.jsx)(kK.d, {
+               }), (0, iw.jsx)(Bw.c, {
```

#### 404. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L5709` → after: `L5709`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R5709) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L5709)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/119.js#L5709) · [Before (L5709)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/119.js#L5709)

```diff
-               }), (0, DK.jsx)(lK.d, {
+               }), (0, iw.jsx)(Lw.c, {
```

#### 405. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L5719` → after: `L5719`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R5719) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L5719)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/119.js#L5719) · [Before (L5719)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/119.js#L5719)

```diff
-               }), (0, DK.jsx)(lK.d, {
+               }), (0, iw.jsx)(Lw.c, {
```

#### 406. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L5734` → after: `L5734`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R5734) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L5734)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/119.js#L5734) · [Before (L5734)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/119.js#L5734)

```diff
-                 children: (0, DK.jsx)(tA.d, {
+                 children: (0, iw.jsx)(Mo.e, {
```

#### 407. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L5742` → after: `L5742`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R5742) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L5742)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/119.js#L5742) · [Before (L5742)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/119.js#L5742)

```diff
-               }), (0, DK.jsx)(lK.d, {
+               }), (0, iw.jsx)(Lw.c, {
```

#### 408. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L5757` → after: `L5757`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R5757) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L5757)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/119.js#L5757) · [Before (L5757)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/119.js#L5757)

```diff
-                 children: (0, DK.jsx)(tA.d, {
+                 children: (0, iw.jsx)(Mo.e, {
```

#### 409. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L5783` → after: `L5783`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R5783) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L5783)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/119.js#L5783) · [Before (L5783)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/119.js#L5783)

```diff
-           } = (0, tK.C)(), [rK, QK] = (0, pK.useState)("minute"), WK = IA(aK), {
+           } = (0, Yw.I)(), [Ww, Sw] = (0, sw.useState)("minute"), Cw = fo(Kw), {
```

#### 410. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L5825` → after: `L5825`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R5825) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L5825)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/119.js#L5825) · [Before (L5825)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/119.js#L5825)

```diff
-               children: [(0, DK.jsx)(YK._, {
+               children: [(0, iw.jsx)(Iw.Y, {
```

#### 411. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L5831` → after: `L5831`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R5831) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L5831)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/119.js#L5831) · [Before (L5831)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/119.js#L5831)

```diff
-               }), (0, DK.jsx)(YK._, {
+               }), (0, iw.jsx)(Iw.Y, {
```

#### 412. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L5842` → after: `L5842`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R5842) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L5842)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/119.js#L5842) · [Before (L5842)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/119.js#L5842)

```diff
-                 children: [(0, DK.jsx)(tp.d, {
+                 children: [(0, iw.jsx)(Ys.e, {
```

#### 413. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L5849` → after: `L5849`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R5849) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L5849)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/119.js#L5849) · [Before (L5849)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/119.js#L5849)

```diff
-               }), (0, DK.jsx)(yK.b, {
+               }), (0, iw.jsx)(Rw.e, {
```

#### 414. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L5880` → after: `L5880`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R5880) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L5880)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/119.js#L5880) · [Before (L5880)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/119.js#L5880)

```diff
-           return MA(KK, 10 * KK).find((iK => wK ? iK >= KK : iK > KK))
+           return ho(ww, 10 * ww).find((xw => dw ? xw >= ww : xw > ww))
```

#### 415. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L5901` → after: `L5901`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R5901) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L5901)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/119.js#L5901) · [Before (L5901)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/119.js#L5901)

```diff
-           } = (0, tK.C)(), {
+           } = (0, Yw.I)(), {
```

#### 416. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L5904` → after: `L5904`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R5904) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L5904)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/119.js#L5904) · [Before (L5904)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/119.js#L5904)

```diff
-           } = (0, RK.c)(), QK = AK ? "latest" : "total", WK = (0, rp.h)((() => xK.c.getGameEventValueSpread(VK, {
+           } = (0, tw.b)(), Sw = ow ? "latest" : "total", Cw = (0, Ws.e)((() => Qw.e.getGameEventValueSpread(Ow, {
```

#### 417. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L5910-L5911` → after: `L5910-L5911`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R5910) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L5910-L5911)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/119.js#L5910-L5911) · [Before (L5910-L5911)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/119.js#L5910-L5911)

```diff
-           })), [iK, pK.gameCategory, pK.eventType, pK.eventValue, QK], !rK, "Failed to load game event value spread"), UK = "loaded" === WK.status ? WK.data : null, vK = (null !== (wK = null === UK || void 0 === UK ? void 0 : UK.bins) && void 0 !== wK ? wK : []).map(((KK, wK) =>  … [truncated]
-             let iK = `${aA(KK.from)} \u2013 ${aA(KK.to)}`;
+           })), [xw, sw.gameCategory, sw.eventType, sw.eventValue, Sw], !Ww, "Failed to load game event value spread"), Hw = "loaded" === Cw.status ? Cw.data : null, bw = (null !== (dw = null === Hw || void 0 === Hw ? void 0 : Hw.bins) && void 0 !== dw ? dw : []).map(((ww, dw) =>  … [truncated]
+             let xw = `${Oo(ww.from)} \u2013 ${Oo(ww.to)}`;
```

#### 418. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L5934` → after: `L5934`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R5934) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L5934)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/119.js#L5934) · [Before (L5934)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/119.js#L5934)

```diff
-           })), void 0 !== sK && (cK += ` ${XK("studioEventValues:spreadTop",{from:aA(sK.from),to:aA(sK.to)})}`);
+           })), void 0 !== mw && (Mw += ` ${vw("studioEventValues:spreadTop",{from:Oo(mw.from),to:Oo(mw.to)})}`);
```

#### 419. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L5944` → after: `L5944`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R5944) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L5944)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/119.js#L5944) · [Before (L5944)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/119.js#L5944)

```diff
-             status: (0, rp.d)(WK),
+             status: (0, Ws.b)(Cw),
```

#### 420. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L5952` → after: `L5952`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R5952) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L5952)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/119.js#L5952) · [Before (L5952)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/119.js#L5952)

```diff
-             children: null !== UK && (0, DK.jsx)(zK.d, {
+             children: null !== Hw && (0, iw.jsx)(zw.b, {
```

#### 421. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L5955` → after: `L5955`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R5955) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L5955)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/119.js#L5955) · [Before (L5955)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/119.js#L5955)

```diff
-               children: (0, DK.jsxs)(Kw.e, {
+               children: (0, iw.jsxs)(dd.c, {
```

#### 422. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L5964` → after: `L5964`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R5964) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L5964)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/119.js#L5964) · [Before (L5964)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/119.js#L5964)

```diff
-                 children: [(0, DK.jsx)(mK.d, {
+                 children: [(0, iw.jsx)(Gw.c, {
```

#### 423. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L5973` → after: `L5973`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R5973) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L5973)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/119.js#L5973) · [Before (L5973)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/119.js#L5973)

```diff
-                   wv: {
+                   rb: {
```

#### 424. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L5978` → after: `L5978`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R5978) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L5978)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/119.js#L5978) · [Before (L5978)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/119.js#L5978)

```diff
-                     return null !== (wK = null === (iK = vK[KK]) || void 0 === iK ? void 0 : iK.label) && void 0 !== wK ? wK : ""
+                     return null !== (dw = null === (xw = bw[ww]) || void 0 === xw ? void 0 : xw.label) && void 0 !== dw ? dw : ""
```

#### 425. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L5981` → after: `L5981`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R5981) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L5981)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/119.js#L5981) · [Before (L5981)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/119.js#L5981)

```diff
-                 }), (0, DK.jsx)(GK.b, {
+                 }), (0, iw.jsx)(Zw.e, {
```

#### 426. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L5983` → after: `L5983`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R5983) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L5983)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/119.js#L5983) · [Before (L5983)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/119.js#L5983)

```diff
-                   wv: {
+                   rb: {
```

#### 427. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L5990` → after: `L5990`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R5990) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L5990)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/119.js#L5990) · [Before (L5990)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/119.js#L5990)

```diff
-                 }), (0, DK.jsx)(EK.c, {
+                 }), (0, iw.jsx)(Xw.b, {
```

#### 428. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L6018` → after: `L6018`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R6018) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L6018)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/119.js#L6018) · [Before (L6018)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/119.js#L6018)

```diff
-                   children: vK.map((KK => (0, DK.jsx)(iw.d, {
+                   children: bw.map((ww => (0, iw.jsx)(sd.c, {
```

#### 429. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L6022` → after: `L6022`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R6022) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L6022)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/119.js#L6022) · [Before (L6022)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/119.js#L6022)

```diff
-                 }), vK.length > 0 && (0, DK.jsx)(nK.e, {
+                 }), bw.length > 0 && (0, iw.jsx)(gw.c, {
```

#### 430. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L6076` → after: `L6076`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R6076) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L6076)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/119.js#L6076) · [Before (L6076)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/119.js#L6076)

```diff
-           } = (0, tK.C)(), rK = function(KK, wK) {
+           } = (0, Yw.I)(), Ww = function(ww, dw) {
```

#### 431. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L6100` → after: `L6100`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R6100) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L6100)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/119.js#L6100) · [Before (L6100)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/119.js#L6100)

```diff
-                 ...(0, YK.kb)(),
+                 ...(0, Iw.hb)(),
```

#### 432. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L6168` → after: `L6168`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R6168) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L6168)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/119.js#L6168) · [Before (L6168)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/119.js#L6168)

```diff
-           } = (0, tK.C)(), aK = oA(wK, iK);
+           } = (0, Yw.I)(), Kw = Qo(dw, xw);
```

#### 433. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L6201` → after: `L6201`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R6201) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L6201)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/119.js#L6201) · [Before (L6201)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/119.js#L6201)

```diff
-           return (0, DK.jsx)(zK.d, {
+           return (0, iw.jsx)(zw.b, {
```

#### 434. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L6207` → after: `L6207`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R6207) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L6207)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/119.js#L6207) · [Before (L6207)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/119.js#L6207)

```diff
-               children: [(0, DK.jsx)(mK.d, {
+               children: [(0, iw.jsx)(Gw.c, {
```

#### 435. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L6215` → after: `L6215`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R6215) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L6215)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/119.js#L6215) · [Before (L6215)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/119.js#L6215)

```diff
-                 wv: {
+                 rb: {
```

#### 436. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L6220` → after: `L6220`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R6220) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L6220)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/119.js#L6220) · [Before (L6220)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/119.js#L6220)

```diff
-               }), (0, DK.jsx)(GK.b, {
+               }), (0, iw.jsx)(Zw.e, {
```

#### 437. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L6222` → after: `L6222`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R6222) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L6222)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/119.js#L6222) · [Before (L6222)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/119.js#L6222)

```diff
-                 wv: {
+                 rb: {
```

#### 438. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L6227` → after: `L6227`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R6227) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L6227)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/119.js#L6227) · [Before (L6227)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/119.js#L6227)

```diff
-               }), (0, DK.jsx)(EK.c, {
+               }), (0, iw.jsx)(Xw.b, {
```

#### 439. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L6244` → after: `L6244`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R6244) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L6244)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/119.js#L6244) · [Before (L6244)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/119.js#L6244)

```diff
-               }), (0, DK.jsx)(lK.d, {
+               }), (0, iw.jsx)(Lw.c, {
```

#### 440. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L6254` → after: `L6254`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R6254) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L6254)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/119.js#L6254) · [Before (L6254)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/119.js#L6254)

```diff
-               }), (0, DK.jsx)(lK.d, {
+               }), (0, iw.jsx)(Lw.c, {
```

#### 441. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L6285` → after: `L6285`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R6285) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L6285)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/119.js#L6285) · [Before (L6285)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/119.js#L6285)

```diff
-           } = (0, tK.C)(), [QK, WK] = (0, pK.useState)(!1), UK = jA(aK), vK = IA(VK), sK = iK.byDay.length - 1, jK = iK.byDay.map(((KK, wK) => ({
+           } = (0, Yw.I)(), [Sw, Cw] = (0, sw.useState)(!1), Hw = co(Kw), bw = fo(Ow), mw = xw.byDay.length - 1, Dw = xw.byDay.map(((ww, dw) => ({
```

#### 442. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L6314` → after: `L6314`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R6314) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L6314)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/119.js#L6314) · [Before (L6314)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/119.js#L6314)

```diff
-             return aK.reduce(((KK, wK) => KK + (null !== wK && void 0 !== wK ? wK : 0)), 0) / aK.length
+             return Kw.reduce(((ww, dw) => ww + (null !== dw && void 0 !== dw ? dw : 0)), 0) / Kw.length
```

#### 443. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L6317` → after: `L6317`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R6317) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L6317)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/119.js#L6317) · [Before (L6317)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/119.js#L6317)

```diff
-             value: aA(null !== (wK = HK[sK]) && void 0 !== wK ? wK : 0)
+             value: Oo(null !== (dw = fw[mw]) && void 0 !== dw ? dw : 0)
```

#### 444. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L6336` → after: `L6336`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R6336) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L6336)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/119.js#L6336) · [Before (L6336)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/119.js#L6336)

```diff
-               return [rw(KK, "1d"), ...HA(null !== (pK = iK.byDay[wK]) && void 0 !== pK ? pK : null)]
+               return [Sd(ww, "1d"), ...po(null !== (sw = xw.byDay[dw]) && void 0 !== sw ? sw : null)]
```

#### 445. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L6349` → after: `L6349`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R6349) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L6349)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/119.js#L6349) · [Before (L6349)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/119.js#L6349)

```diff
-               children: [(0, DK.jsx)(YK._, {
+               children: [(0, iw.jsx)(Iw.Y, {
```

#### 446. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L6355` → after: `L6355`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R6355) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L6355)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/119.js#L6355) · [Before (L6355)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/119.js#L6355)

```diff
-               }), (0, DK.jsx)(YK._, {
+               }), (0, iw.jsx)(Iw.Y, {
```

#### 447. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L6377-L6378` → after: `L6377-L6378`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R6377) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L6377-L6378)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/119.js#L6377-L6378) · [Before (L6377-L6378)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/119.js#L6377-L6378)

```diff
-         var mA = iK(10318),
-           TA = iK(8714);
+         var Xo = xw(10151),
+           Bo = xw(8600);
```

#### 448. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L6381` → after: `L6381`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R6381) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L6381)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/119.js#L6381) · [Before (L6381)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/119.js#L6381)

```diff
-           for (const pK of Object.values(null !== wK && void 0 !== wK ? wK : {}))
+           for (const sw of Object.values(null !== dw && void 0 !== dw ? dw : {}))
```

#### 449. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L6384` → after: `L6384`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R6384) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L6384)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/119.js#L6384) · [Before (L6384)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/119.js#L6384)

```diff
-               const pK = null !== (iK = KK.get(wK)) && void 0 !== iK ? iK : new Set;
+               const sw = null !== (xw = ww.get(dw)) && void 0 !== xw ? xw : new Set;
```

#### 450. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L6398` → after: `L6398`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R6398) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L6398)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/119.js#L6398) · [Before (L6398)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/119.js#L6398)

```diff
-               const KK = null !== (iK = wK.get(pK.eventType)) && void 0 !== iK ? iK : new Set;
+               const ww = null !== (xw = dw.get(sw.eventType)) && void 0 !== xw ? xw : new Set;
```

#### 451. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L6404` → after: `L6404`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R6404) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L6404)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/119.js#L6404) · [Before (L6404)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/119.js#L6404)

```diff
-               const XK = null !== (iK = aK.get(pK)) && void 0 !== iK ? iK : new Set;
+               const vw = null !== (xw = Kw.get(sw)) && void 0 !== xw ? xw : new Set;
```

#### 452. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L6425` → after: `L6425`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R6425) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L6425)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/119.js#L6425) · [Before (L6425)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/119.js#L6425)

```diff
-           nA = new RegExp(`^${lA}\\s*(?:(?:->|\u2192|\u2013|-|to)\\s*${lA}\\d|(?:and|or|,)\\s*${lA}\\d+${lA}(?=\\s*(?:,|and\\b|or\\b|[.;:!?)[]|$)))`, "i"),
+           xv = new RegExp(`^${dv}\\s*(?:(?:->|\u2192|\u2013|-|to)\\s*${dv}\\d|(?:and|or|,)\\s*${dv}\\d+${dv}(?=\\s*(?:,|and\\b|or\\b|[.;:!?)[]|$)))`, "i"),
```

#### 453. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L6435-L6437` → after: `L6435-L6437`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R6435) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L6435-L6437)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/119.js#L6435-L6437) · [Before (L6435-L6437)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/119.js#L6435-L6437)

```diff
-             rK = new RegExp(`${(0,mA.h)(wK)}${lA}${XK}${lA}${aK}${kA}`, VK),
-             QK = (0, TA.l)("\\w-"),
-             WK = (0, TA.e)(KK, rK, QK),
+             Ww = new RegExp(`${(0,Xo.h)(dw)}${dv}${vw}${dv}${Kw}${wv}`, Ow),
+             Sw = (0, Bo.n)("\\w-"),
+             Cw = (0, Bo.h)(ww, Ww, Sw),
```

#### 454. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L6439` → after: `L6439`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R6439) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L6439)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/119.js#L6439) · [Before (L6439)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/119.js#L6439)

```diff
-           return void 0 !== UK && UK !== AK && WK.push(...(0, TA.e)(KK, new RegExp(`${UK}s?${lA}\\s+${lA}${aK}${kA}`, "gi"), QK)), /[A-Za-z]/.test(iK) && WK.push(...KK.matchAll(new RegExp(`[\`'"\u201c\u2018]${aK}[\`'"\u201d\u2019]`, "gi"))),
+           return void 0 !== Hw && Hw !== ow && Cw.push(...(0, Bo.h)(ww, new RegExp(`${Hw}s?${dv}\\s+${dv}${Kw}${wv}`, "gi"), Sw)), /[A-Za-z]/.test(xw) && Cw.push(...ww.matchAll(new RegExp(`[\`'"\u201c\u2018]${Kw}[\`'"\u201d\u2019]`, "gi"))),
```

#### 455. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L6442` → after: `L6442`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R6442) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L6442)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/119.js#L6442) · [Before (L6442)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/119.js#L6442)

```diff
-             }(iK) && WK.push(...(0, TA.e)(KK, new RegExp(`${aK}${kA}`, "gi"), QK)), WK
+             }(xw) && Cw.push(...(0, Bo.h)(ww, new RegExp(`${Kw}${wv}`, "gi"), Sw)), Cw
```

#### 456. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L6447` → after: `L6447`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R6447) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L6447)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/119.js#L6447) · [Before (L6447)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/119.js#L6447)

```diff
-           const AK = (null !== (pK = null === iK || void 0 === iK || null === (aK = iK.events.find((KK => KK.eventType === wK))) || void 0 === aK ? void 0 : aK.values) && void 0 !== pK ? pK : []).filter((iK => wX(KK, wK, iK).length > 0));
+           const ow = (null !== (sw = null === xw || void 0 === xw || null === (Kw = xw.events.find((ww => ww.eventType === dw))) || void 0 === Kw ? void 0 : Kw.values) && void 0 !== sw ? sw : []).filter((xw => ov(ww, dw, xw).length > 0));
```

#### 457. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L6451` → after: `L6451`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R6451) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L6451)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/119.js#L6451) · [Before (L6451)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/119.js#L6451)

```diff
-             const pK = null !== (iK = wK.index) && void 0 !== iK ? iK : 0;
+             const sw = null !== (xw = dw.index) && void 0 !== xw ? xw : 0;
```

#### 458. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L6464` → after: `L6464`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R6464) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L6464)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/119.js#L6464) · [Before (L6464)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/119.js#L6464)

```diff
-             return (null !== (aK = null === pK || void 0 === pK ? void 0 : pK.heatmaps) && void 0 !== aK ? aK : []).some((pK => pK.gameCategory === KK && pK.eventType === wK && pK.values.includes(iK)))
+             return (null !== (Kw = null === sw || void 0 === sw ? void 0 : sw.heatmaps) && void 0 !== Kw ? Kw : []).some((sw => sw.gameCategory === ww && sw.eventType === dw && sw.values.includes(xw)))
```

#### 459. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L6466` → after: `L6466`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R6466) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L6466)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/119.js#L6466) · [Before (L6466)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/119.js#L6466)

```diff
-           return AK ? KK : {
+           return ow ? ww : {
```

#### 460. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L6476` → after: `L6476`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R6476) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L6476)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/119.js#L6476) · [Before (L6476)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/119.js#L6476)

```diff
-           return null !== KK.gameCategory ? pK(KK.gameCategory) ? KK.gameCategory : null : null === KK.eventType ? null : pK(sp.e) ? sp.e : null !== (iK = Object.keys(wK).sort().find(pK)) && void 0 !== iK ? iK : null
+           return null !== ww.gameCategory ? sw(ww.gameCategory) ? ww.gameCategory : null : null === ww.eventType ? null : sw(ms.b) ? ms.b : null !== (xw = Object.keys(dw).sort().find(sw)) && void 0 !== xw ? xw : null
```

#### 461. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L6482` → after: `L6482`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R6482) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L6482)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/119.js#L6482) · [Before (L6482)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/119.js#L6482)

```diff
-             pK = (null !== wK && void 0 !== wK ? wK : []).filter((KK => null !== iK && KK.eventTypes.includes(iK)));
+             sw = (null !== dw && void 0 !== dw ? dw : []).filter((ww => null !== xw && ww.eventTypes.includes(xw)));
```

#### 462. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L6492` → after: `L6492`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R6492) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L6492)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/119.js#L6492) · [Before (L6492)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/119.js#L6492)

```diff
-           return `${function(KK){let wK=0;for(const iK of KK.matchAll(VX))wK=iK.index+iK[0].length;return KK.slice(wK)}(KK.trimEnd())} ${iK?"":function(KK){const wK=KK.search(/[.!?](?=\s|$)|\n/);return-1===wK?KK:KK.slice(0,wK)}(wK)}`
+           return `${function(ww){let dw=0;for(const xw of ww.matchAll(Hv))dw=xw.index+xw[0].length;return ww.slice(dw)}(ww.trimEnd())} ${xw?"":function(ww){const dw=ww.search(/[.!?](?=\s|$)|\n/);return-1===dw?ww:ww.slice(0,dw)}(dw)}`
```

#### 463. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L6497` → after: `L6497`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R6497) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L6497)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/119.js#L6497) · [Before (L6497)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/119.js#L6497)

```diff
-           return (0, TA.e)(KK, new RegExp(`${wK}(?![\\w-])${pK}`, iK), (0, TA.l)("\\w-")).length > 0
+           return (0, Bo.h)(ww, new RegExp(`${dw}(?![\\w-])${sw}`, xw), (0, Bo.n)("\\w-")).length > 0
```

#### 464. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L6507` → after: `L6507`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R6507) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L6507)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/119.js#L6507) · [Before (L6507)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/119.js#L6507)

```diff
-             return !(![...KK.matchAll(/`([^`\n]+)`/g)].some((KK => new RegExp(`^\\s*${iK}(?::\\s*\\S.*| \\d+)?\\s*$`).test(KK[1]))) && !new RegExp(`["'\u201c\u2018]${iK}["'\u201d\u2019]`).test(KK)) || !(! function(KK) {
+             return !(![...ww.matchAll(/`([^`\n]+)`/g)].some((ww => new RegExp(`^\\s*${xw}(?::\\s*\\S.*| \\d+)?\\s*$`).test(ww[1]))) && !new RegExp(`["'\u201c\u2018]${xw}["'\u201d\u2019]`).test(ww)) || !(! function(ww) {
```

#### 465. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L6509` → after: `L6509`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R6509) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L6509)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/119.js#L6509) · [Before (L6509)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/119.js#L6509)

```diff
-             }(wK) || !QX(KK, iK, "")) || QX(KK, iK, "i", "(?:\\s+\\d|:\\s*\\w|\\s+events?\\b)") || new RegExp(`\\bevents?\\s+${iK}(?![\\w-])`, "i").test(KK)
+             }(dw) || !mv(ww, xw, "")) || mv(ww, xw, "i", "(?:\\s+\\d|:\\s*\\w|\\s+events?\\b)") || new RegExp(`\\bevents?\\s+${xw}(?![\\w-])`, "i").test(ww)
```

#### 466. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L6519` → after: `L6519`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R6519) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L6519)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/119.js#L6519) · [Before (L6519)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/119.js#L6519)

```diff
-             VK = `${KK.slice(KK.lastIndexOf("\n")+1)} ${wK.split("\n")[0]}`,
+             Ow = `${ww.slice(ww.lastIndexOf("\n")+1)} ${dw.split("\n")[0]}`,
```

#### 467. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L6521` → after: `L6521`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R6521) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L6521)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/119.js#L6521) · [Before (L6521)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/119.js#L6521)

```diff
-             QK = void 0 === rK ? null !== (aK = WX(VK, AK)) && void 0 !== aK ? aK : null : rK;
+             Sw = void 0 === Ww ? null !== (Kw = Dv(Ow, ow)) && void 0 !== Kw ? Kw : null : Ww;
```

#### 468. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L6525` → after: `L6525`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R6525) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L6525)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/119.js#L6525) · [Before (L6525)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/119.js#L6525)

```diff
-             eventValue: iX(void 0 === rK ? VK : XK, QK, pK)
+             eventValue: vv(void 0 === Ww ? Ow : vw, Sw, sw)
```

#### 469. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L6528` → after: `L6528`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R6528) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L6528)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/119.js#L6528) · [Before (L6528)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/119.js#L6528)

```diff
-         var vX = iK(3815);
+         var tv = xw(3823);
```

#### 470. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L6591` → after: `L6591`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R6591) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L6591)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/119.js#L6591) · [Before (L6591)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/119.js#L6591)

```diff
-               selection: null !== XK && void 0 !== XK ? XK : uX,
+               selection: null !== vw && void 0 !== vw ? vw : Pv,
```

#### 471. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L6654` → after: `L6654`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R6654) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L6654)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/119.js#L6654) · [Before (L6654)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/119.js#L6654)

```diff
-           } = (0, tK.C)(), {
+           } = (0, Yw.I)(), {
```

#### 472. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L6657-L6658` → after: `L6657-L6658`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R6657) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L6657-L6658)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/119.js#L6657-L6658) · [Before (L6657-L6658)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/119.js#L6657-L6658)

```diff
-           } = (0, RK.c)(), [PK, uK] = (0, pK.useState)(!1), qK = (0, rp.h)((() => xK.c.getGameEventValues(jK, XK)), [XK], !cK, "Failed to load game event values"), IK = (0, rp.h)((() => xK.c.getGamePlayerEventValues(jK, XK)), [XK], !cK, "Failed to load game player event values"), … [truncated]
-             events: null !== (wK = null === LK || void 0 === LK ? void 0 : LK.eventValues) && void 0 !== wK ? wK : null,
+           } = (0, tw.b)(), [nw, Vw] = (0, sw.useState)(!1), Nw = (0, Ws.e)((() => Qw.e.getGameEventValues(Dw, vw)), [vw], !Mw, "Failed to load game event values"), yw = (0, Ws.e)((() => Qw.e.getGamePlayerEventValues(Dw, vw)), [vw], !Mw, "Failed to load game player event values"), … [truncated]
+             events: null !== (dw = null === Ew || void 0 === Ew ? void 0 : Ew.eventValues) && void 0 !== dw ? dw : null,
```

#### 473. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L6662` → after: `L6662`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R6662) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L6662)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/119.js#L6662) · [Before (L6662)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/119.js#L6662)

```diff
-           }), bK = ya(null !== (iK = null === LK || void 0 === LK ? void 0 : LK.eventValues) && void 0 !== iK ? iK : null, VK);
+           }), Tw = zK(null !== (xw = null === Ew || void 0 === Ew ? void 0 : Ew.eventValues) && void 0 !== xw ? xw : null, Ow);
```

#### 474. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L6679` → after: `L6679`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R6679) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L6679)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/119.js#L6679) · [Before (L6679)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/119.js#L6679)

```diff
-               children: [(0, DK.jsx)(YK._, {
+               children: [(0, iw.jsx)(Iw.Y, {
```

#### 475. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L6685` → after: `L6685`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R6685) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L6685)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/119.js#L6685) · [Before (L6685)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/119.js#L6685)

```diff
-               }), (0, DK.jsx)(YK._, {
+               }), (0, iw.jsx)(Iw.Y, {
```

#### 476. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L6691` → after: `L6691`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R6691) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L6691)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/119.js#L6691) · [Before (L6691)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/119.js#L6691)

```diff
-               }), (0, DK.jsx)(yK.b, {
+               }), (0, iw.jsx)(Rw.e, {
```

#### 477. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L6698` → after: `L6698`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R6698) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L6698)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/119.js#L6698) · [Before (L6698)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/119.js#L6698)

```diff
-               children: [null !== LK && null !== bK ? CK : (0, DK.jsx)("div", {}), NK]
+               children: [null !== Ew && null !== Tw ? Uw : (0, iw.jsx)("div", {}), pw]
```

#### 478. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L6700` → after: `L6700`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R6700) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L6700)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/119.js#L6700) · [Before (L6700)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/119.js#L6700)

```diff
-             MK = KK => (0, DK.jsx)(uw.d, {
+             Aw = ww => (0, iw.jsx)(nd.e, {
```

#### 479. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L6706` → after: `L6706`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R6706) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L6706)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/119.js#L6706) · [Before (L6706)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/119.js#L6706)

```diff
-             OK = (0, DK.jsx)(uw.d, {
+             jw = (0, iw.jsx)(nd.e, {
```

#### 480. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L6710` → after: `L6710`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R6710) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L6710)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/119.js#L6710) · [Before (L6710)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/119.js#L6710)

```diff
-               children: (0, DK.jsx)(gK.e, {})
+               children: (0, iw.jsx)(Pw.b, {})
```

#### 481. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L6714` → after: `L6714`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R6714) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L6714)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/119.js#L6714) · [Before (L6714)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/119.js#L6714)

```diff
-             return "loading" === qK.status ? KK = OK : "error" === qK.status && (KK = MK(sK("studio:statsUnavailable"))), (0, DK.jsxs)("div", {
+             return "loading" === Nw.status ? ww = jw : "error" === Nw.status && (ww = Aw(mw("studio:statsUnavailable"))), (0, iw.jsxs)("div", {
```

#### 482. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L6719` → after: `L6719`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R6719) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L6719)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/119.js#L6719) · [Before (L6719)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/119.js#L6719)

```diff
-           const dK = null !== (aK = null === hK || void 0 === hK ? void 0 : hK.eventValues[bK.gameCategory]) && void 0 !== aK ? aK : null,
+           const hw = null !== (Kw = null === Jw || void 0 === Jw ? void 0 : Jw.eventValues[Tw.gameCategory]) && void 0 !== Kw ? Kw : null,
```

#### 483. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L6723` → after: `L6723`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R6723) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L6723)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/119.js#L6723) · [Before (L6723)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/119.js#L6723)

```diff
-             return "loading" === HK.status ? KK = OK : "error" === HK.status && (KK = MK(sK("studio:statsUnavailable"))), (0, DK.jsxs)("div", {
+             return "loading" === fw.status ? ww = jw : "error" === fw.status && (ww = Aw(mw("studio:statsUnavailable"))), (0, iw.jsxs)("div", {
```

#### 484. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L6782` → after: `L6782`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R6782) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L6782)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/119.js#L6782) · [Before (L6782)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/119.js#L6782)

```diff
-             return `#${[1,3,5].map((pK=>{const aK=parseInt(KK.slice(pK,pK+2),16),AK=parseInt(wK.slice(pK,pK+2),16);return Math.round(aK+(AK-aK)*iK).toString(16).padStart(2,"0")})).join("")}`
+             return `#${[1,3,5].map((sw=>{const Kw=parseInt(ww.slice(sw,sw+2),16),ow=parseInt(dw.slice(sw,sw+2),16);return Math.round(Kw+(ow-Kw)*xw).toString(16).padStart(2,"0")})).join("")}`
```

#### 485. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L6788` → after: `L6788`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R6788) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L6788)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/119.js#L6788) · [Before (L6788)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/119.js#L6788)

```diff
-           return [Za(KK.gameCategory, wK), ...[KK.eventType, KK.eventValue].map((KK => "" === KK ? iK : KK))].join(" / ")
+           return [QK(ww.gameCategory, dw), ...[ww.eventType, ww.eventValue].map((ww => "" === ww ? xw : ww))].join(" / ")
```

#### 486. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L6795` → after: `L6795`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R6795) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L6795)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/119.js#L6795) · [Before (L6795)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/119.js#L6795)

```diff
-           return (0, pK.useMemo)((() => null !== wK ? wK : null === iK ? [] : [{
+           return (0, sw.useMemo)((() => null !== dw ? dw : null === xw ? [] : [{
```

#### 487. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L6821` → after: `L6821`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R6821) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L6821)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/119.js#L6821) · [Before (L6821)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/119.js#L6821)

```diff
-         var JX = iK(10327);
+         var hv = xw(10160);
```

#### 488. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L6826` → after: `L6826`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R6826) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L6826)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/119.js#L6826) · [Before (L6826)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/119.js#L6826)

```diff
-           return null === KK ? OX : JSON.stringify([KK.eventType, KK.eventValue])
+           return null === ww ? uv : JSON.stringify([ww.eventType, ww.eventValue])
```

#### 489. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L6831` → after: `L6831`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R6831) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L6831)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/119.js#L6831) · [Before (L6831)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/119.js#L6831)

```diff
-           if (KK.length <= 1) return null !== (wK = KK[0]) && void 0 !== wK ? wK : null;
+           if (ww.length <= 1) return null !== (dw = ww[0]) && void 0 !== dw ? dw : null;
```

#### 490. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L6844` → after: `L6844`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R6844) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L6844)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/119.js#L6844) · [Before (L6844)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/119.js#L6844)

```diff
-                   const iK = (null !== (VK = wK[Number(KK)]) && void 0 !== VK ? VK : 0) + pK;
+                   const xw = (null !== (Ow = dw[Number(ww)]) && void 0 !== Ow ? Ow : 0) + sw;
```

#### 491. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L6933` → after: `L6933`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R6933) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L6933)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/119.js#L6933) · [Before (L6933)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/119.js#L6933)

```diff
-                 QK = null !== (aK = null === (AK = wK.values[KK]) || void 0 === AK ? void 0 : AK[VK]) && void 0 !== aK ? aK : 0;
+                 Sw = null !== (Kw = null === (ow = dw.values[ww]) || void 0 === ow ? void 0 : ow[Ow]) && void 0 !== Kw ? Kw : 0;
```

#### 492. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L6960` → after: `L6960`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R6960) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L6960)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/119.js#L6960) · [Before (L6960)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/119.js#L6960)

```diff
-             position: (0, JX.O)(wK, KK)
+             position: (0, hv.I)(dw, ww)
```

#### 493. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L6970` → after: `L6970`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R6970) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L6970)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/119.js#L6970) · [Before (L6970)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/119.js#L6970)

```diff
-           return (0, DK.jsxs)(YK._, {
+           return (0, iw.jsxs)(Iw.Y, {
```

#### 494. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L6984` → after: `L6984`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R6984) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L6984)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/119.js#L6984) · [Before (L6984)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/119.js#L6984)

```diff
-               children: (0, QK.I)(wK.count)
+               children: (0, Sw.J)(dw.count)
```

#### 495. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L6997` → after: `L6997`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R6997) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L6997)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/119.js#L6997) · [Before (L6997)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/119.js#L6997)

```diff
-           } = (0, tK.C)(), XK = (0, pK.useRef)(null), {
+           } = (0, Yw.I)(), vw = (0, sw.useRef)(null), {
```

#### 496. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L7007` → after: `L7007`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R7007) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L7007)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/119.js#L7007) · [Before (L7007)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/119.js#L7007)

```diff
-               iK = void 0 === XK ? aK : [...aK, XK], pK = AK.filter((KK => KK !== XK))
+               xw = void 0 === vw ? Kw : [...Kw, vw], sw = ow.filter((ww => ww !== vw))
```

#### 497. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L7039` → after: `L7039`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R7039) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L7039)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/119.js#L7039) · [Before (L7039)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/119.js#L7039)

```diff
-               children: (0, DK.jsxs)(uw.d, {
+               children: (0, iw.jsxs)(nd.e, {
```

#### 498. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L7077` → after: `L7077`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R7077) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L7077)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/119.js#L7077) · [Before (L7077)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/119.js#L7077)

```diff
-                     children: `${KK.name} \xb7 ${(0,QK.I)(KK.count)}`
+                     children: `${ww.name} \xb7 ${(0,Sw.J)(ww.count)}`
```

#### 499. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L7093` → after: `L7093`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R7093) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L7093)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/119.js#L7093) · [Before (L7093)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/119.js#L7093)

```diff
-           } = (0, tK.C)(), AK = function(KK, wK, iK) {
+           } = (0, Yw.I)(), ow = function(ww, dw, xw) {
```

#### 500. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L7137` → after: `L7137`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R7137) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L7137)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/119.js#L7137) · [Before (L7137)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/119.js#L7137)

```diff
-           } = (0, tK.C)(), XK = null !== (wK = iK.find((KK => KK.eventType === (null === pK || void 0 === pK ? void 0 : pK.eventType)))) && void 0 !== wK ? wK : null;
+           } = (0, Yw.I)(), vw = null !== (dw = xw.find((ww => ww.eventType === (null === sw || void 0 === sw ? void 0 : sw.eventType)))) && void 0 !== dw ? dw : null;
```

#### 501. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L7145` → after: `L7145`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R7145) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L7145)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/119.js#L7145) · [Before (L7145)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/119.js#L7145)

```diff
-               }), null !== pK && (0, DK.jsx)(YK._, {
+               }), null !== sw && (0, iw.jsx)(Iw.Y, {
```

#### 502. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L7166-L7167` → after: `L7166-L7167`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R7166) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L7166-L7167)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/119.js#L7166-L7167) · [Before (L7166-L7167)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/119.js#L7166-L7167)

```diff
-         iK(10335);
-         var EX = iK(6358);
+         xw(10166);
+         var gv = xw(6307);
```

#### 503. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L7200` → after: `L7200`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R7200) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L7200)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/119.js#L7200) · [Before (L7200)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/119.js#L7200)

```diff
-             fullyOpaqueFrom: WK = JX.c,
+             fullyOpaqueFrom: Cw = hv.e,
```

#### 504. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L7210` → after: `L7210`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R7210) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L7210)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/119.js#L7210) · [Before (L7210)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/119.js#L7210)

```diff
-           } = (0, tK.C)(), uK = (0, pK.useRef)(null), gK = (0, pK.useRef)(null), IK = (0, EX.d)(uK), [LK, HK] = (0, pK.useState)(null), [hK, NK] = (0, pK.useState)({
+           } = (0, Yw.I)(), Vw = (0, sw.useRef)(null), Pw = (0, sw.useRef)(null), yw = (0, gv.c)(Vw), [Ew, fw] = (0, sw.useState)(null), [Jw, pw] = (0, sw.useState)({
```

#### 505. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L7242-L7243` → after: `L7242-L7243`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R7242) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L7242-L7243)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/119.js#L7242-L7243) · [Before (L7242-L7243)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/119.js#L7242-L7243)

```diff
-               grid: yX(UK, aK, (KK => (0, JX.B)(KK, rK, WK) > 0)),
-               scale: (0, JX.F)((0, JX.j)(UK))
+               grid: Gv(Hw, Kw, (ww => (0, hv.A)(ww, Ww, Cw) > 0)),
+               scale: (0, hv.B)((0, hv.i)(Hw))
```

#### 506. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L7245` → after: `L7245`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R7245) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L7245)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/119.js#L7245) · [Before (L7245)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/119.js#L7245)

```diff
-           }), [UK, aK, rK, WK]), oK = vV(AK, VK, IK, JK), FK = null !== LK && void 0 !== LK ? LK : oK, ZK = 0 === IK.width || 0 === IK.height ? null : function(KK, wK) {
+           }), [Hw, Kw, Ww, Cw]), rw = tO(ow, Ow, yw, aw), lw = null !== Ew && void 0 !== Ew ? Ew : rw, kw = 0 === yw.width || 0 === yw.height ? null : function(ww, dw) {
```

#### 507. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L7296-L7297` → after: `L7296-L7297`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R7296) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L7296-L7297)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/119.js#L7296-L7297) · [Before (L7296-L7297)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/119.js#L7296-L7297)

```diff
-                   const wK = (0, JX.B)(KK, rK, WK);
-                   return wK <= 0 ? null : [...(0, JX.s)((0, JX.O)(KK, rK)), wK]
+                   const dw = (0, hv.A)(ww, Ww, Cw);
+                   return dw <= 0 ? null : [...(0, hv.r)((0, hv.I)(ww, Ww)), dw]
```

#### 508. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L7300-L7301` → after: `L7300-L7301`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R7300) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L7300-L7301)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/119.js#L7300-L7301) · [Before (L7300-L7301)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/119.js#L7300-L7301)

```diff
-                   const wK = (0, JX.p)(KK, eK.scale);
-                   return wK <= 0 ? null : [...JX.S, wK]
+                   const dw = (0, hv.o)(ww, uw.scale);
+                   return dw <= 0 ? null : [...hv.L, dw]
```

#### 509. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L7382` → after: `L7382`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R7382) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L7382)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/119.js#L7382) · [Before (L7382)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/119.js#L7382)

```diff
-                   const pK = null !== iK && void 0 !== iK ? iK : oK;
+                   const sw = null !== xw && void 0 !== xw ? xw : rw;
```

#### 510. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L7391` → after: `L7391`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R7391) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L7391)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/119.js#L7391) · [Before (L7391)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/119.js#L7391)

```diff
-                 HK((iK => sV(null !== iK && void 0 !== iK ? iK : oK, KK, wK, SK, mK)))
+                 fw((xw => cO(null !== xw && void 0 !== xw ? xw : rw, ww, dw, ew, Gw)))
```

#### 511. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L7405` → after: `L7405`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R7405) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L7405)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/119.js#L7405) · [Before (L7405)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/119.js#L7405)

```diff
-               KK.width = Math.round(iK.width * QK), KK.height = Math.round(iK.height * QK), KK.style.width = `${iK.width}px`, KK.style.height = `${iK.height}px`;
+               ww.width = Math.round(xw.width * Sw), ww.height = Math.round(xw.height * Sw), ww.style.width = `${xw.width}px`, ww.style.height = `${xw.height}px`;
```

#### 512. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L7408` → after: `L7408`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R7408) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L7408)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/119.js#L7408) · [Before (L7408)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/119.js#L7408)

```diff
-               WK.setTransform(QK, 0, 0, QK, 0, 0), WK.clearRect(0, 0, iK.width, iK.height), WK.imageSmoothingEnabled = !1, WK.fillStyle = JX.U, WK.fillRect(0, 0, iK.width, iK.height), null !== aK && WK.drawImage(aK.canvas, WV(AK, XK, aK.maxX), XK.y + (aK.minZ - AK.minZ) * XK.scal … [truncated]
+               Cw.setTransform(Sw, 0, 0, Sw, 0, 0), Cw.clearRect(0, 0, xw.width, xw.height), Cw.imageSmoothingEnabled = !1, Cw.fillStyle = hv.M, Cw.fillRect(0, 0, xw.width, xw.height), null !== Kw && Cw.drawImage(Kw.canvas, DO(ow, vw, Kw.maxX), vw.y + (Kw.minZ - ow.minZ) * vw.scal … [truncated]
```

#### 513. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L7427` → after: `L7427`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R7427) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L7427)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/119.js#L7427) · [Before (L7427)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/119.js#L7427)

```diff
-                 const AK = (0, JX.M)(aV / aK.scale),
+                 const ow = (0, hv.F)(WO / Kw.scale),
```

#### 514. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L7430` → after: `L7430`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R7430) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L7430)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/119.js#L7430) · [Before (L7430)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/119.js#L7430)

```diff
-                 KK.fillStyle = wK.getPropertyValue("--heatmap-axis-band").trim(), KK.fillRect(0, 0, iK.width, XV), KK.fillRect(0, XV, VV, iK.height - XV), KK.fillStyle = wK.color, KK.strokeStyle = wK.color, KK.font = `11px ${wK.fontFamily}`, KK.textBaseline = "middle", KK.lineWid … [truncated]
+                 ww.fillStyle = dw.getPropertyValue("--heatmap-axis-band").trim(), ww.fillRect(0, 0, xw.width, CO), ww.fillRect(0, CO, HO, xw.height - CO), ww.fillStyle = dw.color, ww.strokeStyle = dw.color, ww.font = `11px ${dw.fontFamily}`, ww.textBaseline = "middle", ww.lineWid … [truncated]
```

#### 515. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L7435` → after: `L7435`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R7435) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L7435)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/119.js#L7435) · [Before (L7435)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/119.js#L7435)

```diff
-                   KK.moveTo(wK, XV - 4), KK.lineTo(wK, XV), KK.fillText(`x ${WK}`, wK, XV / 2 - 1)
+                   ww.moveTo(dw, CO - 4), ww.lineTo(dw, CO), ww.fillText(`x ${Cw}`, dw, CO / 2 - 1)
```

#### 516. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L7441` → after: `L7441`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R7441) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L7441)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/119.js#L7441) · [Before (L7441)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/119.js#L7441)

```diff
-                   KK.moveTo(VV - 4, wK), KK.lineTo(VV, wK), KK.fillText(`z ${WK}`, VV - 6, wK)
+                   ww.moveTo(HO - 4, dw), ww.lineTo(HO, dw), ww.fillText(`z ${Cw}`, HO - 6, dw)
```

#### 517. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L7447` → after: `L7447`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R7447) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L7447)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/119.js#L7447) · [Before (L7447)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/119.js#L7447)

```diff
-           const EK = null === bK ? 0 : null !== (wK = null === (iK = aK.values[bK.x]) || void 0 === iK ? void 0 : iK[bK.z]) && void 0 !== wK ? wK : 0,
+           const Xw = null === Tw ? 0 : null !== (dw = null === (xw = Kw.values[Tw.x]) || void 0 === xw ? void 0 : xw[Tw.z]) && void 0 !== dw ? dw : 0,
```

#### 518. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L7467` → after: `L7467`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R7467) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L7467)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/119.js#L7467) · [Before (L7467)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/119.js#L7467)

```diff
-                 left: `calc(${VV}px + 0.5rem)`
+                 left: `calc(${HO}px + 0.5rem)`
```

#### 519. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L7472` → after: `L7472`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R7472) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L7472)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/119.js#L7472) · [Before (L7472)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/119.js#L7472)

```diff
-                 count: (0, QK.I)(EK)
+                 count: (0, Sw.J)(Xw)
```

#### 520. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L7477` → after: `L7477`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R7477) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L7477)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/119.js#L7477) · [Before (L7477)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/119.js#L7477)

```diff
-                 children: [(0, DK.jsx)(YK._, {
+                 children: [(0, iw.jsx)(Iw.Y, {
```

#### 521. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L7484` → after: `L7484`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R7484) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L7484)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/119.js#L7484) · [Before (L7484)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/119.js#L7484)

```diff
-                 }), (0, DK.jsx)(YK._, {
+                 }), (0, iw.jsx)(Iw.Y, {
```

#### 522. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L7492` → after: `L7492`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R7492) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L7492)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/119.js#L7492) · [Before (L7492)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/119.js#L7492)

```diff
-               }), JK && (0, DK.jsx)(YK._, {
+               }), aw && (0, iw.jsx)(Iw.Y, {
```

#### 523. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L7506-L7508` → after: `L7506-L7508`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R7506) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L7506-L7508)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/119.js#L7506-L7508) · [Before (L7506-L7508)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/119.js#L7506-L7508)

```diff
-           const aK = pK ? VV : 0,
-             AK = pK ? XV : 0,
-             XK = Math.max(1, iK.width - aK - (pK ? XV : 0)),
+           const Kw = sw ? HO : 0,
+             ow = sw ? CO : 0,
+             vw = Math.max(1, xw.width - Kw - (sw ? CO : 0)),
```

#### 524. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L7552` → after: `L7552`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R7552) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L7552)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/119.js#L7552) · [Before (L7552)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/119.js#L7552)

```diff
-           return `${wK.minX},${wK.maxX},${wK.minZ},${wK.maxZ},${iK}`
+           return `${dw.minX},${dw.maxX},${dw.minZ},${dw.maxZ},${xw}`
```

#### 525. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L7613` → after: `L7613`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R7613) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L7613)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/119.js#L7613) · [Before (L7613)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/119.js#L7613)

```diff
-           const AK = (0, pK.useMemo)((() => (0, JX.$)(wK.heatmap)), [wK.heatmap]),
+           const ow = (0, sw.useMemo)((() => (0, hv.P)(dw.heatmap)), [dw.heatmap]),
```

#### 526. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L7616` → after: `L7616`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R7616) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L7616)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/119.js#L7616) · [Before (L7616)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/119.js#L7616)

```diff
-             rK = (0, pK.useMemo)((() => (0, JX.F)((0, JX.j)(AK))), [AK]);
+             Ww = (0, sw.useMemo)((() => (0, hv.B)((0, hv.i)(ow))), [ow]);
```

#### 527. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L7643` → after: `L7643`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R7643) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L7643)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/119.js#L7643) · [Before (L7643)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/119.js#L7643)

```diff
-             QJ: AK
+             eT: ow
```

#### 528. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L7647` → after: `L7647`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R7647) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L7647)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/119.js#L7647) · [Before (L7647)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/119.js#L7647)

```diff
-           } = (0, tK.C)(), VK = (0, pK.useRef)(null);
+           } = (0, Yw.I)(), Ow = (0, sw.useRef)(null);
```

#### 529. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L7663` → after: `L7663`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R7663) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L7663)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/119.js#L7663) · [Before (L7663)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/119.js#L7663)

```diff
-             }), wK && (0, DK.jsxs)(YK._, {
+             }), dw && (0, iw.jsxs)(Iw.Y, {
```

#### 530. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L7668` → after: `L7668`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R7668) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L7668)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/119.js#L7668) · [Before (L7668)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/119.js#L7668)

```diff
-             }), (0, DK.jsxs)(YK._, {
+             }), (0, iw.jsxs)(Iw.Y, {
```

#### 531. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L7670` → after: `L7670`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R7670) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L7670)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/119.js#L7670) · [Before (L7670)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/119.js#L7670)

```diff
-                 (0, cp.c)(VK.current)
+                 (0, cs.g)(Ow.current)
```

#### 532. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L7683` → after: `L7683`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R7683) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L7683)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/119.js#L7683) · [Before (L7683)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/119.js#L7683)

```diff
-           return wK > 0 ? `${wK}:${String(iK).padStart(2,"0")}:${pK}` : `${iK}:${pK}`
+           return dw > 0 ? `${dw}:${String(xw).padStart(2,"0")}:${sw}` : `${xw}:${sw}`
```

#### 533. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L7689` → after: `L7689`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R7689) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L7689)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/119.js#L7689) · [Before (L7689)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/119.js#L7689)

```diff
-               count: (0, QK.I)(wK)
+               count: (0, Sw.J)(dw)
```

#### 534. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L7693` → after: `L7693`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R7693) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L7693)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/119.js#L7693) · [Before (L7693)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/119.js#L7693)

```diff
-               count: (0, QK.I)(wK)
+               count: (0, Sw.J)(dw)
```

#### 535. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L7708` → after: `L7708`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R7708) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L7708)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/119.js#L7708) · [Before (L7708)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/119.js#L7708)

```diff
-               count: (0, QK.I)(aK)
+               count: (0, Sw.J)(Kw)
```

#### 536. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L7710` → after: `L7710`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R7710) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L7710)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/119.js#L7710) · [Before (L7710)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/119.js#L7710)

```diff
-             const VK = null !== (AK = null === (XK = wK.values[iK]) || void 0 === XK ? void 0 : XK[pK]) && void 0 !== AK ? AK : 0;
+             const Ow = null !== (ow = null === (vw = dw.values[xw]) || void 0 === vw ? void 0 : vw[sw]) && void 0 !== ow ? ow : 0;
```

#### 537. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L7714-L7715` → after: `L7714-L7715`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R7714) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L7714-L7715)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/119.js#L7714-L7715) · [Before (L7714-L7715)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/119.js#L7714-L7715)

```diff
-               count: (0, QK.I)(aK),
-               players: (0, QK.I)(VK)
+               count: (0, Sw.J)(Kw),
+               players: (0, Sw.J)(Ow)
```

#### 538. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L7727` → after: `L7727`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R7727) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L7727)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/119.js#L7727) · [Before (L7727)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/119.js#L7727)

```diff
-               count: (0, QK.I)(AK)
+               count: (0, Sw.J)(ow)
```

#### 539. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L7729` → after: `L7729`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R7729) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L7729)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/119.js#L7729) · [Before (L7729)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/119.js#L7729)

```diff
-             const WK = null !== (XK = null === (VK = wK.frequencies[iK]) || void 0 === VK || null === (rK = VK[pK]) || void 0 === rK ? void 0 : rK[aK]) && void 0 !== XK ? XK : 0;
+             const Cw = null !== (vw = null === (Ow = dw.frequencies[xw]) || void 0 === Ow || null === (Ww = Ow[sw]) || void 0 === Ww ? void 0 : Ww[Kw]) && void 0 !== vw ? vw : 0;
```

#### 540. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L7734-L7735` → after: `L7734-L7735`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R7734) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L7734-L7735)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/119.js#L7734-L7735) · [Before (L7734-L7735)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/119.js#L7734-L7735)

```diff
-               count: (0, QK.I)(AK),
-               players: (0, QK.I)(WK)
+               count: (0, Sw.J)(ow),
+               players: (0, Sw.J)(Cw)
```

#### 541. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L7747-L7748` → after: `L7747-L7748`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R7747) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L7747-L7748)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/119.js#L7747-L7748) · [Before (L7747-L7748)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/119.js#L7747-L7748)

```diff
-               count: (0, QK.I)(null !== (XK = null === (VK = wK.values[pK]) || void 0 === VK ? void 0 : VK[aK]) && void 0 !== XK ? XK : 0),
-               players: (0, QK.I)(null !== (rK = null === (WK = iK.values[pK]) || void 0 === WK ? void 0 : WK[aK]) && void 0 !== rK ? rK : 0)
+               count: (0, Sw.J)(null !== (vw = null === (Ow = dw.values[sw]) || void 0 === Ow ? void 0 : Ow[Kw]) && void 0 !== vw ? vw : 0),
+               players: (0, Sw.J)(null !== (Ww = null === (Cw = xw.values[sw]) || void 0 === Cw ? void 0 : Cw[Kw]) && void 0 !== Ww ? Ww : 0)
```

#### 542. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L7761-L7762` → after: `L7761-L7762`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R7761) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L7761-L7762)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/119.js#L7761-L7762) · [Before (L7761-L7762)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/119.js#L7761-L7762)

```diff
-               count: (0, QK.I)(null !== (VK = null === (rK = wK.frequencies[pK]) || void 0 === rK || null === (WK = rK[aK]) || void 0 === WK ? void 0 : WK[AK]) && void 0 !== VK ? VK : 0),
-               players: (0, QK.I)(null !== (UK = null === (vK = iK.frequencies[pK]) || void 0 === vK || null === (sK = vK[aK]) || void 0 === sK ? void 0 : sK[AK]) && void 0 !== UK ? UK : 0)
+               count: (0, Sw.J)(null !== (Ow = null === (Ww = dw.frequencies[sw]) || void 0 === Ww || null === (Cw = Ww[Kw]) || void 0 === Cw ? void 0 : Cw[ow]) && void 0 !== Ow ? Ow : 0),
+               players: (0, Sw.J)(null !== (Hw = null === (bw = xw.frequencies[sw]) || void 0 === bw || null === (mw = bw[Kw]) || void 0 === mw ? void 0 : mw[ow]) && void 0 !== Hw ? Hw : 0)
```

#### 543. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L7768` → after: `L7768`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R7768) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L7768)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/119.js#L7768) · [Before (L7768)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/119.js#L7768)

```diff
-           return null !== wK && void 0 !== wK ? wK : KK("Positions per Block")
+           return null !== dw && void 0 !== dw ? dw : ww("Positions per Block")
```

#### 544. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L7792` → after: `L7792`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R7792) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L7792)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/119.js#L7792) · [Before (L7792)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/119.js#L7792)

```diff
-                 background: (0, JX.y)()
+                 background: (0, hv.x)()
```

#### 545. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L7801` → after: `L7801`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R7801) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L7801)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/119.js#L7801) · [Before (L7801)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/119.js#L7801)

```diff
-                     transform: `translateX(-${wK})`
+                     transform: `translateX(-${dw})`
```

#### 546. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L7803` → after: `L7803`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R7803) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L7803)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/119.js#L7803) · [Before (L7803)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/119.js#L7803)

```diff
-                   children: "perPosition" === pK ? LV(KK.count) : (0, QK.I)(KK.count)
+                   children: "perPosition" === sw ? pO(ww.count) : (0, Sw.J)(ww.count)
```

#### 547. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L7813` → after: `L7813`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R7813) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L7813)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/119.js#L7813) · [Before (L7813)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/119.js#L7813)

```diff
-           } = (0, tK.C)();
+           } = (0, Yw.I)();
```

#### 548. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L7822` → after: `L7822`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R7822) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L7822)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/119.js#L7822) · [Before (L7822)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/119.js#L7822)

```diff
-                 background: (0, JX.l)()
+                 background: (0, hv.m)()
```

#### 549. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L7831` → after: `L7831`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R7831) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L7831)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/119.js#L7831) · [Before (L7831)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/119.js#L7831)

```diff
-           } = (0, tK.C)();
+           } = (0, Yw.I)();
```

#### 550. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L7837` → after: `L7837`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R7837) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L7837)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/119.js#L7837) · [Before (L7837)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/119.js#L7837)

```diff
-             }), (0, DK.jsx)(yK.b, {
+             }), (0, iw.jsx)(Rw.e, {
```

#### 551. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L7848` → after: `L7848`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R7848) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L7848)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/119.js#L7848) · [Before (L7848)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/119.js#L7848)

```diff
-           const pK = null !== KK && void 0 !== KK ? KK : wK > 0 ? -1 : iK + 1;
+           const sw = null !== ww && void 0 !== ww ? ww : dw > 0 ? -1 : xw + 1;
```

#### 552. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L7862` → after: `L7862`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R7862) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L7862)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/119.js#L7862) · [Before (L7862)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/119.js#L7862)

```diff
-           } = (0, tK.C)(), WK = (0, pK.useRef)(null), UK = (0, EX.d)(WK), vK = (0, pK.useRef)(!1), {
+           } = (0, Yw.I)(), Cw = (0, sw.useRef)(null), Hw = (0, gv.c)(Cw), bw = (0, sw.useRef)(!1), {
```

#### 553. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L7869` → after: `L7869`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R7869) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L7869)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/119.js#L7869) · [Before (L7869)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/119.js#L7869)

```diff
-               wK.push(null !== (iK = null === (pK = KK.heatmapsByInterval[aK]) || void 0 === pK ? void 0 : pK.totalCount) && void 0 !== iK ? iK : 0)
+               dw.push(null !== (xw = null === (sw = ww.heatmapsByInterval[Kw]) || void 0 === sw ? void 0 : sw.totalCount) && void 0 !== xw ? xw : 0)
```

#### 554. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L7872` → after: `L7872`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R7872) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L7872)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/119.js#L7872) · [Before (L7872)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/119.js#L7872)

```diff
-           }(aK)), [aK]), uK = null === VK ? 0 : null !== (wK = PK[VK]) && void 0 !== wK ? wK : 0, YK = KK => {
+           }(Kw)), [Kw]), Vw = null === Ow ? 0 : null !== (dw = nw[Ow]) && void 0 !== dw ? dw : 0, Iw = ww => {
```

#### 555. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L7876` → after: `L7876`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R7876) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L7876)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/119.js#L7876) · [Before (L7876)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/119.js#L7876)

```diff
-           }, qK = UK.width / cK, gK = null !== (iK = fV.find((KK => KK * qK >= dV))) && void 0 !== iK ? iK : 3600 * Math.ceil(dV / qK / 3600), IK = [];
+           }, Nw = Hw.width / Mw, Pw = null !== (xw = lO.find((ww => ww * Nw >= rO))) && void 0 !== xw ? xw : 3600 * Math.ceil(rO / Nw / 3600), yw = [];
```

#### 556. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L7946-L7947` → after: `L7946-L7947`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R7946) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L7946-L7947)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/119.js#L7946-L7947) · [Before (L7946-L7947)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/119.js#L7946-L7947)

```diff
-         var FV = iK(7609),
-           ZV = iK(10342);
+         var RO = xw(7539),
+           zO = xw(10169);
```

#### 557. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L7949` → after: `L7949`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R7949) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L7949)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/119.js#L7949) · [Before (L7949)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/119.js#L7949)

```diff
-         const yV = (0, pK.lazy)((() => Promise.all([iK.e(338), iK.e(330)]).then((() => iK(43737)))));
+         const GO = (0, sw.lazy)((() => Promise.all([xw.e(338), xw.e(330)]).then((() => xw(43766)))));
```

#### 558. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L7977` → after: `L7977`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R7977) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L7977)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/119.js#L7977) · [Before (L7977)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/119.js#L7977)

```diff
-           } = (0, tK.C)(), {
+           } = (0, Yw.I)(), {
```

#### 559. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L8007` → after: `L8007`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R8007) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L8007)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/119.js#L8007) · [Before (L8007)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/119.js#L8007)

```diff
-                 KK.defaultPrevented || KK.repeat || KK.ctrlKey || KK.metaKey || KK.altKey || "Tab" !== KK.code && (0, ZV.e)("replayPlayPause", KK.code) && !(0, FV.f)(KK.target) && (KK.preventDefault(), sK.current())
+                 ww.defaultPrevented || ww.repeat || ww.ctrlKey || ww.metaKey || ww.altKey || "Tab" !== ww.code && (0, zO.c)("replayPlayPause", ww.code) && !(0, RO.f)(ww.target) && (ww.preventDefault(), mw.current())
```

#### 560. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L8018` → after: `L8018`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R8018) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L8018)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/119.js#L8018) · [Before (L8018)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/119.js#L8018)

```diff
-             lastInterval: null !== (wK = null === MK || void 0 === MK ? void 0 : MK.lastInterval) && void 0 !== wK ? wK : null,
+             lastInterval: null !== (dw = null === Aw || void 0 === Aw ? void 0 : Aw.lastInterval) && void 0 !== dw ? dw : null,
```

#### 561. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L8023` → after: `L8023`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R8023) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L8023)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/119.js#L8023) · [Before (L8023)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/119.js#L8023)

```diff
-           }, eK = null !== JK && void 0 !== JK ? JK : CK, oK = (0, pK.useMemo)((() => (0, JX.$)(CK)), [CK]), FK = (0, pK.useMemo)((() => null === JK ? oK : (0, JX.$)(JK)), [JK, oK]), ZK = (0, pK.useMemo)((() => {
+           }, uw = null !== aw && void 0 !== aw ? aw : Uw, rw = (0, sw.useMemo)((() => (0, hv.P)(Uw)), [Uw]), lw = (0, sw.useMemo)((() => null === aw ? rw : (0, hv.P)(aw)), [aw, rw]), kw = (0, sw.useMemo)((() => {
```

#### 562. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L8025` → after: `L8025`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R8025) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L8025)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/119.js#L8025) · [Before (L8025)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/119.js#L8025)

```diff
-             return null === QK ? KK : oX(KK, QK.area)
+             return null === Sw ? ww : Qv(ww, Sw.area)
```

#### 563. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L8028-L8029` → after: `L8028-L8029`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R8028) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L8028-L8029)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/119.js#L8028-L8029) · [Before (L8028-L8029)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/119.js#L8028-L8029)

```diff
-             const iK = Math.min(eK.min[1], null !== (KK = null === QK || void 0 === QK ? void 0 : QK.Ww) && void 0 !== KK ? KK : 1 / 0),
-               pK = Math.max(eK.max[1], null !== (wK = null === QK || void 0 === QK ? void 0 : QK.Uw) && void 0 !== wK ? wK : -1 / 0);
+             const xw = Math.min(uw.min[1], null !== (ww = null === Sw || void 0 === Sw ? void 0 : Sw.bd) && void 0 !== ww ? ww : 1 / 0),
+               sw = Math.max(uw.max[1], null !== (dw = null === Sw || void 0 === Sw ? void 0 : Sw.Dd) && void 0 !== dw ? dw : -1 / 0);
```

#### 564. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L8036` → after: `L8036`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R8036) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L8036)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/119.js#L8036) · [Before (L8036)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/119.js#L8036)

```diff
-             return FX(null === WK || null === MK ? oK : null !== (KK = MK.allHeightsGrids[WK]) && void 0 !== KK ? KK : {
+             return Rv(null === Cw || null === Aw ? rw : null !== (ww = Aw.allHeightsGrids[Cw]) && void 0 !== ww ? ww : {
```

#### 565. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L8043` → after: `L8043`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R8043) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L8043)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/119.js#L8043) · [Before (L8043)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/119.js#L8043)

```diff
-             return ZX(null !== (KK = MK.heatmapsByInterval[WK]) && void 0 !== KK ? KK : {
+             return zv(null !== (ww = Aw.heatmapsByInterval[Cw]) && void 0 !== ww ? ww : {
```

#### 566. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L8052` → after: `L8052`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R8052) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L8052)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/119.js#L8052) · [Before (L8052)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/119.js#L8052)

```diff
-             return null === WK ? FK : null !== (KK = null === QK || void 0 === QK ? void 0 : QK.allHeightsGrids[WK]) && void 0 !== KK ? KK : {
+             return null === Cw ? lw : null !== (ww = null === Sw || void 0 === Sw ? void 0 : Sw.allHeightsGrids[Cw]) && void 0 !== ww ? ww : {
```

#### 567. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L8058` → after: `L8058`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R8058) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L8058)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/119.js#L8058) · [Before (L8058)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/119.js#L8058)

```diff
-             return null === WK ? eK : null !== (KK = null === QK || void 0 === QK ? void 0 : QK.heatmapsByInterval[WK]) && void 0 !== KK ? KK : {
+             return null === Cw ? uw : null !== (ww = null === Sw || void 0 === Sw ? void 0 : Sw.heatmapsByInterval[Cw]) && void 0 !== ww ? ww : {
```

#### 568. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L8073` → after: `L8073`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R8073) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L8073)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/119.js#L8073) · [Before (L8073)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/119.js#L8073)

```diff
-                 VK[XK] = xX(AK, null !== (pK = null === (aK = wK.values[KK]) || void 0 === aK ? void 0 : aK[XK]) && void 0 !== pK ? pK : 0)
+                 Ow[vw] = ev(ow, null !== (sw = null === (Kw = dw.values[ww]) || void 0 === Kw ? void 0 : Kw[vw]) && void 0 !== sw ? sw : 0)
```

#### 569. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L8093` → after: `L8093`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R8093) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L8093)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/119.js#L8093) · [Before (L8093)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/119.js#L8093)

```diff
-                     UK = xX(QK, null !== (aK = null === (AK = wK.frequencies[KK]) || void 0 === AK || null === (XK = AK[rK]) || void 0 === XK ? void 0 : XK[VK]) && void 0 !== aK ? aK : 0);
+                     Hw = ev(Sw, null !== (Kw = null === (ow = dw.frequencies[ww]) || void 0 === ow || null === (vw = ow[Ww]) || void 0 === vw ? void 0 : vw[Ow]) && void 0 !== Kw ? Kw : 0);
```

#### 570. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L8103` → after: `L8103`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R8103) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L8103)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/119.js#L8103) · [Before (L8103)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/119.js#L8103)

```diff
-           }(SK, GK) : SK), [mK, SK, GK]), lK = (0, pK.useMemo)((() => (0, JX.F)(vK ? (0, JX.J)(kK) : (0, JX.j)(EK))), [vK, kK, EK]), nK = (0, Rp.B)(), BK = (0, pK.useMemo)((() => (0, JX.f)(FK)), [FK]), Kw = (0, pK.useMemo)((() => (0, JX.u)(eK)), [eK]), ww = vK ? SK.totalCount : ( … [truncated]
+           }(ew, Zw) : ew), [Gw, ew, Zw]), Lw = (0, sw.useMemo)((() => (0, hv.B)(bw ? (0, hv.E)(Bw) : (0, hv.i)(Xw))), [bw, Bw, Xw]), gw = (0, ts.G)(), wd = (0, sw.useMemo)((() => (0, hv.f)(lw)), [lw]), dd = (0, sw.useMemo)((() => (0, hv.v)(uw)), [uw]), xd = bw ? ew.totalCount : ( … [truncated]
```

#### 571. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L8107-L8108` → after: `L8107-L8108`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R8107) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L8107-L8108)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/119.js#L8107-L8108) · [Before (L8107-L8108)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/119.js#L8107-L8108)

```diff
-             QJ: LK
-           }), pw = bK("Drag to move, Ctrl + scroll to zoom. Drag along the bottom to pick a time into the game."), aw = vK ? bK("Click the view to look around with the mouse and fly with your game movement keys, as in first person. Esc or G lets go of the mouse, F4 shows or hides … [truncated]
+             eT: Ew
+           }), Kd = Tw("Drag to move, Ctrl + scroll to zoom. Drag along the bottom to pick a time into the game."), od = bw ? Tw("Click the view to look around with the mouse and fly with your game movement keys, as in first person. Esc or G lets go of the mouse, F4 shows or hides … [truncated]
```

#### 572. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L8116` → after: `L8116`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R8116) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L8116)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/119.js#L8116) · [Before (L8116)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/119.js#L8116)

```diff
-               children: [(0, DK.jsx)(YK._, {
+               children: [(0, iw.jsx)(Iw.Y, {
```

#### 573. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L8121-L8122` → after: `L8121-L8122`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R8121) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L8121-L8122)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/119.js#L8121-L8122) · [Before (L8121-L8122)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/119.js#L8121-L8122)

```diff
-                 children: [HK, (0, DK.jsx)(yK.b, {
-                   hoverInfo: null === AK ? aw : `${bK("Counts only include events recorded with a position.")} ${aw}`,
+                 children: [fw, (0, iw.jsx)(Rw.e, {
+                   hoverInfo: null === ow ? od : `${Tw("Counts only include events recorded with a position.")} ${od}`,
```

#### 574. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L8127` → after: `L8127`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R8127) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L8127)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/119.js#L8127) · [Before (L8127)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/119.js#L8127)

```diff
-                 children: [(0, DK.jsx)(YK._, {
+                 children: [(0, iw.jsx)(Iw.Y, {
```

#### 575. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L8133` → after: `L8133`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R8133) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L8133)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/119.js#L8133) · [Before (L8133)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/119.js#L8133)

```diff
-                 }), (0, DK.jsx)(YK._, {
+                 }), (0, iw.jsx)(Iw.Y, {
```

#### 576. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L8151` → after: `L8151`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R8151) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L8151)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/119.js#L8151) · [Before (L8151)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/119.js#L8151)

```diff
-                 background: null !== (iK = null === uK || void 0 === uK ? void 0 : uK.topDown) && void 0 !== iK ? iK : null,
+                 background: null !== (xw = null === Vw || void 0 === Vw ? void 0 : Vw.topDown) && void 0 !== xw ? xw : null,
```

#### 577. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L8153` → after: `L8153`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R8153) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L8153)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/119.js#L8153) · [Before (L8153)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/119.js#L8153)

```diff
-                 getReadout: null === AK ? null : mK ? NV(bK, zK, TK) : HV(bK, null === WK ? FK : null),
+                 getReadout: null === ow ? null : Gw ? iO(Tw, zw, Fw) : TO(Tw, null === Cw ? lw : null),
```

#### 578. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L8173` → after: `L8173`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R8173) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L8173)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/119.js#L8173) · [Before (L8173)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/119.js#L8173)

```diff
-                   getReadout: null === AK ? null : mK ? bV(bK, SK, GK) : hV(bK, null === WK ? JK : null)
+                   getReadout: null === ow ? null : Gw ? aO(Tw, ew, Zw) : UO(Tw, null === Cw ? aw : null)
```

#### 579. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L8186` → after: `L8186`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R8186) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L8186)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/119.js#L8186) · [Before (L8186)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/119.js#L8186)

```diff
-                   left: `calc(${VV}px + 0.5rem)`
+                   left: `calc(${HO}px + 0.5rem)`
```

#### 580. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L8199-L8200` → after: `L8199-L8200`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R8199) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L8199-L8200)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/119.js#L8199-L8200) · [Before (L8199-L8200)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/119.js#L8199-L8200)

```diff
-                     max: JX._,
-                     step: JX._ / 20,
+                     max: hv.O,
+                     step: hv.O / 20,
```

#### 581. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L8208` → after: `L8208`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R8208) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L8208)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/119.js#L8208) · [Before (L8208)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/119.js#L8208)

```diff
-                   children: [(0, DK.jsx)(tp.d, {
+                   children: [(0, iw.jsx)(Ys.e, {
```

#### 582. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L8220` → after: `L8220`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R8220) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L8220)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/119.js#L8220) · [Before (L8220)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/119.js#L8220)

```diff
-               children: [(0, DK.jsx)(YK._, {
+               children: [(0, iw.jsx)(Iw.Y, {
```

#### 583. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L8225` → after: `L8225`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R8225) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L8225)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/119.js#L8225) · [Before (L8225)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/119.js#L8225)

```diff
-                 children: [(0, DK.jsx)(YK._, {
+                 children: [(0, iw.jsx)(Iw.Y, {
```

#### 584. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L8239` → after: `L8239`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R8239) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L8239)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/119.js#L8239) · [Before (L8239)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/119.js#L8239)

```diff
-                   children: [null === WK ? bK("Whole game") : (Aw = WK, Xw = MK.intervalSeconds, `${gV(Aw*Xw)}\u2013${gV((Aw+1)*Xw)}`), null !== WK && (0, DK.jsx)("span", {
+                   children: [null === Cw ? Tw("Whole game") : (vd = Cw, Od = Aw.intervalSeconds, `${fO(vd*Od)}\u2013${fO((vd+1)*Od)}`), null !== Cw && (0, iw.jsx)("span", {
```

#### 585. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L8264-L8267` → after: `L8264-L8267`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R8264) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L8264-L8267)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/119.js#L8264-L8267) · [Before (L8264-L8267)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/119.js#L8264-L8267)

```diff
-           let QK = null !== (pK = null === KK || void 0 === KK ? void 0 : KK.lastInterval) && void 0 !== pK ? pK : -1,
-             WK = null !== (aK = null === KK || void 0 === KK ? void 0 : KK.area) && void 0 !== aK ? aK : null,
-             UK = null !== (AK = null === KK || void 0 === KK ? void 0 : KK.Ww) && void 0 !== AK ? AK : 1 / 0,
-             vK = null !== (XK = null === KK || void 0 === KK ? void 0 : KK.Uw) && void 0 !== XK ? XK : -1 / 0;
+           let Sw = null !== (sw = null === ww || void 0 === ww ? void 0 : ww.lastInterval) && void 0 !== sw ? sw : -1,
+             Cw = null !== (Kw = null === ww || void 0 === ww ? void 0 : ww.area) && void 0 !== Kw ? Kw : null,
+             Hw = null !== (ow = null === ww || void 0 === ww ? void 0 : ww.bd) && void 0 !== ow ? ow : 1 / 0,
+             bw = null !== (vw = null === ww || void 0 === ww ? void 0 : ww.Dd) && void 0 !== vw ? vw : -1 / 0;
```

#### 586. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L8271` → after: `L8271`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R8271) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L8271)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/119.js#L8271) · [Before (L8271)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/119.js#L8271)

```diff
-               wK = (0, JX.$)(jK);
+               dw = (0, hv.P)(Dw);
```

#### 587. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L8274` → after: `L8274`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R8274) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L8274)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/119.js#L8274) · [Before (L8274)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/119.js#L8274)

```diff
-             WK = null === WK ? iK : oX(WK, iK), UK = Math.min(UK, jK.min[1]), vK = Math.max(vK, jK.max[1])
+             Cw = null === Cw ? xw : Qv(Cw, xw), Hw = Math.min(Hw, Dw.min[1]), bw = Math.max(bw, Dw.max[1])
```

#### 588. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L8282-L8283` → after: `L8282-L8283`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R8282) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L8282-L8283)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/119.js#L8282-L8283) · [Before (L8282-L8283)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/119.js#L8282-L8283)

```diff
-             Ww: UK,
-             Uw: vK
+             bd: Hw,
+             Dd: bw
```

#### 589. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L8300` → after: `L8300`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R8300) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L8300)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/119.js#L8300) · [Before (L8300)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/119.js#L8300)

```diff
-             lastInterval: null === pK ? AK : Math.min(AK, pK - 1),
+             lastInterval: null === sw ? ow : Math.min(ow, sw - 1),
```

#### 590. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L8302-L8303` → after: `L8302-L8303`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R8302) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L8302-L8303)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/119.js#L8302-L8303) · [Before (L8302-L8303)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/119.js#L8302-L8303)

```diff
-             Ww: Math.min(aK.Ww, iK.Ww),
-             Uw: Math.max(aK.Uw, iK.Uw)
+             bd: Math.min(Kw.bd, xw.bd),
+             Dd: Math.max(Kw.Dd, xw.Dd)
```

#### 591. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L8323` → after: `L8323`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R8323) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L8323)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/119.js#L8323) · [Before (L8323)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/119.js#L8323)

```diff
-           } = (0, tK.C)(), {
+           } = (0, Yw.I)(), {
```

#### 592. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L8326` → after: `L8326`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R8326) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L8326)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/119.js#L8326) · [Before (L8326)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/119.js#L8326)

```diff
-           } = (0, RK.c)(), [UK, vK] = (0, pK.useState)(null), [sK, jK] = (0, pK.useState)(null), cK = (0, rp.h)((() => xK.c.getGamePlayerHeatmap(QK, aK.gameAnalyticsId).then((KK => KK.heatmapsByCategory))), [QK, aK.gameAnalyticsId], !WK, "Failed to load player heatmaps"), PK = (0 … [truncated]
+           } = (0, tw.b)(), [Hw, bw] = (0, sw.useState)(null), [mw, Dw] = (0, sw.useState)(null), Mw = (0, Ws.e)((() => Qw.e.getGamePlayerHeatmap(Sw, Kw.gameAnalyticsId).then((ww => ww.heatmapsByCategory))), [Sw, Kw.gameAnalyticsId], !Cw, "Failed to load player heatmaps"), nw = (0 … [truncated]
```

#### 593. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L8337` → after: `L8337`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R8337) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L8337)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/119.js#L8337) · [Before (L8337)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/119.js#L8337)

```diff
-             } = (0, RK.c)(), [AK, XK] = (0, pK.useState)({
+             } = (0, tw.b)(), [ow, vw] = (0, sw.useState)({
```

#### 594. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L8361` → after: `L8361`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R8361) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L8361)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/119.js#L8361) · [Before (L8361)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/119.js#L8361)

```diff
-                 xK.c.getGamePlayerHeatmapTime(iK, KK, wK, aK).then((KK => {
+                 Qw.e.getGamePlayerHeatmapTime(xw, ww, dw, Kw).then((ww => {
```

#### 595. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L8425` → after: `L8425`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R8425) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L8425)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/119.js#L8425) · [Before (L8425)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/119.js#L8425)

```diff
-           }(aK.gameAnalyticsId, UK), IK = (0, rp.d)(cK), LK = (0, pK.useMemo)((() => "loaded" === cK.status ? function(KK) {
+           }(Kw.gameAnalyticsId, Hw), yw = (0, Ws.b)(Mw), Ew = (0, sw.useMemo)((() => "loaded" === Mw.status ? function(ww) {
```

#### 596. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L8439` → after: `L8439`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R8439) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L8439)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/119.js#L8439) · [Before (L8439)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/119.js#L8439)

```diff
-                 const KK = null !== (pK = iK.get(aK.eventType)) && void 0 !== pK ? pK : [];
+                 const ww = null !== (sw = xw.get(Kw.eventType)) && void 0 !== sw ? sw : [];
```

#### 597. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L8449` → after: `L8449`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R8449) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L8449)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/119.js#L8449) · [Before (L8449)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/119.js#L8449)

```diff
-                     name: "" === KK ? iK : `${iK}: ${KK}`,
+                     name: "" === ww ? xw : `${xw}: ${ww}`,
```

#### 598. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L8456` → after: `L8456`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R8456) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L8456)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/119.js#L8456) · [Before (L8456)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/119.js#L8456)

```diff
-                   label: "" === KK.eventValue ? wK : KK.eventValue,
+                   label: "" === ww.eventValue ? dw : ww.eventValue,
```

#### 599. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L8466` → after: `L8466`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R8466) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L8466)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/119.js#L8466) · [Before (L8466)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/119.js#L8466)

```diff
-             }(null !== (KK = null === uK || void 0 === uK ? void 0 : uK.events) && void 0 !== KK ? KK : [], rK("general:default"))
+             }(null !== (ww = null === Vw || void 0 === Vw ? void 0 : Vw.events) && void 0 !== ww ? ww : [], Ww("general:default"))
```

#### 600. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L8485` → after: `L8485`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R8485) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L8485)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/119.js#L8485) · [Before (L8485)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/119.js#L8485)

```diff
-             if (void 0 === iK || null === wK.eventValue) return null !== (pK = null === iK || void 0 === iK ? void 0 : iK.name) && void 0 !== pK ? pK : null;
+             if (void 0 === xw || null === dw.eventValue) return null !== (sw = null === xw || void 0 === xw ? void 0 : xw.name) && void 0 !== sw ? sw : null;
```

#### 601. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L8487` → after: `L8487`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R8487) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L8487)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/119.js#L8487) · [Before (L8487)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/119.js#L8487)

```diff
-             return void 0 === aK ? null : `${iK.eventType}: ${aK.label}`
+             return void 0 === Kw ? null : `${xw.eventType}: ${Kw.label}`
```

#### 602. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L8496` → after: `L8496`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R8496) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L8496)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/119.js#L8496) · [Before (L8496)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/119.js#L8496)

```diff
-           }), [NK, hK, uK, YK, gK]), CK = bK !== YK && "error" === YK.status, [JK, MK] = (0, pK.useState)(null), [OK, dK] = (0, pK.useState)(!1), [fK, eK] = (0, pK.useState)(!1), [oK, FK] = (0, pK.useState)(JX.c), [ZK, yK] = (0, pK.useState)({
+           }), [pw, Jw, Vw, Iw, Pw]), Uw = Tw !== Iw && "error" === Iw.status, [aw, Aw] = (0, sw.useState)(null), [jw, hw] = (0, sw.useState)(!1), [qw, uw] = (0, sw.useState)(!1), [rw, lw] = (0, sw.useState)(hv.e), [kw, Rw] = (0, sw.useState)({
```

#### 603. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L8533` → after: `L8533`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R8533) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L8533)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/119.js#L8533) · [Before (L8533)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/119.js#L8533)

```diff
-               pK = null !== (wK = null === iK || void 0 === iK ? void 0 : iK.event) && void 0 !== wK ? wK : null;
+               sw = null !== (dw = null === xw || void 0 === xw ? void 0 : xw.event) && void 0 !== dw ? dw : null;
```

#### 604. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L8537-L8538` → after: `L8537-L8538`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R8537) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L8537-L8538)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/119.js#L8537-L8538) · [Before (L8537-L8538)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/119.js#L8537-L8538)

```diff
-             BK = null !== (wK = LK.find((KK => KK.gameCategoryId === UK))) && void 0 !== wK ? wK : null,
-             Kw = (0, pK.useMemo)((() => null === BK || null === NK || null === hK ? BK : {
+             wd = null !== (dw = Ew.find((ww => ww.gameCategoryId === Hw))) && void 0 !== dw ? dw : null,
+             dd = (0, sw.useMemo)((() => null === wd || null === pw || null === Jw ? wd : {
```

#### 605. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L8585` → after: `L8585`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R8585) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L8585)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/119.js#L8585) · [Before (L8585)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/119.js#L8585)

```diff
-                 }), Promise.all([iK.e(102), iK.e(177)]).then((() => iK(43706))).then((wK => {
+                 }), Promise.all([xw.e(102), xw.e(177)]).then((() => xw(43739))).then((dw => {
```

#### 606. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L8611` → after: `L8611`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R8611) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L8611)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/119.js#L8611) · [Before (L8611)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/119.js#L8611)

```diff
-         var kV = iK(36);
+         var wW = xw(30);
```

#### 607. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L8614` → after: `L8614`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R8614) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L8614)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/119.js#L8614) · [Before (L8614)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/119.js#L8614)

```diff
-           return `studioEventFlow:${KK}`
+           return `studioEventFlow:${ww}`
```

#### 608. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L8619` → after: `L8619`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R8619) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L8619)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/119.js#L8619) · [Before (L8619)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/119.js#L8619)

```diff
-           const iK = kV.f.getItem(lV(KK));
+           const xw = wW.k.getItem(dW(ww));
```

#### 609. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L8621` → after: `L8621`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R8621) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L8621)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/119.js#L8621) · [Before (L8621)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/119.js#L8621)

```diff
-           return null !== (wK = La(JSON.stringify(iK), (KK => KK)).shape) && void 0 !== wK ? wK : ca
+           return null !== (dw = fK(JSON.stringify(xw), (ww => ww)).shape) && void 0 !== dw ? dw : nK
```

#### 610. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L8635` → after: `L8635`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R8635) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L8635)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/119.js#L8635) · [Before (L8635)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/119.js#L8635)

```diff
-               0 !== wK.nodes.length ? kV.f.setItem(lV(KK), wK) : kV.f.removeItem(lV(KK))
+               0 !== dw.nodes.length ? wW.k.setItem(dW(ww), dw) : wW.k.removeItem(dW(ww))
```

#### 611. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L8641` → after: `L8641`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R8641) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L8641)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/119.js#L8641) · [Before (L8641)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/119.js#L8641)

```diff
-               return iK === wK.shape ? wK : {
+               return xw === dw.shape ? dw : {
```

#### 612. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L8667` → after: `L8667`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R8667) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L8667)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/119.js#L8667) · [Before (L8667)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/119.js#L8667)

```diff
-           } = (0, tK.C)(), vK = (0, pK.useCallback)((KK => Za(KK, UK)), [UK]), {
+           } = (0, Yw.I)(), bw = (0, sw.useCallback)((ww => QK(ww, Hw)), [Hw]), {
```

#### 613. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L8670` → after: `L8670`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R8670) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L8670)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/119.js#L8670) · [Before (L8670)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/119.js#L8670)

```diff
-           } = (0, RK.c)(), cK = !jK, [PK, uK] = (0, pK.useState)(Kr), [qK, gK] = (0, pK.useState)(xa), [IK, LK] = (0, pK.useState)(xa), [HK, hK] = (0, pK.useState)(null), [NK, bK] = (0, pK.useState)(null), [CK, JK] = BV(XK.gameAnalyticsId), [MK, OK] = (0, pK.useState)(xa), [dK, e … [truncated]
+           } = (0, tw.b)(), Mw = !Dw, [nw, Vw] = (0, sw.useState)(KW), [Nw, Pw] = (0, sw.useState)(RK), [yw, Ew] = (0, sw.useState)(RK), [fw, Jw] = (0, sw.useState)(null), [pw, Tw] = (0, sw.useState)(null), [Uw, aw] = sW(vw.gameAnalyticsId), [Aw, jw] = (0, sw.useState)(RK), [hw, u … [truncated]
```

#### 614. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L8673` → after: `L8673`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R8673) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L8673)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/119.js#L8673) · [Before (L8673)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/119.js#L8673)

```diff
-           })))), [XK.gameAnalyticsId, PK], cK, "Failed to load absolute game event timings"), ww = (0, rp.h)((() => xK.c.getGameEventTimingsRelative(sK, XK.gameAnalyticsId).then((KK => KK.eventTimings))), [XK.gameAnalyticsId], cK, "Failed to load relative game event timings"), iw … [truncated]
+           })))), [vw.gameAnalyticsId, nw], Mw, "Failed to load absolute game event timings"), xd = (0, Ws.e)((() => Qw.e.getGameEventTimingsRelative(mw, vw.gameAnalyticsId).then((ww => ww.eventTimings))), [vw.gameAnalyticsId], Mw, "Failed to load relative game event timings"), sd … [truncated]
```

#### 615. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L8745` → after: `L8745`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R8745) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L8745)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/119.js#L8745) · [Before (L8745)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/119.js#L8745)

```diff
-             Vw = null !== mK && mK.answerId === WK ? mK : null,
+             Wd = null !== Gw && Gw.answerId === Cw ? Gw : null,
```

#### 616. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L8747` → after: `L8747`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R8747) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L8747)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/119.js#L8747) · [Before (L8747)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/119.js#L8747)

```diff
-             Qw = NX(null !== (wK = null === rw || void 0 === rw ? void 0 : rw.absolute) && void 0 !== wK ? wK : null, HK),
+             Cd = iv(null !== (dw = null === Sd || void 0 === Sd ? void 0 : Sd.absolute) && void 0 !== dw ? dw : null, fw),
```

#### 617. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L8749` → after: `L8749`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R8749) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L8749)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/119.js#L8749) · [Before (L8749)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/119.js#L8749)

```diff
-               events: null !== (iK = null === rw || void 0 === rw ? void 0 : rw.absolute) && void 0 !== iK ? iK : null,
+               events: null !== (xw = null === Sd || void 0 === Sd ? void 0 : Sd.absolute) && void 0 !== xw ? xw : null,
```

#### 618. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L8755` → after: `L8755`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R8755) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L8755)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/119.js#L8755) · [Before (L8755)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/119.js#L8755)

```diff
-               cD: KK => {
+               gJ: ww => {
```

#### 619. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L8770` → after: `L8770`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R8770) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L8770)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/119.js#L8770) · [Before (L8770)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/119.js#L8770)

```diff
-               const aK = null !== (wK = null === (iK = rw.absolute[KK.gameCategory]) || void 0 === iK || null === (pK = iK[KK.eventType]) || void 0 === pK ? void 0 : pK[KK.eventValue]) && void 0 !== wK ? wK : [],
+               const Kw = null !== (dw = null === (xw = Sd.absolute[ww.gameCategory]) || void 0 === xw || null === (sw = xw[ww.eventType]) || void 0 === sw ? void 0 : sw[ww.eventValue]) && void 0 !== dw ? dw : [],
```

#### 620. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L8786` → after: `L8786`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R8786) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L8786)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/119.js#L8786) · [Before (L8786)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/119.js#L8786)

```diff
-                   return null !== (wK = AK.get(iK)) && void 0 !== wK ? wK : 0
+                   return null !== (dw = ow.get(xw)) && void 0 !== dw ? dw : 0
```

#### 621. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L8788` → after: `L8788`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R8788) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L8788)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/119.js#L8788) · [Before (L8788)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/119.js#L8788)

```diff
-                 QJ: () => {
+                 eT: () => {
```

#### 622. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L8802` → after: `L8802`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R8802) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L8802)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/119.js#L8802) · [Before (L8802)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/119.js#L8802)

```diff
-               cD: KK => {
+               gJ: ww => {
```

#### 623. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L8808` → after: `L8808`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R8808) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L8808)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/119.js#L8808) · [Before (L8808)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/119.js#L8808)

```diff
-               const aK = null !== (wK = null === sw || void 0 === sw || null === (iK = sw[KK.gameCategory]) || void 0 === iK || null === (pK = iK[KK.eventType]) || void 0 === pK ? void 0 : pK[KK.eventValue]) && void 0 !== wK ? wK : null;
+               const Kw = null !== (dw = null === Dd || void 0 === Dd || null === (xw = Dd[ww.gameCategory]) || void 0 === xw || null === (sw = xw[ww.eventType]) || void 0 === sw ? void 0 : sw[ww.eventValue]) && void 0 !== dw ? dw : null;
```

#### 624. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L8812-L8813` → after: `L8812-L8813`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R8812) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L8812-L8813)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/119.js#L8812-L8813) · [Before (L8812-L8813)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/119.js#L8812-L8813)

```diff
-                 curve: null === aK ? null : (0, Aw.T)(aK.eventCounts, aK.maxBucketMinute),
-                 QJ: () => {
+                 curve: null === Kw ? null : (0, vd.U)(Kw.eventCounts, Kw.maxBucketMinute),
+                 eT: () => {
```

#### 625. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L8841` → after: `L8841`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R8841) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L8841)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/119.js#L8841) · [Before (L8841)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/119.js#L8841)

```diff
-                       formatValue: QK.I,
+                       formatValue: Sw.J,
```

#### 626. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L8845` → after: `L8845`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R8845) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L8845)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/119.js#L8845) · [Before (L8845)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/119.js#L8845)

```diff
-                       openedId: null !== (aK = null === zK || void 0 === zK ? void 0 : zK.id) && void 0 !== aK ? aK : 0
+                       openedId: null !== (Kw = null === zw || void 0 === zw ? void 0 : zw.id) && void 0 !== Kw ? Kw : 0
```

#### 627. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L8857` → after: `L8857`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R8857) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L8857)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/119.js#L8857) · [Before (L8857)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/119.js#L8857)

```diff
-                       formatValue: QK.I,
+                       formatValue: Sw.J,
```

#### 628. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L8861` → after: `L8861`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R8861) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L8861)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/119.js#L8861) · [Before (L8861)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/119.js#L8861)

```diff
-                       openedId: null !== (AK = null === zK || void 0 === zK ? void 0 : zK.id) && void 0 !== AK ? AK : 0
+                       openedId: null !== (ow = null === zw || void 0 === zw ? void 0 : zw.id) && void 0 !== ow ? ow : 0
```

#### 629. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L8872` → after: `L8872`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R8872) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L8872)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/119.js#L8872) · [Before (L8872)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/119.js#L8872)

```diff
-                       status: (0, rp.d)(Kw),
+                       status: (0, Ws.b)(dd),
```

#### 630. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L8876` → after: `L8876`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R8876) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L8876)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/119.js#L8876) · [Before (L8876)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/119.js#L8876)

```diff
-                       formatValue: QK.I,
+                       formatValue: Sw.J,
```

#### 631. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L8878` → after: `L8878`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R8878) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L8878)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/119.js#L8878) · [Before (L8878)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/119.js#L8878)

```diff
-                       headerActions: fK.map((KK => (0, DK.jsx)(YK._, {
+                       headerActions: qw.map((ww => (0, iw.jsx)(Iw.Y, {
```

#### 632. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L8889` → after: `L8889`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R8889) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L8889)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/119.js#L8889) · [Before (L8889)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/119.js#L8889)

```diff
-                       status: (0, rp.d)(ww),
+                       status: (0, Ws.b)(xd),
```

#### 633. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L8939-L8940` → after: `L8939-L8940`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R8939) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L8939-L8940)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/119.js#L8939-L8940) · [Before (L8939-L8940)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/119.js#L8939-L8940)

```diff
-         var pr = iK(1517),
-           ar = iK(6135);
+         var OW = xw(1600),
+           WW = xw(6096);
```

#### 634. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L8990` → after: `L8990`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R8990) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L8990)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/119.js#L8990) · [Before (L8990)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/119.js#L8990)

```diff
-               return -1 === wK ? KK : {
+               return -1 === dw ? ww : {
```

#### 635. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L9004` → after: `L9004`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R9004) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L9004)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/119.js#L9004) · [Before (L9004)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/119.js#L9004)

```diff
-             text: vr(null !== (pK = iK[2]) && void 0 !== pK ? pK : ""),
+             text: tW(null !== (sw = xw[2]) && void 0 !== sw ? sw : ""),
```

#### 636. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L9019` → after: `L9019`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R9019) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L9019)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/119.js#L9019) · [Before (L9019)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/119.js#L9019)

```diff
-           return wK === KK.length || wK > 0 && !/\s/.test(KK[wK - 1]) ? KK : KK.slice(0, wK).trimEnd()
+           return dw === ww.length || dw > 0 && !/\s/.test(ww[dw - 1]) ? ww : ww.slice(0, dw).trimEnd()
```

#### 637. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L9037` → after: `L9037`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R9037) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L9037)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/119.js#L9037) · [Before (L9037)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/119.js#L9037)

```diff
-           return null !== (wK = null === (iK = Ar.find((KK => KK.matches.test(pK)))) || void 0 === iK ? void 0 : iK.key) && void 0 !== wK ? wK : null
+           return null !== (dw = null === (xw = SW.find((ww => ww.matches.test(sw)))) || void 0 === xw ? void 0 : xw.key) && void 0 !== dw ? dw : null
```

#### 638. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L9046` → after: `L9046`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R9046) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L9046)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/119.js#L9046) · [Before (L9046)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/119.js#L9046)

```diff
-             const aK = null !== (pK = KK[iK - 1]) && void 0 !== pK ? pK : "",
+             const Kw = null !== (sw = ww[xw - 1]) && void 0 !== sw ? sw : "",
```

#### 639. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L9051-L9052` → after: `L9051-L9052`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R9051) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L9051-L9052)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/119.js#L9051-L9052) · [Before (L9051-L9052)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/119.js#L9051-L9052)

```diff
-         var qr = iK(10354),
-           gr = iK(10386);
+         var EW = xw(10181),
+           fW = xw(10213);
```

#### 640. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L9074` → after: `L9074`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R9074) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L9074)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/119.js#L9074) · [Before (L9074)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/119.js#L9074)

```diff
-           return null === KK || void 0 === KK ? Nr : Jr(KK / hr, 1)
+           return null === ww || void 0 === ww ? iW : hW(ww / UW, 1)
```

#### 641. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L9079` → after: `L9079`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R9079) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L9079)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/119.js#L9079) · [Before (L9079)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/119.js#L9079)

```diff
-           return null !== KK && void 0 !== KK && Number.isFinite(KK) ? `${Jr(KK,wK)}%` : Nr
+           return null !== ww && void 0 !== ww && Number.isFinite(ww) ? `${hW(ww,dw)}%` : iW
```

#### 642. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L9085` → after: `L9085`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R9085) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L9085)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/119.js#L9085) · [Before (L9085)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/119.js#L9085)

```diff
-           return `${iK>0?"+":""}${iK}%`
+           return `${xw>0?"+":""}${xw}%`
```

#### 643. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L9117-L9118` → after: `L9117-L9118`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R9117) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L9117-L9118)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/119.js#L9117-L9118) · [Before (L9117-L9118)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/119.js#L9117-L9118)

```diff
-           const aK = void 0 === iK.note ? "" : ` (${iK.note})`;
-           if (pK >= Cr) return `better, ${Jr(pK,pK<10?1:0)} times the median${aK}`;
+           const Kw = void 0 === xw.note ? "" : ` (${xw.note})`;
+           if (sw >= AW) return `better, ${hW(sw,sw<10?1:0)} times the median${Kw}`;
```

#### 644. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L9120` → after: `L9120`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R9120) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L9120)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/119.js#L9120) · [Before (L9120)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/119.js#L9120)

```diff
-           return pK > 1 ? `better, ${AK}% ${iK.more}${aK}` : `worse, ${AK}% ${iK.less}${aK}`
+           return sw > 1 ? `better, ${ow}% ${xw.more}${Kw}` : `worse, ${ow}% ${xw.less}${Kw}`
```

#### 645. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L9135` → after: `L9135`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R9135) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L9135)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/119.js#L9135) · [Before (L9135)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/119.js#L9135)

```diff
-           return wK === Nr ? `median custom game: ${KK}` : `median custom game: ${KK}; this game is ${wK}`
+           return dw === iW ? `median custom game: ${ww}` : `median custom game: ${ww}; this game is ${dw}`
```

#### 646. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L9141` → after: `L9141`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R9141) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L9141)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/119.js#L9141) · [Before (L9141)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/119.js#L9141)

```diff
-           return KK.length <= 1 ? null !== (wK = KK[0]) && void 0 !== wK ? wK : "" : `${KK.slice(0,-1).join(", ")} ${iK} ${KK[KK.length-1]}`
+           return ww.length <= 1 ? null !== (dw = ww[0]) && void 0 !== dw ? dw : "" : `${ww.slice(0,-1).join(", ")} ${xw} ${ww[ww.length-1]}`
```

#### 647. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L9145` → after: `L9145`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R9145) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L9145)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/119.js#L9145) · [Before (L9145)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/119.js#L9145)

```diff
-           return wK ? `(${KK})` : `[[${KK}]]`
+           return dw ? `(${ww})` : `[[${ww}]]`
```

#### 648. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L9149` → after: `L9149`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R9149) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L9149)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/119.js#L9149) · [Before (L9149)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/119.js#L9149)

```diff
-           return 1 === KK ? "day" : `${KK} days`
+           return 1 === ww ? "day" : `${ww} days`
```

#### 649. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L9161` → after: `L9161`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R9161) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L9161)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/119.js#L9161) · [Before (L9161)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/119.js#L9161)

```diff
-           return "" === wK ? KK : `${KK}: ${wK}`
+           return "" === dw ? ww : `${ww}: ${dw}`
```

#### 650. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L9165` → after: `L9165`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R9165) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L9165)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/119.js#L9165) · [Before (L9165)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/119.js#L9165)

```diff
-           const iK = KK => `| ${KK.map((KK=>KK.replace(/\|/g,"\\|").replace(/[\r\n]+/g," "))).join(" | ")} |`;
+           const xw = ww => `| ${ww.map((ww=>ww.replace(/\|/g,"\\|").replace(/[\r\n]+/g," "))).join(" | ")} |`;
```

#### 651. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L9190` → after: `L9190`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R9190) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L9190)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/119.js#L9190) · [Before (L9190)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/119.js#L9190)

```diff
-           return (wK ? lr : kr)[KK]
+           return (dw ? dS : wS)[ww]
```

#### 652. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L9208` → after: `L9208`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R9208) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L9208)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/119.js#L9208) · [Before (L9208)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/119.js#L9208)

```diff
-           return 0 === wK ? "under 1 in 10" : `${Math.min(wK,9)} in 10`
+           return 0 === dw ? "under 1 in 10" : `${Math.min(dw,9)} in 10`
```

#### 653. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L9216-L9218` → after: `L9216-L9218`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R9216) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L9216-L9218)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/119.js#L9216-L9218) · [Before (L9216-L9218)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/119.js#L9216-L9218)

```diff
-           return pK.value === pK.median === ("okay" === iK) ? pK : {
-             value: `${Math.round(KK)}%`,
-             median: `${Math.round(wK)}%`
+           return sw.value === sw.median === ("okay" === xw) ? sw : {
+             value: `${Math.round(ww)}%`,
+             median: `${Math.round(dw)}%`
```

#### 654. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L9225-L9228` → after: `L9225-L9228`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R9225) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L9225-L9228)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/119.js#L9225-L9228) · [Before (L9225-L9228)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/119.js#L9225-L9228)

```diff
-           const jK = null !== (wK = null === (iK = KK.stats) || void 0 === iK ? void 0 : iK.sessionDurationHistogram) && void 0 !== wK ? wK : null,
-             tK = null === jK ? null : (0, Aw.T)(jK.sessionCounts, jK.maxBucketMinute),
-             RK = null === tK ? null : (0, Aw.j)(tK),
-             cK = null !== (pK = null === (aK = KK.baseline) || void 0 === aK ? void 0 : aK.dropoffCurve) && void 0 !== pK ? pK : null,
+           const Dw = null !== (dw = null === (xw = ww.stats) || void 0 === xw ? void 0 : xw.sessionDurationHistogram) && void 0 !== dw ? dw : null,
+             Yw = null === Dw ? null : (0, vd.U)(Dw.sessionCounts, Dw.maxBucketMinute),
+             tw = null === Yw ? null : (0, vd.i)(Yw),
+             Mw = null !== (sw = null === (Kw = ww.baseline) || void 0 === Kw ? void 0 : Kw.dropoffCurve) && void 0 !== sw ? sw : null,
```

#### 655. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L9230-L9234` → after: `L9230-L9234`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R9230) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L9230-L9234)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/119.js#L9230-L9234) · [Before (L9230-L9234)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/119.js#L9230-L9234)

```diff
-             uK = null !== (AK = null === RK || void 0 === RK ? void 0 : RK.percentStayedSessions) && void 0 !== AK ? AK : null,
-             YK = null !== (XK = null === PK || void 0 === PK ? void 0 : PK.percentStayedSessions.p50) && void 0 !== XK ? XK : null,
-             qK = null !== (VK = null === RK || void 0 === RK ? void 0 : RK.percentLongSessions) && void 0 !== VK ? VK : null,
-             gK = null !== (rK = null === PK || void 0 === PK ? void 0 : PK.percentLongSessions.p50) && void 0 !== rK ? rK : null,
-             IK = null !== (QK = null === tK || void 0 === tK ? void 0 : tK.totalSessions) && void 0 !== QK ? QK : 0,
+             Vw = null !== (ow = null === tw || void 0 === tw ? void 0 : tw.percentStayedSessions) && void 0 !== ow ? ow : null,
+             Iw = null !== (vw = null === nw || void 0 === nw ? void 0 : nw.percentStayedSessions.p50) && void 0 !== vw ? vw : null,
+             Nw = null !== (Ow = null === tw || void 0 === tw ? void 0 : tw.percentLongSessions) && void 0 !== Ow ? Ow : null,
+             Pw = null !== (Ww = null === nw || void 0 === nw ? void 0 : nw.percentLongSessions.p50) && void 0 !== Ww ? Ww : null,
+             yw = null !== (Sw = null === Yw || void 0 === Yw ? void 0 : Yw.totalSessions) && void 0 !== Sw ? Sw : 0,
```

#### 656. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L9243` → after: `L9243`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R9243) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L9243)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/119.js#L9243) · [Before (L9243)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/119.js#L9243)

```diff
-                 reason: `${(0,mA.d)(wK.value)} still playing after ${Aw.n} min`,
+                 reason: `${(0,Xo.b)(dw.value)} still playing after ${vd.k} min`,
```

#### 657. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L9259` → after: `L9259`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R9259) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L9259)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/119.js#L9259) · [Before (L9259)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/119.js#L9259)

```diff
-                 reason: `${(0,mA.d)(aK.value)} who passed ${Aw.n} min reached ${Aw.g} min`,
+                 reason: `${(0,Xo.b)(Kw.value)} who passed ${vd.k} min reached ${vd.f} min`,
```

#### 658. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L9261` → after: `L9261`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R9261) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L9261)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/119.js#L9261) · [Before (L9261)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/119.js#L9261)

```diff
-                 statKeys: (null !== (HK = null === (hK = KK.flow) || void 0 === hK ? void 0 : hK.edges.length) && void 0 !== HK ? HK : 0) > 0 ? ["playersStillPlaying", "eventFlow"] : ["playersStillPlaying"]
+                 statKeys: (null !== (fw = null === (Jw = ww.flow) || void 0 === Jw ? void 0 : Jw.edges.length) && void 0 !== fw ? fw : 0) > 0 ? ["playersStillPlaying", "eventFlow"] : ["playersStillPlaying"]
```

#### 659. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L9266-L9267` → after: `L9266-L9267`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R9266) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L9266-L9267)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/119.js#L9266-L9267) · [Before (L9266-L9267)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/119.js#L9266-L9267)

```diff
-             bK = null !== (WK = null === (UK = KK.baseline) || void 0 === UK ? void 0 : UK.rankingWindow.sessionsPerPlayer.p50) && void 0 !== WK ? WK : null;
-           if (null !== NK && null !== bK && (null !== (vK = null === (sK = KK.stats) || void 0 === sK ? void 0 : sK.rankingWindow.uniquePlayers) && void 0 !== vK ? vK : 0) >= Br) {
+             Tw = null !== (Cw = null === (Hw = ww.baseline) || void 0 === Hw ? void 0 : Hw.rankingWindow.sessionsPerPlayer.p50) && void 0 !== Cw ? Cw : null;
+           if (null !== pw && null !== Tw && (null !== (bw = null === (mw = ww.stats) || void 0 === mw ? void 0 : mw.rankingWindow.uniquePlayers) && void 0 !== bw ? bw : 0) >= sS) {
```

#### 660. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L9282` → after: `L9282`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R9282) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L9282)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/119.js#L9282) · [Before (L9282)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/119.js#L9282)

```diff
-                 reason: `Each player played ${wK.value} ${"1"===wK.value?"time":"times"}`,
+                 reason: `Each player played ${dw.value} ${"1"===dw.value?"time":"times"}`,
```

#### 661. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L9294` → after: `L9294`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R9294) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L9294)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/119.js#L9294) · [Before (L9294)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/119.js#L9294)

```diff
-         var rQ = iK(10359);
+         var bS = xw(10188);
```

#### 662. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L9330-L9331` → after: `L9330-L9331`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R9330) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L9330-L9331)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/119.js#L9330-L9331) · [Before (L9330-L9331)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/119.js#L9330-L9331)

```diff
-           jQ = `(?:(?!\\b(?:${UQ})\\b|\\.\\s|[!?;\\n]).)`,
-           tQ = new RegExp(`\\b(${UQ})\\b(${jQ}{0,79}?(?![\\w.-]\`?-?\\d[\\d,]*(?:\\.\\d+)?\`?(?:\\s?%|\\s*[a-z]+)?\\s*(?:\u2192|->))${jQ})(\\bfrom\\s+${vQ}${sQ}\\s+to\\s+|${vQ}${sQ}\\s*(?:\u2192|->)\\s*)${vQ}(?=${sQ})`, "gi"),
+           MS = `(?:(?!\\b(?:${YS})\\b|\\.\\s|[!?;\\n]).)`,
+           nS = new RegExp(`\\b(${YS})\\b(${MS}{0,79}?(?![\\w.-]\`?-?\\d[\\d,]*(?:\\.\\d+)?\`?(?:\\s?%|\\s*[a-z]+)?\\s*(?:\u2192|->))${MS})(\\bfrom\\s+${tS}${cS}\\s+to\\s+|${tS}${cS}\\s*(?:\u2192|->)\\s*)${tS}(?=${cS})`, "gi"),
```

#### 663. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L9425` → after: `L9425`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R9425) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L9425)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/119.js#L9425) · [Before (L9425)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/119.js#L9425)

```diff
-           const wK = (null !== KK && void 0 !== KK ? KK : "").trim().toLowerCase();
+           const dw = (null !== ww && void 0 !== ww ? ww : "").trim().toLowerCase();
```

#### 664. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L9451` → after: `L9451`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R9451) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L9451)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/119.js#L9451) · [Before (L9451)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/119.js#L9451)

```diff
-           return Object.hasOwn(QQ, iK) ? wK ? IQ(QQ[iK], KK) : KK : Object.hasOwn(WQ, iK) ? wK ? KK : IQ(WQ[iK], KK) : null
+           return Object.hasOwn(mS, xw) ? dw ? JS(mS[xw], ww) : ww : Object.hasOwn(DS, xw) ? dw ? ww : JS(DS[xw], ww) : null
```

#### 665. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L9453` → after: `L9453`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R9453) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L9453)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/119.js#L9453) · [Before (L9453)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/119.js#L9453)

```diff
-         var HQ = iK(10378);
+         var TS = xw(10206);
```

#### 666. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L9456-L9458` → after: `L9456-L9458`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R9456) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L9456-L9458)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/119.js#L9456-L9458) · [Before (L9456-L9458)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/119.js#L9456-L9458)

```diff
-           bQ = new RegExp(`^((?:(?![.!?;\\n]\\s|[.!?;\\n]$)[^\\d\\n]){0,60}?)(?:\\bfrom\\s+${hQ}${NQ}\\s+to\\s+|${hQ}${NQ}\\s*(?:\u2192|->)\\s*)${hQ}${NQ}`, "i"),
-           CQ = new RegExp(`^((?:(?![.!?;\\n]\\s|[.!?;\\n]$)[^\\d\\n]){0,40}?)\\bto\\s+${hQ}${NQ}`, "i"),
-           DQ = new RegExp(`^[*_\`]*\\s*[=:]\\s*${hQ}`),
+           aS = new RegExp(`^((?:(?![.!?;\\n]\\s|[.!?;\\n]$)[^\\d\\n]){0,60}?)(?:\\bfrom\\s+${US}${iS}\\s+to\\s+|${US}${iS}\\s*(?:\u2192|->)\\s*)${US}${iS}`, "i"),
+           AS = new RegExp(`^((?:(?![.!?;\\n]\\s|[.!?;\\n]$)[^\\d\\n]){0,40}?)\\bto\\s+${US}${iS}`, "i"),
+           jS = new RegExp(`^[*_\`]*\\s*[=:]\\s*${US}`),
```

#### 667. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L9462` → after: `L9462`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R9462) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L9462)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/119.js#L9462) · [Before (L9462)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/119.js#L9462)

```diff
-           return (0, TA.e)(KK, /(?:[A-Z][A-Z0-9]*_[A-Z0-9_]+|[a-z]+[A-Z]\w*)(?![\w$])/, (0, TA.l)("\\w$")).length > 0
+           return (0, Bo.h)(ww, /(?:[A-Z][A-Z0-9]*_[A-Z0-9_]+|[a-z]+[A-Z]\w*)(?![\w$])/, (0, Bo.n)("\\w$")).length > 0
```

#### 668. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L9470` → after: `L9470`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R9470) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L9470)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/119.js#L9470) · [Before (L9470)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/119.js#L9470)

```diff
-           return Number.isFinite(wK) ? wK : null
+           return Number.isFinite(dw) ? dw : null
```

#### 669. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L9478` → after: `L9478`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R9478) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L9478)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/119.js#L9478) · [Before (L9478)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/119.js#L9478)

```diff
-             const KK = void 0 === pK.usedIn ? null : (0, rQ.c)(pK.name, pK.usedIn, pK.value);
+             const ww = void 0 === sw.usedIn ? null : (0, bS.e)(sw.name, sw.usedIn, sw.value);
```

#### 670. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L9480` → after: `L9480`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R9480) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L9480)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/119.js#L9480) · [Before (L9480)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/119.js#L9480)

```diff
-             const aK = (0, HQ.u)(pK.value),
+             const Kw = (0, TS.v)(sw.value),
```

#### 671. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L9487` → after: `L9487`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R9487) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L9487)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/119.js#L9487) · [Before (L9487)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/119.js#L9487)

```diff
-             const XK = (0, HQ.x)(pK.name, iK);
+             const vw = (0, TS.B)(sw.name, xw);
```

#### 672. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L9514` → after: `L9514`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R9514) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L9514)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/119.js#L9514) · [Before (L9514)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/119.js#L9514)

```diff
-             const [wK, , iK, aK, VK, rK, QK, WK] = AK, UK = [null !== aK && void 0 !== aK ? aK : rK, WK].join(" ");
+             const [dw, , xw, Kw, Ow, Ww, Sw, Cw] = ow, Hw = [null !== Kw && void 0 !== Kw ? Kw : Ww, Cw].join(" ");
```

#### 673. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L9518-L9519` → after: `L9518-L9519`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R9518) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L9518-L9519)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/119.js#L9518-L9519) · [Before (L9518-L9519)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/119.js#L9518-L9519)

```diff
-               }(eQ(null !== (XK = null !== iK && void 0 !== iK ? iK : VK) && void 0 !== XK ? XK : ""), null !== aK && void 0 !== aK ? aK : rK, eQ(QK), WK),
-               sK = pK + wK.length - (gQ(WK) ? 0 : (null !== WK && void 0 !== WK ? WK : "").length);
+               }(kS(null !== (vw = null !== xw && void 0 !== xw ? xw : Ow) && void 0 !== vw ? vw : ""), null !== Kw && void 0 !== Kw ? Kw : Ww, kS(Sw), Cw),
+               mw = sw + dw.length - (fS(Cw) ? 0 : (null !== Cw && void 0 !== Cw ? Cw : "").length);
```

#### 674. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L9526` → after: `L9526`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R9526) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L9526)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/119.js#L9526) · [Before (L9526)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/119.js#L9526)

```diff
-             WK = JQ.test(iK.slice(QK + 1)) || JQ.test(null !== (aK = null === rK || void 0 === rK ? void 0 : rK[1]) && void 0 !== aK ? aK : "");
+             Cw = hS.test(xw.slice(Sw + 1)) || hS.test(null !== (Kw = null === Ww || void 0 === Ww ? void 0 : Ww[1]) && void 0 !== Kw ? Kw : "");
```

#### 675. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L9528` → after: `L9528`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R9528) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L9528)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/119.js#L9528) · [Before (L9528)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/119.js#L9528)

```diff
-           return null === rK || !WK || gQ(rK[3]) || MQ(rK[1]) ? null : ZQ(KK.value, eQ(rK[2]), pK + rK[0].length - (null !== (UK = rK[3]) && void 0 !== UK ? UK : "").length)
+           return null === Ww || !Cw || fS(Ww[3]) || qS(Ww[1]) ? null : zS(ww.value, kS(Ww[2]), sw + Ww[0].length - (null !== (Hw = Ww[3]) && void 0 !== Hw ? Hw : "").length)
```

#### 676. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L9536-L9537` → after: `L9536-L9537`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R9536) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L9536-L9537)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/119.js#L9536-L9537) · [Before (L9536-L9537)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/119.js#L9536-L9537)

```diff
-             aK = new RegExp(`(?:${pK.map((KK=>(0,mA.h)(KK))).join("|")})(?![\\w$])`, "g");
-           for (const AK of (0, TA.e)(KK, aK, TA.m)) {
+             Kw = new RegExp(`(?:${sw.map((ww=>(0,Xo.h)(ww))).join("|")})(?![\\w$])`, "g");
+           for (const ow of (0, Bo.h)(ww, Kw, Bo.r)) {
```

#### 677. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L9569` → after: `L9569`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R9569) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L9569)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/119.js#L9569) · [Before (L9569)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/119.js#L9569)

```diff
-             test: KK => /\b(?:alive|around) longer\b|\bslower\b|\blonger (?:break|window|wait|countdown|round)s?\b/i.test(KK) || (0, TA.e)(KK, /\blasts? longer\b/i, (0, TA.i)(/\b(?:sessions?|players?|games?|play|they|you)\s$/i)).length > 0
+             test: ww => /\b(?:alive|around) longer\b|\bslower\b|\blonger (?:break|window|wait|countdown|round)s?\b/i.test(ww) || (0, Bo.h)(ww, /\blasts? longer\b/i, (0, Bo.j)(/\b(?:sessions?|players?|games?|play|they|you)\s$/i)).length > 0
```

#### 678. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L9588` → after: `L9588`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R9588) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L9588)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/119.js#L9588) · [Before (L9588)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/119.js#L9588)

```diff
-                 test: KK => /\bcheaper\b|\bmore affordable\b|\b(?:easier|quicker|faster) to (?:afford|buy)\b|\bcosts? less\b/i.test(KK) || (0, TA.e)(KK, /\bafford\b/i, (0, TA.i)(/\b(?:not|n't|cannot|never)\s(?:\w+\s)?$/i)).length > 0
+                 test: ww => /\bcheaper\b|\bmore affordable\b|\b(?:easier|quicker|faster) to (?:afford|buy)\b|\bcosts? less\b/i.test(ww) || (0, Bo.h)(ww, /\bafford\b/i, (0, Bo.j)(/\b(?:not|n't|cannot|never)\s(?:\w+\s)?$/i)).length > 0
```

#### 679. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L9605-L9606` → after: `L9605-L9606`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R9605) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L9605-L9606)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/119.js#L9605-L9606) · [Before (L9605-L9606)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/119.js#L9605-L9606)

```diff
-             AK = -1 === aK ? pK : pK.slice(0, aK);
-           if ((0, TA.e)(AK, KW, (0, TA.l)("\\w$")).length > 0 || /\b(?:not|never|cannot|no longer|cant|dont|wont|doesnt|isnt|arent)\b|n['\u2019]t\b/i.test(AK)) return null;
+             ow = -1 === Kw ? sw : sw.slice(0, Kw);
+           if ((0, Bo.h)(ow, KC, (0, Bo.n)("\\w$")).length > 0 || /\b(?:not|never|cannot|no longer|cant|dont|wont|doesnt|isnt|arent)\b|n['\u2019]t\b/i.test(ow)) return null;
```

#### 680. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L9630` → after: `L9630`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R9630) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L9630)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/119.js#L9630) · [Before (L9630)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/119.js#L9630)

```diff
-             VK = `\`${wK}\``;
+             Ow = `\`${dw}\``;
```

#### 681. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L9634` → after: `L9634`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R9634) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L9634)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/119.js#L9634) · [Before (L9634)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/119.js#L9634)

```diff
-               return `a ${aK?"higher":"lower"} ${VK} catches players ${aK===("caughtSooner"===KK)?"sooner":"later"}`;
+               return `a ${Kw?"higher":"lower"} ${Ow} catches players ${Kw===("caughtSooner"===ww)?"sooner":"later"}`;
```

#### 682. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L9636` → after: `L9636`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R9636) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L9636)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/119.js#L9636) · [Before (L9636)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/119.js#L9636)

```diff
-               return null !== XK ? `a ${AK} ${VK} runs \`${XK}\` ${aK?"later":"sooner"}` : `a ${AK} ${VK} makes it ${aK?"last longer":"end sooner"}`;
+               return null !== vw ? `a ${ow} ${Ow} runs \`${vw}\` ${Kw?"later":"sooner"}` : `a ${ow} ${Ow} makes it ${Kw?"last longer":"end sooner"}`;
```

#### 683. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L9638` → after: `L9638`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R9638) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L9638)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/119.js#L9638) · [Before (L9638)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/119.js#L9638)

```diff
-               return `a ${AK} ${VK} makes the wait ${aK?"longer":"shorter"}`;
+               return `a ${ow} ${Ow} makes the wait ${Kw?"longer":"shorter"}`;
```

#### 684. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L9640` → after: `L9640`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R9640) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L9640)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/119.js#L9640) · [Before (L9640)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/119.js#L9640)

```diff
-               return `a ${AK} ${VK} makes it happen ${aK?"more":"less"} often`;
+               return `a ${ow} ${Ow} makes it happen ${Kw?"more":"less"} often`;
```

#### 685. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L9642` → after: `L9642`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R9642) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L9642)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/119.js#L9642) · [Before (L9642)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/119.js#L9642)

```diff
-               return `a ${AK} ${VK} costs ${aK?"more":"less"}`;
+               return `a ${ow} ${Ow} costs ${Kw?"more":"less"}`;
```

#### 686. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L9644` → after: `L9644`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R9644) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L9644)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/119.js#L9644) · [Before (L9644)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/119.js#L9644)

```diff
-               return `a ${AK} ${VK} means players need ${aK?"more":"less"}`
+               return `a ${ow} ${Ow} means players need ${Kw?"more":"less"}`
```

#### 687. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L9649` → after: `L9649`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R9649) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L9649)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/119.js#L9649) · [Before (L9649)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/119.js#L9649)

```diff
-           const iK = (0, mA.L)(KK, wK);
+           const xw = (0, Xo.P)(ww, dw);
```

#### 688. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L9678` → after: `L9678`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R9678) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L9678)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/119.js#L9678) · [Before (L9678)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/119.js#L9678)

```diff
-                   VK = void 0 === aK ? null : wW(aK, KK.slice(wK.end, null !== (pK = null === XK || void 0 === XK ? void 0 : XK.start) && void 0 !== pK ? pK : KK.length));
+                   Ow = void 0 === Kw ? null : oC(Kw, ww.slice(dw.end, null !== (sw = null === vw || void 0 === vw ? void 0 : vw.start) && void 0 !== sw ? sw : ww.length));
```

#### 689. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L9687` → after: `L9687`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R9687) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L9687)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/119.js#L9687) · [Before (L9687)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/119.js#L9687)

```diff
-             const KK = null !== (XK = null === iK || void 0 === iK || null === (VK = iK.get(rK.constant.name)) || void 0 === VK ? void 0 : VK.usedIn) && void 0 !== XK ? XK : "",
+             const ww = null !== (vw = null === xw || void 0 === xw || null === (Ow = xw.get(Ww.constant.name)) || void 0 === Ow ? void 0 : Ow.usedIn) && void 0 !== vw ? vw : "",
```

#### 690. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L9689` → after: `L9689`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R9689) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L9689)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/119.js#L9689) · [Before (L9689)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/119.js#L9689)

```diff
-             AK(rK.end, "direction", rK.constant.name, `${pK?"Careful":"Check the direction"}: in your code ${wK}.`, KK)
+             ow(Ww.end, "direction", Ww.constant.name, `${sw?"Careful":"Check the direction"}: in your code ${dw}.`, ww)
```

#### 691. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L9699-L9700` → after: `L9699-L9700`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R9699) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L9699-L9700)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/119.js#L9699-L9700) · [Before (L9699-L9700)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/119.js#L9699-L9700)

```diff
-               if (AW.test(XK.replace(new RegExp(`\`?${iK.replace(/[.$]/g,"\\$&")}\`?`, "g"), " "))) {
-                 const KK = pK ? `\`${iK}\` only ${wK.unrelated}, so Studio can't tell if it helps players stay.` : `\`${iK}\` only ${wK.unrelated}; Studio can't link it to players leaving.`;
+               if (SC.test(vw.replace(new RegExp(`\`?${xw.replace(/[.$]/g,"\\$&")}\`?`, "g"), " "))) {
+                 const ww = sw ? `\`${xw}\` only ${dw.unrelated}, so Studio can't tell if it helps players stay.` : `\`${xw}\` only ${dw.unrelated}; Studio can't link it to players leaving.`;
```

#### 692. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L9704` → after: `L9704`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R9704) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L9704)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/119.js#L9704) · [Before (L9704)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/119.js#L9704)

```diff
-             null !== wK.sideEffect && AK(aK, "sideEffect", wK.name, `Also changes your leaderboard: ${wK.sideEffect}.`, wK.usedIn)
+             null !== dw.sideEffect && ow(Kw, "sideEffect", dw.name, `Also changes your leaderboard: ${dw.sideEffect}.`, dw.usedIn)
```

#### 693. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L9730-L9732` → after: `L9730-L9732`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R9730) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L9730-L9732)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/119.js#L9730-L9732) · [Before (L9730-L9732)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/119.js#L9730-L9732)

```diff
-             pK = `${(0,mA.h)(KK)}(?![\\w$])`,
-             aK = new RegExp(`([\\w$.]+|JSON\\.stringify\\([^()]*\\))\\.length\\s*<=?\\s*${pK}`).exec(wK);
-           if (null !== aK && WW.test(iK) && new RegExp(`${(0,mA.h)(aK[1])}\\.push\\(`).test(wK)) return "caps how long a queue in your code gets";
+             sw = `${(0,Xo.h)(ww)}(?![\\w$])`,
+             Kw = new RegExp(`([\\w$.]+|JSON\\.stringify\\([^()]*\\))\\.length\\s*<=?\\s*${sw}`).exec(dw);
+           if (null !== Kw && DC.test(xw) && new RegExp(`${(0,Xo.h)(Kw[1])}\\.push\\(`).test(dw)) return "caps how long a queue in your code gets";
```

#### 694. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L9734` → after: `L9734`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R9734) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L9734)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/119.js#L9734) · [Before (L9734)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/119.js#L9734)

```diff
-           const AK = new RegExp(`^\\s*(?:(?:while|for)\\s*\\((?:[^;()]*;)?\\s*)?${VW}\\s*<=?\\s*${pK}`).test(wK);
+           const ow = new RegExp(`^\\s*(?:(?:while|for)\\s*\\((?:[^;()]*;)?\\s*)?${HC}\\s*<=?\\s*${sw}`).test(dw);
```

#### 695. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L9738` → after: `L9738`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R9738) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L9738)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/119.js#L9738) · [Before (L9738)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/119.js#L9738)

```diff
-             return `sets how many ${0===wK.length?"slots":wK.join(" ")} your code checks`
+             return `sets how many ${0===dw.length?"slots":dw.join(" ")} your code checks`
```

#### 696. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L9744-L9745` → after: `L9744-L9745`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R9744) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L9744-L9745)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/119.js#L9744-L9745) · [Before (L9744-L9745)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/119.js#L9744-L9745)

```diff
-           const pK = `${(0,mA.h)(KK)}(?![\\w$])`,
-             aK = new RegExp(`(?:parseInt|parseFloat|Number)\\([^()]*\\)\\s*:\\s*${pK}|(?:\\?\\?|\\|\\|)\\s*${pK}`).test(wK),
+           const sw = `${(0,Xo.h)(ww)}(?![\\w$])`,
+             Kw = new RegExp(`(?:parseInt|parseFloat|Number)\\([^()]*\\)\\s*:\\s*${sw}|(?:\\?\\?|\\|\\|)\\s*${sw}`).test(dw),
```

#### 697. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L9748-L9749` → after: `L9748-L9749`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R9748) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L9748-L9749)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/119.js#L9748-L9749) · [Before (L9748-L9749)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/119.js#L9748-L9749)

```diff
-           if (!aK || void 0 === XK || !/leaderboard/i.test(iK) || !new RegExp(`\\b${XK}\\b`, "i").test(iK)) return null;
-           return `it is the ${AK.filter((KK=>!sW.has(KK))).map((KK=>Object.hasOwn(vW,KK)?vW[KK]:KK)).join(" ")} every new player starts with`
+           if (!Kw || void 0 === vw || !/leaderboard/i.test(xw) || !new RegExp(`\\b${vw}\\b`, "i").test(xw)) return null;
+           return `it is the ${ow.filter((ww=>!cC.has(ww))).map((ww=>Object.hasOwn(tC,ww)?tC[ww]:ww)).join(" ")} every new player starts with`
```

#### 698. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L9756` → after: `L9756`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R9756) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L9756)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/119.js#L9756) · [Before (L9756)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/119.js#L9756)

```diff
-               return [...KK.playerText, ...(null !== (wK = KK.messages) && void 0 !== wK ? wK : []).map((KK => KK.text)), ...(null !== (iK = KK.calls) && void 0 !== iK ? iK : []).flatMap((KK => KK.strings)), ...(null !== (pK = KK.functions) && void 0 !== pK ? pK : []).map((KK =>  … [truncated]
+               return [...ww.playerText, ...(null !== (dw = ww.messages) && void 0 !== dw ? dw : []).map((ww => ww.text)), ...(null !== (xw = ww.calls) && void 0 !== xw ? xw : []).flatMap((ww => ww.strings)), ...(null !== (sw = ww.functions) && void 0 !== sw ? sw : []).map((ww =>  … [truncated]
```

#### 699. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L9765` → after: `L9765`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R9765) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L9765)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/119.js#L9765) · [Before (L9765)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/119.js#L9765)

```diff
-               VK = (0, HQ.u)(aK.value),
+               Ow = (0, TS.v)(Kw.value),
```

#### 700. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L9774` → after: `L9774`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R9774) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L9774)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/119.js#L9774) · [Before (L9774)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/119.js#L9774)

```diff
-             const QK = (0, HQ.x)(aK.name, pK);
+             const Sw = (0, TS.B)(Kw.name, sw);
```

#### 701. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L9790` → after: `L9790`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R9790) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L9790)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/119.js#L9790) · [Before (L9790)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/119.js#L9790)

```diff
-           return null !== (wK = null === (iK = KK.split(".")[1]) || void 0 === iK ? void 0 : iK.length) && void 0 !== wK ? wK : 0
+           return null !== (dw = null === (xw = ww.split(".")[1]) || void 0 === xw ? void 0 : xw.length) && void 0 !== dw ? dw : 0
```

#### 702. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L9793` → after: `L9793`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R9793) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L9793)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/119.js#L9793) · [Before (L9793)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/119.js#L9793)

```diff
-           const wK = [KK, `${KK}s`];
+           const dw = [ww, `${ww}s`];
```

#### 703. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L9796` → after: `L9796`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R9796) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L9796)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/119.js#L9796) · [Before (L9796)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/119.js#L9796)

```diff
-             [`${KK}s`, wK]
+             [`${ww}s`, dw]
```

#### 704. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L9813` → after: `L9813`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R9813) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L9813)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/119.js#L9813) · [Before (L9813)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/119.js#L9813)

```diff
-             unit: `${AK[0].slice(0,AK[0].length-AK[1].length)}${1===Math.abs(aK)?XK[0]:XK[1]}`,
+             unit: `${ow[0].slice(0,ow[0].length-ow[1].length)}${1===Math.abs(Kw)?vw[0]:vw[1]}`,
```

#### 705. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L9821` → after: `L9821`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R9821) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L9821)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/119.js#L9821) · [Before (L9821)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/119.js#L9821)

```diff
-           return void 0 === pK ? KK : `${KK.slice(0,KK.length-iK.length)}${1===Math.abs(wK)?pK[0]:pK[1]}`
+           return void 0 === sw ? ww : `${ww.slice(0,ww.length-xw.length)}${1===Math.abs(dw)?sw[0]:sw[1]}`
```

#### 706. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L9826` → after: `L9826`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R9826) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L9826)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/119.js#L9826) · [Before (L9826)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/119.js#L9826)

```diff
-           HW = (0, TA.i)(/\bto\s+$/i);
+           TC = (0, Bo.j)(/\bto\s+$/i);
```

#### 707. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L9894` → after: `L9894`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R9894) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L9894)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/119.js#L9894) · [Before (L9894)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/119.js#L9894)

```diff
-                 text: `${YK}${qW(vK.unit,PK(YK))}`
+                 text: `${Iw}${EC(bw.unit,nw(Iw))}`
```

#### 708. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L9904` → after: `L9904`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R9904) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L9904)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/119.js#L9904) · [Before (L9904)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/119.js#L9904)

```diff
-               if (void 0 === LK || (0, TA.e)(IK.slice(LK.index + LK[0].length), LW, HW).length > 0) continue;
+               if (void 0 === Ew || (0, Bo.h)(yw.slice(Ew.index + Ew[0].length), pC, TC).length > 0) continue;
```

#### 709. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L9924` → after: `L9924`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R9924) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L9924)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/119.js#L9924) · [Before (L9924)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/119.js#L9924)

```diff
-               void 0 !== iK && KK.at + KK.length > iK.at && (XK = !1), rK = `${rK.slice(0,KK.at)}${KK.text}${rK.slice(KK.at+KK.length)}`
+               void 0 !== xw && ww.at + ww.length > xw.at && (vw = !1), Ww = `${Ww.slice(0,ww.at)}${ww.text}${Ww.slice(ww.at+ww.length)}`
```

#### 710. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L9938-L9944` → after: `L9938-L9944`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R9938) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L9938-L9944)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/119.js#L9938-L9944) · [Before (L9938-L9944)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/119.js#L9938-L9944)

```diff
-           const aK = (null !== (iK = null === (pK = (0, HQ.k)(KK)) || void 0 === pK ? void 0 : pK.key) && void 0 !== iK ? iK : KK).replace(/([a-z\d])([A-Z])/g, "$1_$2").toUpperCase(),
-             AK = `${(0,mA.h)(KK)}(?![\\w$])`;
-           if (/BUDGET/.test(aK) && new RegExp(`Date\\.now\\(\\)\\s*-\\s*[\\w$.]+\\s*>=?\\s*${AK}`).test(wK)) return !0;
-           if (/(?:^|_)ERRORS?(?:_|$)|(?:^|_)ERR(?:_|$)/.test(aK) && new RegExp(`\\berr\\w*\\s*>=?\\s*${AK}`, "i").test(wK)) return !0;
-           if (/(?:^|_)(?:EXECS?|EXECUTIONS?|LOADS?|OPS|CALLS)(?:_|$)|(?:^|_)PER_TICK$/.test(aK) && new RegExp(`(?:^|[(;\\s])(?:i|j|k|n|count|ops|done|calls|runs)\\s*<=?\\s*${AK}`).test(wK)) return !0;
-           if (/INTERVAL|EVERY|TICKS/.test(aK) && new RegExp(`>=?\\s*${AK}\\s*\\)\\s*\\{?\\s*(?:optimi[sz]e|cleanup|cleanUp|gc|compact|flush|prune|purge)\\w*\\(`).test(wK)) return !0;
-           const XK = new RegExp(`([\\w$.]+)\\.size\\s*>=?\\s*${AK}\\s*\\)\\s*\\{?\\s*([\\w$.]+)\\.delete\\(`).exec(wK);
+           const Kw = (null !== (xw = null === (sw = (0, TS.l)(ww)) || void 0 === sw ? void 0 : sw.key) && void 0 !== xw ? xw : ww).replace(/([a-z\d])([A-Z])/g, "$1_$2").toUpperCase(),
+             ow = `${(0,Xo.h)(ww)}(?![\\w$])`;
+           if (/BUDGET/.test(Kw) && new RegExp(`Date\\.now\\(\\)\\s*-\\s*[\\w$.]+\\s*>=?\\s*${ow}`).test(dw)) return !0;
+           if (/(?:^|_)ERRORS?(?:_|$)|(?:^|_)ERR(?:_|$)/.test(Kw) && new RegExp(`\\berr\\w*\\s*>=?\\s*${ow}`, "i").test(dw)) return !0;
+           if (/(?:^|_)(?:EXECS?|EXECUTIONS?|LOADS?|OPS|CALLS)(?:_|$)|(?:^|_)PER_TICK$/.test(Kw) && new RegExp(`(?:^|[(;\\s])(?:i|j|k|n|count|ops|done|calls|runs)\\s*<=?\\s*${ow}`).test(dw)) return !0;
+           if (/INTERVAL|EVERY|TICKS/.test(Kw) && new RegExp(`>=?\\s*${ow}\\s*\\)\\s*\\{?\\s*(?:optimi[sz]e|cleanup|cleanUp|gc|compact|flush|prune|purge)\\w*\\(`).test(dw)) return !0;
+           const vw = new RegExp(`([\\w$.]+)\\.size\\s*>=?\\s*${ow}\\s*\\)\\s*\\{?\\s*([\\w$.]+)\\.delete\\(`).exec(dw);
```

#### 711. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L9958` → after: `L9958`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R9958) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L9958)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/119.js#L9958) · [Before (L9958)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/119.js#L9958)

```diff
-             void 0 === WK || null === (null !== (aK = null === pK || void 0 === pK || null === (AK = pK.get(QK)) || void 0 === AK ? void 0 : AK.unrelated) && void 0 !== aK ? aK : null) && !DW(QK, WK) || iK.add(QK)
+             void 0 === Cw || null === (null !== (Kw = null === sw || void 0 === sw || null === (ow = sw.get(Sw)) || void 0 === ow ? void 0 : ow.unrelated) && void 0 !== Kw ? Kw : null) && !jC(Sw, Cw) || xw.add(Sw)
```

#### 712. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L9968` → after: `L9968`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R9968) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L9968)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/119.js#L9968) · [Before (L9968)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/119.js#L9968)

```diff
-             const KK = null === (VK = (0, HQ.k)(QK)) || void 0 === VK ? void 0 : VK.object;
+             const ww = null === (Ow = (0, TS.l)(Sw)) || void 0 === Ow ? void 0 : Ow.object;
```

#### 713. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L9971-L9972` → after: `L9971-L9972`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R9971) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L9971-L9972)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/119.js#L9971-L9972) · [Before (L9971-L9972)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/119.js#L9971-L9972)

```diff
-               const wK = `${UK}\n${KK}`;
-               XK.set(wK, [...null !== (rK = XK.get(wK)) && void 0 !== rK ? rK : [], QK])
+               const dw = `${Hw}\n${ww}`;
+               vw.set(dw, [...null !== (Ww = vw.get(dw)) && void 0 !== Ww ? Ww : [], Sw])
```

#### 714. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L9989` → after: `L9989`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R9989) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L9989)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/119.js#L9989) · [Before (L9989)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/119.js#L9989)

```diff
-           return iK.length === KK.size ? KK : new Map(iK)
+           return xw.length === ww.size ? ww : new Map(xw)
```

#### 715. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L9992` → after: `L9992`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R9992) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L9992)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/119.js#L9992) · [Before (L9992)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/119.js#L9992)

```diff
-         var dW = iK(10390);
+         var rC = xw(10215);
```

#### 716. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L10025-L10026` → after: `L10025-L10026`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R10025) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L10025-L10026)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/119.js#L10025-L10026) · [Before (L10025-L10026)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/119.js#L10025-L10026)

```diff
-           const pK = null !== (iK = null === wK || void 0 === wK ? void 0 : wK.logged) && void 0 !== iK ? iK : null,
-             aK = null === pK ? "" : `, in ${pK} where it is logged`,
+           const sw = null !== (xw = null === dw || void 0 === dw ? void 0 : dw.logged) && void 0 !== xw ? xw : null,
+             Kw = null === sw ? "" : `, in ${sw} where it is logged`,
```

#### 717. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L10031-L10032` → after: `L10031-L10032`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R10031) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L10031-L10032)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/119.js#L10031-L10032) · [Before (L10031-L10032)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/119.js#L10031-L10032)

```diff
-               const KK = null !== (XK = null === wK || void 0 === wK ? void 0 : wK.from) && void 0 !== XK ? XK : "the hardest wave",
-                 iK = null !== (VK = null === wK || void 0 === wK ? void 0 : wK.to) && void 0 !== VK ? VK : "the hardest wave";
+               const ww = null !== (vw = null === dw || void 0 === dw ? void 0 : dw.from) && void 0 !== vw ? vw : "the hardest wave",
+                 xw = null !== (Ow = null === dw || void 0 === dw ? void 0 : dw.to) && void 0 !== Ow ? Ow : "the hardest wave";
```

#### 718. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L10034` → after: `L10034`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R10034) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L10034)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/119.js#L10034) · [Before (L10034)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/119.js#L10034)

```diff
-                 text: `Weaker enemies once players reach ${KK}`,
+                 text: `Weaker enemies once players reach ${ww}`,
```

#### 719. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L10038` → after: `L10038`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R10038) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L10038)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/119.js#L10038) · [Before (L10038)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/119.js#L10038)

```diff
-                 text: `A longer break before ${iK}`,
+                 text: `A longer break before ${xw}`,
```

#### 720. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L10050` → after: `L10050`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R10050) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L10050)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/119.js#L10050) · [Before (L10050)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/119.js#L10050)

```diff
-                 text: `A message at ${KK} saying what comes next and how to get ready${aK}`,
+                 text: `A message at ${ww} saying what comes next and how to get ready${Kw}`,
```

#### 721. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L10053` → after: `L10053`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R10053) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L10053)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/119.js#L10053) · [Before (L10053)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/119.js#L10053)

```diff
-                 text: `A new tower, weapon or upgrade to unlock just before ${iK}`,
+                 text: `A new tower, weapon or upgrade to unlock just before ${xw}`,
```

#### 722. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L10058` → after: `L10058`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R10058) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L10058)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/119.js#L10058) · [Before (L10058)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/119.js#L10058)

```diff
-               const KK = null === wK ? "the hardest jump" : `the hardest jump after ${wK.from}`;
+               const ww = null === dw ? "the hardest jump" : `the hardest jump after ${dw.from}`;
```

#### 723. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L10060` → after: `L10060`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R10060) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L10060)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/119.js#L10060) · [Before (L10060)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/119.js#L10060)

```diff
-                 text: `More time or room at ${KK}`,
+                 text: `More time or room at ${ww}`,
```
