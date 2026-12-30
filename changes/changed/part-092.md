# Changed — Bundle Modifications Report (Part 092 / 135)

- **Updated at**: `2026-12-30T12:28 JST`
- **Part**: `92 / 135` (**398** changed item(s) on this page)
- **Navigation**: [Index (`changes/changed.md`)](../changed.md) · [← Part 091](part-091.md) · [Part 093 →](part-093.md)

## `bloxd.io` · `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (vzkonn.8dead62b → 49qi7v.a32b8f7a · continued)

- **File**: `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (662 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90)

#### 25. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L245` → after: `L211`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R211) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L211)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L211) · [Before (L245)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L245)

```diff
-         Zh = bh => Oh ? (0, kh.c)(bh[0] - hh.mapOrigin[0], bh[2] - hh.mapOrigin[2], Oh.bounds) : [50, 50],
+         rK = wK => XK ? (0, AK.b)(wK[0] - KK.mapOrigin[0], wK[2] - KK.mapOrigin[2], XK.bounds) : [50, 50],
```

#### 26. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L250-L251` → after: `L216-L217`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R216) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L216-L217)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L216-L217) · [Before (L250-L251)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L250-L251)

```diff
-             name: Bh(hh.visited && hh.nameKey ? null !== (bh = hh.mapLabelKey) && void 0 !== bh ? bh : hh.nameKey : "skyblockGame:mapUnknown"),
-             icon: hh.visited && null !== (xh = hh.icon) && void 0 !== xh ? xh : "unknown",
+             name: iK(KK.visited && KK.nameKey ? null !== (wK = KK.mapLabelKey) && void 0 !== wK ? wK : KK.nameKey : "skyblockGame:mapUnknown"),
+             icon: KK.visited && null !== (pK = KK.icon) && void 0 !== pK ? pK : "unknown",
```

#### 27. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L264` → after: `L230`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R230) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L230)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L230) · [Before (L264)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L264)

```diff
-             icon: bh.visited && null !== (xh = bh.icon) && void 0 !== xh ? xh : "unknown",
+             icon: wK.visited && null !== (pK = wK.icon) && void 0 !== pK ? pK : "unknown",
```

#### 28. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L277` → after: `L243`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R243) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L243)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L243) · [Before (L277)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L277)

```diff
-             name: Bh(null !== (bh = hh.nameKey) && void 0 !== bh ? bh : "skyblockGame:mapUnknown"),
+             name: iK(null !== (wK = KK.nameKey) && void 0 !== wK ? wK : "skyblockGame:mapUnknown"),
```

#### 29. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L287` → after: `L253`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R253) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L253)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L253) · [Before (L287)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L287)

```diff
-         Wh = xh ? Rh : nh,
+         vK = pK ? QK : WK,
```

#### 30. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L294` → after: `L260`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R260) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L260)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L260) · [Before (L294)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L294)

```diff
-         portals: xh ? oh : [],
+         portals: pK ? UK : [],
```

#### 31. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L300` → after: `L266`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R266) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L266)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L266) · [Before (L300)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L300)

```diff
-         canTravel: [...Wh, ...xh ? oh : []].some((hh => hh.visited && !hh.current)),
+         canTravel: [...vK, ...pK ? UK : []].some((KK => KK.visited && !KK.current)),
```

#### 32. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L331` → after: `L297`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R297) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L297)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L297) · [Before (L331)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L331)

```diff
-           id: `${Bh.id}-${xh}`,
+           id: `${iK.id}-${pK}`,
```

#### 33. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L338-L339` → after: `L304-L305`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R304) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L304-L305)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L304-L305) · [Before (L338-L339)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L338-L339)

```diff
-     var Zh = Bh(66376);
-     class Rh extends Zh.e {}
+     var rK = iK(66408);
+     class QK extends rK.d {}
```

#### 34. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L359` → after: `L325`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R325) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L325)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L325) · [Before (L359)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L359)

```diff
-           if (!this.map || this.pending || this.UH) return;
+           if (!this.map || this.pending || this.Ij) return;
```

#### 35. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L370` → after: `L336`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R336) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L336)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L336) · [Before (L370)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L370)

```diff
-                   expiresAt: this.now() + xh.d
+                   expiresAt: this.now() + pK.c
```

#### 36. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L390` → after: `L356`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R356) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L356)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L356) · [Before (L390)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L390)

```diff
-         if (!this.UH)
+         if (!this.Ij)
```

#### 37. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L400` → after: `L366`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R366) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L366)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L366) · [Before (L400)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L400)

```diff
-                 this.pending = null, this.feedbackKey = null !== (kh = hh.errorKey) && void 0 !== kh ? kh : "", null === hh.errorKey && this.close()
+                 this.pending = null, this.feedbackKey = null !== (AK = KK.errorKey) && void 0 !== AK ? AK : "", null === KK.errorKey && this.close()
```

#### 38. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L427` → after: `L393`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R393) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L393)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L393) · [Before (L427)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L427)

```diff
-     var Wh = Bh(133);
+     var vK = iK(146);
```

#### 39. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L458` → after: `L424`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R424) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L424)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L424) · [Before (L458)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L458)

```diff
-             id: `landmark:${hh.id}`,
+             id: `landmark:${KK.id}`,
```

#### 40. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L460-L461` → after: `L426-L427`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R426) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L426-L427)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L426-L427) · [Before (L460-L461)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L460-L461)

```diff
-             icon: null !== (bh = hh.icon) && void 0 !== bh ? bh : "unknown",
-             nameKey: null !== (Bh = hh.nameKey) && void 0 !== Bh ? Bh : "skyblockGame:compassUnknown",
+             icon: null !== (wK = KK.icon) && void 0 !== wK ? wK : "unknown",
+             nameKey: null !== (iK = KK.nameKey) && void 0 !== iK ? iK : "skyblockGame:compassUnknown",
```

#### 41. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L472` → after: `L438`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R438) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L438)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L438) · [Before (L472)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L472)

```diff
-         if ("enemy" !== this.kind || this.alive(hh.Lx)) return this.position(hh.Lx)
+         if ("enemy" !== this.kind || this.alive(KK.Lp)) return this.position(KK.Lp)
```

#### 42. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L481-L482` → after: `L447-L448`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R447) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L447-L448)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L447-L448) · [Before (L481-L482)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L481-L482)

```diff
-             id: `${this.kind}:${xh.compassEntityId}`,
-             Lx: xh.compassEntityId,
+             id: `${this.kind}:${pK.compassEntityId}`,
+             Lp: pK.compassEntityId,
```

#### 43. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L484` → after: `L450`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R450) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L450)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L450) · [Before (L484)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L484)

```diff
-             icon: null !== (bh = xh.icon) && void 0 !== bh ? bh : xh.npcSkin ? `npc_${xh.npcSkin}` : this.kind,
+             icon: null !== (wK = pK.icon) && void 0 !== wK ? wK : pK.npcSkin ? `npc_${pK.npcSkin}` : this.kind,
```

#### 44. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L487` → after: `L453`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R453) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L453)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L453) · [Before (L487)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L487)

```diff
-             nameKey: null !== (Bh = xh.nameKey) && void 0 !== Bh ? Bh : "enemy" === this.kind ? "skyblockGame:compassEnemy" : "skyblockGame:compassNpc"
+             nameKey: null !== (iK = pK.nameKey) && void 0 !== iK ? iK : "enemy" === this.kind ? "skyblockGame:compassEnemy" : "skyblockGame:compassNpc"
```

#### 45. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L505` → after: `L471`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R471) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L471)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L471) · [Before (L505)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L505)

```diff
-             nameKey: null !== (bh = hh.nameKey) && void 0 !== bh ? bh : "skyblockGame:compassUnvisitedZone",
+             nameKey: null !== (wK = KK.nameKey) && void 0 !== wK ? wK : "skyblockGame:compassUnvisitedZone",
```

#### 46. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L529` → after: `L495`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R495) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L495)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L495) · [Before (L529)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L529)

```diff
-       return Wh.e.computeShortestRotation(Bh, (0, Wh.jb)([hh[0] - bh[0], 0, hh[2] - bh[2]]))
+       return vK.b.computeShortestRotation(iK, (0, vK.qb)([KK[0] - wK[0], 0, KK[2] - wK[2]]))
```

#### 47. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L595` → after: `L561`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R561) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L561)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L561) · [Before (L595)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L595)

```diff
-           const Bh = kh.mC ? kh.mC(Vh) : Vh.position;
+           const iK = AK.yI ? AK.yI(aK) : aK.position;
```

#### 48. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L606-L607` → after: `L572-L573`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R572) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L572-L573)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L572-L573) · [Before (L606-L607)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L606-L607)

```diff
-     var Yh = Bh(4907),
-       Qh = Bh(52);
+     var LK = iK(5038),
+       HK = iK(59);
```

#### 49. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L667-L669` → after: `L633-L635`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R633) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L633-L635)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L633-L635) · [Before (L667-L669)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L667-L669)

```diff
-         Rh = hh => hh < 10 ? `0${hh}` : String(hh),
-         nh = bh ? `.${xh}` : "";
-       return Zh > 0 ? `${Zh}:${Rh(vh)}:${Rh(kh)}${nh}` : `${vh}:${Rh(kh)}${nh}`
+         QK = KK => KK < 10 ? `0${KK}` : String(KK),
+         WK = wK ? `.${pK}` : "";
+       return rK > 0 ? `${rK}:${QK(VK)}:${QK(AK)}${WK}` : `${VK}:${QK(AK)}${WK}`
```

#### 50. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L740-L745` → after: `L706-L711`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R706) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L706-L711)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L706-L711) · [Before (L740-L745)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L740-L745)

```diff
-     var Gh = Bh(747);
-     var yh = Bh(13974);
-     var Ph = Bh(65989),
-       rh = Bh(4905),
-       Uh = Bh(23),
-       Ah = Bh(13667);
+     var SK = iK(722);
+     var mK = iK(14206);
+     var TK = iK(66020),
+       GK = iK(5036),
+       EK = iK(29),
+       kK = iK(13919);
```

#### 51. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L833` → after: `L799`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R799) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L799)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L799) · [Before (L833)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L833)

```diff
-     const Wb = new Set(Wh.eb);
+     const vw = new Set(vK.hb);
```

#### 52. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L975` → after: `L941`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R941) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L941)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L941) · [Before (L975)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L975)

```diff
-       return `rgb(${wb[hh].join(", ")})`
+       return `rgb(${qw[KK].join(", ")})`
```

#### 53. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L981` → after: `L947`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R947) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L947)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L947) · [Before (L981)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L981)

```diff
-       for (const [Vh, kh] of Object.entries(Bh)) xh[Vh] = "string" === typeof kh ? kh : hh(kh.translationKey);
+       for (const [aK, AK] of Object.entries(iK)) pK[aK] = "string" === typeof AK ? AK : KK(AK.translationKey);
```

#### 54. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L1029` → after: `L995`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R995) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L995)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L995) · [Before (L1029)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L1029)

```diff
-           kind: null === this.followUp ? vh : "step",
+           kind: null === this.followUp ? VK : "step",
```

#### 55. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L1037` → after: `L1003`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R1003) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L1003)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L1003) · [Before (L1037)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L1037)

```diff
-           iconItem: null !== (kh = null === oh || void 0 === oh ? void 0 : oh.step.questIconItem) && void 0 !== kh ? kh : null,
+           iconItem: null !== (AK = null === UK || void 0 === UK ? void 0 : UK.step.questIconItem) && void 0 !== AK ? AK : null,
```

#### 56. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L1055` → after: `L1021`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R1021) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L1021)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L1021) · [Before (L1055)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L1055)

```diff
-           title: bh(`skyblockGame:${xh}`),
+           title: wK(`skyblockGame:${pK}`),
```

#### 57. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L1059` → after: `L1025`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R1025) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L1025)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L1025) · [Before (L1059)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L1059)

```diff
-           description: Oh.percent === vh.percent ? null : bh(`${vh.translationKey}Change`, {
+           description: XK.percent === VK.percent ? null : wK(`${VK.translationKey}Change`, {
```

#### 58. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L1133` → after: `L1099`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R1099) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L1099)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L1099) · [Before (L1133)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L1133)

```diff
-         null === hh || this.held ? this.advance() : (this.followUp = hh, this.token++, this.shownAt = this.now(), this.expiresAt = null !== bh && void 0 !== bh ? bh : this.shownAt + this.durationMs())
+         null === KK || this.held ? this.advance() : (this.followUp = KK, this.token++, this.shownAt = this.now(), this.expiresAt = null !== wK && void 0 !== wK ? wK : this.shownAt + this.durationMs())
```

#### 59. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L1145` → after: `L1111`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R1111) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L1111)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L1111) · [Before (L1145)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L1145)

```diff
-           kh = null !== (bh = null === Vh || void 0 === Vh ? void 0 : Vh.subquests.find((hh => "ready" === hh.status))) && void 0 !== bh ? bh : null === Vh || void 0 === Vh ? void 0 : Vh.subquests.find((hh => "active" === hh.status));
+           AK = null !== (wK = null === aK || void 0 === aK ? void 0 : aK.subquests.find((KK => "ready" === KK.status))) && void 0 !== wK ? wK : null === aK || void 0 === aK ? void 0 : aK.subquests.find((KK => "active" === KK.status));
```

#### 60. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L1158` → after: `L1124`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R1124) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L1124)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L1124) · [Before (L1158)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L1158)

```diff
-         this.current = this.held ? null : null !== (hh = this.pending.shift()) && void 0 !== hh ? hh : null, this.followUp = null, null !== this.current && (this.token++, this.shownAt = this.now(), this.expiresAt = this.shownAt + this.durationMs(), this.onShown(this.current.quest … [truncated]
+         this.current = this.held ? null : null !== (KK = this.pending.shift()) && void 0 !== KK ? KK : null, this.followUp = null, null !== this.current && (this.token++, this.shownAt = this.now(), this.expiresAt = this.shownAt + this.durationMs(), this.onShown(this.current.quest … [truncated]
```

#### 61. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L1169-L1170` → after: `L1135-L1136`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R1135) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L1135-L1136)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L1135-L1136) · [Before (L1169-L1170)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L1169-L1170)

```diff
-     var Lb = Bh(66420),
-       pb = Bh(66473);
+     var Nw = iK(66449),
+       bw = iK(66507);
```

#### 62. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L1198-L1199` → after: `L1164-L1165`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R1164) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L1164-L1165)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L1164-L1165) · [Before (L1198-L1199)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L1198-L1199)

```diff
-     var Jb = Bh(66198),
-       Sb = Bh(4618);
+     var Jw = iK(66224),
+       Mw = iK(4752);
```

#### 63. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L1209` → after: `L1175`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R1175) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L1175)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L1175) · [Before (L1209)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L1209)

```diff
-       const bh = new Sb.l(hh);
+       const wK = new Mw.j(KK);
```

#### 64. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L1248` → after: `L1214`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R1214) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L1214)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L1214) · [Before (L1248)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L1248)

```diff
-         kh.push(`${(50+Rh*vh).toFixed(2)} ${(50+Rh*Zh).toFixed(2)}`)
+         AK.push(`${(50+QK*VK).toFixed(2)} ${(50+QK*rK).toFixed(2)}`)
```

#### 65. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L1250` → after: `L1216`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R1216) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L1216)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L1216) · [Before (L1250)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L1250)

```diff
-       return `M${kh.join("L")}Z`
+       return `M${AK.join("L")}Z`
```

#### 66. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L1252-L1253` → after: `L1218-L1219`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R1218) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L1218-L1219)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L1218-L1219) · [Before (L1252-L1253)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L1252-L1253)

```diff
-     var Fb = Bh(3689);
-     const sb = `${Bh(7145).C}, .TopRightElementsLeft > :not(.TopRightAlerts), .TopRightAlerts > *, .TopRightElementsRight > *, .MiddleTextTopContainer`;
+     var ew = iK(3815);
+     const ow = `${iK(7335).B}, .TopRightElementsLeft > :not(.TopRightAlerts), .TopRightAlerts > *, .TopRightElementsRight > *, .MiddleTextTopContainer`;
```

#### 67. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L1276` → after: `L1242`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R1242) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L1242)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L1242) · [Before (L1276)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L1276)

```diff
-         }, this.stopLayout = null, this.stopWaypoint = null, this.stopWaypointOrigin = null, this.waypointOriginToken = null, this.waypointLaunch = null, this.markers = new Map, this.compassFrames = 0, this.cardinals = [], this.frame = null, this.UH = !1, this.mountCompass = hh = … [truncated]
+         }, this.stopLayout = null, this.stopWaypoint = null, this.stopWaypointOrigin = null, this.waypointOriginToken = null, this.waypointLaunch = null, this.markers = new Map, this.compassFrames = 0, this.cardinals = [], this.frame = null, this.Ij = !1, this.mountCompass = KK = … [truncated]
```

#### 68. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L1278` → after: `L1244`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R1244) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L1244)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L1244) · [Before (L1278)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L1278)

```diff
-           if (null === (bh = this.stopLayout) || void 0 === bh || bh.call(this), this.stopLayout = null, this.markers.clear(), this.cardinals = [], this.compass = null, !hh || this.UH) return;
+           if (null === (wK = this.stopLayout) || void 0 === wK || wK.call(this), this.stopLayout = null, this.markers.clear(), this.cardinals = [], this.compass = null, !KK || this.Ij) return;
```

#### 69. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L1295` → after: `L1261`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R1261) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L1261)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L1261) · [Before (L1295)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L1295)

```diff
-           if (null === (bh = this.stopTerrain) || void 0 === bh || bh.call(this), this.stopTerrain = null, this.terrain = null, this.terrainShown = !this.changedOnly, hh && !this.UH && (this.terrain = this.part(hh), this.changedOnly)) {
+           if (null === (wK = this.stopTerrain) || void 0 === wK || wK.call(this), this.stopTerrain = null, this.terrain = null, this.terrainShown = !this.changedOnly, KK && !this.Ij && (this.terrain = this.part(KK), this.changedOnly)) {
```

#### 70. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L1309` → after: `L1275`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R1275) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L1275)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L1275) · [Before (L1309)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L1309)

```diff
-           this.player = hh && !this.UH ? this.part(hh) : null, this.render(this.frame)
+           this.player = KK && !this.Ij ? this.part(KK) : null, this.render(this.frame)
```

#### 71. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L1312` → after: `L1278`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R1278) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L1278)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L1278) · [Before (L1312)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L1312)

```diff
-           if (null === (bh = this.stopWaypoint) || void 0 === bh || bh.call(this), this.stopWaypoint = null, this.waypoint = null, this.markerIcon = null, !hh || this.UH) return;
+           if (null === (wK = this.stopWaypoint) || void 0 === wK || wK.call(this), this.stopWaypoint = null, this.waypoint = null, this.markerIcon = null, !KK || this.Ij) return;
```

#### 72. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L1314` → after: `L1280`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R1280) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L1280)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L1280) · [Before (L1314)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L1314)

```diff
-           xh.replaceChildren((0, pb.e)("quest")), this.markerIcon = "quest", this.waypoint = {
+           pK.replaceChildren((0, bw.c)("quest")), this.markerIcon = "quest", this.waypoint = {
```

#### 73. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L1351` → after: `L1317`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R1317) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L1317)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L1317) · [Before (L1351)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L1351)

```diff
-           if (null === (bh = this.stopWaypointOrigin) || void 0 === bh || bh.call(this), this.stopWaypointOrigin = null, this.waypointLaunch = null, this.waypointOriginToken = hh && !this.UH ? Number(hh.dataset.notificationToken) : null, hh && !this.UH && !(0, Fb.d)()) {
+           if (null === (wK = this.stopWaypointOrigin) || void 0 === wK || wK.call(this), this.stopWaypointOrigin = null, this.waypointLaunch = null, this.waypointOriginToken = KK && !this.Ij ? Number(KK.dataset.notificationToken) : null, KK && !this.Ij && !(0, ew.b)()) {
```

#### 74. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L1380` → after: `L1346`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R1346) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L1346)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L1346) · [Before (L1380)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L1380)

```diff
-               return (null !== (bh = hh.querySelector(".MiddleTextTop")) && void 0 !== bh ? bh : hh).getBoundingClientRect()
+               return (null !== (wK = KK.querySelector(".MiddleTextTop")) && void 0 !== wK ? wK : KK).getBoundingClientRect()
```

#### 75. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L1393` → after: `L1359`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R1359) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L1359)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L1359) · [Before (L1393)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L1393)

```diff
-                 Rh = `${nh}px`, Zh = hh;
+                 QK = `${WK}px`, rK = KK;
```

#### 76. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L1410` → after: `L1376`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R1376) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L1376)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L1376) · [Before (L1410)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L1410)

```diff
-           hh.style.top = `${Zh}px`, this.compassSize.trackHalfWidth !== oh && this.render(this.frame)
+           KK.style.top = `${rK}px`, this.compassSize.trackHalfWidth !== UK && this.render(this.frame)
```

#### 77. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L1417` → after: `L1383`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R1383) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L1383)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L1383) · [Before (L1417)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L1417)

```diff
-         this.searchAreas[hh] = bh && !this.UH ? this.part(bh) : null, this.render(this.frame)
+         this.searchAreas[KK] = wK && !this.Ij ? this.part(wK) : null, this.render(this.frame)
```

#### 78. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L1420` → after: `L1386`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R1386) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L1386)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L1386) · [Before (L1420)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L1420)

```diff
-         if (this.UH) return;
+         if (this.Ij) return;
```

#### 79. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L1443` → after: `L1409`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R1409) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L1409)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L1409) · [Before (L1443)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L1443)

```diff
-             Oh.icon !== xh.icon && (Oh.icon = xh.icon, vh.element.dataset.icon = xh.icon, vh.element.replaceChildren((0, pb.e)(xh.icon))), vh.style("color", null !== (kh = xh.colour) && void 0 !== kh ? kh : ""), vh.style("translate", xh.left * bh + "px"), vh.style("zIndex", Strin … [truncated]
+             XK.icon !== pK.icon && (XK.icon = pK.icon, VK.element.dataset.icon = pK.icon, VK.element.replaceChildren((0, bw.c)(pK.icon))), VK.style("color", null !== (AK = pK.colour) && void 0 !== AK ? AK : ""), VK.style("translate", pK.left * wK + "px"), VK.style("zIndex", Strin … [truncated]
```

#### 80. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L1448` → after: `L1414`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R1414) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L1414)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L1414) · [Before (L1448)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L1448)

```diff
-         this.terrain && (this.terrain.hidden(!(null !== hh && void 0 !== hh && hh.player)), null !== hh && void 0 !== hh && hh.player && this.terrainShown && (this.terrain.style("transform", (0, kh.h)(hh.player)), this.terrain.variable("--minimap-icon-rotation", -hh.player.rotati … [truncated]
+         this.terrain && (this.terrain.hidden(!(null !== KK && void 0 !== KK && KK.player)), null !== KK && void 0 !== KK && KK.player && this.terrainShown && (this.terrain.style("transform", (0, AK.d)(KK.player)), this.terrain.variable("--minimap-icon-rotation", -KK.player.rotati … [truncated]
```

#### 81. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L1463-L1464` → after: `L1429-L1430`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R1429) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L1429-L1430)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L1429-L1430) · [Before (L1463-L1464)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L1463-L1464)

```diff
-             Bh.style("left", `${bh.left}%`), Bh.style("top", `${bh.top}%`), Bh.style("width", `${bh.width}%`), Bh.style("height", `${bh.height}%`)
-           } if (this.player && (this.player.hidden(!(null !== hh && void 0 !== hh && hh.player) || hh.player.hidden), null !== hh && void 0 !== hh && hh.player && (this.player.style("left", `${hh.player.left}%`), this.player.style("top", `${hh.player.top}%`), this.player.variable … [truncated]
+             iK.style("left", `${wK.left}%`), iK.style("top", `${wK.top}%`), iK.style("width", `${wK.width}%`), iK.style("height", `${wK.height}%`)
+           } if (this.player && (this.player.hidden(!(null !== KK && void 0 !== KK && KK.player) || KK.player.hidden), null !== KK && void 0 !== KK && KK.player && (this.player.style("left", `${KK.player.left}%`), this.player.style("top", `${KK.player.top}%`), this.player.variable … [truncated]
```

#### 82. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L1498-L1500` → after: `L1464-L1466`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R1464) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L1464-L1466)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L1464-L1466) · [Before (L1498-L1500)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L1498-L1500)

```diff
-               Th = Rh < 1 ? nh.x + (oh.x - nh.x) * Wh : oh.x,
-               Hh = Rh < 1 ? nh.y + (oh.y - nh.y) * Wh : oh.y;
-             Bh.style("translate", `${Th}vw ${Hh}vh`), xh.style("clipPath", `inset(${bh.top}px ${bh.x}px ${bh.bottom}px)`), Vh.hidden(Rh < 1 || !hh.waypoint.text), Vh.style("opacity", String(1 - hh.waypoint.nearness)), hh.waypoint.text && Vh.style("translate", `${hh.waypoint.text. … [truncated]
+               sK = QK < 1 ? WK.x + (UK.x - WK.x) * vK : UK.x,
+               jK = QK < 1 ? WK.y + (UK.y - WK.y) * vK : UK.y;
+             iK.style("translate", `${sK}vw ${jK}vh`), pK.style("clipPath", `inset(${wK.top}px ${wK.x}px ${wK.bottom}px)`), aK.hidden(QK < 1 || !KK.waypoint.text), aK.style("opacity", String(1 - KK.waypoint.nearness)), KK.waypoint.text && aK.style("translate", `${KK.waypoint.text. … [truncated]
```

#### 83. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L1509` → after: `L1475`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R1475) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L1475)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L1475) · [Before (L1509)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L1509)

```diff
-         }, this.player = null, this.waypoint = null, this.markers.clear(), this.cardinals = [], this.UH = !0
+         }, this.player = null, this.waypoint = null, this.markers.clear(), this.cardinals = [], this.Ij = !0
```

#### 84. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L1514` → after: `L1480`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R1480) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L1480)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L1480) · [Before (L1514)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L1514)

```diff
-     var Db = Bh(66642);
+     var yw = iK(66687);
```

#### 85. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L1521` → after: `L1487`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R1487) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L1487)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L1487) · [Before (L1521)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L1521)

```diff
-         this.map = hh, this.quests = bh, this.compass = Bh, this.display = new qb, this.translate = void 0, this.locale = "en-GB", this.metresFormat = new Intl.NumberFormat(this.locale), this.UH = !1, this.snapshot = null, this.texts = new Map, this.distanceTexts = {
+         this.map = KK, this.quests = wK, this.compass = iK, this.display = new Fw, this.translate = void 0, this.locale = "en-GB", this.metresFormat = new Intl.NumberFormat(this.locale), this.Ij = !1, this.snapshot = null, this.texts = new Map, this.distanceTexts = {
```

#### 86. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L1535` → after: `L1501`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R1501) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L1501)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L1501) · [Before (L1535)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L1535)

```diff
-           xh = Math.round("tenths" === bh ? 10 * hh : hh);
+           pK = Math.round("tenths" === wK ? 10 * KK : KK);
```

#### 87. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L1550` → after: `L1516`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R1516) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L1516)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L1516) · [Before (L1550)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L1550)

```diff
-         if (this.UH) return;
+         if (this.Ij) return;
```

#### 88. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L1606` → after: `L1572`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R1572) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L1572)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L1572) · [Before (L1606)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L1606)

```diff
-             return null !== (bh = hh.displayName) && void 0 !== bh ? bh : this.translateCached(hh.nameKey)
+             return null !== (wK = KK.displayName) && void 0 !== wK ? wK : this.translateCached(KK.nameKey)
```

#### 89. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L1617` → after: `L1583`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R1583) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L1583)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L1583) · [Before (L1617)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L1617)

```diff
-               cardinals: Db.c.map((hh => {
+               cardinals: yw.b.map((KK => {
```

#### 90. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L1622` → after: `L1588`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R1588) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L1588)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L1588) · [Before (L1622)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L1622)

```diff
-                 const xh = Hh(Wh.e.computeShortestRotation(Vh, Bh), Oh);
+                 const pK = jK(vK.b.computeShortestRotation(aK, iK), XK);
```

#### 91. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L1625` → after: `L1591`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R1591) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L1591)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L1591) · [Before (L1625)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L1625)

```diff
-                   left: null !== xh && void 0 !== xh ? xh : 0,
+                   left: null !== pK && void 0 !== pK ? pK : 0,
```

#### 92. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L1629` → after: `L1595`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R1595) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L1595)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L1595) · [Before (L1629)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L1629)

```diff
-               label: Rh ? `${nh(Rh)} \xb7 ${this.distanceText(Rh.distance,Rh.distance<10?"tenths":"metres")}` : ""
+               label: QK ? `${WK(QK)} \xb7 ${this.distanceText(QK.distance,QK.distance<10?"tenths":"metres")}` : ""
```

#### 93. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L1638` → after: `L1604`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R1604) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L1604)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L1604) · [Before (L1638)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L1638)

```diff
-             [Oh, vh] = (0, kh.c)(bh, Bh, xh.background.bounds);
+             [XK, VK] = (0, AK.b)(wK, iK, pK.background.bounds);
```

#### 94. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L1643` → after: `L1609`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R1609) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L1609)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L1609) · [Before (L1643)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L1643)

```diff
-             rotation: (0, kh.d)(Vh)
+             rotation: (0, AK.c)(aK)
```

#### 95. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L1652` → after: `L1618`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R1618) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L1618)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L1618) · [Before (L1652)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L1652)

```diff
-           } = xh.background, [bh, Bh] = (0, kh.c)(th.position[0] - xh.mapOrigin[0], th.position[2] - xh.mapOrigin[2], hh);
+           } = pK.background, [wK, iK] = (0, AK.b)(tK.position[0] - pK.mapOrigin[0], tK.position[2] - pK.mapOrigin[2], KK);
```

#### 96. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L1669` → after: `L1635`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R1635) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L1635)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L1635) · [Before (L1669)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L1669)

```diff
-           } = null !== kh && void 0 !== kh ? kh : Bh.projectWorldPosToScreenPos(bh);
+           } = null !== AK && void 0 !== AK ? AK : iK.projectWorldPosToScreenPos(wK);
```

#### 97. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L1687` → after: `L1653`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R1653) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L1653)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L1653) · [Before (L1687)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L1687)

```diff
-         this.UH = !0, this.snapshot = null, this.display.dispose()
+         this.Ij = !0, this.snapshot = null, this.display.dispose()
```

#### 98. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L1714-L1715` → after: `L1680-L1681`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R1680) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L1680-L1681)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L1680-L1681) · [Before (L1714-L1715)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L1714-L1715)

```diff
-           label: this.translate(`skyblockGame:${hh}`),
-           description: this.translate(`skyblockGame:${hh}Description`)
+           label: this.translate(`skyblockGame:${KK}`),
+           description: this.translate(`skyblockGame:${KK}Description`)
```

#### 99. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L1735` → after: `L1701`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R1701) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L1701)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L1701) · [Before (L1735)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L1735)

```diff
-         }), bh("skyblockGame:noYoungCropXp")] : Object.entries("mining" === hh ? fb : Kb).map((hh => {
+         }), wK("skyblockGame:noYoungCropXp")] : Object.entries("mining" === KK ? Rw : uw).map((KK => {
```

#### 100. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L1753` → after: `L1719`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R1719) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L1719)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L1719) · [Before (L1753)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L1753)

```diff
-         if (!this.UH) {
+         if (!this.Ij) {
```

#### 101. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L1779` → after: `L1745`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R1745) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L1745)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L1745) · [Before (L1779)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L1779)

```diff
-         if (!this.progress || this.UH || Bh) return;
+         if (!this.progress || this.Ij || iK) return;
```

#### 102. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L1782` → after: `L1748`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R1748) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L1748)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L1748) · [Before (L1782)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L1782)

```diff
-           return "Air" === bh || bh === `Barkless ${hh}` ? Object.hasOwn(Hb, Bh) ? {
+           return "Air" === wK || wK === `Barkless ${KK}` ? Object.hasOwn(jw, iK) ? {
```

#### 103. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L1815` → after: `L1781`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R1781) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L1781)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L1781) · [Before (L1815)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L1815)

```diff
-         if (this.UH) return;
+         if (this.Ij) return;
```

#### 104. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L1832` → after: `L1798`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R1798) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L1798)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L1798) · [Before (L1832)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L1832)

```diff
-           levelUpToken: null !== Vh && void 0 !== Vh ? Vh : Oh
+           levelUpToken: null !== aK && void 0 !== aK ? aK : XK
```

#### 105. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L1878` → after: `L1844`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R1844) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L1844)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L1844) · [Before (L1878)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L1878)

```diff
-           detail: null !== (hh = xh.find((hh => hh.selected))) && void 0 !== hh ? hh : null,
+           detail: null !== (KK = pK.find((KK => KK.selected))) && void 0 !== KK ? KK : null,
```

#### 106. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L1885` → after: `L1851`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R1851) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L1851)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L1851) · [Before (L1885)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L1885)

```diff
-             levelUpToken: null !== (bh = null === (Bh = this.recent) || void 0 === Bh ? void 0 : Bh.levelUpToken) && void 0 !== bh ? bh : null,
+             levelUpToken: null !== (wK = null === (iK = this.recent) || void 0 === iK ? void 0 : iK.levelUpToken) && void 0 !== wK ? wK : null,
```

#### 107. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L1919` → after: `L1885`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R1885) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L1885)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L1885) · [Before (L1919)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L1919)

```diff
-           this.selected = null !== (hh = null === (bh = this.authoritative) || void 0 === bh ? void 0 : bh.trackedQuestId) && void 0 !== hh ? hh : null, this.show()
+           this.selected = null !== (KK = null === (wK = this.authoritative) || void 0 === wK ? void 0 : wK.trackedQuestId) && void 0 !== KK ? KK : null, this.show()
```

#### 108. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L1926` → after: `L1892`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R1892) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L1892)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L1892) · [Before (L1926)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L1926)

```diff
-           !this.UH && null !== hh && void 0 !== hh && hh.canTrack && (this.trackReplyDeadline = this.now() + xh.d, this.requestTracking(hh.id), this.emit())
+           !this.Ij && null !== KK && void 0 !== KK && KK.canTrack && (this.trackReplyDeadline = this.now() + pK.c, this.requestTracking(KK.id), this.emit())
```

#### 109. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L1935` → after: `L1901`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R1901) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L1901)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L1901) · [Before (L1935)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L1935)

```diff
-         return null !== (hh = null === (bh = this.authoritative) || void 0 === bh ? void 0 : bh.trackedQuestId) && void 0 !== hh ? hh : null
+         return null !== (KK = null === (wK = this.authoritative) || void 0 === wK ? void 0 : wK.trackedQuestId) && void 0 !== KK ? KK : null
```

#### 110. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L1938` → after: `L1904`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R1904) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L1904)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L1904) · [Before (L1938)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L1938)

```diff
-         !this.UH && this.notifications.enqueue(hh) && this.emitNotification()
+         !this.Ij && this.notifications.enqueue(KK) && this.emitNotification()
```

#### 111. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L1945-L1946` → after: `L1911-L1912`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R1911) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L1911-L1912)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L1911-L1912) · [Before (L1945-L1946)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L1945-L1946)

```diff
-         if (this.UH) return;
-         this.notifications.pW() && this.emitNotification();
+         if (this.Ij) return;
+         this.notifications.wv() && this.emitNotification();
```

#### 112. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L1957` → after: `L1923`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R1923) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L1923)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L1923) · [Before (L1957)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L1957)

```diff
-         if (!this.UH)
+         if (!this.Ij)
```

#### 113. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L1969-L1971` → after: `L1935-L1937`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R1935) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L1935-L1937)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L1935-L1937) · [Before (L1969-L1971)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L1969-L1971)

```diff
-             params: null !== (bh = hh.npcNoteParams) && void 0 !== bh ? bh : {},
-             nameKeys: null !== (Bh = hh.npcNoteNameKeys) && void 0 !== Bh ? Bh : {},
-             iconItem: null !== (xh = hh.npcNoteIconItem) && void 0 !== xh ? xh : null
+             params: null !== (wK = KK.npcNoteParams) && void 0 !== wK ? wK : {},
+             nameKeys: null !== (iK = KK.npcNoteNameKeys) && void 0 !== iK ? iK : {},
+             iconItem: null !== (pK = KK.npcNoteIconItem) && void 0 !== pK ? pK : null
```

#### 114. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L1980` → after: `L1946`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R1946) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L1946)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L1946) · [Before (L1980)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L1980)

```diff
-           this.authoritative = hh.snapshot, this.notifications.pW() && this.emitNotification(), this.receivedAt = this.now(), this.trackReplyDeadline = null;
+           this.authoritative = KK.snapshot, this.notifications.wv() && this.emitNotification(), this.receivedAt = this.now(), this.trackReplyDeadline = null;
```

#### 115. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L1989` → after: `L1955`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R1955) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L1955)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L1955) · [Before (L1989)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L1989)

```diff
-         this.UH || (this.notificationSnapshot = this.notifications.getView(this.translate, this.questTextTranslator(), this.locale), this.publishNotification(this.notificationSnapshot))
+         this.Ij || (this.notificationSnapshot = this.notifications.getView(this.translate, this.questTextTranslator(), this.locale), this.publishNotification(this.notificationSnapshot))
```

#### 116. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L1993` → after: `L1959`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R1959) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L1959)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L1959) · [Before (L1993)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L1993)

```diff
-         return null !== (hh = this.translateWithIcons) && void 0 !== hh ? hh : this.translate
+         return null !== (KK = this.translateWithIcons) && void 0 !== KK ? KK : this.translate
```

#### 117. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L2024-L2025` → after: `L1990-L1991`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R1990) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L1990-L1991)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L1990-L1991) · [Before (L2024-L2025)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L2024-L2025)

```diff
-           finished: new Set([...null !== (Bh = null === Zh || void 0 === Zh ? void 0 : Zh.finished) && void 0 !== Bh ? Bh : [], ...Oh]),
-           unlocked: new Set([...null !== (xh = null === Zh || void 0 === Zh ? void 0 : Zh.unlocked) && void 0 !== xh ? xh : [], ...vh])
+           finished: new Set([...null !== (iK = null === rK || void 0 === rK ? void 0 : rK.finished) && void 0 !== iK ? iK : [], ...XK]),
+           unlocked: new Set([...null !== (pK = null === rK || void 0 === rK ? void 0 : rK.unlocked) && void 0 !== pK ? pK : [], ...VK])
```

#### 118. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L2035` → after: `L2001`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R2001) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L2001)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L2001) · [Before (L2035)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L2035)

```diff
-             const nh = null !== (Bh = bh.handInNpcName) && void 0 !== Bh ? Bh : hh.giverName,
+             const WK = null !== (iK = wK.handInNpcName) && void 0 !== iK ? iK : KK.giverName,
```

#### 119. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L2057` → after: `L2023`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R2023) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L2023)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L2023) · [Before (L2057)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L2057)

```diff
-               iconItem: Th && null !== (xh = bh.questIconItem) && void 0 !== xh ? xh : null,
+               iconItem: sK && null !== (pK = wK.questIconItem) && void 0 !== pK ? pK : null,
```

#### 120. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L2078` → after: `L2044`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R2044) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L2044)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L2044) · [Before (L2078)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L2078)

```diff
-           focusStep: null !== (xh = vh.find((hh => null !== hh.barPercent))) && void 0 !== xh ? xh : null,
+           focusStep: null !== (pK = VK.find((KK => null !== KK.barPercent))) && void 0 !== pK ? pK : null,
```

#### 121. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L2087` → after: `L2053`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R2053) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L2053)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L2053) · [Before (L2087)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L2087)

```diff
-         const nh = [...null !== (hh = null === (bh = this.authoritative) || void 0 === bh ? void 0 : bh.active) && void 0 !== hh ? hh : [], ...null !== (Bh = null === (xh = this.authoritative) || void 0 === xh ? void 0 : xh.completed) && void 0 !== Bh ? Bh : []];
+         const WK = [...null !== (KK = null === (wK = this.authoritative) || void 0 === wK ? void 0 : wK.active) && void 0 !== KK ? KK : [], ...null !== (iK = null === (pK = this.authoritative) || void 0 === pK ? void 0 : pK.completed) && void 0 !== iK ? iK : []];
```

#### 122. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L2089-L2090` → after: `L2055-L2056`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R2055) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L2055-L2056)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L2055-L2056) · [Before (L2089-L2090)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L2089-L2090)

```diff
-         nh.some((hh => hh.id === this.selected)) || (this.selected = null !== (oh = null !== (Wh = null === (Th = this.authoritative) || void 0 === Th ? void 0 : Th.trackedQuestId) && void 0 !== Wh ? Wh : null === (Hh = nh[0]) || void 0 === Hh ? void 0 : Hh.id) && void 0 !== oh ? … [truncated]
-         const th = null !== (Vh = null === (kh = this.authoritative) || void 0 === kh ? void 0 : kh.active.map((hh => this.entry(hh, !1)))) && void 0 !== Vh ? Vh : [];
+         WK.some((KK => KK.id === this.selected)) || (this.selected = null !== (UK = null !== (vK = null === (sK = this.authoritative) || void 0 === sK ? void 0 : sK.trackedQuestId) && void 0 !== vK ? vK : null === (jK = WK[0]) || void 0 === jK ? void 0 : jK.id) && void 0 !== UK ? … [truncated]
+         const tK = null !== (aK = null === (AK = this.authoritative) || void 0 === AK ? void 0 : AK.active.map((KK => this.entry(KK, !1)))) && void 0 !== aK ? aK : [];
```

#### 123. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L2092` → after: `L2058`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R2058) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L2058)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L2058) · [Before (L2092)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L2092)

```diff
-         const fh = null !== (Oh = null === (vh = this.authoritative) || void 0 === vh ? void 0 : vh.completed.map((hh => this.entry(hh, !0)))) && void 0 !== Oh ? Oh : [];
+         const RK = null !== (XK = null === (VK = this.authoritative) || void 0 === VK ? void 0 : VK.completed.map((KK => this.entry(KK, !0)))) && void 0 !== XK ? XK : [];
```

#### 124. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L2099-L2100` → after: `L2065-L2066`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R2065) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L2065-L2066)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L2065-L2066) · [Before (L2099-L2100)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L2099-L2100)

```diff
-           detail: null !== (Zh = [...th, ...fh].find((hh => hh.selected))) && void 0 !== Zh ? Zh : null,
-           tracked: null !== (Rh = th.find((hh => hh.tracked))) && void 0 !== Rh ? Rh : null,
+           detail: null !== (rK = [...tK, ...RK].find((KK => KK.selected))) && void 0 !== rK ? rK : null,
+           tracked: null !== (QK = tK.find((KK => KK.tracked))) && void 0 !== QK ? QK : null,
```

#### 125. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L2110` → after: `L2076`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R2076) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L2076)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L2076) · [Before (L2110)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L2110)

```diff
-       return null !== (bh = null === hh || void 0 === hh ? void 0 : hh.active.find((bh => bh.id === hh.trackedQuestId))) && void 0 !== bh ? bh : null
+       return null !== (wK = null === KK || void 0 === KK ? void 0 : KK.active.find((wK => wK.id === KK.trackedQuestId))) && void 0 !== wK ? wK : null
```

#### 126. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L2141` → after: `L2107`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R2107) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L2107)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L2107) · [Before (L2141)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L2141)

```diff
-         if (!this.UH) return "open" === hh.kind ? (this.pickerDungeonId = null, void this.show()) : void("choose" !== hh.kind ? "snapshot" === hh.kind && (this.authoritative = hh.snapshot, this.pageIndex = Math.min(this.pageIndex, Math.max(0, (null !== (bh = null === (Bh = this.p … [truncated]
+         if (!this.Ij) return "open" === KK.kind ? (this.pickerDungeonId = null, void this.show()) : void("choose" !== KK.kind ? "snapshot" === KK.kind && (this.authoritative = KK.snapshot, this.pageIndex = Math.min(this.pageIndex, Math.max(0, (null !== (wK = null === (iK = this.p … [truncated]
```

#### 127. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L2152` → after: `L2118`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R2118) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L2118)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L2118) · [Before (L2152)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L2152)

```diff
-         void 0 !== Bh ? this.open && this.pickerDungeonId === hh || (this.pickerDungeonId = hh, this.pageIndex = Math.max(0, Bh.difficulties.findLastIndex((hh => null !== hh.unlockedBoss))), this.showOrRefresh()) : console.warn(`Skyblock dungeons: asked to choose a boss in unknow … [truncated]
+         void 0 !== iK ? this.open && this.pickerDungeonId === KK || (this.pickerDungeonId = KK, this.pageIndex = Math.max(0, iK.difficulties.findLastIndex((KK => null !== KK.unlockedBoss))), this.showOrRefresh()) : console.warn(`Skyblock dungeons: asked to choose a boss in unknow … [truncated]
```

#### 128. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L2156` → after: `L2122`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R2122) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L2122)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L2122) · [Before (L2156)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L2156)

```diff
-         const xh = null !== (bh = null === (Bh = this.pickerEntry()) || void 0 === Bh ? void 0 : Bh.difficulties.length) && void 0 !== bh ? bh : 0;
+         const pK = null !== (wK = null === (iK = this.pickerEntry()) || void 0 === iK ? void 0 : iK.difficulties.length) && void 0 !== wK ? wK : 0;
```

#### 129. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L2161` → after: `L2127`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R2127) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L2127)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L2127) · [Before (L2161)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L2161)

```diff
-         return null !== (hh = null === (bh = this.authoritative) || void 0 === bh ? void 0 : bh.dungeons.find((hh => hh.id === this.pickerDungeonId))) && void 0 !== hh ? hh : null
+         return null !== (KK = null === (wK = this.authoritative) || void 0 === wK ? void 0 : wK.dungeons.find((KK => KK.id === this.pickerDungeonId))) && void 0 !== KK ? KK : null
```

#### 130. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L2187` → after: `L2153`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R2153) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L2153)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L2153) · [Before (L2187)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L2187)

```diff
-           beatenSummary: `${Bh} / ${bh.length}`,
+           beatenSummary: `${iK} / ${wK.length}`,
```

#### 131. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L2202-L2205` → after: `L2168-L2171`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R2168) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L2168-L2171)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L2168-L2171) · [Before (L2202-L2205)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L2202-L2205)

```diff
-             bossMobType: null !== (xh = null === vh || void 0 === vh ? void 0 : vh.bossMobType) && void 0 !== xh ? xh : null,
-             bossMobVariation: null !== (Vh = null === vh || void 0 === vh ? void 0 : vh.bossMobVariation) && void 0 !== Vh ? Vh : null,
-             lockedHint: null !== (kh = null === Zh || void 0 === Zh ? void 0 : Zh.text) && void 0 !== kh ? kh : null,
-             lockedHintHighlight: null !== (Oh = null === Zh || void 0 === Zh ? void 0 : Zh.highlight) && void 0 !== Oh ? Oh : null,
+             bossMobType: null !== (pK = null === VK || void 0 === VK ? void 0 : VK.bossMobType) && void 0 !== pK ? pK : null,
+             bossMobVariation: null !== (aK = null === VK || void 0 === VK ? void 0 : VK.bossMobVariation) && void 0 !== aK ? aK : null,
+             lockedHint: null !== (AK = null === rK || void 0 === rK ? void 0 : rK.text) && void 0 !== AK ? AK : null,
+             lockedHintHighlight: null !== (XK = null === rK || void 0 === rK ? void 0 : rK.highlight) && void 0 !== XK ? XK : null,
```

#### 132. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L2229-L2230` → after: `L2195-L2196`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R2195) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L2195-L2196)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L2195-L2196) · [Before (L2229-L2230)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L2229-L2230)

```diff
-         const kh = null !== (Bh = null === (xh = this.authoritative) || void 0 === xh ? void 0 : xh.dungeons) && void 0 !== Bh ? Bh : [],
-           Oh = bh > 0 ? hh : null !== (Vh = kh[kh.indexOf(hh) - 1]) && void 0 !== Vh ? Vh : null,
+         const AK = null !== (iK = null === (pK = this.authoritative) || void 0 === pK ? void 0 : pK.dungeons) && void 0 !== iK ? iK : [],
+           XK = wK > 0 ? KK : null !== (aK = AK[AK.indexOf(KK) - 1]) && void 0 !== aK ? aK : null,
```

#### 133. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L2284` → after: `L2250`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R2250) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L2250)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L2250) · [Before (L2284)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L2284)

```diff
-         const xh = null !== (hh = null === (bh = this.authoritative) || void 0 === bh ? void 0 : bh.dungeons) && void 0 !== hh ? hh : [];
+         const pK = null !== (KK = null === (wK = this.authoritative) || void 0 === wK ? void 0 : wK.dungeons) && void 0 !== KK ? KK : [];
```

#### 134. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L2286` → after: `L2252`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R2252) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L2252)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L2252) · [Before (L2286)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L2286)

```diff
-         xh.some((hh => hh.id === this.selected)) || (this.selected = null !== (Vh = null === (kh = xh[0]) || void 0 === kh ? void 0 : kh.id) && void 0 !== Vh ? Vh : null);
+         pK.some((KK => KK.id === this.selected)) || (this.selected = null !== (aK = null === (AK = pK[0]) || void 0 === AK ? void 0 : AK.id) && void 0 !== aK ? aK : null);
```

#### 135. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L2292` → after: `L2258`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R2258) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L2258)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L2258) · [Before (L2292)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L2292)

```diff
-           detail: null !== (Bh = Oh.find((hh => hh.selected))) && void 0 !== Bh ? Bh : null,
+           detail: null !== (iK = XK.find((KK => KK.selected))) && void 0 !== iK ? iK : null,
```

#### 136. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L2473` → after: `L2439`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R2439) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L2439)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L2439) · [Before (L2473)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L2473)

```diff
-       for (const [hh, bh] of Object.entries(null !== (tB = qv.blocks) && void 0 !== tB ? tB : {})) {
+       for (const [KK, wK] of Object.entries(null !== (ci = xV.blocks) && void 0 !== ci ? ci : {})) {
```

#### 137. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L2480` → after: `L2446`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R2446) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L2446)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L2446) · [Before (L2480)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L2480)

```diff
-       for (const hh of null !== (fB = qv.drops) && void 0 !== fB ? fB : []) {
+       for (const KK of null !== (Pi = xV.drops) && void 0 !== Pi ? Pi : []) {
```

#### 138. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L2518` → after: `L2484`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R2484) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L2484)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L2484) · [Before (L2518)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L2518)

```diff
-         if (!this.UH)
+         if (!this.Ij)
```

#### 139. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L2548` → after: `L2514`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R2514) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L2514)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L2514) · [Before (L2548)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L2548)

```diff
-           detail: null !== (hh = bh.find((hh => hh.selected))) && void 0 !== hh ? hh : null,
+           detail: null !== (KK = wK.find((KK => KK.selected))) && void 0 !== KK ? KK : null,
```

#### 140. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L2560` → after: `L2526`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R2526) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L2526)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L2526) · [Before (L2560)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L2560)

```diff
-           label: this.translate(`skyblockGame:${hh}`),
+           label: this.translate(`skyblockGame:${KK}`),
```

#### 141. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L2571` → after: `L2537`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R2537) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L2537)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L2537) · [Before (L2571)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L2571)

```diff
-         const xh = null !== (bh = this.counts.get(hh.id)) && void 0 !== bh ? bh : 0,
+         const pK = null !== (wK = this.counts.get(KK.id)) && void 0 !== wK ? wK : 0,
```

#### 142. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L2573` → after: `L2539`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R2539) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L2539)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L2539) · [Before (L2573)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L2573)

```diff
-           kh = null !== (Bh = hh.tiers[Vh]) && void 0 !== Bh ? Bh : null,
+           AK = null !== (iK = KK.tiers[aK]) && void 0 !== iK ? iK : null,
```

#### 143. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L2597` → after: `L2563`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R2563) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L2563)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L2563) · [Before (L2597)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L2597)

```diff
-           skill: this.translate(`skyblockGame:${hh.category}`)
+           skill: this.translate(`skyblockGame:${KK.category}`)
```

#### 144. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L2607` → after: `L2573`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R2573) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L2573)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L2573) · [Before (L2607)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L2607)

```diff
-         return XB(hh, null !== (bh = this.counts.get(hh.id)) && void 0 !== bh ? bh : 0)
+         return ui(KK, null !== (wK = this.counts.get(KK.id)) && void 0 !== wK ? wK : 0)
```

#### 145. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L2621` → after: `L2587`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R2587) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L2587)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L2587) · [Before (L2621)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L2621)

```diff
-         this.OW = hh, this.storage = bh, this.now = Bh, this.view = null, this.token = 0, this.hideTimer = null
+         this.OU = KK, this.storage = wK, this.now = iK, this.view = null, this.token = 0, this.hideTimer = null
```

#### 146. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L2643` → after: `L2609`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R2609) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L2609)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L2609) · [Before (L2643)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L2643)

```diff
-         "arrival" === (null === (bh = this.view) || void 0 === bh ? void 0 : bh.phase) && this.view.token === hh && (this.clearTimer(), this.view = null, this.OW(null))
+         "arrival" === (null === (wK = this.view) || void 0 === wK ? void 0 : wK.phase) && this.view.token === KK && (this.clearTimer(), this.view = null, this.OU(null))
```

#### 147. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L2655-L2656` → after: `L2621-L2622`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R2621) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L2621-L2622)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L2621-L2622) · [Before (L2655-L2656)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L2655-L2656)

```diff
-         }, this.OW(this.view), this.hideTimer = setTimeout((() => {
-           this.hideTimer = null, this.view = null, this.OW(null), null === kh || void 0 === kh || kh()
+         }, this.OU(this.view), this.hideTimer = setTimeout((() => {
+           this.hideTimer = null, this.view = null, this.OU(null), null === AK || void 0 === AK || AK()
```

#### 148. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L2672` → after: `L2638`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R2638) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L2638)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L2638) · [Before (L2672)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L2672)

```diff
-         this.OW = hh, this.isBusy = bh, this.holdQuestPopups = Bh, this.onHeldCoinsChanged = xh, this.onCoinLanded = Vh, this.onStarted = kh, this.onFinished = Oh, this.onItemLanded = vh, this.now = Zh, this.held = [], this.queue = [], this.playing = null, this.token = 0
+         this.OU = KK, this.isBusy = wK, this.holdQuestPopups = iK, this.onHeldCoinsChanged = pK, this.onCoinLanded = aK, this.onStarted = AK, this.onFinished = XK, this.onItemLanded = VK, this.now = rK, this.held = [], this.queue = [], this.playing = null, this.token = 0
```

#### 149. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L2676` → after: `L2642`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R2642) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L2642)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L2642) · [Before (L2676)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L2676)

```diff
-         return null !== (hh = null === (bh = this.playing) || void 0 === bh ? void 0 : bh.view) && void 0 !== hh ? hh : null
+         return null !== (KK = null === (wK = this.playing) || void 0 === wK ? void 0 : wK.view) && void 0 !== KK ? KK : null
```

#### 150. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L2682` → after: `L2648`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R2648) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L2648)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L2648) · [Before (L2682)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L2682)

```diff
-         return Bh - (null !== (hh = null === (bh = this.playing) || void 0 === bh ? void 0 : bh.released) && void 0 !== hh ? hh : 0)
+         return iK - (null !== (KK = null === (wK = this.playing) || void 0 === wK ? void 0 : wK.released) && void 0 !== KK ? KK : 0)
```

#### 151. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L2685` → after: `L2651`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R2651) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L2651)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L2651) · [Before (L2685)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L2685)

```diff
-         "dailyRewardClaimed" !== hh.kind ? (this.queue.push(hh), this.pW()) : this.held.push({
+         "dailyRewardClaimed" !== KK.kind ? (this.queue.push(KK), this.wv()) : this.held.push({
```

#### 152. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L2709` → after: `L2675`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R2675) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L2675)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L2675) · [Before (L2709)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L2709)

```diff
-         null !== this.playing && this.holdQuestPopups(!1), this.playing = null, this.queue = [], this.held = [], this.OW(null)
+         null !== this.playing && this.holdQuestPopups(!1), this.playing = null, this.queue = [], this.held = [], this.OU(null)
```

#### 153. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L2729` → after: `L2695`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R2695) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L2695)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L2695) · [Before (L2729)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L2729)

```diff
-         }, this.holdQuestPopups(!0), this.OW(Bh), this.onStarted(Bh)
+         }, this.holdQuestPopups(!0), this.OU(iK), this.onStarted(iK)
```

#### 154. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L2732` → after: `L2698`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R2698) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L2698)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L2698) · [Before (L2732)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L2732)

```diff
-         this.held.shift(), this.playing = null, this.holdQuestPopups(!1), this.OW(null), this.onHeldCoinsChanged(), this.onFinished()
+         this.held.shift(), this.playing = null, this.holdQuestPopups(!1), this.OU(null), this.onHeldCoinsChanged(), this.onFinished()
```

#### 155. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L2753` → after: `L2719`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R2719) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L2719)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L2719) · [Before (L2753)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L2753)

```diff
-         this.OW = hh, this.isBusy = bh, this.onStarted = Bh, this.now = xh, this.waiting = [], this.playing = null, this.token = 0, this.itemName = hh => hh
+         this.OU = KK, this.isBusy = wK, this.onStarted = iK, this.now = pK, this.waiting = [], this.playing = null, this.token = 0, this.itemName = KK => KK
```

#### 156. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L2757` → after: `L2723`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R2723) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L2723)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L2723) · [Before (L2757)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L2757)

```diff
-         return null !== (hh = null === (bh = this.playing) || void 0 === bh ? void 0 : bh.view) && void 0 !== hh ? hh : null
+         return null !== (KK = null === (wK = this.playing) || void 0 === wK ? void 0 : wK.view) && void 0 !== KK ? KK : null
```

#### 157. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L2763` → after: `L2729`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R2729) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L2729)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L2729) · [Before (L2763)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L2763)

```diff
-         this.waiting.push(...hh.mailLetters), this.pW()
+         this.waiting.push(...KK.mailLetters), this.wv()
```

#### 158. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L2767` → after: `L2733`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R2733) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L2733)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L2733) · [Before (L2767)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L2767)

```diff
-         null !== this.playing && hh - this.playing.startedAt >= this.playing.view.durationMs && (this.playing = null, this.OW(null)), null === this.playing && this.waiting.length > 0 && !this.isBusy() && this.start(hh)
+         null !== this.playing && KK - this.playing.startedAt >= this.playing.view.durationMs && (this.playing = null, this.OU(null)), null === this.playing && this.waiting.length > 0 && !this.isBusy() && this.start(KK)
```

#### 159. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L2770` → after: `L2736`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R2736) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L2736)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L2736) · [Before (L2770)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L2770)

```diff
-         this.playing = null, this.waiting = [], this.OW(null)
+         this.playing = null, this.waiting = [], this.OU(null)
```

#### 160. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L2784` → after: `L2750`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R2750) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L2750)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L2750) · [Before (L2784)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L2784)

```diff
-         }, this.OW(Bh), this.onStarted(Bh)
+         }, this.OU(iK), this.onStarted(iK)
```

#### 161. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L2794` → after: `L2760`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R2760) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L2760)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L2760) · [Before (L2794)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L2794)

```diff
-               label: null !== (bh = hh.mailItemLabel) && void 0 !== bh ? bh : this.itemName(hh.mailItemName)
+               label: null !== (wK = KK.mailItemLabel) && void 0 !== wK ? wK : this.itemName(KK.mailItemName)
```

#### 162. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L2807` → after: `L2773`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R2773) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L2773)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L2773) · [Before (L2807)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L2807)

```diff
-       const bh = [`M ${hh[0].x} ${hh[0].y}`];
+       const wK = [`M ${KK[0].x} ${KK[0].y}`];
```

#### 163. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L2810` → after: `L2776`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R2776) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L2776)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L2776) · [Before (L2810)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L2810)

```diff
-         bh.push(`Q ${hh[xh].x} ${hh[xh].y} ${(hh[xh].x+Bh.x)/2} ${(hh[xh].y+Bh.y)/2}`)
+         wK.push(`Q ${KK[pK].x} ${KK[pK].y} ${(KK[pK].x+iK.x)/2} ${(KK[pK].y+iK.y)/2}`)
```

#### 164. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L2813` → after: `L2779`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R2779) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L2779)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L2779) · [Before (L2813)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L2813)

```diff
-       return bh.push(`L ${Bh.x} ${Bh.y}`), bh.join(" ")
+       return wK.push(`L ${iK.x} ${iK.y}`), wK.join(" ")
```

#### 165. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L2817` → after: `L2783`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R2783) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L2783)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L2783) · [Before (L2817)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L2817)

```diff
-       return hh < bh ? `${hh}|${bh}` : `${bh}|${hh}`
+       return KK < wK ? `${KK}|${wK}` : `${wK}|${KK}`
```

#### 166. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L2846` → after: `L2812`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R2812) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L2812)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L2812) · [Before (L2846)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L2846)

```diff
-         if (!this.UH)
+         if (!this.Ij)
```

#### 167. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L2859` → after: `L2825`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R2825) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L2825)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L2825) · [Before (L2859)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L2859)

```diff
-             Bh.e(168).then((() => Bh(10054))).then((Bh => {
+             iK.e(168).then((() => iK(10299))).then((iK => {
```

#### 168. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L2863` → after: `L2829`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R2829) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L2829)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L2829) · [Before (L2863)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L2863)

```diff
-               this.UH || bh !== this.graphCount || (this.layout = function(hh, bh, Bh) {
+               this.Ij || wK !== this.graphCount || (this.layout = function(KK, wK, iK) {
```

#### 169. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L2887-L2888` → after: `L2853-L2854`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R2853) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L2853-L2854)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L2853-L2854) · [Before (L2887-L2888)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L2887-L2888)

```diff
-                   width: Math.ceil(null !== (xh = Rh.width) && void 0 !== xh ? xh : 0),
-                   height: Math.ceil(null !== (Vh = Rh.height) && void 0 !== Vh ? Vh : 0),
+                   width: Math.ceil(null !== (pK = QK.width) && void 0 !== pK ? pK : 0),
+                   height: Math.ceil(null !== (aK = QK.height) && void 0 !== aK ? aK : 0),
```

#### 170. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L2894-L2895` → after: `L2860-L2861`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R2860) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L2860-L2861)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L2860-L2861) · [Before (L2894-L2895)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L2894-L2895)

```diff
-                       left: (null !== (bh = xh.x) && void 0 !== bh ? bh : 0) - 95,
-                       top: (null !== (Bh = xh.y) && void 0 !== Bh ? Bh : 0) - 26
+                       left: (null !== (wK = pK.x) && void 0 !== wK ? wK : 0) - 95,
+                       top: (null !== (iK = pK.y) && void 0 !== iK ? iK : 0) - 26
```

#### 171. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L2901` → after: `L2867`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R2867) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L2867)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L2867) · [Before (L2901)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L2901)

```diff
-                       xh = null !== (bh = kh.edge(Bh.graphFromId, Bh.graphToId).points) && void 0 !== bh ? bh : [];
+                       pK = null !== (wK = AK.edge(iK.graphFromId, iK.graphToId).points) && void 0 !== wK ? wK : [];
```

#### 172. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L2904-L2905` → after: `L2870-L2871`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R2870) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L2870-L2871)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L2870-L2871) · [Before (L2904-L2905)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L2904-L2905)

```diff
-                       key: `${hh.graphFromId}|${hh.graphToId}|${hh.graphEdgeKind}`,
-                       path: gB(Bh.graphFromId === hh.graphFromId ? xh : [...xh].reverse())
+                       key: `${KK.graphFromId}|${KK.graphToId}|${KK.graphEdgeKind}`,
+                       path: oi(iK.graphFromId === KK.graphFromId ? pK : [...pK].reverse())
```

#### 173. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L2934` → after: `L2900`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R2900) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L2900)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L2900) · [Before (L2934)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L2934)

```diff
-         return null !== (hh = null === this.hoveredId || null === (bh = this.layout) || void 0 === bh ? void 0 : bh.plans.get(this.hoveredId)) && void 0 !== hh ? hh : new Set
+         return null !== (KK = null === this.hoveredId || null === (wK = this.layout) || void 0 === wK ? void 0 : wK.plans.get(this.hoveredId)) && void 0 !== KK ? KK : new Set
```

#### 174. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L2962` → after: `L2928`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R2928) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L2928)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L2928) · [Before (L2962)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L2962)

```diff
-               detail: null === Bh.graphGiverName ? Bh.graphZoneId : `${Bh.graphGiverName} \xb7 ${Bh.graphZoneId}`,
+               detail: null === iK.graphGiverName ? iK.graphZoneId : `${iK.graphGiverName} \xb7 ${iK.graphZoneId}`,
```

#### 175. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L2987` → after: `L2953`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R2953) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L2953)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L2953) · [Before (L2987)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L2987)

```diff
-     var qB = Bh(10431);
+     var xi = iK(10743);
```

#### 176. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L3016-L3017` → after: `L2982-L2983`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R2982) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L2982-L2983)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L2982-L2983) · [Before (L3016-L3017)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L3016-L3017)

```diff
-             "--from-x": `calc(var(--sword-size) * ${(Math.cos(Bh)*xh).toFixed(3)})`,
-             "--from-y": `calc(var(--sword-size) * ${(Math.sin(Bh)*xh).toFixed(3)})`,
+             "--from-x": `calc(var(--sword-size) * ${(Math.cos(iK)*pK).toFixed(3)})`,
+             "--from-y": `calc(var(--sword-size) * ${(Math.sin(iK)*pK).toFixed(3)})`,
```

#### 177. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L3020-L3021` → after: `L2986-L2987`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R2986) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L2986-L2987)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L2986-L2987) · [Before (L3020-L3021)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L3020-L3021)

```diff
-             "--duration": `${(1.8+7*bh%5*.35).toFixed(2)}s`,
-             "--delay": `${(-.83*bh%3).toFixed(2)}s`
+             "--duration": `${(1.8+7*wK%5*.35).toFixed(2)}s`,
+             "--delay": `${(-.83*wK%3).toFixed(2)}s`
```

#### 178. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L3039-L3042` → after: `L3005-L3008`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R3005) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L3005-L3008)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L3005-L3008) · [Before (L3039-L3042)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L3039-L3042)

```diff
-           "--distance": `${Vh.toFixed(2)}rem`,
-           "--length": `${kh.toFixed(2)}rem`,
-           "--width": `${Oh}rem`,
-           "--duration": `${Math.round(vh)}ms`,
+           "--distance": `${aK.toFixed(2)}rem`,
+           "--length": `${AK.toFixed(2)}rem`,
+           "--width": `${XK}rem`,
+           "--duration": `${Math.round(VK)}ms`,
```

#### 179. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L3094` → after: `L3060`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R3060) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L3060)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L3060) · [Before (L3094)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L3094)

```diff
-           vh.push(`${(Zh/Oh*100).toFixed(3)}% { opacity: ${Th.toFixed(3)}; transform: translate(${Hh.toFixed(3)}rem, ${th.toFixed(3)}rem) rotate(${fh.toFixed(2)}deg) scale(${oh.toFixed(3)}); filter: brightness(${Wh.toFixed(2)}) drop-shadow(0 0 0.8rem color-mix(in srgb, var(--tier … [truncated]
+           VK.push(`${(rK/XK*100).toFixed(3)}% { opacity: ${sK.toFixed(3)}; transform: translate(${jK.toFixed(3)}rem, ${tK.toFixed(3)}rem) rotate(${RK.toFixed(2)}deg) scale(${UK.toFixed(3)}); filter: brightness(${vK.toFixed(2)}) drop-shadow(0 0 0.8rem color-mix(in srgb, var(--tier … [truncated]
```

#### 180. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L3096` → after: `L3062`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R3062) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L3062)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L3062) · [Before (L3096)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L3096)

```diff
-         return `@keyframes SkyblockForgeSwordBurst { ${vh.join(" ")} }`
+         return `@keyframes SkyblockForgeSwordBurst { ${VK.join(" ")} }`
```

#### 181. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L3113` → after: `L3079`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R3079) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L3079)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L3079) · [Before (L3113)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L3113)

```diff
-           null !== this.forging || (null !== (Bh = this.owned[(0, qB.r)(bh, hh)]) && void 0 !== Bh ? Bh : 0) <= 0 || (this.selected[hh] = this.selected[hh] === bh ? null : bh, this.status = null, null === (xh = this.onPartSelected) || void 0 === xh || xh.call(this), this.emit())
+           null !== this.forging || (null !== (iK = this.owned[(0, xi.r)(wK, KK)]) && void 0 !== iK ? iK : 0) <= 0 || (this.selected[KK] = this.selected[KK] === wK ? null : wK, this.status = null, null === (pK = this.onPartSelected) || void 0 === pK || pK.call(this), this.emit())
```

#### 182. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L3118` → after: `L3084`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R3084) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L3084)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L3084) · [Before (L3118)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L3118)

```diff
-           const kh = (0, qB.q)(Vh);
+           const AK = (0, xi.n)(aK);
```

#### 183. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L3121` → after: `L3087`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R3087) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L3087)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L3087) · [Before (L3121)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L3121)

```diff
-             vh = null !== (bh = null === (Bh = this.onForgeStarted) || void 0 === Bh ? void 0 : Bh.call(this, Oh.tier, Oh.named, hh)) && void 0 !== bh ? bh : () => {};
+             VK = null !== (wK = null === (iK = this.onForgeStarted) || void 0 === iK ? void 0 : iK.call(this, XK.tier, XK.named, KK)) && void 0 !== wK ? wK : () => {};
```

#### 184. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L3139` → after: `L3105`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R3105) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L3105)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L3105) · [Before (L3139)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L3139)

```diff
-           }), xh.d), this.emit(), this.requestForge(Vh)
+           }), pK.c), this.emit(), this.requestForge(aK)
```

#### 185. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L3153` → after: `L3119`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R3119) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L3119)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L3119) · [Before (L3153)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L3153)

```diff
-           const Bh = (0, qB.q)(hh.forgeForgedSwordId);
+           const iK = (0, xi.n)(KK.forgeForgedSwordId);
```

#### 186. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L3158` → after: `L3124`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R3124) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L3124)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L3124) · [Before (L3158)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L3158)

```diff
-               sword: null !== (bh = null === Bh || void 0 === Bh ? void 0 : Bh.displayName) && void 0 !== bh ? bh : ""
+               sword: null !== (wK = null === iK || void 0 === iK ? void 0 : iK.displayName) && void 0 !== wK ? wK : ""
```

#### 187. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L3185` → after: `L3151`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R3151) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L3151)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L3151) · [Before (L3185)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L3185)

```diff
-           sameSword: null !== Bh && (null === (bh = (0, qB.q)(Bh)) || void 0 === bh ? void 0 : bh.displayName) === hh.preview.name,
+           sameSword: null !== iK && (null === (wK = (0, xi.n)(iK)) || void 0 === wK ? void 0 : wK.displayName) === KK.preview.name,
```

#### 188. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L3206-L3207` → after: `L3172-L3173`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R3172) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L3172-L3173)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L3172-L3173) · [Before (L3206-L3207)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L3206-L3207)

```diff
-           Vh = null === xh ? null : (0, qB.q)(xh),
-           kh = null !== (hh = null === (bh = this.forging) || void 0 === bh ? void 0 : bh.preview) && void 0 !== hh ? hh : null === Vh ? null : this.preview(Vh);
+           aK = null === pK ? null : (0, xi.n)(pK),
+           AK = null !== (KK = null === (wK = this.forging) || void 0 === wK ? void 0 : wK.preview) && void 0 !== KK ? KK : null === aK ? null : this.preview(aK);
```

#### 189. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L3211` → after: `L3177`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R3177) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L3177)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L3177) · [Before (L3211)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L3211)

```diff
-           slots: qB.m.map((hh => ({
+           slots: xi.l.map((KK => ({
```

#### 190. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L3218` → after: `L3184`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R3184) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L3184)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L3184) · [Before (L3218)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L3218)

```diff
-           unformedSword: qB.i[null !== (Bh = this.selected.Blade) && void 0 !== Bh ? Bh : "Iron"].baseSword,
+           unformedSword: xi.h[null !== (iK = this.selected.Blade) && void 0 !== iK ? iK : "Iron"].baseSword,
```

#### 191. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L3251` → after: `L3217`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R3217) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L3217)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L3217) · [Before (L3251)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L3251)

```diff
-         for (const xh of qB.g) {
+         for (const pK of xi.d) {
```

#### 192. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L3254` → after: `L3220`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R3220) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L3220)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L3220) · [Before (L3254)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L3254)

```diff
-             kh = null !== (Bh = this.owned[Vh]) && void 0 !== Bh ? Bh : 0;
+             AK = null !== (iK = this.owned[aK]) && void 0 !== iK ? iK : 0;
```

#### 193. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L3264` → after: `L3230`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R3230) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L3230)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L3230) · [Before (L3264)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L3264)

```diff
-           const Bh = qB.g[0];
+           const iK = xi.d[0];
```

#### 194. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L3278` → after: `L3244`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R3244) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L3244)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L3244) · [Before (L3278)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L3278)

```diff
-           value: `\xd7${hh.powerMultiplier.toFixed(2)}`,
+           value: `\xd7${KK.powerMultiplier.toFixed(2)}`,
```

#### 195. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L3282` → after: `L3248`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R3248) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L3248)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L3248) · [Before (L3282)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L3282)

```diff
-           value: `\xd7${hh.damageMultiplier.toFixed(2)}`,
+           value: `\xd7${KK.damageMultiplier.toFixed(2)}`,
```

#### 196. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L3286` → after: `L3252`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R3252) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L3252)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L3252) · [Before (L3286)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L3286)

```diff
-           value: `\xd7${(1/hh.cooldownMultiplier).toFixed(2)}`,
+           value: `\xd7${(1/KK.cooldownMultiplier).toFixed(2)}`,
```

#### 197. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L3290` → after: `L3256`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R3256) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L3256)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L3256) · [Before (L3290)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L3290)

```diff
-           value: `\xd7${hh.knockbackMultiplier.toFixed(2)}`,
+           value: `\xd7${KK.knockbackMultiplier.toFixed(2)}`,
```

#### 198. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L3295` → after: `L3261`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R3261) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L3261)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L3261) · [Before (L3295)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L3295)

```diff
-           value: `+${hh.reachBonus.toFixed(1)}`,
+           value: `+${KK.reachBonus.toFixed(1)}`,
```

#### 199. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L3299` → after: `L3265`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R3265) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L3265)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L3265) · [Before (L3299)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L3299)

```diff
-           value: `${Math.round(100*hh.damageReduction)}%`,
+           value: `${Math.round(100*KK.damageReduction)}%`,
```

#### 200. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L3316` → after: `L3282`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R3282) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L3282)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L3282) · [Before (L3316)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L3316)

```diff
-         for (const Bh of qB.m) {
+         for (const iK of xi.l) {
```

#### 201. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L3319` → after: `L3285`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R3285) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L3285)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L3285) · [Before (L3319)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L3319)

```diff
-           if (null !== xh && (null !== (bh = this.owned[(0, qB.r)(xh, Bh)]) && void 0 !== bh ? bh : 0) > 0) continue;
+           if (null !== pK && (null !== (wK = this.owned[(0, xi.r)(pK, iK)]) && void 0 !== wK ? wK : 0) > 0) continue;
```

#### 202. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L3324` → after: `L3290`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R3290) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L3290)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L3290) · [Before (L3324)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L3324)

```diff
-           const Vh = [...qB.g].reverse().find((hh => {
+           const aK = [...xi.d].reverse().find((KK => {
```

#### 203. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L3326` → after: `L3292`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R3292) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L3292)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L3292) · [Before (L3326)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L3326)

```diff
-             return (null !== (bh = this.owned[(0, qB.r)(hh, Bh)]) && void 0 !== bh ? bh : 0) > 0
+             return (null !== (wK = this.owned[(0, xi.r)(KK, iK)]) && void 0 !== wK ? wK : 0) > 0
```

#### 204. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L3328` → after: `L3294`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R3294) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L3294)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L3294) · [Before (L3328)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L3328)

```diff
-           this.selected[Bh] = null !== Vh && void 0 !== Vh ? Vh : null
+           this.selected[iK] = null !== aK && void 0 !== aK ? aK : null
```

#### 205. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L3346` → after: `L3312`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R3312) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L3312)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L3312) · [Before (L3346)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L3346)

```diff
-           }), xh.d), this.emit(), this.requestBuy(this.day, hh))
+           }), pK.c), this.emit(), this.requestBuy(this.day, KK))
```

#### 206. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L3359` → after: `L3325`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R3325) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L3325)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L3325) · [Before (L3359)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L3359)

```diff
-               amount: String(null !== (bh = null === xh || void 0 === xh ? void 0 : xh.smugglerDealAmount) && void 0 !== bh ? bh : 0)
+               amount: String(null !== (wK = null === pK || void 0 === pK ? void 0 : pK.smugglerDealAmount) && void 0 !== wK ? wK : 0)
```

#### 207. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L3499` → after: `L3465`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R3465) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L3465)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L3465) · [Before (L3499)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L3499)

```diff
-           }), xh.d), this.emit(), this.requestAim(hh))
+           }), pK.c), this.emit(), this.requestAim(KK))
```

#### 208. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L3508` → after: `L3474`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R3474) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L3474)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L3474) · [Before (L3508)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L3508)

```diff
-         return this.islands = hh.keepersChairIslands, this.favoured = hh.keepersChairFavoured, this.passage = null !== (bh = hh.keepersChairPassage) && void 0 !== bh ? bh : null, this.passageReceivedAtMs = this.now(), this.atChair = null === (Bh = hh.keepersChairAtChair) || void  … [truncated]
+         return this.islands = KK.keepersChairIslands, this.favoured = KK.keepersChairFavoured, this.passage = null !== (wK = KK.keepersChairPassage) && void 0 !== wK ? wK : null, this.passageReceivedAtMs = this.now(), this.atChair = null === (iK = KK.keepersChairAtChair) || void  … [truncated]
```

#### 209. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L3542` → after: `L3508`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R3508) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L3508)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L3508) · [Before (L3542)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L3542)

```diff
-         return void 0 === bh ? hh : this.translate(bh.keepersChairIslandNameKey)
+         return void 0 === wK ? KK : this.translate(wK.keepersChairIslandNameKey)
```

#### 210. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L3607` → after: `L3573`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R3573) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L3573)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L3573) · [Before (L3607)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L3607)

```diff
-           }), xh.d), this.emit(), this.requestOpen()))
+           }), pK.c), this.emit(), this.requestOpen()))
```

#### 211. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L3641` → after: `L3607`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R3607) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L3607)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L3607) · [Before (L3641)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L3641)

```diff
-         return null !== (hh = null !== (bh = null === (Bh = this.pages.filter((hh => hh.reachLogIslandAwake)).at(-1)) || void 0 === Bh ? void 0 : Bh.reachLogIslandId) && void 0 !== bh ? bh : null === (xh = this.pages[0]) || void 0 === xh ? void 0 : xh.reachLogIslandId) && void 0  … [truncated]
+         return null !== (KK = null !== (wK = null === (iK = this.pages.filter((KK => KK.reachLogIslandAwake)).at(-1)) || void 0 === iK ? void 0 : iK.reachLogIslandId) && void 0 !== wK ? wK : null === (pK = this.pages[0]) || void 0 === pK ? void 0 : pK.reachLogIslandId) && void 0  … [truncated]
```

#### 212. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L3697` → after: `L3663`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R3663) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L3663)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L3663) · [Before (L3697)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L3697)

```diff
-             returner: this.buildReturner(null !== (bh = hh.reachLogPageReturner) && void 0 !== bh ? bh : null)
+             returner: this.buildReturner(null !== (wK = KK.reachLogPageReturner) && void 0 !== wK ? wK : null)
```

#### 213. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L3721` → after: `L3687`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R3687) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L3687)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L3687) · [Before (L3721)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L3721)

```diff
-         this.OW = hh, this.translate = bh, this.requestCommand = Bh, this.snapshot = void 0, this.message = null, this.shop = null, this.situation = "open", this.pending = null, this.pendingOff = null, this.lastTag = 0, this.refusalKey = null, this.gainedCount = 0, this.lastGaine … [truncated]
+         this.OU = KK, this.translate = wK, this.requestCommand = iK, this.snapshot = void 0, this.message = null, this.shop = null, this.situation = "open", this.pending = null, this.pendingOff = null, this.lastTag = 0, this.refusalKey = null, this.gainedCount = 0, this.lastGaine … [truncated]
```

#### 214. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L3728` → after: `L3694`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R3694) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L3694)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L3694) · [Before (L3728)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L3728)

```diff
-           this.send("socket", null !== hh && void 0 !== hh ? hh : gh)
+           this.send("socket", null !== KK && void 0 !== KK ? KK : dK)
```

#### 215. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L3730` → after: `L3696`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R3696) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L3696)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L3696) · [Before (L3730)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L3730)

```diff
-           this.send("tint", null !== hh && void 0 !== hh ? hh : gh)
+           this.send("tint", null !== KK && void 0 !== KK ? KK : dK)
```

#### 216. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L3743` → after: `L3709`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R3709) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L3709)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L3709) · [Before (L3743)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L3743)

```diff
-             count: (null !== (xh = null === (Vh = this.sparkle) || void 0 === Vh ? void 0 : Vh.count) && void 0 !== xh ? xh : 0) + 1
+             count: (null !== (pK = null === (aK = this.sparkle) || void 0 === aK ? void 0 : aK.count) && void 0 !== pK ? pK : 0) + 1
```

#### 217. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L3752` → after: `L3718`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R3718) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L3718)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L3718) · [Before (L3752)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L3752)

```diff
-         this.translate = hh, this.locale = null !== bh && void 0 !== bh ? bh : this.locale, this.emit()
+         this.translate = KK, this.locale = null !== wK && void 0 !== wK ? wK : this.locale, this.emit()
```

#### 218. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L3758` → after: `L3724`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R3724) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L3724)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L3724) · [Before (L3758)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L3758)

```diff
-         this.settleReply(), this.settleOff(), this.message = null, this.shop = null, this.emit(), this.UH = !0
+         this.settleReply(), this.settleOff(), this.message = null, this.shop = null, this.emit(), this.Ij = !0
```

#### 219. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L3770` → after: `L3736`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R3736) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L3736)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L3736) · [Before (L3770)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L3770)

```diff
-           }), xh.d);
+           }), pK.c);
```

#### 220. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L3787` → after: `L3753`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R3753) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L3753)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L3753) · [Before (L3787)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L3787)

```diff
-         this.UH || (this.snapshot = this.buildSnapshot(), this.OW(this.snapshot))
+         this.Ij || (this.snapshot = this.buildSnapshot(), this.OU(this.snapshot))
```

#### 221. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L3824` → after: `L3790`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R3790) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L3790)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L3790) · [Before (L3824)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L3824)

```diff
-             } [hh]) && void 0 !== Bh ? Bh : 0
+             } [KK]) && void 0 !== iK ? iK : 0
```

#### 222. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L3854-L3855` → after: `L3820-L3821`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R3820) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L3820-L3821)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L3820-L3821) · [Before (L3854-L3855)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L3854-L3855)

```diff
-           name: this.translate(`skyblockGame:lampLightCharm${xh}`),
-           effect: this.translate(`skyblockGame:lampLightCharm${xh}Effect`),
+           name: this.translate(`skyblockGame:lampLightCharm${pK}`),
+           effect: this.translate(`skyblockGame:lampLightCharm${pK}Effect`),
```

#### 223. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L3869` → after: `L3835`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R3835) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L3835)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L3835) · [Before (L3869)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L3869)

```diff
-           Oh = null !== (hh = null === Vh || void 0 === Vh ? void 0 : Vh.lampLightBalance) && void 0 !== hh ? hh : 0,
+           XK = null !== (KK = null === aK || void 0 === aK ? void 0 : aK.lampLightBalance) && void 0 !== KK ? KK : 0,
```

#### 224. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L3872` → after: `L3838`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R3838) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L3838)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L3838) · [Before (L3872)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L3872)

```diff
-           Rh = "ready" !== (null === Vh || void 0 === Vh ? void 0 : Vh.lampLightStatus) || vh ? null !== (bh = this.refusalKey) && void 0 !== bh ? bh : Zh : "skyblockGame:lampLightTooFar";
+           QK = "ready" !== (null === aK || void 0 === aK ? void 0 : aK.lampLightStatus) || VK ? null !== (wK = this.refusalKey) && void 0 !== wK ? wK : rK : "skyblockGame:lampLightTooFar";
```

#### 225. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L3875` → after: `L3841`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R3841) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L3841)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L3841) · [Before (L3875)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L3875)

```diff
-           status: null !== (Bh = null === Vh || void 0 === Vh ? void 0 : Vh.lampLightStatus) && void 0 !== Bh ? Bh : "loading",
+           status: null !== (iK = null === aK || void 0 === aK ? void 0 : aK.lampLightStatus) && void 0 !== iK ? iK : "loading",
```

#### 226. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L3900` → after: `L3866`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R3866) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L3866)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L3866) · [Before (L3900)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L3900)

```diff
-                 name: this.translate(`skyblockGame:lampLightTint${bh.charAt(0).toUpperCase()}${bh.slice(1)}`),
+                 name: this.translate(`skyblockGame:lampLightTint${wK.charAt(0).toUpperCase()}${wK.slice(1)}`),
```

#### 227. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L3907` → after: `L3873`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R3873) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L3873)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L3873) · [Before (L3907)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L3907)

```diff
-                 colour: `rgb(${Bh}, ${xh}, ${Vh})`
+                 colour: `rgb(${iK}, ${pK}, ${aK})`
```

#### 228. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L3921` → after: `L3887`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R3887) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L3887)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L3887) · [Before (L3921)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L3921)

```diff
-         this.OW = hh, this.now = bh, this.snapshot = null, this.pulseToken = 0, this.pulseAt = -1 / 0, this.flareToken = 0, this.flareAt = -1 / 0, this.setLitToken = 0, this.setLitAt = -1 / 0, this.wornTokens = jh.map((() => 0)), this.wornAt = jh.map((() => -1 / 0))
+         this.OU = KK, this.now = wK, this.snapshot = null, this.pulseToken = 0, this.pulseAt = -1 / 0, this.flareToken = 0, this.flareAt = -1 / 0, this.setLitToken = 0, this.setLitAt = -1 / 0, this.wornTokens = yK.map((() => 0)), this.wornAt = yK.map((() => -1 / 0))
```

#### 229. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L3929` → after: `L3895`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R3895) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L3895)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L3895) · [Before (L3929)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L3929)

```diff
-         if (!xh.includes(!0)) return this.snapshot = null, void this.OW(null);
+         if (!pK.includes(!0)) return this.snapshot = null, void this.OU(null);
```

#### 230. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L3935-L3936` → after: `L3901-L3902`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R3901) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L3901-L3902)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L3901-L3902) · [Before (L3935-L3936)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L3935-L3936)

```diff
-         let Zh = null !== (bh = null === kh || void 0 === kh ? void 0 : kh.pulse) && void 0 !== bh ? bh : null,
-           Rh = null !== (Bh = null === kh || void 0 === kh ? void 0 : kh.flare) && void 0 !== Bh ? Bh : null;
+         let rK = null !== (wK = null === AK || void 0 === AK ? void 0 : AK.pulse) && void 0 !== wK ? wK : null,
+           QK = null !== (iK = null === AK || void 0 === AK ? void 0 : AK.flare) && void 0 !== iK ? iK : null;
```

#### 231. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L3950` → after: `L3916`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R3916) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L3916)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L3916) · [Before (L3950)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L3950)

```diff
-           pulse: this.isPlaying(this.pulseAt, Vh) ? Zh : null,
+           pulse: this.isPlaying(this.pulseAt, aK) ? rK : null,
```

#### 232. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L3952` → after: `L3918`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R3918) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L3918)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L3918) · [Before (L3952)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L3952)

```diff
-           flare: this.isPlaying(this.flareAt, Vh) ? Rh : null,
+           flare: this.isPlaying(this.flareAt, aK) ? QK : null,
```

#### 233. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L3956` → after: `L3922`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R3922) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L3922)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L3922) · [Before (L3956)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L3956)

```diff
-         }, this.OW(this.snapshot)
+         }, this.OU(this.snapshot)
```

#### 234. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L3959` → after: `L3925`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R3925) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L3925)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L3925) · [Before (L3959)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L3959)

```diff
-         this.snapshot = null, this.OW(null)
+         this.snapshot = null, this.OU(null)
```

#### 235. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L3968` → after: `L3934`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R3934) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L3934)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L3934) · [Before (L3968)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L3968)

```diff
-         this.OW = hh, this.bloom = null, this.snapshot = null, this.inRangeToken = 0, this.arrow = null, this.arrowTurn = NaN, this.mountArrow = hh => {
+         this.OU = KK, this.bloom = null, this.snapshot = null, this.inRangeToken = 0, this.arrow = null, this.arrowTurn = NaN, this.mountArrow = KK => {
```

#### 236. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L3976` → after: `L3942`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R3942) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L3942)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L3942) · [Before (L3976)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L3976)

```diff
-         this.bloom = hh.glowtideBloom, null === this.bloom && null !== this.snapshot && (this.snapshot = null, this.OW(null))
+         this.bloom = KK.glowtideBloom, null === this.bloom && null !== this.snapshot && (this.snapshot = null, this.OU(null))
```

#### 237. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L3994-L3996` → after: `L3960-L3962`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R3960) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L3960-L3962)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L3960-L3962) · [Before (L3994-L3996)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L3994-L3996)

```diff
-         (null === Oh || Rh.colour !== Oh.colour || Rh.inRange !== Oh.inRange || !Zh && Rh.distance !== Oh.distance) && (this.snapshot = Rh, this.OW(Rh));
-         const nh = Wh.e.computeShortestRotation(bh, (0, Wh.jb)([xh, 0, Vh]));
-         null === this.arrow || Math.abs(nh - this.arrowTurn) < .01 || (this.arrow.style.transform = `rotate(${nh}rad)`, this.arrowTurn = nh)
+         (null === XK || QK.colour !== XK.colour || QK.inRange !== XK.inRange || !rK && QK.distance !== XK.distance) && (this.snapshot = QK, this.OU(QK));
+         const WK = vK.b.computeShortestRotation(wK, (0, vK.qb)([pK, 0, aK]));
+         null === this.arrow || Math.abs(WK - this.arrowTurn) < .01 || (this.arrow.style.transform = `rotate(${WK}rad)`, this.arrowTurn = WK)
```

#### 238. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L3999` → after: `L3965`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R3965) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L3965)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L3965) · [Before (L3999)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L3999)

```diff
-         this.bloom = null, this.arrow = null, this.snapshot = null, this.OW(null)
+         this.bloom = null, this.arrow = null, this.snapshot = null, this.OU(null)
```

#### 239. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L4006` → after: `L3972`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R3972) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L3972)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L3972) · [Before (L4006)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L4006)

```diff
-         this.OW = hh, this.now = bh, this.snapshot = null, this.fullToken = 0, this.fullAt = -1 / 0, this.burstToken = 0, this.burstAt = -1 / 0, this.gainToken = 0, this.gainAt = -1 / 0
+         this.OU = KK, this.now = wK, this.snapshot = null, this.fullToken = 0, this.fullAt = -1 / 0, this.burstToken = 0, this.burstAt = -1 / 0, this.gainToken = 0, this.gainAt = -1 / 0
```

#### 240. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L4031` → after: `L3997`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R3997) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L3997)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L3997) · [Before (L4031)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L4031)

```diff
-         }, this.OW(this.snapshot)
+         }, this.OU(this.snapshot)
```

#### 241. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L4034` → after: `L4000`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R4000) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L4000)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L4000) · [Before (L4034)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L4034)

```diff
-         this.snapshot = null, this.OW(null)
+         this.snapshot = null, this.OU(null)
```

#### 242. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L4043` → after: `L4009`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R4009) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L4009)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L4009) · [Before (L4043)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L4043)

```diff
-         this.OW = hh, this.snapshot = null, this.token = 0, this.timers = []
+         this.OU = KK, this.snapshot = null, this.token = 0, this.timers = []
```

#### 243. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L4065` → after: `L4031`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R4031) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L4031)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L4031) · [Before (L4065)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L4065)

```diff
-         const Vh = Math.max(null !== Bh && void 0 !== Bh ? Bh : bh, bh),
+         const aK = Math.max(null !== iK && void 0 !== iK ? iK : wK, wK),
```

#### 244. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L4092` → after: `L4058`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R4058) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L4058)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L4058) · [Before (L4092)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L4092)

```diff
-         this.snapshot = hh, this.OW(hh)
+         this.snapshot = KK, this.OU(KK)
```

#### 245. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L4144` → after: `L4110`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R4110) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L4110)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L4110) · [Before (L4144)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L4144)

```diff
-         }, this.AH = hh => {
+         }, this.Lj = KK => {
```

#### 246. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L4154` → after: `L4120`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R4120) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L4120)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L4120) · [Before (L4154)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L4154)

```diff
-               Vh = xh.tideChartLit & ~(null !== (Bh = null === hh || void 0 === hh ? void 0 : hh.tideChartLit) && void 0 !== Bh ? Bh : 0);
+               aK = pK.tideChartLit & ~(null !== (iK = null === KK || void 0 === KK ? void 0 : KK.tideChartLit) && void 0 !== iK ? iK : 0);
```

#### 247. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L4167` → after: `L4133`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R4133) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L4133)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L4133) · [Before (L4167)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L4167)

```diff
-           Vh = null !== (Bh = null === xh || void 0 === xh ? void 0 : xh.tideChartIsland) && void 0 !== Bh ? Bh : null,
+           aK = null !== (iK = null === pK || void 0 === pK ? void 0 : pK.tideChartIsland) && void 0 !== iK ? iK : null,
```

#### 248. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L4217` → after: `L4183`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R4183) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L4183)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L4183) · [Before (L4217)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L4217)

```diff
-         return null !== (Bh = hh.tideCharts.find((hh => hh.tideChartIsland === bh))) && void 0 !== Bh ? Bh : null
+         return null !== (iK = KK.tideCharts.find((KK => KK.tideChartIsland === wK))) && void 0 !== iK ? iK : null
```

#### 249. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L4240` → after: `L4206`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R4206) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L4206)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L4206) · [Before (L4240)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L4240)

```diff
-           Wh = [`${Zh}: ${Rh}.`];
+           vK = [`${rK}: ${QK}.`];
```

#### 250. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L4264` → after: `L4230`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R4230) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L4230)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L4230) · [Before (L4264)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L4264)

```diff
-           castToken: null !== (Bh = null === (xh = this.cast) || void 0 === xh ? void 0 : xh.token) && void 0 !== Bh ? Bh : 0
+           castToken: null !== (iK = null === (pK = this.cast) || void 0 === pK ? void 0 : pK.token) && void 0 !== iK ? iK : 0
```

#### 251. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L4280` → after: `L4246`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R4246) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L4246)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L4246) · [Before (L4280)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L4280)

```diff
-           kh = null !== (hh = null !== (bh = null !== (Bh = this.findChart(xh, this.open ? this.picked : null)) && void 0 !== Bh ? Bh : Vh) && void 0 !== bh ? bh : this.findChart(xh, this.lastIsland)) && void 0 !== hh ? hh : xh.tideCharts[0],
+           AK = null !== (KK = null !== (wK = null !== (iK = this.findChart(pK, this.open ? this.picked : null)) && void 0 !== iK ? iK : aK) && void 0 !== wK ? wK : this.findChart(pK, this.lastIsland)) && void 0 !== KK ? KK : pK.tideCharts[0],
```

#### 252. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L4286` → after: `L4252`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R4252) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L4252)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L4252) · [Before (L4286)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L4286)

```diff
-           card: kh === Vh ? Oh : this.describe(kh),
+           card: AK === aK ? XK : this.describe(AK),
```

#### 253. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L4407` → after: `L4373`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R4373) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L4373)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L4373) · [Before (L4407)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L4407)

```diff
-           Oh = null !== (hh = null !== (bh = null === (Bh = kh.find((hh => hh.id === this.selected))) || void 0 === Bh ? void 0 : Bh.id) && void 0 !== bh ? bh : null === (xh = kh[0]) || void 0 === xh ? void 0 : xh.id) && void 0 !== hh ? hh : "";
+           XK = null !== (KK = null !== (wK = null === (iK = AK.find((KK => KK.id === this.selected))) || void 0 === iK ? void 0 : iK.id) && void 0 !== wK ? wK : null === (pK = AK[0]) || void 0 === pK ? void 0 : pK.id) && void 0 !== KK ? KK : "";
```

#### 254. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L4422` → after: `L4388`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R4388) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L4388)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L4388) · [Before (L4422)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L4422)

```diff
-         this.OW = hh, this.snapshot = null
+         this.OU = KK, this.snapshot = null
```

#### 255. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L4435` → after: `L4401`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R4401) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L4401)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L4401) · [Before (L4435)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L4435)

```diff
-             const hh = null !== (kh = Vh.get(Oh)) && void 0 !== kh ? kh : [];
+             const KK = null !== (AK = aK.get(XK)) && void 0 !== AK ? AK : [];
```

#### 256. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L4461` → after: `L4427`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R4427) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L4427)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L4427) · [Before (L4461)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L4461)

```diff
-         }(hh), this.OW(this.snapshot)
+         }(KK), this.OU(this.snapshot)
```

#### 257. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L4525` → after: `L4491`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R4491) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L4491)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L4491) · [Before (L4525)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L4525)

```diff
-         const Vh = null !== Bh.npcId && xh.includes(Bh.npcId) ? Bh.npcId : null !== (hh = xh[0]) && void 0 !== hh ? hh : null;
+         const aK = null !== iK.npcId && pK.includes(iK.npcId) ? iK.npcId : null !== (KK = pK[0]) && void 0 !== KK ? KK : null;
```

#### 258. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L4532` → after: `L4498`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R4498) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L4498)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L4498) · [Before (L4532)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L4532)

```diff
-               styling: null !== (bh = null === (Bh = this.speakers.get(hh)) || void 0 === Bh ? void 0 : Bh.dialogueSpeakerStyling) && void 0 !== bh ? bh : hh,
+               styling: null !== (wK = null === (iK = this.speakers.get(KK)) || void 0 === iK ? void 0 : iK.dialogueSpeakerStyling) && void 0 !== wK ? wK : KK,
```

#### 259. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L4566` → after: `L4532`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R4532) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L4532)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L4532) · [Before (L4566)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L4566)

```diff
-           return [bh, "string" === typeof Bh ? Bh : this.translate(Bh.translationKey)]
+           return [wK, "string" === typeof iK ? iK : this.translate(iK.translationKey)]
```

#### 260. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L4570-L4572` → after: `L4536-L4538`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R4536) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L4536-L4538)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L4536-L4538) · [Before (L4570-L4572)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L4570-L4572)

```diff
-     var rx = Bh(391),
-       Ux = Bh(1535),
-       Ax = Bh(87);
+     var np = iK(407),
+       Bp = iK(1561),
+       Ka = iK(96);
```

#### 261. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L4576` → after: `L4542`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R4542) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L4542)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L4542) · [Before (L4576)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L4576)

```diff
-       const bh = rx.f[hh];
+       const wK = np.k[KK];
```

#### 262. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L4609` → after: `L4575`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R4575) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L4575)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L4575) · [Before (L4609)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L4609)

```diff
-         const bh = null !== (hh = this.signatures) && void 0 !== hh ? hh : [],
+         const wK = null !== (KK = this.signatures) && void 0 !== KK ? KK : [],
```

#### 263. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L4614` → after: `L4580`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R4580) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L4580)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L4580) · [Before (L4614)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L4614)

```diff
-             key: `${hh.autographSignedAtMs}|${hh.autographSignerName}`,
+             key: `${KK.autographSignedAtMs}|${KK.autographSignerName}`,
```

#### 264. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L4733` → after: `L4699`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R4699) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L4699)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L4699) · [Before (L4733)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L4733)

```diff
-         }), uh), this.mailbox = new SB(th, (() => Nh() || null !== this.portalTransit.getSnapshot() || null !== this.dailyReward.getSnapshot()), zh), this.quests.translateWithIcons = null !== Bh && void 0 !== Bh ? Bh : null, this.skills.onLevelUp = hh => {
+         }), BK), this.mailbox = new di(tK, (() => OK() || null !== this.portalTransit.getSnapshot() || null !== this.dailyReward.getSnapshot()), FK), this.quests.translateWithIcons = null !== iK && void 0 !== iK ? iK : null, this.skills.onLevelUp = KK => {
```

#### 265. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L4740` → after: `L4706`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R4706) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L4706)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L4706) · [Before (L4740)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L4740)

```diff
-         return null === hh || bh <= 0 || !("hudPurseCoins" in hh) ? hh : {
+         return null === KK || wK <= 0 || !("hudPurseCoins" in KK) ? KK : {
```

#### 266. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L4757` → after: `L4723`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R4723) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L4723)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L4723) · [Before (L4757)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L4757)

```diff
-         this.quests.translateWithIcons = null !== Bh && void 0 !== Bh ? Bh : null, this.navigation.setTranslator(hh, bh), this.lampLight.setTranslator(hh, bh), this.mailbox.setItemName(xh);
+         this.quests.translateWithIcons = null !== iK && void 0 !== iK ? iK : null, this.navigation.setTranslator(KK, wK), this.lampLight.setTranslator(KK, wK), this.mailbox.setItemName(pK);
```

#### 267. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L4765` → after: `L4731`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R4731) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L4731)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L4731) · [Before (L4765)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L4765)

```diff
-     var VV = Bh(1326),
+     var ra = iK(1340),
```

#### 268. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L4767-L4775` → after: `L4733-L4741`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R4733) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L4733-L4741)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L4733-L4741) · [Before (L4767-L4775)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L4767-L4775)

```diff
-       OV = Bh(19),
-       vV = Bh(42840),
-       ZV = Bh(6915),
-       RV = Bh(2802),
-       nV = Bh(2601),
-       oV = Bh(10503),
-       WV = Bh(1467),
-       TV = Bh(1910),
-       HV = Bh(1364);
+       Wa = iK(26),
+       Ua = iK(42830),
+       va = iK(7061),
+       sa = iK(2908),
+       ja = iK(2713),
+       ta = iK(10827),
+       Ra = iK(1496),
+       ca = iK(1966),
+       Pa = iK(1368);
```

#### 269. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L4785` → after: `L4751`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R4751) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L4751)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L4751) · [Before (L4785)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L4785)

```diff
-       (0, TV.h)(Gb, (hh => {
+       (0, ca.f)(mw, (KK => {
```

#### 270. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L4789` → after: `L4755`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R4755) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L4755)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L4755) · [Before (L4789)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L4789)

```diff
-       (0, TV.h)(LB, (hh => {
+       (0, ca.f)(Ci, (KK => {
```

#### 271. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L4796` → after: `L4762`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R4762) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L4762)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L4762) · [Before (L4796)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L4796)

```diff
-             transform: `scale(${Bh})`
+             transform: `scale(${iK})`
```

#### 272. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L4807` → after: `L4773`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R4773) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L4773)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L4773) · [Before (L4807)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L4807)

```diff
-       } = (0, WV.D)(), {
+       } = (0, Ra.C)(), {
```

#### 273. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L4809-L4810` → after: `L4775-L4776`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R4775) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L4775-L4776)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L4775-L4776) · [Before (L4809-L4810)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L4809-L4810)

```diff
-       } = (0, OV.m)(["isTouchScreen"]), [nh, oh] = (0, Qh.useState)(null);
-       return (0, ZV.u)(nh, ".SkyblockRightHud"), null !== Vh || Bh ? (0, HV.jsx)(vV.g, {
+       } = (0, Wa.t)(["isTouchScreen"]), [WK, UK] = (0, HK.useState)(null);
+       return (0, va.s)(WK, ".SkyblockRightHud"), null !== aK || iK ? (0, Pa.jsx)(Ua.g, {
```

#### 274. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L4829` → after: `L4795`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R4795) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L4795)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L4795) · [Before (L4829)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L4829)

```diff
-                       color: Wh.q.cyanUiText
+                       color: vK.r.cyanUiText
```

#### 275. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L4834` → after: `L4800`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R4800) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L4800)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L4800) · [Before (L4834)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L4834)

```diff
-                       color: Wh.q.goldUiText
+                       color: vK.r.goldUiText
```

#### 276. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L4837` → after: `L4803`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R4803) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L4803)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L4803) · [Before (L4837)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L4837)

```diff
-                       level: (0, oV.h)(kh)
+                       level: (0, ta.e)(AK)
```

#### 277. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L4849` → after: `L4815`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R4815) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L4815)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L4815) · [Before (L4849)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L4849)

```diff
-                   }), (0, oV.h)(Vh.hudPurseCoins)]
+                   }), (0, ta.e)(aK.hudPurseCoins)]
```

#### 278. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L4853` → after: `L4819`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R4819) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L4819)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L4819) · [Before (L4853)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L4853)

```diff
-                 children: (0, HV.jsx)(nV.c, {
+                 children: (0, Pa.jsx)(ja.b, {
```

#### 279. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L4865` → after: `L4831`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R4831) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L4831)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L4831) · [Before (L4865)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L4865)

```diff
-     var fV = Bh(66467);
+     var Ya = iK(66503);
```

#### 280. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L4873` → after: `L4839`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R4839) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L4839)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L4839) · [Before (L4873)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L4873)

```diff
-       } = (0, WV.D)();
+       } = (0, Ra.C)();
```

#### 281. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L4878` → after: `L4844`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R4844) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L4844)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L4844) · [Before (L4878)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L4878)

```diff
-         children: (0, HV.jsx)(fV.c, {
+         children: (0, Pa.jsx)(Ya.e, {
```

#### 282. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L4883` → after: `L4849`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R4849) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L4849)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L4849) · [Before (L4883)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L4883)

```diff
-     const KV = Bh(66677),
+     const ga = iK(66708),
```

#### 283. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L4888` → after: `L4854`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R4854) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L4854)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L4854) · [Before (L4888)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L4888)

```diff
-       return null !== (Bh = mV[hh]) && void 0 !== Bh ? Bh : mV[bh]
+       return null !== (iK = Ia[KK]) && void 0 !== iK ? iK : Ia[wK]
```

#### 284. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L4939-L4940` → after: `L4905-L4906`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R4905) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L4905-L4906)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L4905-L4906) · [Before (L4939-L4940)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L4939-L4940)

```diff
-     var CV = Bh(7498),
-       iV = Bh(1924);
+     var ha = iK(7700),
+       Na = iK(1974);
```

#### 285. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L4980` → after: `L4946`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R4946) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L4946)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L4946) · [Before (L4980)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L4980)

```diff
-             transform: `scaleX(${bh/100})`
+             transform: `scaleX(${wK/100})`
```

#### 286. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L5064` → after: `L5030`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R5030) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L5030)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L5030) · [Before (L5064)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L5064)

```diff
-               hh.style.left = `${bh.x}px`, hh.style.top = `${bh.y}px`
+               KK.style.left = `${wK.x}px`, KK.style.top = `${wK.y}px`
```

#### 287. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L5076-L5077` → after: `L5042-L5043`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R5042) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L5042-L5043)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L5042-L5043) · [Before (L5076-L5077)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L5076-L5077)

```diff
-     var IV = Bh(66458),
-       JV = Bh(66441);
+     var Oa = iK(66496),
+       da = iK(66484);
```

#### 288. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L5088` → after: `L5054`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R5054) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L5054)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L5054) · [Before (L5088)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L5088)

```diff
-         } = (0, WV.D)(),
+         } = (0, Ra.C)(),
```

#### 289. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L5094` → after: `L5060`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R5060) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L5060)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L5060) · [Before (L5094)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L5094)

```diff
-         th = (0, IV.b)(Wh, Hh, `${vh.open}|${vh.tab}|${null===oh||void 0===oh||null===(bh=oh.background)||void 0===bh?void 0:bh.geometryKey}`, null !== (Bh = null === oh || void 0 === oh || null === (xh = oh.background) || void 0 === xh ? void 0 : xh.ratio) && void 0 !== Bh ? Bh  … [truncated]
+         tK = (0, Oa.e)(vK, jK, `${VK.open}|${VK.tab}|${null===UK||void 0===UK||null===(wK=UK.background)||void 0===wK?void 0:wK.geometryKey}`, null !== (iK = null === UK || void 0 === UK || null === (pK = UK.background) || void 0 === pK ? void 0 : pK.ratio) && void 0 !== iK ? iK  … [truncated]
```

#### 290. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L5098` → after: `L5064`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R5064) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L5064)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L5064) · [Before (L5098)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L5098)

```diff
-           "--map-ratio": String(null !== (Vh = null === fh || void 0 === fh ? void 0 : fh.ratio) && void 0 !== Vh ? Vh : 2),
+           "--map-ratio": String(null !== (aK = null === RK || void 0 === RK ? void 0 : RK.ratio) && void 0 !== aK ? aK : 2),
```

#### 291. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L5103` → after: `L5069`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R5069) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L5069)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L5069) · [Before (L5103)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L5103)

```diff
-           transform: `translate(${100*th.view.x}%, ${100*th.view.y}%) scale(${th.view.zoom})`
+           transform: `translate(${100*tK.view.x}%, ${100*tK.view.y}%) scale(${tK.view.zoom})`
```

#### 292. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L5105` → after: `L5071`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R5071) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L5071)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L5071) · [Before (L5105)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L5105)

```diff
-       return (0, HV.jsx)(CV.c, {
+       return (0, Pa.jsx)(ha.b, {
```

#### 293. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L5161` → after: `L5127`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R5127) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L5127)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L5127) · [Before (L5161)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L5161)

```diff
-                 style: Hh ? Kh : void 0,
+                 style: jK ? PK : void 0,
```

#### 294. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L5194-L5195` → after: `L5160-L5161`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R5160) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L5160-L5161)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L5160-L5161) · [Before (L5194-L5195)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L5194-L5195)

```diff
-                         left: `${hh.position[0]}%`,
-                         top: `${hh.position[1]}%`
+                         left: `${KK.position[0]}%`,
+                         top: `${KK.position[1]}%`
```

#### 295. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L5197` → after: `L5163`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R5163) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L5163)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L5163) · [Before (L5197)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L5197)

```diff
-                       children: [(0, HV.jsxs)(iV.c, {
+                       children: [(0, Pa.jsxs)(Na.f, {
```

#### 296. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L5213` → after: `L5179`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R5179) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L5179)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L5179) · [Before (L5213)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L5213)

```diff
-                           children: (0, HV.jsx)(fV.c, {
+                           children: (0, Pa.jsx)(Ya.e, {
```

#### 297. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L5230-L5231` → after: `L5196-L5197`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R5196) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L5196-L5197)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L5196-L5197) · [Before (L5230-L5231)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L5230-L5231)

```diff
-                       left: `clamp(3rem, ${hh.position[0]}%, calc(100% - 3rem))`,
-                       top: `clamp(2rem, ${hh.position[1]}%, calc(100% - 2rem))`
+                       left: `clamp(3rem, ${KK.position[0]}%, calc(100% - 3rem))`,
+                       top: `clamp(2rem, ${KK.position[1]}%, calc(100% - 2rem))`
```

#### 298. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L5233` → after: `L5199`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R5199) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L5199)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L5199) · [Before (L5233)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L5233)

```diff
-                     children: (0, HV.jsxs)(iV.c, {
+                     children: (0, Pa.jsxs)(Na.f, {
```

#### 299. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L5245` → after: `L5211`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R5211) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L5211)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L5211) · [Before (L5245)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L5245)

```diff
-                         children: (0, HV.jsx)(fV.c, {
+                         children: (0, Pa.jsx)(Ya.e, {
```

#### 300. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L5297` → after: `L5263`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R5263) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L5263)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L5263) · [Before (L5297)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L5297)

```diff
-       } = (0, WV.D)(), {
+       } = (0, Ra.C)(), {
```

#### 301. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L5299` → after: `L5265`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R5265) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L5265)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L5265) · [Before (L5299)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L5299)

```diff
-       } = (0, OV.m)(["isTouchScreen"]);
+       } = (0, Wa.t)(["isTouchScreen"]);
```

#### 302. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L5303` → after: `L5269`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R5269) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L5269)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L5269) · [Before (L5303)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L5303)

```diff
-         children: [kh && (0, HV.jsx)(iV.c, {
+         children: [AK && (0, Pa.jsx)(Na.f, {
```

#### 303. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L5329-L5330` → after: `L5295-L5296`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R5295) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L5295-L5296)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L5295-L5296) · [Before (L5329-L5330)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L5329-L5330)

```diff
-                 left: `${hh.position[0]}%`,
-                 top: `${hh.position[1]}%`,
+                 left: `${KK.position[0]}%`,
+                 top: `${KK.position[1]}%`,
```

#### 304. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L5334` → after: `L5300`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R5300) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L5300)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L5300) · [Before (L5334)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L5334)

```diff
-               children: (0, HV.jsx)(fV.c, {
+               children: (0, Pa.jsx)(Ya.e, {
```

#### 305. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L5341` → after: `L5307`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R5307) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L5307)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L5307) · [Before (L5341)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L5341)

```diff
-             children: (0, HV.jsx)(fV.c, {
+             children: (0, Pa.jsx)(Ya.e, {
```

#### 306. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L5379` → after: `L5345`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R5345) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L5345)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L5345) · [Before (L5379)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L5379)

```diff
-       } = (0, WV.D)(), Vh = (0, TV.i)(Gb, bh.getSnapshot()), kh = QV();
+       } = (0, Ra.C)(), aK = (0, ca.i)(mw, wK.getSnapshot()), AK = Ca();
```

#### 307. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L5426` → after: `L5392`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R5392) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L5392)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L5392) · [Before (L5426)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L5426)

```diff
-         }), "menu" === Bh && (0, HV.jsx)(CV.c, {
+         }), "menu" === iK && (0, Pa.jsx)(ha.b, {
```

#### 308. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L5457` → after: `L5423`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R5423) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L5423)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L5423) · [Before (L5457)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L5457)

```diff
-                 children: Vh.skills.map((hh => (0, HV.jsxs)(iV.c, {
+                 children: aK.skills.map((KK => (0, Pa.jsxs)(Na.f, {
```

#### 309. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L5482` → after: `L5448`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R5448) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L5448)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L5448) · [Before (L5482)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L5482)

```diff
-                       label: `${hh.label}: ${hh.xp}`
+                       label: `${KK.label}: ${KK.xp}`
```

#### 310. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L5529-L5531` → after: `L5495-L5497`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R5495) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L5495-L5497)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L5495-L5497) · [Before (L5529-L5531)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L5529-L5531)

```diff
-     var FV = Bh(1815),
-       sV = Bh(8443),
-       qV = Bh(429);
+     var Za = iK(1862),
+       xa = iK(8685),
+       ya = iK(438);
```

#### 311. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L5557` → after: `L5523`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R5523) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L5523)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L5523) · [Before (L5557)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L5557)

```diff
-           label: `${(0,qV.Wb)(bh)}: ${xh}`
+           label: `${(0,ya.Zb)(wK)}: ${pK}`
```

#### 312. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L5589` → after: `L5555`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R5555) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L5555)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L5555) · [Before (L5589)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L5589)

```diff
-                   children: (0, HV.jsx)(sV.d, {
+                   children: (0, Pa.jsx)(xa.b, {
```

#### 313. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L5593` → after: `L5559`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R5559) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L5559)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L5559) · [Before (L5593)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L5593)

```diff
-                   children: (0, HV.jsx)(sV.d, {
+                   children: (0, Pa.jsx)(xa.b, {
```

#### 314. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L5606` → after: `L5572`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R5572) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L5572)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L5572) · [Before (L5606)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L5606)

```diff
-           return bh ? (0, HV.jsx)(FV.f, {
+           return wK ? (0, Pa.jsx)(Za.d, {
```

#### 315. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L5611` → after: `L5577`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R5577) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L5577)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L5577) · [Before (L5611)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L5611)

```diff
-                 children: (0, HV.jsx)(sV.d, {
+                 children: (0, Pa.jsx)(xa.b, {
```

#### 316. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L5631-L5632` → after: `L5597-L5598`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R5597) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L5597-L5598)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L5597-L5598) · [Before (L5631-L5632)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L5631-L5632)

```diff
-       } = (0, WV.D)(), Vh = bh.focusStep;
-       return (0, HV.jsxs)(iV.c, {
+       } = (0, Ra.C)(), aK = wK.focusStep;
+       return (0, Pa.jsxs)(Na.f, {
```

#### 317. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L5643` → after: `L5609`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R5609) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L5609)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L5609) · [Before (L5643)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L5643)

```diff
-             children: (0, HV.jsx)(sV.d, {
+             children: (0, Pa.jsx)(xa.b, {
```

#### 318. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L5674` → after: `L5640`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R5640) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L5640)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L5640) · [Before (L5674)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L5674)

```diff
-         } = (0, WV.D)(),
+         } = (0, Ra.C)(),
```

#### 319. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L5692` → after: `L5658`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R5658) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L5658)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L5658) · [Before (L5692)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L5692)

```diff
-                   children: (0, HV.jsx)(sV.d, {
+                   children: (0, Pa.jsx)(xa.b, {
```

#### 320. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L5704` → after: `L5670`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R5670) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L5670)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L5670) · [Before (L5704)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L5704)

```diff
-         }), "menu" === Bh && (0, HV.jsx)(CV.c, {
+         }), "menu" === iK && (0, Pa.jsx)(ha.b, {
```

#### 321. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L5769` → after: `L5735`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R5735) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L5735)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L5735) · [Before (L5769)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L5769)

```diff
-                   children: (0, HV.jsx)(sV.d, {
+                   children: (0, Pa.jsx)(xa.b, {
```

#### 322. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L5774` → after: `L5740`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R5740) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L5740)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L5740) · [Before (L5774)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L5774)

```diff
-                   children: (0, HV.jsx)(sV.d, {
+                   children: (0, Pa.jsx)(xa.b, {
```

#### 323. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L5789` → after: `L5755`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R5755) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L5755)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L5755) · [Before (L5789)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L5789)

```diff
-                 }), !xh.detail.completed && !xh.detail.tracked && (0, HV.jsx)(iV.l, {
+                 }), !pK.detail.completed && !pK.detail.tracked && (0, Pa.jsx)(Na.k, {
```

#### 324. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L5793` → after: `L5759`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R5759) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L5759)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L5759) · [Before (L5793)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L5793)

```diff
-                 }), xh.detail.canViewDialogue && (0, HV.jsx)(iV.c, {
+                 }), pK.detail.canViewDialogue && (0, Pa.jsx)(Na.f, {
```

#### 325. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L5804-L5805` → after: `L5770-L5771`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R5770) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L5770-L5771)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L5770-L5771) · [Before (L5804-L5805)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L5804-L5805)

```diff
-     var GV = Bh(1835),
-       yV = Bh(1787);
+     var Ea = iK(1884),
+       ka = iK(1838);
```

#### 326. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L5808-L5809` → after: `L5774-L5775`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R5774) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L5774-L5775)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L5774-L5775) · [Before (L5808-L5809)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L5808-L5809)

```diff
-       const kh = hh => "linear" === Vh ? hh : {
-           yx: Vh,
+       const AK = KK => "linear" === aK ? KK : {
+           ep: aK,
```

#### 327. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L5818` → after: `L5784`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R5784) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L5784)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L5784) · [Before (L5818)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L5818)

```diff
-         qx: bh,
+         Jp: wK,
```

#### 328. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L5820` → after: `L5786`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R5786) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L5786)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L5786) · [Before (L5820)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L5820)

```diff
-         Dx: Oh
+         Op: XK
```

#### 329. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L5978-L5980` → after: `L5944-L5946`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R5944) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L5944-L5946)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L5944-L5946) · [Before (L5978-L5980)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L5978-L5980)

```diff
-     var kk = Bh(42657),
-       Ok = Bh(66204),
-       vk = Bh(42648);
+     var QA = iK(42627),
+       WA = iK(66232),
+       UA = iK(42625);
```

#### 330. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L5988-L5989` → after: `L5954-L5955`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R5954) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L5954-L5955)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L5954-L5955) · [Before (L5988-L5989)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L5988-L5989)

```diff
-         [Oh, vh] = null !== (xh = hh.legs) && void 0 !== xh ? xh : [0, 0],
-         [Zh, Rh] = null !== (Vh = bh.legs) && void 0 !== Vh ? Vh : [0, 0];
+         [XK, VK] = null !== (pK = KK.legs) && void 0 !== pK ? pK : [0, 0],
+         [rK, QK] = null !== (aK = wK.legs) && void 0 !== aK ? aK : [0, 0];
```

#### 331. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L6195` → after: `L6161`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R6161) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L6161)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L6161) · [Before (L6195)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L6195)

```diff
-         return [bh, (0, vk.c)((0, kk.c)(Bh), bh)]
+         return [wK, (0, UA.d)((0, QA.b)(iK), wK)]
```

#### 332. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L6201-L6202` → after: `L6167-L6168`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R6167) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L6167-L6168)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L6167-L6168) · [Before (L6201-L6202)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L6201-L6202)

```diff
-         const Bh = (0, Ok.e)(hh).poseRig;
-         return null !== (bh = Xk[hh]) && void 0 !== bh ? bh : void 0 === Bh ? null : fk[Bh]
+         const iK = (0, WA.d)(KK).poseRig;
+         return null !== (wK = YA[KK]) && void 0 !== wK ? wK : void 0 === iK ? null : uA[iK]
```

#### 333. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L6212` → after: `L6178`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R6178) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L6178)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L6178) · [Before (L6212)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L6212)

```diff
-     const lk = (0, Qh.lazy)((() => (0, yV.b)(Bh.e(294).then((() => Bh(68770))), (hh => hh.MobPreview))));
+     const LA = (0, HK.lazy)((() => (0, ka.b)(iK.e(294).then((() => iK(68710))), (KK => KK.MobPreview))));
```

#### 334. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L6222` → after: `L6188`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R6188) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L6188)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L6188) · [Before (L6222)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L6222)

```diff
-       } = (0, WV.D)(), vh = QV(), {
+       } = (0, Ra.C)(), VK = Ca(), {
```

#### 335. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L6249` → after: `L6215`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R6215) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L6215)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L6215) · [Before (L6249)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L6249)

```diff
-             children: [(0, HV.jsx)(iV.c, {
+             children: [(0, Pa.jsx)(Na.f, {
```

#### 336. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L6271` → after: `L6237`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R6237) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L6237)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L6237) · [Before (L6271)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L6271)

```diff
-                   animation: null !== (bh = mk(Zh.bossMobType)) && void 0 !== bh ? bh : void 0
+                   animation: null !== (wK = gA(rK.bossMobType)) && void 0 !== wK ? wK : void 0
```

#### 337. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L6278` → after: `L6244`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R6244) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L6244)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L6244) · [Before (L6278)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L6278)

```diff
-             }), (0, HV.jsx)(iV.c, {
+             }), (0, Pa.jsx)(Na.f, {
```

#### 338. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L6299` → after: `L6265`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R6265) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L6265)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L6265) · [Before (L6299)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L6299)

```diff
-               children: null !== (Bh = Zh.bossName) && void 0 !== Bh ? Bh : "???"
+               children: null !== (iK = rK.bossName) && void 0 !== iK ? iK : "???"
```

#### 339. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L6317` → after: `L6283`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R6283) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L6283)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L6283) · [Before (L6317)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L6317)

```diff
-               }), null === Zh.lockedHintHighlight && (null !== (xh = Zh.lockedHint) && void 0 !== xh ? xh : Zh.summary)]
+               }), null === rK.lockedHintHighlight && (null !== (pK = rK.lockedHint) && void 0 !== pK ? pK : rK.summary)]
```

#### 340. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L6329` → after: `L6295`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R6295) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L6295)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L6295) · [Before (L6329)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L6329)

```diff
-           }), (0, HV.jsx)(iV.r, {
+           }), (0, Pa.jsx)(Na.q, {
```

#### 341. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L6344` → after: `L6310`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R6310) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L6310)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L6310) · [Before (L6344)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L6344)

```diff
-       return (0, HV.jsxs)(iV.c, {
+       return (0, Pa.jsxs)(Na.f, {
```

#### 342. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L6382` → after: `L6348`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R6348) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L6348)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L6348) · [Before (L6382)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L6382)

```diff
-         } = (0, WV.D)(),
+         } = (0, Ra.C)(),
```

#### 343. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L6384` → after: `L6350`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R6350) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L6350)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L6350) · [Before (L6384)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L6384)

```diff
-       return Bh.enabled ? (0, HV.jsxs)(CV.c, {
+       return iK.enabled ? (0, Pa.jsxs)(ha.b, {
```

#### 344. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L6455` → after: `L6421`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R6421) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L6421)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L6421) · [Before (L6455)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L6455)

```diff
-       return (0, HV.jsxs)(iV.c, {
+       return (0, Pa.jsxs)(Na.f, {
```

#### 345. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L6481` → after: `L6447`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R6447) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L6447)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L6447) · [Before (L6481)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L6481)

```diff
-             label: `${bh.name}: ${bh.progress}`
+             label: `${wK.name}: ${wK.progress}`
```

#### 346. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L6496` → after: `L6462`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R6462) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L6462)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L6462) · [Before (L6496)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L6496)

```diff
-       } = (0, WV.D)();
+       } = (0, Ra.C)();
```

#### 347. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L6535` → after: `L6501`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R6501) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L6501)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L6501) · [Before (L6535)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L6535)

```diff
-         } = (0, WV.D)(),
+         } = (0, Ra.C)(),
```

#### 348. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L6537` → after: `L6503`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R6503) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L6503)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L6503) · [Before (L6537)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L6537)

```diff
-       return Bh.enabled ? (0, HV.jsx)(CV.c, {
+       return iK.enabled ? (0, Pa.jsx)(ha.b, {
```

#### 349. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L6566` → after: `L6532`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R6532) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L6532)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L6532) · [Before (L6566)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L6566)

```diff
-             children: Bh.categories.map((hh => (0, HV.jsxs)(iV.c, {
+             children: iK.categories.map((KK => (0, Pa.jsxs)(Na.f, {
```

#### 350. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L6617` → after: `L6583`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R6583) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L6583)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L6583) · [Before (L6617)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L6617)

```diff
-         } = (0, WV.D)(),
+         } = (0, Ra.C)(),
```

#### 351. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L6619` → after: `L6585`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R6585) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L6585)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L6585) · [Before (L6619)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L6619)

```diff
-       return Bh.enabled ? (0, HV.jsx)(CV.c, {
+       return iK.enabled ? (0, Pa.jsx)(ha.b, {
```

#### 352. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L6648` → after: `L6614`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R6614) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L6614)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L6614) · [Before (L6648)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L6648)

```diff
-               children: xh(`skyblockDevQuests:state_${hh}`)
+               children: pK(`skyblockDevQuests:state_${KK}`)
```

#### 353. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L6662` → after: `L6628`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R6628) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L6628)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L6628) · [Before (L6662)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L6662)

```diff
-               }), xh(`skyblockDevQuests:edge_${hh}`)]
+               }), pK(`skyblockDevQuests:edge_${KK}`)]
```

#### 354. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L6743` → after: `L6709`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R6709) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L6709)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L6709) · [Before (L6743)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L6743)

```diff
-         "--pop-at": `${PB}ms`,
+         "--pop-at": `${ki}ms`,
```

#### 355. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L6749` → after: `L6715`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R6715) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L6715)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L6715) · [Before (L6749)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L6749)

```diff
-         "--ember-left": `${(4+92*(.618034*bh%1)).toFixed(1)}%`,
+         "--ember-left": `${(4+92*(.618034*wK%1)).toFixed(1)}%`,
```

#### 356. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L6752-L6753` → after: `L6718-L6719`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R6718) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L6718-L6719)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L6718-L6719) · [Before (L6752-L6753)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L6752-L6753)

```diff
-         "--ember-duration": `${(5.5+7*bh%5*.9).toFixed(1)}s`,
-         "--ember-delay": `${(-1.37*bh%8).toFixed(2)}s`
+         "--ember-duration": `${(5.5+7*wK%5*.9).toFixed(1)}s`,
+         "--ember-delay": `${(-1.37*wK%8).toFixed(2)}s`
```

#### 357. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L6777` → after: `L6743`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R6743) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L6743)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L6743) · [Before (L6777)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L6777)

```diff
-       hh.style.setProperty("--part-size", `${Math.floor(Math.max(xh,Math.min(...kh)))}px`)
+       KK.style.setProperty("--part-size", `${Math.floor(Math.max(pK,Math.min(...AK)))}px`)
```

#### 358. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L6788` → after: `L6754`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R6754) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L6754)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L6754) · [Before (L6788)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L6788)

```diff
-         } = (0, WV.D)(),
+         } = (0, Ra.C)(),
```

#### 359. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L6817` → after: `L6783`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R6783) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L6783)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L6783) · [Before (L6817)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L6817)

```diff
-         fh = null !== (Bh = null === th || void 0 === th ? void 0 : th.preview.tier) && void 0 !== Bh ? Bh : 0,
+         RK = null !== (iK = null === tK || void 0 === tK ? void 0 : tK.preview.tier) && void 0 !== iK ? iK : 0,
```

#### 360. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L6833-L6836` → after: `L6799-L6802`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R6799) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L6799-L6802)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L6799-L6802) · [Before (L6833-L6836)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L6833-L6836)

```diff
-                 "--x0": `${(.15*kh).toFixed(2)}rem`,
-                 "--y0": `${(.15*Oh).toFixed(2)}rem`,
-                 "--x": `${kh.toFixed(2)}rem`,
-                 "--y": `${Oh.toFixed(2)}rem`,
+                 "--x0": `${(.15*AK).toFixed(2)}rem`,
+                 "--y0": `${(.15*XK).toFixed(2)}rem`,
+                 "--x": `${AK.toFixed(2)}rem`,
+                 "--y": `${XK.toFixed(2)}rem`,
```

#### 361. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L6838-L6839` → after: `L6804-L6805`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R6804) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L6804-L6805)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L6804-L6805) · [Before (L6838-L6839)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L6838-L6839)

```diff
-                 "--size": `${Rh.toFixed(2)}rem`,
-                 "--duration": `${Math.round(nh)}ms`,
+                 "--size": `${QK.toFixed(2)}rem`,
+                 "--duration": `${Math.round(WK)}ms`,
```

#### 362. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L6856` → after: `L6822`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R6822) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L6822)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L6822) · [Before (L6856)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L6856)

```diff
-       return (0, HV.jsx)(CV.c, {
+       return (0, Pa.jsx)(ha.b, {
```

#### 363. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L7009` → after: `L6975`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R6975) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L6975)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L6975) · [Before (L7009)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L7009)

```diff
-               }), (0, HV.jsxs)(iV.r, {
+               }), (0, Pa.jsxs)(Na.q, {
```

#### 364. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L7020-L7021` → after: `L6986-L6987`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R6986) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L6986-L6987)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L6986-L6987) · [Before (L7020-L7021)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L7020-L7021)

```diff
-                       "--settle-y": `${Bh.f.toFixed(2)}px`,
-                       "--settle-turn": `${(180*Math.atan2(Bh.b,Bh.a)/Math.PI).toFixed(2)}deg`
+                       "--settle-y": `${iK.f.toFixed(2)}px`,
+                       "--settle-turn": `${(180*Math.atan2(iK.b,iK.a)/Math.PI).toFixed(2)}deg`
```

#### 365. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L7023` → after: `L6989`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R6989) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L6989)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L6989) · [Before (L7023)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L7023)

```diff
-                   }(Th.current), uB(), Oh.forge(!(0, Fb.d)())
+                   }(sK.current), ip(), XK.forge(!(0, ew.b)())
```

#### 366. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L7032` → after: `L6998`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R6998) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L6998)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L6998) · [Before (L7032)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L7032)

```diff
-                       itemName: qB.e,
+                       itemName: xi.c,
```

#### 367. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L7082` → after: `L7048`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R7048) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L7048)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L7048) · [Before (L7082)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L7082)

```diff
-     var sk = Bh(66497);
+     var ZA = iK(66528);
```

#### 368. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L7101` → after: `L7067`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R7067) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L7067)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L7067) · [Before (L7101)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L7101)

```diff
-           children: (0, oV.h)(Bh)
+           children: (0, ta.e)(iK)
```

#### 369. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L7120` → after: `L7086`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R7086) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L7086)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L7086) · [Before (L7120)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L7120)

```diff
-       } = (0, WV.D)(), vh = function(hh) {
+       } = (0, Ra.C)(), VK = function(KK) {
```

#### 370. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L7159` → after: `L7125`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R7125) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L7125)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L7125) · [Before (L7159)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L7159)

```diff
-           }), (0, HV.jsx)(iV.c, {
+           }), (0, Pa.jsx)(Na.f, {
```

#### 371. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L7168` → after: `L7134`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R7134) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L7134)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L7134) · [Before (L7168)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L7168)

```diff
-       }, Bh.justBought ? Vh : 0)
+       }, iK.justBought ? aK : 0)
```

#### 372. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L7188-L7189` → after: `L7154-L7155`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R7154) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L7154-L7155)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L7154-L7155) · [Before (L7188-L7189)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L7188-L7189)

```diff
-       } = (0, WV.D)(), Hh = (0, sk.e)(bh, Oh, Bh);
-       return (0, HV.jsx)(CV.c, {
+       } = (0, Ra.C)(), jK = (0, ZA.d)(wK, XK, iK);
+       return (0, Pa.jsx)(ha.b, {
```

#### 373. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L7323` → after: `L7289`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R7289) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L7289)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L7289) · [Before (L7323)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L7323)

```diff
-         className: kV()("SkyblockMoon", `Moon-${bh}`, Bh),
+         className: Qa()("SkyblockMoon", `Moon-${wK}`, iK),
```

#### 374. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L7335` → after: `L7301`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R7301) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L7301)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L7301) · [Before (L7335)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L7335)

```diff
-         } = (0, WV.D)();
+         } = (0, Ra.C)();
```

#### 375. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L7391` → after: `L7357`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R7357) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L7357)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L7357) · [Before (L7391)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L7391)

```diff
-         } = (0, WV.D)(),
+         } = (0, Ra.C)(),
```

#### 376. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L7393` → after: `L7359`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R7359) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L7359)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L7359) · [Before (L7393)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L7393)

```diff
-       return Bh.enabled ? (0, HV.jsx)(CV.c, {
+       return iK.enabled ? (0, Pa.jsx)(ha.b, {
```

#### 377. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L7484` → after: `L7450`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R7450) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L7450)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L7450) · [Before (L7484)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L7484)

```diff
-       } = (0, WV.D)(), Oh = xh.shop, vh = (null === (bh = xh.sparkle) || void 0 === bh ? void 0 : bh.id) === Bh.id;
+       } = (0, Ra.C)(), XK = pK.shop, VK = (null === (wK = pK.sparkle) || void 0 === wK ? void 0 : wK.id) === iK.id;
```

#### 378. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L7523` → after: `L7489`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R7489) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L7489)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L7489) · [Before (L7523)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L7523)

```diff
-           }) : (0, HV.jsx)(iV.c, {
+           }) : (0, Pa.jsx)(Na.f, {
```

#### 379. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L7532` → after: `L7498`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R7498) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L7498)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L7498) · [Before (L7532)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L7532)

```diff
-           }) : (0, HV.jsx)(iV.c, {
+           }) : (0, Pa.jsx)(Na.f, {
```

#### 380. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L7556` → after: `L7522`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R7522) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L7522)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L7522) · [Before (L7556)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L7556)

```diff
-       } = (0, WV.D)();
+       } = (0, Ra.C)();
```

#### 381. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L7571` → after: `L7537`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R7537) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L7537)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L7537) · [Before (L7571)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L7571)

```diff
-         }) : (0, HV.jsx)(iV.c, {
+         }) : (0, Pa.jsx)(Na.f, {
```

#### 382. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L7594` → after: `L7560`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R7560) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L7560)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L7560) · [Before (L7594)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L7594)

```diff
-         } = (0, WV.D)(),
+         } = (0, Ra.C)(),
```

#### 383. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L7676` → after: `L7642`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R7642) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L7642)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L7642) · [Before (L7676)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L7676)

```diff
-               }) : (0, HV.jsx)(iV.c, {
+               }) : (0, Pa.jsx)(Na.f, {
```

#### 384. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L7703` → after: `L7669`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R7669) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L7669)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L7669) · [Before (L7703)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L7703)

```diff
-         } = (0, WV.D)();
+         } = (0, Ra.C)();
```

#### 385. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L7737` → after: `L7703`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R7703) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L7703)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L7703) · [Before (L7737)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L7737)

```diff
-       } = (0, WV.D)(), kh = bh.featuredFish;
+       } = (0, Ra.C)(), AK = wK.featuredFish;
```

#### 386. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L7739` → after: `L7705`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R7705) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L7705)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L7705) · [Before (L7739)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L7739)

```diff
-         className: kV()("SkyblockKeepersChairIsland", `Island-${bh.id}`, bh.favoured && "Aimed", !bh.relit && "Dark"),
+         className: Qa()("SkyblockKeepersChairIsland", `Island-${wK.id}`, wK.favoured && "Aimed", !wK.relit && "Dark"),
```

#### 387. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L7766` → after: `L7732`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R7732) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L7732)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L7732) · [Before (L7766)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L7766)

```diff
-         }) : (0, HV.jsx)(iV.c, {
+         }) : (0, Pa.jsx)(Na.f, {
```

#### 388. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L7790` → after: `L7756`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R7756) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L7756)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L7756) · [Before (L7790)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L7790)

```diff
-         } = (0, WV.D)(),
+         } = (0, Ra.C)(),
```

#### 389. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L7794` → after: `L7760`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R7760) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L7760)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L7760) · [Before (L7794)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L7794)

```diff
-       return (0, HV.jsx)(CV.c, {
+       return (0, Pa.jsx)(ha.b, {
```

#### 390. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L7861` → after: `L7827`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R7827) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L7827)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L7827) · [Before (L7861)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L7861)

```diff
-       } = (0, WV.D)();
+       } = (0, Ra.C)();
```

#### 391. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L7913` → after: `L7879`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R7879) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L7879)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L7879) · [Before (L7913)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L7913)

```diff
-       } = (0, WV.D)(), xh = (0, TV.i)(Tx, bh.getSnapshot());
+       } = (0, Ra.C)(), pK = (0, ca.i)(Rp, wK.getSnapshot());
```

#### 392. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L7929` → after: `L7895`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R7895) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L7895)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L7895) · [Before (L7929)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L7929)

```diff
-           }, `pulse:${xh.newsToken}`), (0, HV.jsx)("span", {
+           }, `pulse:${pK.newsToken}`), (0, Pa.jsx)("span", {
```

#### 393. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L7936` → after: `L7902`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R7902) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L7902)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L7902) · [Before (L7936)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L7936)

```diff
-           }, `icon:${xh.newsToken}`), xh.freshCount > 0 && (0, HV.jsx)("span", {
+           }, `icon:${pK.newsToken}`), pK.freshCount > 0 && (0, Pa.jsx)("span", {
```

#### 394. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L7960` → after: `L7926`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R7926) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L7926)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L7926) · [Before (L7960)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L7960)

```diff
-       } = (0, WV.D)();
+       } = (0, Ra.C)();
```

#### 395. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L8017` → after: `L7983`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R7983) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L7983)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L7983) · [Before (L8017)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L8017)

```diff
-       } = (0, WV.D)(), Vh = (0, TV.i)(qx, bh.getSnapshot()), kh = Vh.islands.find((hh => hh.id === Bh));
+       } = (0, Ra.C)(), aK = (0, ca.i)(yp, wK.getSnapshot()), AK = aK.islands.find((KK => KK.id === iK));
```

#### 396. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L8050` → after: `L8016`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R8016) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L8016)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L8016) · [Before (L8050)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L8050)

```diff
-         } = (0, WV.D)(),
+         } = (0, Ra.C)(),
```

#### 397. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L8053-L8054` → after: `L8019-L8020`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R8019) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L8019-L8020)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L8019-L8020) · [Before (L8053-L8054)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L8053-L8054)

```diff
-       const Oh = null !== (bh = xh.islands.find((hh => hh.id === xh.selected))) && void 0 !== bh ? bh : null;
-       return (0, HV.jsx)(CV.c, {
+       const XK = null !== (wK = pK.islands.find((KK => KK.id === pK.selected))) && void 0 !== wK ? wK : null;
+       return (0, Pa.jsx)(ha.b, {
```

#### 398. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L8092` → after: `L8058`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R8058) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L8058)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L8058) · [Before (L8092)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L8092)

```diff
-                 className: kV()("SkyblockReachLogTab", `Island-${hh.id}`, bh && "Selected", hh.charm.given && "GoldPage"),
+                 className: Qa()("SkyblockReachLogTab", `Island-${KK.id}`, wK && "Selected", KK.charm.given && "GoldPage"),
```

#### 399. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L8103` → after: `L8069`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R8069) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L8069)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L8069) · [Before (L8103)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L8103)

```diff
-             className: kV()("SkyblockRegularsPage", null !== Oh && `Island-${Oh.id}`),
+             className: Qa()("SkyblockRegularsPage", null !== XK && `Island-${XK.id}`),
```

#### 400. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L8139-L8140` → after: `L8105-L8106`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R8105) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L8105-L8106)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L8105-L8106) · [Before (L8139-L8140)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L8139-L8140)

```diff
-         "--x": `${(88*(.618034*bh%1)).toFixed(1)}%`,
-         "--y": `${(10+37*bh%70).toFixed(1)}%`,
+         "--x": `${(88*(.618034*wK%1)).toFixed(1)}%`,
+         "--y": `${(10+37*wK%70).toFixed(1)}%`,
```

#### 401. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L8150` → after: `L8116`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R8116) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L8116)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L8116) · [Before (L8150)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L8150)

```diff
-         "--left": `${(3+94*((.618034*bh+.3)%1)).toFixed(1)}%`,
+         "--left": `${(3+94*((.618034*wK+.3)%1)).toFixed(1)}%`,
```

#### 402. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L8153-L8154` → after: `L8119-L8120`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R8119) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L8119-L8120)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L8119-L8120) · [Before (L8153-L8154)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L8153-L8154)

```diff
-         "--duration": `${(8+7*bh%6*1.1).toFixed(1)}s`,
-         "--delay": `${(-1.73*bh%12).toFixed(2)}s`
+         "--duration": `${(8+7*wK%6*1.1).toFixed(1)}s`,
+         "--delay": `${(-1.73*wK%12).toFixed(2)}s`
```

#### 403. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L8161` → after: `L8127`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R8127) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L8127)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L8127) · [Before (L8161)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L8161)

```diff
-           className: kV()("SkyblockReachLogDepths", null !== bh && `Island-${bh}`),
+           className: Qa()("SkyblockReachLogDepths", null !== wK && `Island-${wK}`),
```

#### 404. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L8166` → after: `L8132`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R8132) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L8132)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L8132) · [Before (L8166)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L8166)

```diff
-           }, `shaft${bh}`))), oO.map(((hh, bh) => (0, HV.jsx)("span", {
+           }, `shaft${wK}`))), jX.map(((KK, wK) => (0, Pa.jsx)("span", {
```

#### 405. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L8169` → after: `L8135`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R8135) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L8135)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L8135) · [Before (L8169)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L8169)

```diff
-           }, `mote${bh}`))), WO.map(((hh, bh) => (0, HV.jsx)("span", {
+           }, `mote${wK}`))), tX.map(((KK, wK) => (0, Pa.jsx)("span", {
```

#### 406. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L8172` → after: `L8138`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R8138) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L8138)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L8138) · [Before (L8172)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L8172)

```diff
-           }, `bubble${bh}`)))]
+           }, `bubble${wK}`)))]
```

#### 407. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L8183` → after: `L8149`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R8149) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L8149)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L8149) · [Before (L8183)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L8183)

```diff
-       } = (0, WV.D)();
+       } = (0, Ra.C)();
```

#### 408. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L8192` → after: `L8158`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R8158) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L8158)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L8158) · [Before (L8192)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L8192)

```diff
-         title: `${Bh("skyblockGame:hiddenWatersTitle")}: ${Vh}`,
+         title: `${iK("skyblockGame:hiddenWatersTitle")}: ${aK}`,
```

#### 409. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L8195` → after: `L8161`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R8161) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L8161)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L8161) · [Before (L8195)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L8195)

```diff
-           viewBox: `0 0 100 ${xh}`,
+           viewBox: `0 0 100 ${pK}`,
```

#### 410. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L8229` → after: `L8195`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R8195) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L8195)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L8195) · [Before (L8229)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L8229)

```diff
-       } = (0, WV.D)(), Vh = null === bh || void 0 === bh ? void 0 : bh.glimpses.get(Bh);
+       } = (0, Ra.C)(), aK = null === wK || void 0 === wK ? void 0 : wK.glimpses.get(iK);
```

#### 411. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L8265` → after: `L8231`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R8231) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L8231)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L8231) · [Before (L8265)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L8265)

```diff
-       return hh ? KO : mO
+       return KK ? qX : gX
```

#### 412. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L8275` → after: `L8241`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R8241) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L8241)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L8241) · [Before (L8275)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L8275)

```diff
-       } = (0, WV.D)();
+       } = (0, Ra.C)();
```

#### 413. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L8300` → after: `L8266`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R8266) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L8266)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L8266) · [Before (L8300)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L8300)

```diff
-       } = (0, WV.D)();
+       } = (0, Ra.C)();
```

#### 414. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L8358` → after: `L8324`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R8324) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L8324)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L8324) · [Before (L8358)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L8358)

```diff
-       } = (0, WV.D)();
+       } = (0, Ra.C)();
```

#### 415. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L8405` → after: `L8371`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R8371) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L8371)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L8371) · [Before (L8405)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L8405)

```diff
-       } = (0, WV.D)();
+       } = (0, Ra.C)();
```

#### 416. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L8437` → after: `L8403`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R8403) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L8403)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L8403) · [Before (L8437)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L8437)

```diff
-         } = (0, WV.D)(),
+         } = (0, Ra.C)(),
```

#### 417. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L8440-L8441` → after: `L8406-L8407`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R8406) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L8406-L8407)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L8406-L8407) · [Before (L8440-L8441)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L8440-L8441)

```diff
-       const oh = null !== (bh = Oh.pages.find((hh => hh.id === Oh.selected))) && void 0 !== bh ? bh : null;
-       return (0, HV.jsx)(CV.c, {
+       const UK = null !== (wK = XK.pages.find((KK => KK.id === XK.selected))) && void 0 !== wK ? wK : null;
+       return (0, Pa.jsx)(ha.b, {
```

#### 418. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L8455` → after: `L8421`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R8421) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L8421)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L8421) · [Before (L8455)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L8455)

```diff
-             island: null !== (Bh = null === oh || void 0 === oh ? void 0 : oh.id) && void 0 !== Bh ? Bh : null
+             island: null !== (iK = null === UK || void 0 === UK ? void 0 : UK.id) && void 0 !== iK ? iK : null
```

#### 419. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L8484` → after: `L8450`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R8450) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L8450)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L8450) · [Before (L8484)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L8484)

```diff
-                 className: kV()("SkyblockReachLogTab", `Island-${hh.id}`, bh && "Selected", !hh.awake && "Asleep", hh.gold && "GoldPage", Bh && "HasNews"),
+                 className: Qa()("SkyblockReachLogTab", `Island-${KK.id}`, wK && "Selected", !KK.awake && "Asleep", KK.gold && "GoldPage", iK && "HasNews"),
```

#### 420. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L8501` → after: `L8467`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R8467) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L8467)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L8467) · [Before (L8501)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L8501)

```diff
-             className: kV()("SkyblockReachLogPage", null !== oh && `Island-${oh.id}`),
+             className: Qa()("SkyblockReachLogPage", null !== UK && `Island-${UK.id}`),
```

#### 421. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L8515` → after: `L8481`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R8481) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L8481)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L8481) · [Before (L8515)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L8515)

```diff
-             className: kV()("SkyblockReachLogFooter", null !== oh && `Island-${oh.id}`, !0 === (null === oh || void 0 === oh ? void 0 : oh.gold) && "GoldPage"),
+             className: Qa()("SkyblockReachLogFooter", null !== UK && `Island-${UK.id}`, !0 === (null === UK || void 0 === UK ? void 0 : UK.gold) && "GoldPage"),
```

#### 422. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L8532` → after: `L8498`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R8498) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L8498)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L8498) · [Before (L8532)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L8532)

```diff
-     var pO = Bh(8437);
+     var DX = iK(8683);
```
