# Changed — Bundle Modifications Report (Part 094 / 135)

- **Updated at**: `2026-12-30T12:28 JST`
- **Part**: `94 / 135` (**416** changed item(s) on this page)
- **Navigation**: [Index (`changes/changed.md`)](../changed.md) · [← Part 093](part-093.md) · [Part 095 →](part-095.md)

## `bloxd.io` · `bundles/bloxd.io/chunks/js/clientGamePlugins.js` (vzkonn.8dead62b → 49qi7v.a32b8f7a · continued)

- **File**: `bundles/bloxd.io/chunks/js/clientGamePlugins.js` (128 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-028a12188e43baefbd7cb1ca83463ba0d309df4e2aca472030bf9e5a2e5ff844)

#### 40. `bundles/bloxd.io/chunks/js/clientGamePlugins.js` (Changed code · before: `L746` → after: `L746`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-028a12188e43baefbd7cb1ca83463ba0d309df4e2aca472030bf9e5a2e5ff844R746) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-028a12188e43baefbd7cb1ca83463ba0d309df4e2aca472030bf9e5a2e5ff844) · [After (L746)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/clientGamePlugins.js#L746) · [Before (L746)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/clientGamePlugins.js#L746)

```diff
-         return this.started ? Oh.yaw += ((fh = th - Oh.yaw) - 2 * Math.PI * Math.round(fh / (2 * Math.PI))) * Math.min(8 * kh, 1) : Oh.yaw = th, this.started = !0, Oh.seated = "perched" === nh && this.perchLocked, Oh.clip = null === (bh = Vh.clips) || void 0 === bh ? void 0 : bh[ … [truncated]
+         return this.started ? XK.yaw += ((RK = tK - XK.yaw) - 2 * Math.PI * Math.round(RK / (2 * Math.PI))) * Math.min(8 * AK, 1) : XK.yaw = tK, this.started = !0, XK.seated = "perched" === WK && this.perchLocked, XK.clip = null === (wK = aK.clips) || void 0 === wK ? void 0 : wK[ … [truncated]
```

#### 41. `bundles/bloxd.io/chunks/js/clientGamePlugins.js` (Changed code · before: `L775` → after: `L775`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-028a12188e43baefbd7cb1ca83463ba0d309df4e2aca472030bf9e5a2e5ff844R775) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-028a12188e43baefbd7cb1ca83463ba0d309df4e2aca472030bf9e5a2e5ff844) · [After (L775)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/clientGamePlugins.js#L775) · [Before (L775)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/clientGamePlugins.js#L775)

```diff
-       let Bh = jh.d;
+       let iK = yK.f;
```

#### 42. `bundles/bloxd.io/chunks/js/clientGamePlugins.js` (Changed code · before: `L779-L780` → after: `L779-L780`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-028a12188e43baefbd7cb1ca83463ba0d309df4e2aca472030bf9e5a2e5ff844R779) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-028a12188e43baefbd7cb1ca83463ba0d309df4e2aca472030bf9e5a2e5ff844) · [After (L779-L780)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/clientGamePlugins.js#L779-L780) · [Before (L779-L780)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/clientGamePlugins.js#L779-L780)

```diff
-         const kh = (0, ch.c)(eh[xh], Vh);
-         void 0 !== kh && kh > Bh && !rh((0, ch.c)(Dh.c[xh], Vh), bh) && (Bh = kh)
+         const AK = (0, ZK.b)(zK[pK], aK);
+         void 0 !== AK && AK > iK && !GK((0, ZK.b)(xK.b[pK], aK), wK) && (iK = AK)
```

#### 43. `bundles/bloxd.io/chunks/js/clientGamePlugins.js` (Changed code · before: `L782` → after: `L782`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-028a12188e43baefbd7cb1ca83463ba0d309df4e2aca472030bf9e5a2e5ff844R782) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-028a12188e43baefbd7cb1ca83463ba0d309df4e2aca472030bf9e5a2e5ff844) · [After (L782)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/clientGamePlugins.js#L782) · [Before (L782)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/clientGamePlugins.js#L782)

```diff
-       return (Bh - jh.d) / 64
+       return (iK - yK.f) / 64
```

#### 44. `bundles/bloxd.io/chunks/js/clientGamePlugins.js` (Changed code · before: `L787` → after: `L787`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-028a12188e43baefbd7cb1ca83463ba0d309df4e2aca472030bf9e5a2e5ff844R787) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-028a12188e43baefbd7cb1ca83463ba0d309df4e2aca472030bf9e5a2e5ff844) · [After (L787)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/clientGamePlugins.js#L787) · [Before (L787)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/clientGamePlugins.js#L787)

```diff
-       const xh = null !== (Bh = null === hh || void 0 === hh ? void 0 : hh.attachments) && void 0 !== Bh ? Bh : [];
+       const pK = null !== (iK = null === KK || void 0 === KK ? void 0 : KK.attachments) && void 0 !== iK ? iK : [];
```

#### 45. `bundles/bloxd.io/chunks/js/clientGamePlugins.js` (Changed code · before: `L798` → after: `L798`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-028a12188e43baefbd7cb1ca83463ba0d309df4e2aca472030bf9e5a2e5ff844R798) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-028a12188e43baefbd7cb1ca83463ba0d309df4e2aca472030bf9e5a2e5ff844) · [After (L798)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/clientGamePlugins.js#L798) · [Before (L798)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/clientGamePlugins.js#L798)

```diff
-     var Ah = Bh(55222);
+     var kK = iK(55241);
```

#### 46. `bundles/bloxd.io/chunks/js/clientGamePlugins.js` (Changed code · before: `L807` → after: `L807`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-028a12188e43baefbd7cb1ca83463ba0d309df4e2aca472030bf9e5a2e5ff844R807) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-028a12188e43baefbd7cb1ca83463ba0d309df4e2aca472030bf9e5a2e5ff844) · [After (L807)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/clientGamePlugins.js#L807) · [Before (L807)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/clientGamePlugins.js#L807)

```diff
-         const Bh = (0, zh.h)(this.name);
+         const iK = (0, FK.g)(this.name);
```

#### 47. `bundles/bloxd.io/chunks/js/clientGamePlugins.js` (Changed code · before: `L819-L820` → after: `L819-L820`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-028a12188e43baefbd7cb1ca83463ba0d309df4e2aca472030bf9e5a2e5ff844R819) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-028a12188e43baefbd7cb1ca83463ba0d309df4e2aca472030bf9e5a2e5ff844) · [After (L819-L820)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/clientGamePlugins.js#L819-L820) · [Before (L819-L820)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/clientGamePlugins.js#L819-L820)

```diff
-         this.model.setPose(xh.pos, xh.yaw + Math.PI), this.model.setClip(null !== (bh = xh.clip) && void 0 !== bh ? bh : null);
-         const Vh = xh.seated && hh.onDrawnHead ? Bh : null;
+         this.model.setPose(pK.pos, pK.yaw + Math.PI), this.model.setClip(null !== (wK = pK.clip) && void 0 !== wK ? wK : null);
+         const aK = pK.seated && KK.onDrawnHead ? iK : null;
```

#### 48. `bundles/bloxd.io/chunks/js/clientGamePlugins.js` (Changed code · before: `L852` → after: `L852`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-028a12188e43baefbd7cb1ca83463ba0d309df4e2aca472030bf9e5a2e5ff844R852) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-028a12188e43baefbd7cb1ca83463ba0d309df4e2aca472030bf9e5a2e5ff844) · [After (L852)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/clientGamePlugins.js#L852) · [Before (L852)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/clientGamePlugins.js#L852)

```diff
-           Lx: this.wearer,
+           Lp: this.wearer,
```

#### 49. `bundles/bloxd.io/chunks/js/clientGamePlugins.js` (Changed code · before: `L869` → after: `L869`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-028a12188e43baefbd7cb1ca83463ba0d309df4e2aca472030bf9e5a2e5ff844R869) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-028a12188e43baefbd7cb1ca83463ba0d309df4e2aca472030bf9e5a2e5ff844) · [After (L869)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/clientGamePlugins.js#L869) · [Before (L869)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/clientGamePlugins.js#L869)

```diff
-         particles: (0, Ah.h)(hh.particles, bh),
+         particles: (0, kK.e)(KK.particles, wK),
```

#### 50. `bundles/bloxd.io/chunks/js/clientGamePlugins.js` (Changed code · before: `L887` → after: `L887`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-028a12188e43baefbd7cb1ca83463ba0d309df4e2aca472030bf9e5a2e5ff844R887) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-028a12188e43baefbd7cb1ca83463ba0d309df4e2aca472030bf9e5a2e5ff844) · [After (L887)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/clientGamePlugins.js#L887) · [Before (L887)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/clientGamePlugins.js#L887)

```diff
-             const bh = (0, Ah.e)(hh);
+             const wK = (0, kK.c)(KK);
```

#### 51. `bundles/bloxd.io/chunks/js/clientGamePlugins.js` (Changed code · before: `L911` → after: `L911`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-028a12188e43baefbd7cb1ca83463ba0d309df4e2aca472030bf9e5a2e5ff844R911) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-028a12188e43baefbd7cb1ca83463ba0d309df4e2aca472030bf9e5a2e5ff844) · [After (L911)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/clientGamePlugins.js#L911) · [Before (L911)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/clientGamePlugins.js#L911)

```diff
-         const bh = (0, zh.g)(this.name),
+         const wK = (0, FK.e)(this.name),
```

#### 52. `bundles/bloxd.io/chunks/js/clientGamePlugins.js` (Changed code · before: `L926` → after: `L926`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-028a12188e43baefbd7cb1ca83463ba0d309df4e2aca472030bf9e5a2e5ff844R926) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-028a12188e43baefbd7cb1ca83463ba0d309df4e2aca472030bf9e5a2e5ff844) · [After (L926)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/clientGamePlugins.js#L926) · [Before (L926)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/clientGamePlugins.js#L926)

```diff
-       Rb = 1 / sh.l.playerEyeToHeightRatio;
+       Qw = 1 / eK.k.playerEyeToHeightRatio;
```

#### 53. `bundles/bloxd.io/chunks/js/clientGamePlugins.js` (Changed code · before: `L939` → after: `L939`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-028a12188e43baefbd7cb1ca83463ba0d309df4e2aca472030bf9e5a2e5ff844R939) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-028a12188e43baefbd7cb1ca83463ba0d309df4e2aca472030bf9e5a2e5ff844) · [After (L939)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/clientGamePlugins.js#L939) · [Before (L939)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/clientGamePlugins.js#L939)

```diff
-         kh = (0, qh.f)();
+         AK = (0, oK.g)();
```

#### 54. `bundles/bloxd.io/chunks/js/clientGamePlugins.js` (Changed code · before: `L987` → after: `L987`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-028a12188e43baefbd7cb1ca83463ba0d309df4e2aca472030bf9e5a2e5ff844R987) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-028a12188e43baefbd7cb1ca83463ba0d309df4e2aca472030bf9e5a2e5ff844) · [After (L987)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/clientGamePlugins.js#L987) · [Before (L987)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/clientGamePlugins.js#L987)

```diff
-             (0, qh.c)(kh);
+             (0, oK.e)(AK);
```

#### 55. `bundles/bloxd.io/chunks/js/clientGamePlugins.js` (Changed code · before: `L991-L992` → after: `L991-L992`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-028a12188e43baefbd7cb1ca83463ba0d309df4e2aca472030bf9e5a2e5ff844R991) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-028a12188e43baefbd7cb1ca83463ba0d309df4e2aca472030bf9e5a2e5ff844) · [After (L991-L992)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/clientGamePlugins.js#L991-L992) · [Before (L991-L992)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/clientGamePlugins.js#L991-L992)

```diff
-               const Zh = (0, zh.e)(vh, "pet"),
-                 Rh = (0, zh.e)(vh, "aura"),
+               const rK = (0, FK.c)(VK, "pet"),
+                 QK = (0, FK.c)(VK, "aura"),
```

#### 56. `bundles/bloxd.io/chunks/js/clientGamePlugins.js` (Changed code · before: `L994` → after: `L994`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-028a12188e43baefbd7cb1ca83463ba0d309df4e2aca472030bf9e5a2e5ff844R994) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-028a12188e43baefbd7cb1ca83463ba0d309df4e2aca472030bf9e5a2e5ff844) · [After (L994)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/clientGamePlugins.js#L994) · [Before (L994)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/clientGamePlugins.js#L994)

```diff
-               if (nh <= xb && hh.isAlive(Oh) && (hh.isLocalPlayer(Oh) || hh.isEntityDrawn(Oh)) && (0, qh.n)(kh, vh, null !== Rh, null !== Zh), null === Zh && null === Rh) continue;
+               if (WK <= pw && KK.isAlive(XK) && (KK.isLocalPlayer(XK) || KK.isEntityDrawn(XK)) && (0, oK.m)(AK, VK, null !== QK, null !== rK), null === rK && null === QK) continue;
```

#### 57. `bundles/bloxd.io/chunks/js/clientGamePlugins.js` (Changed code · before: `L1001-L1002` → after: `L1001-L1002`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-028a12188e43baefbd7cb1ca83463ba0d309df4e2aca472030bf9e5a2e5ff844R1001) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-028a12188e43baefbd7cb1ca83463ba0d309df4e2aca472030bf9e5a2e5ff844) · [After (L1001-L1002)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/clientGamePlugins.js#L1001-L1002) · [Before (L1001-L1002)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/clientGamePlugins.js#L1001-L1002)

```diff
-                 petDist: null === Zh ? 1 / 0 : nh - (null !== oh && void 0 !== oh && oh.pet ? Vb : 0),
-                 auraDist: null === Rh ? 1 / 0 : nh - (null !== oh && void 0 !== oh && oh.aura ? Vb : 0)
+                 petDist: null === rK ? 1 / 0 : WK - (null !== UK && void 0 !== UK && UK.pet ? aw : 0),
+                 auraDist: null === QK ? 1 / 0 : WK - (null !== UK && void 0 !== UK && UK.aura ? aw : 0)
```

#### 58. `bundles/bloxd.io/chunks/js/clientGamePlugins.js` (Changed code · before: `L1010` → after: `L1010`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-028a12188e43baefbd7cb1ca83463ba0d309df4e2aca472030bf9e5a2e5ff844R1010) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-028a12188e43baefbd7cb1ca83463ba0d309df4e2aca472030bf9e5a2e5ff844) · [After (L1010)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/clientGamePlugins.js#L1010) · [Before (L1010)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/clientGamePlugins.js#L1010)

```diff
-                 return null !== hh.pet && vh.has(hh.id) && void 0 !== (null === (bh = (0, zh.h)(hh.pet)) || void 0 === bh ? void 0 : bh.trail)
+                 return null !== KK.pet && VK.has(KK.id) && void 0 !== (null === (wK = (0, FK.g)(KK.pet)) || void 0 === wK ? void 0 : wK.trail)
```

#### 59. `bundles/bloxd.io/chunks/js/clientGamePlugins.js` (Changed code · before: `L1021` → after: `L1021`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-028a12188e43baefbd7cb1ca83463ba0d309df4e2aca472030bf9e5a2e5ff844R1021) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-028a12188e43baefbd7cb1ca83463ba0d309df4e2aca472030bf9e5a2e5ff844) · [After (L1021)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/clientGamePlugins.js#L1021) · [Before (L1021)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/clientGamePlugins.js#L1021)

```diff
-               const Bh = null !== (Th = bh.get(Vh)) && void 0 !== Th ? Th : {
+               const iK = null !== (sK = wK.get(aK)) && void 0 !== sK ? sK : {
```

#### 60. `bundles/bloxd.io/chunks/js/clientGamePlugins.js` (Changed code · before: `L1027-L1028` → after: `L1027-L1028`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-028a12188e43baefbd7cb1ca83463ba0d309df4e2aca472030bf9e5a2e5ff844R1027) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-028a12188e43baefbd7cb1ca83463ba0d309df4e2aca472030bf9e5a2e5ff844) · [After (L1027-L1028)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/clientGamePlugins.js#L1027-L1028) · [Before (L1027-L1028)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/clientGamePlugins.js#L1027-L1028)

```diff
-                 xh = vh.has(Vh) ? kh : null,
-                 Zh = nh.has(Vh) ? Oh : null;
+                 pK = VK.has(aK) ? AK : null,
+                 rK = WK.has(aK) ? XK : null;
```

#### 61. `bundles/bloxd.io/chunks/js/clientGamePlugins.js` (Changed code · before: `L1036` → after: `L1036`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-028a12188e43baefbd7cb1ca83463ba0d309df4e2aca472030bf9e5a2e5ff844R1036) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-028a12188e43baefbd7cb1ca83463ba0d309df4e2aca472030bf9e5a2e5ff844) · [After (L1036)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/clientGamePlugins.js#L1036) · [Before (L1036)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/clientGamePlugins.js#L1036)

```diff
-           Oh && (Oh = !1, (0, qh.j)(kh, vh))
+           XK && (XK = !1, (0, oK.i)(AK, VK))
```

#### 62. `bundles/bloxd.io/chunks/js/clientGamePlugins.js` (Changed code · before: `L1044-L1047` → after: `L1044-L1054`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-028a12188e43baefbd7cb1ca83463ba0d309df4e2aca472030bf9e5a2e5ff844R1044) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-028a12188e43baefbd7cb1ca83463ba0d309df4e2aca472030bf9e5a2e5ff844) · [After (L1044-L1054)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/clientGamePlugins.js#L1044-L1054) · [Before (L1044-L1047)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/clientGamePlugins.js#L1044-L1047)

```diff
-     var Wb = Bh(13471),
-       Tb = Bh(10287),
-       Hb = Bh(65987),
-       tb = Bh(10384),
+     var vw = iK(13736),
+       sw = iK(10591),
+       jw = iK(66017),
+       tw = iK(10703),
+       Rw = iK(1774),
+       Pw = iK(2727),
+       uw = iK(26),
+       Yw = iK(2765),
+       qw = iK(1904),
+       gw = iK(42822),
+       Iw = iK(2722),
```

#### 63. `bundles/bloxd.io/chunks/js/clientGamePlugins.js` (Changed code · before: `L1049-L1057` → after: `L1056-L1057`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-028a12188e43baefbd7cb1ca83463ba0d309df4e2aca472030bf9e5a2e5ff844R1056) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-028a12188e43baefbd7cb1ca83463ba0d309df4e2aca472030bf9e5a2e5ff844) · [After (L1056-L1057)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/clientGamePlugins.js#L1056-L1057) · [Before (L1049-L1057)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/clientGamePlugins.js#L1049-L1057)

```diff
-       Xb = Bh(2613),
-       Kb = Bh(19),
-       mb = Bh(2678),
-       wb = Bh(1851),
-       lb = Bh(42832),
-       Cb = Bh(2610),
-       ib = Bh(1710),
-       Yb = Bh(23),
-       Qb = Bh(34);
+       Hw = iK(29),
+       hw = iK(36);
```

#### 64. `bundles/bloxd.io/chunks/js/clientGamePlugins.js` (Changed code · before: `L1071` → after: `L1071`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-028a12188e43baefbd7cb1ca83463ba0d309df4e2aca472030bf9e5a2e5ff844R1071) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-028a12188e43baefbd7cb1ca83463ba0d309df4e2aca472030bf9e5a2e5ff844) · [After (L1071)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/clientGamePlugins.js#L1071) · [Before (L1071)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/clientGamePlugins.js#L1071)

```diff
-       return Nb || !0 !== Qb.e.getItem(db) || (Nb = !0), Nb
+       return dw || !0 !== hw.f.getItem(Cw) || (dw = !0), dw
```

#### 65. `bundles/bloxd.io/chunks/js/clientGamePlugins.js` (Changed code · before: `L1075` → after: `L1075`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-028a12188e43baefbd7cb1ca83463ba0d309df4e2aca472030bf9e5a2e5ff844R1075) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-028a12188e43baefbd7cb1ca83463ba0d309df4e2aca472030bf9e5a2e5ff844) · [After (L1075)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/clientGamePlugins.js#L1075) · [Before (L1075)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/clientGamePlugins.js#L1075)

```diff
-       Nb = !0, Qb.e.setItem(db, !0)
+       dw = !0, hw.f.setItem(Cw, !0)
```

#### 66. `bundles/bloxd.io/chunks/js/clientGamePlugins.js` (Changed code · before: `L1079` → after: `L1079`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-028a12188e43baefbd7cb1ca83463ba0d309df4e2aca472030bf9e5a2e5ff844R1079) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-028a12188e43baefbd7cb1ca83463ba0d309df4e2aca472030bf9e5a2e5ff844) · [After (L1079)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/clientGamePlugins.js#L1079) · [Before (L1079)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/clientGamePlugins.js#L1079)

```diff
-       qb() || ("separate" !== hh ? (gb ??= Number(Qb.e.getItem(pb)) || 0, gb < Lb && (gb++, Qb.e.setItem(pb, gb)), gb < Lb || Fb || !1 === mb.c.values.canCrouch || Db() || (Fb = !0, (0, ib.p)(fb.y, {
+       Fw() || ("separate" !== KK ? (fw ??= Number(hw.f.getItem(bw)) || 0, fw < Nw && (fw++, hw.f.setItem(bw, fw)), fw < Nw || ew || !1 === Yw.e.values.canCrouch || yw() || (ew = !0, (0, Lw.p)(Rw.x, {
```

#### 67. `bundles/bloxd.io/chunks/js/clientGamePlugins.js` (Changed code · before: `L1084` → after: `L1084`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-028a12188e43baefbd7cb1ca83463ba0d309df4e2aca472030bf9e5a2e5ff844R1084) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-028a12188e43baefbd7cb1ca83463ba0d309df4e2aca472030bf9e5a2e5ff844) · [After (L1084)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/clientGamePlugins.js#L1084) · [Before (L1084)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/clientGamePlugins.js#L1084)

```diff
-               if (Kb.d.get("isTouchScreen")) return Yb.i.OW("showBottomMessage", {
+               if (uw.e.get("isTouchScreen")) return Hw.m.OU("showBottomMessage", {
```

#### 68. `bundles/bloxd.io/chunks/js/clientGamePlugins.js` (Changed code · before: `L1091` → after: `L1091`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-028a12188e43baefbd7cb1ca83463ba0d309df4e2aca472030bf9e5a2e5ff844R1091) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-028a12188e43baefbd7cb1ca83463ba0d309df4e2aca472030bf9e5a2e5ff844) · [After (L1091)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/clientGamePlugins.js#L1091) · [Before (L1091)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/clientGamePlugins.js#L1091)

```diff
-               }), (0, lb.e)(Ib), !0;
+               }), (0, gw.b)(Dw), !0;
```

#### 69. `bundles/bloxd.io/chunks/js/clientGamePlugins.js` (Changed code · before: `L1094-L1096` → after: `L1094-L1096`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-028a12188e43baefbd7cb1ca83463ba0d309df4e2aca472030bf9e5a2e5ff844R1094) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-028a12188e43baefbd7cb1ca83463ba0d309df4e2aca472030bf9e5a2e5ff844) · [After (L1094-L1096)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/clientGamePlugins.js#L1094-L1096) · [Before (L1094-L1096)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/clientGamePlugins.js#L1094-L1096)

```diff
-                 if ((0, wb.i)()) return "";
-                 const bh = null === (hh = Cb.A.crouch) || void 0 === hh ? void 0 : hh.find((hh => !(0, Xb.e)(hh) && "ControlLeft" !== hh && "ControlRight" !== hh));
-                 return (0, Cb.n)(null !== bh && void 0 !== bh ? bh : (0, Cb.r)("crouch"))
+                 if ((0, qw.p)()) return "";
+                 const wK = null === (KK = Iw.A.crouch) || void 0 === KK ? void 0 : KK.find((KK => !(0, Pw.h)(KK) && "ControlLeft" !== KK && "ControlRight" !== KK));
+                 return (0, Iw.n)(null !== wK && void 0 !== wK ? wK : (0, Iw.r)("crouch"))
```

#### 70. `bundles/bloxd.io/chunks/js/clientGamePlugins.js` (Changed code · before: `L1098` → after: `L1098`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-028a12188e43baefbd7cb1ca83463ba0d309df4e2aca472030bf9e5a2e5ff844R1098) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-028a12188e43baefbd7cb1ca83463ba0d309df4e2aca472030bf9e5a2e5ff844) · [After (L1098)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/clientGamePlugins.js#L1098) · [Before (L1098)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/clientGamePlugins.js#L1098)

```diff
-               return Yb.i.OW("showBottomMessage", {
+               return Hw.m.OU("showBottomMessage", {
```

#### 71. `bundles/bloxd.io/chunks/js/clientGamePlugins.js` (Changed code · before: `L1111-L1112` → after: `L1111-L1112`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-028a12188e43baefbd7cb1ca83463ba0d309df4e2aca472030bf9e5a2e5ff844R1111) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-028a12188e43baefbd7cb1ca83463ba0d309df4e2aca472030bf9e5a2e5ff844) · [After (L1111-L1112)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/clientGamePlugins.js#L1111-L1112) · [Before (L1111-L1112)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/clientGamePlugins.js#L1111-L1112)

```diff
-             const hh = (0, Yb.m)("showBottomMessage", (() => {
-                 clearTimeout(bh), hh(), (0, lb.e)(0)
+             const KK = (0, Hw.o)("showBottomMessage", (() => {
+                 clearTimeout(wK), KK(), (0, gw.b)(0)
```

#### 72. `bundles/bloxd.io/chunks/js/clientGamePlugins.js` (Changed code · before: `L1116` → after: `L1116`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-028a12188e43baefbd7cb1ca83463ba0d309df4e2aca472030bf9e5a2e5ff844R1116) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-028a12188e43baefbd7cb1ca83463ba0d309df4e2aca472030bf9e5a2e5ff844) · [After (L1116)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/clientGamePlugins.js#L1116) · [Before (L1116)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/clientGamePlugins.js#L1116)

```diff
-           const hh = (0, Yb.m)("showBottomMessage", (() => {
+           const KK = (0, Hw.o)("showBottomMessage", (() => {
```

#### 73. `bundles/bloxd.io/chunks/js/clientGamePlugins.js` (Changed code · before: `L1127` → after: `L1127`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-028a12188e43baefbd7cb1ca83463ba0d309df4e2aca472030bf9e5a2e5ff844R1127) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-028a12188e43baefbd7cb1ca83463ba0d309df4e2aca472030bf9e5a2e5ff844) · [After (L1127)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/clientGamePlugins.js#L1127) · [Before (L1127)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/clientGamePlugins.js#L1127)

```diff
-       return Kb.d.get("isUiHiddenByCamera") || Kb.d.get("isUiHiddenByPostMatch")
+       return uw.e.get("isUiHiddenByCamera") || uw.e.get("isUiHiddenByPostMatch")
```

#### 74. `bundles/bloxd.io/chunks/js/clientGamePlugins.js` (Changed code · before: `L1137-L1141` → after: `L1137-L1141`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-028a12188e43baefbd7cb1ca83463ba0d309df4e2aca472030bf9e5a2e5ff844R1137) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-028a12188e43baefbd7cb1ca83463ba0d309df4e2aca472030bf9e5a2e5ff844) · [After (L1137-L1141)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/clientGamePlugins.js#L1137-L1141) · [Before (L1137-L1141)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/clientGamePlugins.js#L1137-L1141)

```diff
-           if (Bh !== hh || !(vh in Tb.l)) return;
-           const Zh = (0, Tb.o)(vh);
-           if (void 0 === (0, Hb.u)(Zh) || 0 !== (0, Hb.l)(Zh)) return;
-           const Rh = (0, Hb.g)(Zh),
-             nh = (0, Hb.k)(Zh);
+           if (iK !== KK || !(VK in sw.k)) return;
+           const rK = (0, sw.n)(VK);
+           if (void 0 === (0, jw.v)(rK) || 0 !== (0, jw.k)(rK)) return;
+           const QK = (0, jw.e)(rK),
+             WK = (0, jw.h)(rK);
```

#### 75. `bundles/bloxd.io/chunks/js/clientGamePlugins.js` (Changed code · before: `L1143` → after: `L1143`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-028a12188e43baefbd7cb1ca83463ba0d309df4e2aca472030bf9e5a2e5ff844R1143) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-028a12188e43baefbd7cb1ca83463ba0d309df4e2aca472030bf9e5a2e5ff844) · [After (L1143)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/clientGamePlugins.js#L1143) · [Before (L1143)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/clientGamePlugins.js#L1143)

```diff
-           tb.g.some(((hh, Bh) => {
+           tw.i.some(((KK, iK) => {
```

#### 76. `bundles/bloxd.io/chunks/js/clientGamePlugins.js` (Changed code · before: `L1146` → after: `L1146`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-028a12188e43baefbd7cb1ca83463ba0d309df4e2aca472030bf9e5a2e5ff844R1146) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-028a12188e43baefbd7cb1ca83463ba0d309df4e2aca472030bf9e5a2e5ff844) · [After (L1146)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/clientGamePlugins.js#L1146) · [Before (L1146)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/clientGamePlugins.js#L1146)

```diff
-             return 0 !== (Rh & nh & 1 << Bh) && (0, Hb.y)(Zh, Wh) && 0 !== ((0, Hb.g)(Wh) & 1 << (0, tb.o)(Bh))
+             return 0 !== (QK & WK & 1 << iK) && (0, jw.A)(rK, vK) && 0 !== ((0, jw.e)(vK) & 1 << (0, tw.o)(iK))
```

#### 77. `bundles/bloxd.io/chunks/js/clientGamePlugins.js` (Changed code · before: `L1153` → after: `L1153`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-028a12188e43baefbd7cb1ca83463ba0d309df4e2aca472030bf9e5a2e5ff844R1153) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-028a12188e43baefbd7cb1ca83463ba0d309df4e2aca472030bf9e5a2e5ff844) · [After (L1153)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/clientGamePlugins.js#L1153) · [Before (L1153)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/clientGamePlugins.js#L1153)

```diff
-     var yb = Bh(2218);
+     var Tw = iK(2305);
```

#### 78. `bundles/bloxd.io/chunks/js/clientGamePlugins.js` (Changed code · before: `L1179` → after: `L1179`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-028a12188e43baefbd7cb1ca83463ba0d309df4e2aca472030bf9e5a2e5ff844R1179) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-028a12188e43baefbd7cb1ca83463ba0d309df4e2aca472030bf9e5a2e5ff844) · [After (L1179)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/clientGamePlugins.js#L1179) · [Before (L1179)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/clientGamePlugins.js#L1179)

```diff
-         blendMode: kh.b.OneOne
+         blendMode: AK.d.OneOne
```

#### 79. `bundles/bloxd.io/chunks/js/clientGamePlugins.js` (Changed code · before: `L1202` → after: `L1202`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-028a12188e43baefbd7cb1ca83463ba0d309df4e2aca472030bf9e5a2e5ff844R1202) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-028a12188e43baefbd7cb1ca83463ba0d309df4e2aca472030bf9e5a2e5ff844) · [After (L1202)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/clientGamePlugins.js#L1202) · [Before (L1202)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/clientGamePlugins.js#L1202)

```diff
-         blendMode: kh.b.OneOne
+         blendMode: AK.d.OneOne
```

#### 80. `bundles/bloxd.io/chunks/js/clientGamePlugins.js` (Changed code · before: `L1244` → after: `L1244`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-028a12188e43baefbd7cb1ca83463ba0d309df4e2aca472030bf9e5a2e5ff844R1244) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-028a12188e43baefbd7cb1ca83463ba0d309df4e2aca472030bf9e5a2e5ff844) · [After (L1244)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/clientGamePlugins.js#L1244) · [Before (L1244)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/clientGamePlugins.js#L1244)

```diff
-           Oh.seen = !0, Zh[0] = vh[0], Zh[1] = vh[1], Zh[2] = vh[2], Rh && (Oh.lastMovingAt = bh), null !== Oh.particles && (!nh || bh - Oh.lastMovingAt > 500) && (Oh.particles.stop(), Oh.particles = null, xh--), Rh && nh && null === Oh.particles && xh < 32 && (Oh.particles = hh. … [truncated]
+           XK.seen = !0, rK[0] = VK[0], rK[1] = VK[1], rK[2] = VK[2], QK && (XK.lastMovingAt = wK), null !== XK.particles && (!WK || wK - XK.lastMovingAt > 500) && (XK.particles.stop(), XK.particles = null, pK--), QK && WK && null === XK.particles && pK < 32 && (XK.particles = KK. … [truncated]
```

#### 81. `bundles/bloxd.io/chunks/js/clientGamePlugins.js` (Changed code · before: `L1267` → after: `L1267`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-028a12188e43baefbd7cb1ca83463ba0d309df4e2aca472030bf9e5a2e5ff844R1267) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-028a12188e43baefbd7cb1ca83463ba0d309df4e2aca472030bf9e5a2e5ff844) · [After (L1267)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/clientGamePlugins.js#L1267) · [Before (L1267)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/clientGamePlugins.js#L1267)

```diff
-           if (Bh === eb) bh.QW(hh, xh);
+           if (iK === Sw) wK.BU(KK, pK);
```

#### 82. `bundles/bloxd.io/chunks/js/clientGamePlugins.js` (Changed code · before: `L1270-L1271` → after: `L1270-L1271`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-028a12188e43baefbd7cb1ca83463ba0d309df4e2aca472030bf9e5a2e5ff844R1270) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-028a12188e43baefbd7cb1ca83463ba0d309df4e2aca472030bf9e5a2e5ff844) · [After (L1270-L1271)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/clientGamePlugins.js#L1270-L1271) · [Before (L1270-L1271)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/clientGamePlugins.js#L1270-L1271)

```diff
-               bh = `${hh.id}|${hh.value}`;
-             bB.has(bh) || (bB.add(bh), (0, yb.h)({
+               wK = `${KK.id}|${KK.value}`;
+             ii.has(wK) || (ii.add(wK), (0, Tw.d)({
```

#### 83. `bundles/bloxd.io/chunks/js/clientGamePlugins.js` (Changed code · before: `L1277-L1278` → after: `L1277-L1278`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-028a12188e43baefbd7cb1ca83463ba0d309df4e2aca472030bf9e5a2e5ff844R1277) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-028a12188e43baefbd7cb1ca83463ba0d309df4e2aca472030bf9e5a2e5ff844) · [After (L1277-L1278)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/clientGamePlugins.js#L1277-L1278) · [Before (L1277-L1278)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/clientGamePlugins.js#L1277-L1278)

```diff
-         pW() {
-           bh.pW(hh)
+         wv() {
+           wK.wv(KK)
```

#### 84. `bundles/bloxd.io/chunks/js/clientGamePlugins.js` (Changed code · before: `L1285-L1286` → after: `L1285-L1286`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-028a12188e43baefbd7cb1ca83463ba0d309df4e2aca472030bf9e5a2e5ff844R1285) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-028a12188e43baefbd7cb1ca83463ba0d309df4e2aca472030bf9e5a2e5ff844) · [After (L1285-L1286)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/clientGamePlugins.js#L1285-L1286) · [Before (L1285-L1286)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/clientGamePlugins.js#L1285-L1286)

```diff
-     var xB = Bh(65989),
-       VB = Bh(43039);
+     var Ai = iK(66020),
+       Xi = iK(43034);
```

#### 85. `bundles/bloxd.io/chunks/js/clientGamePlugins.js` (Changed code · before: `L1288-L1289` → after: `L1288-L1289`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-028a12188e43baefbd7cb1ca83463ba0d309df4e2aca472030bf9e5a2e5ff844R1288) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-028a12188e43baefbd7cb1ca83463ba0d309df4e2aca472030bf9e5a2e5ff844) · [After (L1288-L1289)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/clientGamePlugins.js#L1288-L1289) · [Before (L1288-L1289)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/clientGamePlugins.js#L1288-L1289)

```diff
-     var OB = Bh(65999),
-       vB = Bh(66008);
+     var ri = iK(66027),
+       Qi = iK(66034);
```

#### 86. `bundles/bloxd.io/chunks/js/clientGamePlugins.js` (Changed code · before: `L1301-L1302` → after: `L1301-L1302`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-028a12188e43baefbd7cb1ca83463ba0d309df4e2aca472030bf9e5a2e5ff844R1301) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-028a12188e43baefbd7cb1ca83463ba0d309df4e2aca472030bf9e5a2e5ff844) · [After (L1301-L1302)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/clientGamePlugins.js#L1301-L1302) · [Before (L1301-L1302)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/clientGamePlugins.js#L1301-L1302)

```diff
-       WB = (OB.l + RB) / OB.l,
-       TB = (0, OB.e)().map((hh => {
+       ji = (ri.o + Ui) / ri.o,
+       ti = (0, ri.d)().map((KK => {
```

#### 87. `bundles/bloxd.io/chunks/js/clientGamePlugins.js` (Changed code · before: `L1325` → after: `L1325`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-028a12188e43baefbd7cb1ca83463ba0d309df4e2aca472030bf9e5a2e5ff844R1325) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-028a12188e43baefbd7cb1ca83463ba0d309df4e2aca472030bf9e5a2e5ff844) · [After (L1325)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/clientGamePlugins.js#L1325) · [Before (L1325)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/clientGamePlugins.js#L1325)

```diff
-         }) : xh && (Bh[bh] = (0, vB.p)(hh, TB, HB[bh], xh))
+         }) : pK && (iK[wK] = (0, Qi.m)(KK, ti, Ri[wK], pK))
```

#### 88. `bundles/bloxd.io/chunks/js/clientGamePlugins.js` (Changed code · before: `L1339` → after: `L1339`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-028a12188e43baefbd7cb1ca83463ba0d309df4e2aca472030bf9e5a2e5ff844R1339) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-028a12188e43baefbd7cb1ca83463ba0d309df4e2aca472030bf9e5a2e5ff844) · [After (L1339)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/clientGamePlugins.js#L1339) · [Before (L1339)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/clientGamePlugins.js#L1339)

```diff
-               } = (0, xh.Ab)(kh, Oh), vh = [Vh[0] + 1, Vh[1] + 1, Vh[2] + 1], Zh = [(Bh[0] + vh[0]) / 2, (Bh[1] + vh[1]) / 2, (Bh[2] + vh[2]) / 2], Rh = [vh[0] - Bh[0] + 2 * RB, vh[1] - Bh[1] + 2 * RB, vh[2] - Bh[2] + 2 * RB];
+               } = (0, pK.Db)(AK, XK), VK = [aK[0] + 1, aK[1] + 1, aK[2] + 1], rK = [(iK[0] + VK[0]) / 2, (iK[1] + VK[1]) / 2, (iK[2] + VK[2]) / 2], QK = [VK[0] - iK[0] + 2 * Ui, VK[1] - iK[1] + 2 * Ui, VK[2] - iK[2] + 2 * Ui];
```

#### 89. `bundles/bloxd.io/chunks/js/clientGamePlugins.js` (Changed code · before: `L1342` → after: `L1342`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-028a12188e43baefbd7cb1ca83463ba0d309df4e2aca472030bf9e5a2e5ff844R1342) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-028a12188e43baefbd7cb1ca83463ba0d309df4e2aca472030bf9e5a2e5ff844) · [After (L1342)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/clientGamePlugins.js#L1342) · [Before (L1342)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/clientGamePlugins.js#L1342)

```diff
-               ], oB), (0, vB.l)(hh, (0, vB.t)(Bh, vh, ZB), nB)]
+               ], si), (0, Qi.l)(KK, (0, Qi.p)(iK, VK, Wi), vi)]
```

#### 90. `bundles/bloxd.io/chunks/js/clientGamePlugins.js` (Changed code · before: `L1344` → after: `L1344`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-028a12188e43baefbd7cb1ca83463ba0d309df4e2aca472030bf9e5a2e5ff844R1344) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-028a12188e43baefbd7cb1ca83463ba0d309df4e2aca472030bf9e5a2e5ff844) · [After (L1344)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/clientGamePlugins.js#L1344) · [Before (L1344)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/clientGamePlugins.js#L1344)

```diff
-             Vh(0, kh), Vh(1, (0, VB.i)(kh, Oh) ? null : Oh)
+             aK(0, AK), aK(1, (0, Xi.h)(AK, XK) ? null : XK)
```

#### 91. `bundles/bloxd.io/chunks/js/clientGamePlugins.js` (Changed code · before: `L1358-L1359` → after: `L1358-L1359`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-028a12188e43baefbd7cb1ca83463ba0d309df4e2aca472030bf9e5a2e5ff844R1358) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-028a12188e43baefbd7cb1ca83463ba0d309df4e2aca472030bf9e5a2e5ff844) · [After (L1358-L1359)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/clientGamePlugins.js#L1358-L1359) · [Before (L1358-L1359)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/clientGamePlugins.js#L1358-L1359)

```diff
-         lavaParticles: (0, xB.c)(xh.localPlayerId),
-         localBlockBroken: (0, Wb.c)(),
+         lavaParticles: (0, Ai.e)(pK.localPlayerId),
+         localBlockBroken: (0, vw.b)(),
```

#### 92. `bundles/bloxd.io/chunks/js/clientGamePlugins.js` (Changed code · before: `L1366` → after: `L1366`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-028a12188e43baefbd7cb1ca83463ba0d309df4e2aca472030bf9e5a2e5ff844R1366) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-028a12188e43baefbd7cb1ca83463ba0d309df4e2aca472030bf9e5a2e5ff844) · [After (L1366)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/clientGamePlugins.js#L1366) · [Before (L1366)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/clientGamePlugins.js#L1366)

```diff
-       for (const Vh of [hh, ...null !== bh && void 0 !== bh ? bh : []]) try {
+       for (const aK of [KK, ...null !== wK && void 0 !== wK ? wK : []]) try {
```

#### 93. `bundles/bloxd.io/chunks/js/clientGamePlugins.js` (Changed code · before: `L1374` → after: `L1374`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-028a12188e43baefbd7cb1ca83463ba0d309df4e2aca472030bf9e5a2e5ff844R1374) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-028a12188e43baefbd7cb1ca83463ba0d309df4e2aca472030bf9e5a2e5ff844) · [After (L1374)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/clientGamePlugins.js#L1374) · [Before (L1374)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/clientGamePlugins.js#L1374)

```diff
-   66008: (hh, bh, Bh) => {
+   66034: (KK, wK, iK) => {
```

#### 94. `bundles/bloxd.io/chunks/js/clientGamePlugins.js` (Changed code · before: `L1377-L1379` → after: `L1377-L1379`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-028a12188e43baefbd7cb1ca83463ba0d309df4e2aca472030bf9e5a2e5ff844R1377) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-028a12188e43baefbd7cb1ca83463ba0d309df4e2aca472030bf9e5a2e5ff844) · [After (L1377-L1379)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/clientGamePlugins.js#L1377-L1379) · [Before (L1377-L1379)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/clientGamePlugins.js#L1377-L1379)

```diff
-       d: () => Oh,
-       f: () => vh,
-       i: () => Rh,
+       c: () => XK,
+       g: () => VK,
+       h: () => QK,
```

#### 95. `bundles/bloxd.io/chunks/js/clientGamePlugins.js` (Changed code · before: `L1381-L1382` → after: `L1381-L1382`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-028a12188e43baefbd7cb1ca83463ba0d309df4e2aca472030bf9e5a2e5ff844R1381) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-028a12188e43baefbd7cb1ca83463ba0d309df4e2aca472030bf9e5a2e5ff844) · [After (L1381-L1382)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/clientGamePlugins.js#L1381-L1382) · [Before (L1381-L1382)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/clientGamePlugins.js#L1381-L1382)

```diff
-       p: () => Wh,
-       t: () => nh
+       m: () => vK,
+       p: () => WK
```

#### 96. `bundles/bloxd.io/chunks/js/clientGamePlugins.js` (Changed code · before: `L1473` → after: `L1473`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-028a12188e43baefbd7cb1ca83463ba0d309df4e2aca472030bf9e5a2e5ff844R1473) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-028a12188e43baefbd7cb1ca83463ba0d309df4e2aca472030bf9e5a2e5ff844) · [After (L1473)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/clientGamePlugins.js#L1473) · [Before (L1473)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/clientGamePlugins.js#L1473)

```diff
-   13471: (hh, bh, Bh) => {
+   13736: (KK, wK, iK) => {
```

#### 97. `bundles/bloxd.io/chunks/js/clientGamePlugins.js` (Changed code · before: `L1475-L1476` → after: `L1475-L1476`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-028a12188e43baefbd7cb1ca83463ba0d309df4e2aca472030bf9e5a2e5ff844R1475) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-028a12188e43baefbd7cb1ca83463ba0d309df4e2aca472030bf9e5a2e5ff844) · [After (L1475-L1476)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/clientGamePlugins.js#L1475-L1476) · [Before (L1475-L1476)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/clientGamePlugins.js#L1475-L1476)

```diff
-       c: () => kh,
-       d: () => Vh
+       b: () => AK,
+       e: () => aK
```

#### 98. `bundles/bloxd.io/chunks/js/clientGamePlugins.js` (Changed code · before: `L1478` → after: `L1478`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-028a12188e43baefbd7cb1ca83463ba0d309df4e2aca472030bf9e5a2e5ff844R1478) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-028a12188e43baefbd7cb1ca83463ba0d309df4e2aca472030bf9e5a2e5ff844) · [After (L1478)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/clientGamePlugins.js#L1478) · [Before (L1478)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/clientGamePlugins.js#L1478)

```diff
-     var xh = Bh(23);
+     var pK = iK(29);
```

#### 99. `bundles/bloxd.io/chunks/js/clientGamePlugins.js` (Changed code · before: `L1484` → after: `L1484`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-028a12188e43baefbd7cb1ca83463ba0d309df4e2aca472030bf9e5a2e5ff844R1484) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-028a12188e43baefbd7cb1ca83463ba0d309df4e2aca472030bf9e5a2e5ff844) · [After (L1484)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/clientGamePlugins.js#L1484) · [Before (L1484)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/clientGamePlugins.js#L1484)

```diff
-           "Air" === vh && xh.i.OW(Vh)
+           "Air" === VK && pK.m.OU(aK)
```

#### 100. `bundles/bloxd.io/chunks/js/clientGamePlugins.js` (Changed code · before: `L1489` → after: `L1489`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-028a12188e43baefbd7cb1ca83463ba0d309df4e2aca472030bf9e5a2e5ff844R1489) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-028a12188e43baefbd7cb1ca83463ba0d309df4e2aca472030bf9e5a2e5ff844) · [After (L1489)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/clientGamePlugins.js#L1489) · [Before (L1489)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/clientGamePlugins.js#L1489)

```diff
-   43039: (hh, bh, Bh) => {
+   43034: (KK, wK, iK) => {
```

#### 101. `bundles/bloxd.io/chunks/js/clientGamePlugins.js` (Changed code · before: `L1491` → after: `L1491`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-028a12188e43baefbd7cb1ca83463ba0d309df4e2aca472030bf9e5a2e5ff844R1491) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-028a12188e43baefbd7cb1ca83463ba0d309df4e2aca472030bf9e5a2e5ff844) · [After (L1491)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/clientGamePlugins.js#L1491) · [Before (L1491)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/clientGamePlugins.js#L1491)

```diff
-       return null === hh || null === bh ? hh === bh : hh[0] === bh[0] && hh[1] === bh[1] && hh[2] === bh[2]
+       return null === KK || null === wK ? KK === wK : KK[0] === wK[0] && KK[1] === wK[1] && KK[2] === wK[2]
```

#### 102. `bundles/bloxd.io/chunks/js/clientGamePlugins.js` (Changed code · before: `L1498-L1499` → after: `L1498-L1499`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-028a12188e43baefbd7cb1ca83463ba0d309df4e2aca472030bf9e5a2e5ff844R1498) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-028a12188e43baefbd7cb1ca83463ba0d309df4e2aca472030bf9e5a2e5ff844) · [After (L1498-L1499)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/clientGamePlugins.js#L1498-L1499) · [Before (L1498-L1499)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/clientGamePlugins.js#L1498-L1499)

```diff
-       e: () => Vh,
-       i: () => xh
+       d: () => aK,
+       h: () => pK
```

#### 103. `bundles/bloxd.io/chunks/js/clientGamePlugins.js` (Changed code · before: `L1502` → after: `L1502`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-028a12188e43baefbd7cb1ca83463ba0d309df4e2aca472030bf9e5a2e5ff844R1502) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-028a12188e43baefbd7cb1ca83463ba0d309df4e2aca472030bf9e5a2e5ff844) · [After (L1502)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/clientGamePlugins.js#L1502) · [Before (L1502)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/clientGamePlugins.js#L1502)

```diff
-   65987: (hh, bh, Bh) => {
+   66017: (KK, wK, iK) => {
```

#### 104. `bundles/bloxd.io/chunks/js/clientGamePlugins.js` (Changed code · before: `L1505` → after: `L1506-L1507`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-028a12188e43baefbd7cb1ca83463ba0d309df4e2aca472030bf9e5a2e5ff844R1506) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-028a12188e43baefbd7cb1ca83463ba0d309df4e2aca472030bf9e5a2e5ff844) · [After (L1506-L1507)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/clientGamePlugins.js#L1506-L1507) · [Before (L1505)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/clientGamePlugins.js#L1505)

```diff
-       g: () => oh,
+       e: () => UK,
+       h: () => vK,
```

#### 105. `bundles/bloxd.io/chunks/js/clientGamePlugins.js` (Changed code · before: `L1510-L1512` → after: `L1511-L1512`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-028a12188e43baefbd7cb1ca83463ba0d309df4e2aca472030bf9e5a2e5ff844R1511) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-028a12188e43baefbd7cb1ca83463ba0d309df4e2aca472030bf9e5a2e5ff844) · [After (L1511-L1512)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/clientGamePlugins.js#L1511-L1512) · [Before (L1510-L1512)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/clientGamePlugins.js#L1510-L1512)

```diff
-       q: () => Xh,
-       s: () => Kh,
-       u: () => nh,
+       o: () => cK,
+       r: () => PK,
```

#### 106. `bundles/bloxd.io/chunks/js/clientGamePlugins.js` (Changed code · before: `L1516-L1519` → after: `L1516-L1519`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-028a12188e43baefbd7cb1ca83463ba0d309df4e2aca472030bf9e5a2e5ff844R1516) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-028a12188e43baefbd7cb1ca83463ba0d309df4e2aca472030bf9e5a2e5ff844) · [After (L1516-L1519)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/clientGamePlugins.js#L1516-L1519) · [Before (L1516-L1519)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/clientGamePlugins.js#L1516-L1519)

```diff
-     var xh = Bh(10287),
-       Vh = Bh(10384),
-       kh = Bh(10393),
-       Oh = Bh(10399);
+     var pK = iK(10591),
+       aK = iK(10703),
+       AK = iK(10708),
+       XK = iK(10711);
```

#### 107. `bundles/bloxd.io/chunks/js/clientGamePlugins.js` (Changed code · before: `L1523` → after: `L1523`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-028a12188e43baefbd7cb1ca83463ba0d309df4e2aca472030bf9e5a2e5ff844R1523) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-028a12188e43baefbd7cb1ca83463ba0d309df4e2aca472030bf9e5a2e5ff844) · [After (L1523)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/clientGamePlugins.js#L1523) · [Before (L1523)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/clientGamePlugins.js#L1523)

```diff
-       return 64 * (hh - 1 + Number(hh === kh.j && void 0 !== Bh && (0, kh.bb)(bh, Bh))) + bh
+       return 64 * (KK - 1 + Number(KK === AK.j && void 0 !== iK && (0, AK.R)(wK, iK))) + wK
```

#### 108. `bundles/bloxd.io/chunks/js/clientGamePlugins.js` (Changed code · before: `L1529` → after: `L1529`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-028a12188e43baefbd7cb1ca83463ba0d309df4e2aca472030bf9e5a2e5ff844R1529) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-028a12188e43baefbd7cb1ca83463ba0d309df4e2aca472030bf9e5a2e5ff844) · [After (L1529)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/clientGamePlugins.js#L1529) · [Before (L1529)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/clientGamePlugins.js#L1529)

```diff
-       for (const Vh of Object.keys(xh.l)) hh = Math.max(hh, xh.l[Vh].id);
+       for (const aK of Object.keys(pK.k)) KK = Math.max(KK, pK.k[aK].id);
```

#### 109. `bundles/bloxd.io/chunks/js/clientGamePlugins.js` (Changed code · before: `L1544-L1545` → after: `L1544-L1545`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-028a12188e43baefbd7cb1ca83463ba0d309df4e2aca472030bf9e5a2e5ff844R1544) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-028a12188e43baefbd7cb1ca83463ba0d309df4e2aca472030bf9e5a2e5ff844) · [After (L1544-L1545)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/clientGamePlugins.js#L1544-L1545) · [Before (L1544-L1545)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/clientGamePlugins.js#L1544-L1545)

```diff
-           const oh = (0, xh.o)(vh);
-           bh.paneAxisOf[oh] = Vh, bh.paneRootOf[oh] = hh, Vh === kh.j && (bh.paneArmsOf[oh] = Oh & kh.d), bh.paneSheetOf[oh] = null !== nh && void 0 !== nh ? nh : 0, bh.lookOf[oh] = Bh, Rh && (bh.rootOf[oh] = hh, bh.maskOf[oh] = Oh, bh.joinableOf[oh] = Vh === kh.j ? 0 : (0, kh.N) … [truncated]
+           const UK = (0, pK.n)(VK);
+           wK.paneAxisOf[UK] = aK, wK.paneRootOf[UK] = KK, aK === AK.j && (wK.paneArmsOf[UK] = XK & AK.d), wK.paneSheetOf[UK] = null !== WK && void 0 !== WK ? WK : 0, wK.lookOf[UK] = iK, QK && (wK.rootOf[UK] = KK, wK.maskOf[UK] = XK, wK.joinableOf[UK] = aK === AK.j ? 0 : (0, AK.B) … [truncated]
```

#### 110. `bundles/bloxd.io/chunks/js/clientGamePlugins.js` (Changed code · before: `L1550-L1551` → after: `L1550-L1551`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-028a12188e43baefbd7cb1ca83463ba0d309df4e2aca472030bf9e5a2e5ff844R1550) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-028a12188e43baefbd7cb1ca83463ba0d309df4e2aca472030bf9e5a2e5ff844) · [After (L1550-L1551)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/clientGamePlugins.js#L1550-L1551) · [Before (L1550-L1551)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/clientGamePlugins.js#L1550-L1551)

```diff
-           const vh = (0, kh.O)(xh);
-           for (const Zh of (0, kh.cb)(xh) ? [vh, (0, kh.kb)(vh)] : [(0, kh.K)(xh)]) Bh(hh, bh, kh.j, xh, (0, kh.$)(Vh, kh.j, xh, Zh), Oh, Zh)
+           const VK = (0, AK.C)(pK);
+           for (const rK of (0, AK.T)(pK) ? [VK, (0, AK.X)(VK)] : [(0, AK.z)(pK)]) iK(KK, wK, AK.j, pK, (0, AK.Q)(aK, AK.j, pK, rK), XK, rK)
```

#### 111. `bundles/bloxd.io/chunks/js/clientGamePlugins.js` (Changed code · before: `L1553-L1554` → after: `L1553-L1554`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-028a12188e43baefbd7cb1ca83463ba0d309df4e2aca472030bf9e5a2e5ff844R1553) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-028a12188e43baefbd7cb1ca83463ba0d309df4e2aca472030bf9e5a2e5ff844) · [After (L1553-L1554)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/clientGamePlugins.js#L1553-L1554) · [Before (L1553-L1554)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/clientGamePlugins.js#L1553-L1554)

```diff
-       for (const Oh of Object.keys(xh.l)) {
-         const hh = xh.l[Oh];
+       for (const XK of Object.keys(pK.k)) {
+         const KK = pK.k[XK];
```

#### 112. `bundles/bloxd.io/chunks/js/clientGamePlugins.js` (Changed code · before: `L1556` → after: `L1556`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-028a12188e43baefbd7cb1ca83463ba0d309df4e2aca472030bf9e5a2e5ff844R1556) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-028a12188e43baefbd7cb1ca83463ba0d309df4e2aca472030bf9e5a2e5ff844) · [After (L1556)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/clientGamePlugins.js#L1556) · [Before (L1556)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/clientGamePlugins.js#L1556)

```diff
-           if ((0, Vh.t)(Oh, xh.l)) {
+           if ((0, aK.u)(XK, pK.k)) {
```

#### 113. `bundles/bloxd.io/chunks/js/clientGamePlugins.js` (Changed code · before: `L1558-L1560` → after: `L1558-L1560`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-028a12188e43baefbd7cb1ca83463ba0d309df4e2aca472030bf9e5a2e5ff844R1558) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-028a12188e43baefbd7cb1ca83463ba0d309df4e2aca472030bf9e5a2e5ff844) · [After (L1558-L1560)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/clientGamePlugins.js#L1558-L1560) · [Before (L1558-L1560)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/clientGamePlugins.js#L1558-L1560)

```diff
-             for (let Bh = 0; Bh <= Vh.c; Bh++) {
-               const kh = (0, xh.o)((0, Vh.s)(Oh, Bh));
-               vh.push(kh), bh.rootOf[kh] = hh.id, bh.maskOf[kh] = Bh, bh.joinableOf[kh] = Vh.c, kh !== hh.id && 0 !== Bh && (bh.lookOf[kh] = hh.id)
+             for (let iK = 0; iK <= aK.d; iK++) {
+               const AK = (0, pK.n)((0, aK.q)(XK, iK));
+               VK.push(AK), wK.rootOf[AK] = KK.id, wK.maskOf[AK] = iK, wK.joinableOf[AK] = aK.d, AK !== KK.id && 0 !== iK && (wK.lookOf[AK] = KK.id)
```

#### 114. `bundles/bloxd.io/chunks/js/clientGamePlugins.js` (Changed code · before: `L1563` → after: `L1563`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-028a12188e43baefbd7cb1ca83463ba0d309df4e2aca472030bf9e5a2e5ff844R1563) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-028a12188e43baefbd7cb1ca83463ba0d309df4e2aca472030bf9e5a2e5ff844) · [After (L1563)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/clientGamePlugins.js#L1563) · [Before (L1563)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/clientGamePlugins.js#L1563)

```diff
-             const Zh = (0, xh.o)((0, kh.W)(Oh), !0);
+             const rK = (0, pK.n)((0, AK.J)(XK), !0);
```

#### 115. `bundles/bloxd.io/chunks/js/clientGamePlugins.js` (Changed code · before: `L1565-L1568` → after: `L1565-L1568`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-028a12188e43baefbd7cb1ca83463ba0d309df4e2aca472030bf9e5a2e5ff844R1565) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-028a12188e43baefbd7cb1ca83463ba0d309df4e2aca472030bf9e5a2e5ff844) · [After (L1565-L1568)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/clientGamePlugins.js#L1565-L1568) · [Before (L1565-L1568)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/clientGamePlugins.js#L1565-L1568)

```diff
-               for (const bh of [kh.g, kh.e])
-                 for (const xh of (0, kh.S)(bh)) Bh(Zh, hh.id, bh, xh, (0, kh.$)((0, kh.W)(Oh), bh, xh), !0, bh);
-               for (const bh of kh.i)
-                 for (const Bh of kh.r) Rh(Zh, hh.id, bh | Bh, (0, kh.W)(Oh), !0)
+               for (const wK of [AK.f, AK.e])
+                 for (const pK of (0, AK.F)(wK)) iK(rK, KK.id, wK, pK, (0, AK.Q)((0, AK.J)(XK), wK, pK), !0, wK);
+               for (const wK of AK.h)
+                 for (const iK of AK.l) QK(rK, KK.id, wK | iK, (0, AK.J)(XK), !0)
```

#### 116. `bundles/bloxd.io/chunks/js/clientGamePlugins.js` (Changed code · before: `L1570-L1572` → after: `L1570-L1572`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-028a12188e43baefbd7cb1ca83463ba0d309df4e2aca472030bf9e5a2e5ff844R1570) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-028a12188e43baefbd7cb1ca83463ba0d309df4e2aca472030bf9e5a2e5ff844) · [After (L1570-L1572)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/clientGamePlugins.js#L1570-L1572) · [Before (L1570-L1572)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/clientGamePlugins.js#L1570-L1572)

```diff
-           } else if ((0, kh.gb)(Oh)) {
-           const bh = (0, kh.W)(Oh),
-             Vh = (0, xh.o)(bh, !0);
+           } else if ((0, AK.V)(XK)) {
+           const wK = (0, AK.J)(XK),
+             aK = (0, pK.n)(wK, !0);
```

#### 117. `bundles/bloxd.io/chunks/js/clientGamePlugins.js` (Changed code · before: `L1574-L1575` → after: `L1574-L1575`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-028a12188e43baefbd7cb1ca83463ba0d309df4e2aca472030bf9e5a2e5ff844R1574) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-028a12188e43baefbd7cb1ca83463ba0d309df4e2aca472030bf9e5a2e5ff844) · [After (L1574-L1575)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/clientGamePlugins.js#L1574-L1575) · [Before (L1574-L1575)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/clientGamePlugins.js#L1574-L1575)

```diff
-             for (const xh of [kh.g, kh.e]) Bh(Vh, hh.id, xh, 0, (0, kh.lb)(bh, xh), !1, xh);
-             for (const Bh of kh.i) Rh(Vh, hh.id, Bh, bh, !1)
+             for (const pK of [AK.f, AK.e]) iK(aK, KK.id, pK, 0, (0, AK.Z)(wK, pK), !1, pK);
+             for (const iK of AK.h) QK(aK, KK.id, iK, wK, !1)
```

#### 118. `bundles/bloxd.io/chunks/js/clientGamePlugins.js` (Changed code · before: `L1579` → after: `L1579`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-028a12188e43baefbd7cb1ca83463ba0d309df4e2aca472030bf9e5a2e5ff844R1579) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-028a12188e43baefbd7cb1ca83463ba0d309df4e2aca472030bf9e5a2e5ff844) · [After (L1579)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/clientGamePlugins.js#L1579) · [Before (L1579)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/clientGamePlugins.js#L1579)

```diff
-       for (const kh of Object.keys(xh.l)) {
+       for (const AK of Object.keys(pK.k)) {
```

#### 119. `bundles/bloxd.io/chunks/js/clientGamePlugins.js` (Changed code · before: `L1581-L1583` → after: `L1581-L1583`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-028a12188e43baefbd7cb1ca83463ba0d309df4e2aca472030bf9e5a2e5ff844R1581) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-028a12188e43baefbd7cb1ca83463ba0d309df4e2aca472030bf9e5a2e5ff844) · [After (L1581-L1583)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/clientGamePlugins.js#L1581-L1583) · [Before (L1581-L1583)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/clientGamePlugins.js#L1581-L1583)

```diff
-         const hh = xh.l[kh];
-         if (!Number.isNaN(Number(kh)) || !0 !== hh.connectedTexture || !((0, Oh.q)(kh) in xh.l)) continue;
-         const Bh = (0, Oh.j)(null !== (nh = hh.texturePerSide) && void 0 !== nh ? nh : []),
+         const KK = pK.k[AK];
+         if (!Number.isNaN(Number(AK)) || !0 !== KK.connectedTexture || !((0, XK.r)(AK) in pK.k)) continue;
+         const iK = (0, XK.o)(null !== (WK = KK.texturePerSide) && void 0 !== WK ? WK : []),
```

#### 120. `bundles/bloxd.io/chunks/js/clientGamePlugins.js` (Changed code · before: `L1586-L1588` → after: `L1586-L1588`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-028a12188e43baefbd7cb1ca83463ba0d309df4e2aca472030bf9e5a2e5ff844R1586) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-028a12188e43baefbd7cb1ca83463ba0d309df4e2aca472030bf9e5a2e5ff844) · [After (L1586-L1588)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/clientGamePlugins.js#L1586-L1588) · [Before (L1586-L1588)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/clientGamePlugins.js#L1586-L1588)

```diff
-           const Rh = (0, Oh.m)(Bh, Zh),
-             nh = (0, xh.o)((0, Oh.u)(kh, Rh, Bh));
-           vh[Rh] = nh, bh.rootOf[nh] = hh.id, bh.maskOf[nh] = Rh, bh.joinableOf[nh] = Vh.c & ~Bh, bh.fixedOf[nh] = Bh
+           const QK = (0, XK.p)(iK, rK),
+             WK = (0, pK.n)((0, XK.u)(AK, QK, iK));
+           VK[QK] = WK, wK.rootOf[WK] = KK.id, wK.maskOf[WK] = QK, wK.joinableOf[WK] = aK.d & ~iK, wK.fixedOf[WK] = iK
```

#### 121. `bundles/bloxd.io/chunks/js/clientGamePlugins.js` (Changed code · before: `L1601` → after: `L1601`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-028a12188e43baefbd7cb1ca83463ba0d309df4e2aca472030bf9e5a2e5ff844R1601) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-028a12188e43baefbd7cb1ca83463ba0d309df4e2aca472030bf9e5a2e5ff844) · [After (L1601)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/clientGamePlugins.js#L1601) · [Before (L1601)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/clientGamePlugins.js#L1601)

```diff
-       return null !== (bh = Rh().maskOf[hh]) && void 0 !== bh ? bh : -1
+       return null !== (wK = QK().maskOf[KK]) && void 0 !== wK ? wK : -1
```

#### 122. `bundles/bloxd.io/chunks/js/clientGamePlugins.js` (Changed code · before: `L1606` → after: `L1606`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-028a12188e43baefbd7cb1ca83463ba0d309df4e2aca472030bf9e5a2e5ff844R1606) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-028a12188e43baefbd7cb1ca83463ba0d309df4e2aca472030bf9e5a2e5ff844) · [After (L1606)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/clientGamePlugins.js#L1606) · [Before (L1606)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/clientGamePlugins.js#L1606)

```diff
-       return null !== (bh = Rh().joinableOf[hh]) && void 0 !== bh ? bh : 0
+       return null !== (wK = QK().joinableOf[KK]) && void 0 !== wK ? wK : 0
```

#### 123. `bundles/bloxd.io/chunks/js/clientGamePlugins.js` (Changed code · before: `L1611` → after: `L1611`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-028a12188e43baefbd7cb1ca83463ba0d309df4e2aca472030bf9e5a2e5ff844R1611) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-028a12188e43baefbd7cb1ca83463ba0d309df4e2aca472030bf9e5a2e5ff844) · [After (L1611)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/clientGamePlugins.js#L1611) · [Before (L1611)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/clientGamePlugins.js#L1611)

```diff
-       return null !== (bh = Rh().fixedOf[hh]) && void 0 !== bh ? bh : 0
+       return null !== (wK = QK().fixedOf[KK]) && void 0 !== wK ? wK : 0
```

#### 124. `bundles/bloxd.io/chunks/js/clientGamePlugins.js` (Changed code · before: `L1616` → after: `L1616`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-028a12188e43baefbd7cb1ca83463ba0d309df4e2aca472030bf9e5a2e5ff844R1616) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-028a12188e43baefbd7cb1ca83463ba0d309df4e2aca472030bf9e5a2e5ff844) · [After (L1616)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/clientGamePlugins.js#L1616) · [Before (L1616)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/clientGamePlugins.js#L1616)

```diff
-       return null !== (bh = Rh().paneAxisOf[hh]) && void 0 !== bh ? bh : 0
+       return null !== (wK = QK().paneAxisOf[KK]) && void 0 !== wK ? wK : 0
```

#### 125. `bundles/bloxd.io/chunks/js/clientGamePlugins.js` (Changed code · before: `L1625` → after: `L1625`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-028a12188e43baefbd7cb1ca83463ba0d309df4e2aca472030bf9e5a2e5ff844R1625) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-028a12188e43baefbd7cb1ca83463ba0d309df4e2aca472030bf9e5a2e5ff844) · [After (L1625)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/clientGamePlugins.js#L1625) · [Before (L1625)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/clientGamePlugins.js#L1625)

```diff
-       return null !== (bh = Rh().paneArmsOf[hh]) && void 0 !== bh ? bh : 0
+       return null !== (wK = QK().paneArmsOf[KK]) && void 0 !== wK ? wK : 0
```

#### 126. `bundles/bloxd.io/chunks/js/clientGamePlugins.js` (Changed code · before: `L1634-L1636` → after: `L1634-L1636`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-028a12188e43baefbd7cb1ca83463ba0d309df4e2aca472030bf9e5a2e5ff844R1634) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-028a12188e43baefbd7cb1ca83463ba0d309df4e2aca472030bf9e5a2e5ff844) · [After (L1634-L1636)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/clientGamePlugins.js#L1634-L1636) · [Before (L1634-L1636)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/clientGamePlugins.js#L1634-L1636)

```diff
-       if (bh === kh.j && (0, kh.cb)(Bh) && void 0 === xh) throw new Error(`The L of ${hh} with joins ${Bh} needs its sheet`);
-       const Oh = 0 === (Bh & ~(bh === kh.j ? 63 : (0, kh.N)(bh))) ? null === (Vh = Rh().paneVariants.get(hh)) || void 0 === Vh ? void 0 : Vh[Zh(bh, Bh, xh)] : void 0;
-       if (void 0 === Oh) throw new Error(`No glass pane variant of ${hh} across ${bh} with joins ${Bh}`);
+       if (wK === AK.j && (0, AK.T)(iK) && void 0 === pK) throw new Error(`The L of ${KK} with joins ${iK} needs its sheet`);
+       const XK = 0 === (iK & ~(wK === AK.j ? 63 : (0, AK.B)(wK))) ? null === (aK = QK().paneVariants.get(KK)) || void 0 === aK ? void 0 : aK[rK(wK, iK, pK)] : void 0;
+       if (void 0 === XK) throw new Error(`No glass pane variant of ${KK} across ${wK} with joins ${iK}`);
```

#### 127. `bundles/bloxd.io/chunks/js/clientGamePlugins.js` (Changed code · before: `L1643` → after: `L1643`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-028a12188e43baefbd7cb1ca83463ba0d309df4e2aca472030bf9e5a2e5ff844R1643) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-028a12188e43baefbd7cb1ca83463ba0d309df4e2aca472030bf9e5a2e5ff844) · [After (L1643)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/clientGamePlugins.js#L1643) · [Before (L1643)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/clientGamePlugins.js#L1643)

```diff
-       if (void 0 === Bh) throw new Error(`${hh} is no connected glass`);
+       if (void 0 === iK) throw new Error(`${KK} is no connected glass`);
```

#### 128. `bundles/bloxd.io/chunks/js/clientGamePlugins.js` (Changed code · before: `L1647` → after: `L1647`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-028a12188e43baefbd7cb1ca83463ba0d309df4e2aca472030bf9e5a2e5ff844R1647) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-028a12188e43baefbd7cb1ca83463ba0d309df4e2aca472030bf9e5a2e5ff844) · [After (L1647)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/clientGamePlugins.js#L1647) · [Before (L1647)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/clientGamePlugins.js#L1647)

```diff
-         if (void 0 === xh) throw new Error(`No connected glass variant of ${hh} with joins ${bh}`);
+         if (void 0 === pK) throw new Error(`No connected glass variant of ${KK} with joins ${wK}`);
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/controller.js` (vzkonn.8dead62b → 49qi7v.a32b8f7a)

- **File**: `bundles/bloxd.io/chunks/js/controller.js` (908 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2)

#### 1. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L4-L100` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/controller.js#L4) · [Before (L4-L100)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/controller.js#L4-L100)

```diff
-   12939: (hh, bh, Bh) => {
-     var xh = {
-       "./nintendo/A.svg": 12946,
-       "./nintendo/B.svg": 12950,
-       "./nintendo/Down.svg": 12953,
-       "./nintendo/Home.svg": 12962,
-       "./nintendo/LB.svg": 12971,
-       "./nintendo/LS.svg": 12977,
-       "./nintendo/LT.svg": 12984,
-       "./nintendo/Left.svg": 12992,
-       "./nintendo/LeftStick.svg": 12997,
-       "./nintendo/Menu.svg": 13001,
-       "./nintendo/RB.svg": 13007,
-       "./nintendo/RS.svg": 13015,
-       "./nintendo/RT.svg": 13024,
-       "./nintendo/Right.svg": 13030,
- ... (81 more removed lines; see GitHub link above)
+   11284: (KK, wK, iK) => {
```

#### 2. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L103` → after: `L7`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R7) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/controller.js#L7) · [Before (L103)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/controller.js#L103)

```diff
-       f: () => oh
+       e: () => UK
```

#### 3. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L105` → after: `L9`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R9) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L9)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/controller.js#L9) · [Before (L105)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/controller.js#L105)

```diff
-     var xh = Bh(52);
+     var pK = iK(59);
```

#### 4. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L114` → after: `L18`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R18) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L18)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/controller.js#L18) · [Before (L114)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/controller.js#L114)

```diff
-       nh = `input, textarea, select, [contenteditable], [${Vh}]`;
+       WK = `input, textarea, select, [contenteditable], [${aK}]`;
```

#### 5. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L161` → after: `L65`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R65) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L65)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/controller.js#L65) · [Before (L161)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/controller.js#L161)

```diff
-   13467: (hh, bh, Bh) => {
+   13733: (KK, wK, iK) => {
```

#### 6. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L165-L168` → after: `L72`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R72) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L72)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/controller.js#L72) · [Before (L165-L168)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/controller.js#L165-L168)

```diff
-       k: () => Oh,
-       m: () => Zh,
-       o: () => Rh,
-       s: () => oh
+       j: () => UK
```

#### 7. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L170-L171` → after: `L74-L75`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R74) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L74-L75)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/controller.js#L74-L75) · [Before (L170-L171)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/controller.js#L170-L171)

```diff
-     var xh = Bh(23),
-       Vh = Bh(2678);
+     var pK = iK(29),
+       aK = iK(2765);
```

#### 8. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L175` → after: `L79`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R79) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L79)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/controller.js#L79) · [Before (L175)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/controller.js#L175)

```diff
-       return null !== (hh = null === (bh = Vh.c.get("_spectatorHud")) || void 0 === bh ? void 0 : bh.watchingId) && void 0 !== hh ? hh : null
+       return null !== (KK = null === (wK = aK.e.get("_spectatorHud")) || void 0 === wK ? void 0 : wK.watchingId) && void 0 !== KK ? KK : null
```

#### 9. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L184` → after: `L88`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R88) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L88)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/controller.js#L88) · [Before (L184)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/controller.js#L184)

```diff
-       return null !== (null !== (hh = Vh.c.get("_spectatorHud")) && void 0 !== hh ? hh : null)
+       return null !== (null !== (KK = aK.e.get("_spectatorHud")) && void 0 !== KK ? KK : null)
```

#### 10. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L195` → after: `L99`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R99) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L99)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/controller.js#L99) · [Before (L195)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/controller.js#L195)

```diff
-         Bh = [(0, xh.m)("yourAttackHit", bh), (0, xh.m)("damagedByOtherPlayer", bh), (0, xh.m)("localGunHitmarker", hh)];
+         iK = [(0, pK.o)("yourAttackHit", wK), (0, pK.o)("damagedByOtherPlayer", wK), (0, pK.o)("localGunHitmarker", KK)];
```

#### 11. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L204` → after: `L108`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R108) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L108)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/controller.js#L108) · [Before (L204)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/controller.js#L204)

```diff
-       return null === Bh ? bh(hh) : `${hh}` === `${Bh}`
+       return null === iK ? wK(KK) : `${KK}` === `${iK}`
```

#### 12. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L209` → after: `L113`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R113) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L113)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/controller.js#L113) · [Before (L209)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/controller.js#L209)

```diff
-       return Vh.c.subscribe("_spectatorHud", (() => {
+       return aK.e.subscribe("_spectatorHud", (() => {
```

#### 13. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L215` → after: `L119`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R119) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L119)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/controller.js#L119) · [Before (L215)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/controller.js#L215)

```diff
-   12898: (hh, bh, Bh) => {
+   13213: (KK, wK, iK) => {
```

#### 14. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L217-L221` → after: `L121-L123`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R121) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L121-L123)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/controller.js#L121-L123) · [Before (L217-L221)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/controller.js#L217-L221)

```diff
-       A: () => xh,
-       D: () => Th,
-       F: () => Hh,
-       b: () => Oh,
-       f: () => Vh,
+       d: () => XK,
+       e: () => aK,
+       g: () => AK,
```

#### 15. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L225-L226` → after: `L129-L130`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R129) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L129-L130)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/controller.js#L129-L130) · [Before (L225-L226)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/controller.js#L225-L226)

```diff
-       u: () => Rh,
-       y: () => vh
+       r: () => sK,
+       v: () => jK
```

#### 16. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L294` → after: `L198`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R198) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L198)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/controller.js#L198) · [Before (L294)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/controller.js#L294)

```diff
-         return null !== (bh = Oh.find((bh => bh.includes(hh)))) && void 0 !== bh ? bh : [hh]
+         return null !== (wK = XK.find((wK => wK.includes(KK)))) && void 0 !== wK ? wK : [KK]
```

#### 17. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L313` → after: `L217`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R217) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L217)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/controller.js#L217) · [Before (L313)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/controller.js#L313)

```diff
-         return [Rh(hh), ...null !== (bh = nh[hh]) && void 0 !== bh ? bh : []]
+         return [QK(KK), ...null !== (wK = WK[KK]) && void 0 !== wK ? wK : []]
```

#### 18. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L337` → after: `L241`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R241) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L241)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/controller.js#L241) · [Before (L337)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/controller.js#L337)

```diff
-   12890: (hh, bh, Bh) => {
+   13205: (KK, wK, iK) => {
```

#### 19. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L339-L344` → after: `L243-L246`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R243) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L243-L246)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/controller.js#L243-L246) · [Before (L339-L344)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/controller.js#L339-L344)

```diff
-       B: () => Yh,
-       E: () => mh,
-       I: () => Lh,
-       K: () => nh,
-       M: () => Qh,
-       P: () => Ih,
+       A: () => WK,
+       D: () => HK,
+       G: () => CK,
+       b: () => PK,
```

#### 20. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L346` → after: `L248-L249`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R248) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L248-L249)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/controller.js#L248-L249) · [Before (L346)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/controller.js#L346)

```diff
-       f: () => lh,
+       e: () => vK,
+       g: () => sK,
```

#### 21. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L350` → after: `L253`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R253) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L253)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/controller.js#L253) · [Before (L350)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/controller.js#L350)

```diff
-       q: () => dh,
+       r: () => YK,
```

#### 22. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L352-L353` → after: `L255-L257`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R255) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L255-L257)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/controller.js#L255-L257) · [Before (L352-L353)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/controller.js#L352-L353)

```diff
-       v: () => wh,
-       x: () => Jh
+       t: () => LK,
+       w: () => uK,
+       z: () => hK
```

#### 23. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L355-L358` → after: `L259-L262`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R259) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L259-L262)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/controller.js#L259-L262) · [Before (L355-L358)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/controller.js#L355-L358)

```diff
-     var xh = Bh(12898),
-       Vh = Bh(12900),
-       kh = Bh(12860),
-       Oh = Bh(12909);
+     var pK = iK(13213),
+       aK = iK(13217),
+       AK = iK(13175),
+       XK = iK(13232);
```

#### 24. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L361` → after: `L265`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R265) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L265)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/controller.js#L265) · [Before (L361)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/controller.js#L361)

```diff
-         return null !== (bh = null === (Bh = xh.b.find((bh => {
+         return null !== (wK = null === (iK = pK.d.find((wK => {
```

#### 25. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L364` → after: `L268`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R268) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L268)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/controller.js#L268) · [Before (L364)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/controller.js#L364)

```diff
-         }))) || void 0 === Bh ? void 0 : Bh[1]) && void 0 !== bh ? bh : hh
+         }))) || void 0 === iK ? void 0 : iK[1]) && void 0 !== wK ? wK : KK
```

#### 26. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L369` → after: `L273`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R273) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L273)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/controller.js#L273) · [Before (L369)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/controller.js#L369)

```diff
-         return null !== (Bh = hh[Vh]) && void 0 !== Bh ? Bh : xh.j[Vh]
+         return null !== (iK = KK[aK]) && void 0 !== iK ? iK : pK.g[aK]
```

#### 27. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L382-L383` → after: `L286-L287`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R286) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L286-L287)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/controller.js#L286-L287) · [Before (L382-L383)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/controller.js#L382-L383)

```diff
-       nh = (hh, bh) => null !== hh && void 0 !== hh ? hh : "nintendo" === bh,
-       oh = hh => nh((0, Vh.g)().swapConfirmBack, (0, Vh.i)()) && Rh.get(hh) || hh,
+       WK = (KK, wK) => null !== KK && void 0 !== KK ? KK : "nintendo" === wK,
+       UK = KK => WK((0, aK.g)().swapConfirmBack, (0, aK.j)()) && QK.get(KK) || KK,
```

#### 28. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L385-L387` → after: `L289-L291`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R289) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L289-L291)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/controller.js#L289-L291) · [Before (L385-L387)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/controller.js#L385-L387)

```diff
-       Th = hh => xh.j[vh(oh(hh))],
-       Hh = Object.keys(xh.j),
-       th = hh => "gameplay" === (0, xh.u)(hh) ? ["gameplay"] : (0, xh.q)(hh),
+       sK = KK => pK.g[VK(UK(KK))],
+       jK = Object.keys(pK.g),
+       tK = KK => "gameplay" === (0, pK.m)(KK) ? ["gameplay"] : (0, pK.k)(KK),
```

#### 29. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L394` → after: `L298`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R298) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L298)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/controller.js#L298) · [Before (L394)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/controller.js#L394)

```diff
-           Oh = new Set((0, xh.y)(bh)),
+           XK = new Set((0, pK.n)(wK)),
```

#### 30. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L405-L407` → after: `L309-L311`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R309) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L309-L311)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/controller.js#L309-L311) · [Before (L405-L407)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/controller.js#L405-L407)

```diff
-           const bh = Zh(hh, oh) === Vh ? Bh : Vh,
-             Oh = (0, xh.q)(oh).some((hh => xh.m.has(hh)));
-           if ((0, kh.A)(bh) && Oh) return null;
+           const wK = rK(KK, UK) === aK ? iK : aK,
+             XK = (0, pK.k)(UK).some((KK => pK.j.has(KK)));
+           if ((0, AK.I)(wK) && XK) return null;
```

#### 31. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L410` → after: `L314`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R314) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L314)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/controller.js#L314) · [Before (L410)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/controller.js#L410)

```diff
-         for (const kh of Object.keys(nh)) nh[kh] === xh.j[kh] && delete nh[kh];
+         for (const AK of Object.keys(WK)) WK[AK] === pK.g[AK] && delete WK[AK];
```

#### 32. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L417` → after: `L321`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R321) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L321)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/controller.js#L321) · [Before (L417)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/controller.js#L417)

```diff
-         return !!Bh && ((0, Vh.j)({
+         return !!iK && ((0, aK.m)({
```

#### 33. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L422` → after: `L326`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R326) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L326)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/controller.js#L326) · [Before (L422)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/controller.js#L422)

```diff
-         const Bh = (0, xh.y)(bh);
+         const iK = (0, pK.n)(wK);
```

#### 34. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L442` → after: `L346`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R346) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L346)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/controller.js#L346) · [Before (L442)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/controller.js#L442)

```diff
-           const Bh = bh ? Ch[hh][Vh] : xh.j[Vh];
+           const iK = wK ? gK[KK][aK] : pK.g[aK];
```

#### 35. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L445-L446` → after: `L349-L350`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R349) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L349-L350)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/controller.js#L349-L350) · [Before (L445-L446)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/controller.js#L445-L446)

```diff
-         return (0, Vh.j)({
-           swapSticks: "southpaw" === hh ? bh : Bh.swapSticks,
+         return (0, aK.m)({
+           swapSticks: "southpaw" === KK ? wK : iK.swapSticks,
```

#### 36. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L451` → after: `L355`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R355) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L355)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/controller.js#L355) · [Before (L451)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/controller.js#L451)

```diff
-         (0, Vh.j)({
+         (0, aK.m)({
```

#### 37. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L458` → after: `L362`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R362) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L362)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/controller.js#L362) · [Before (L458)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/controller.js#L458)

```diff
-       Ih = hh => (0, Vh.g)().swapSticks && (0, kh.A)(hh),
+       CK = KK => (0, aK.g)().swapSticks && (0, AK.I)(KK),
```

#### 38. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L461-L463` → after: `L365-L367`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R365) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L365-L367)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/controller.js#L365-L367) · [Before (L461-L463)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/controller.js#L461-L463)

```diff
-         if (xh.F.has(hh)) return ph();
-         const bh = xh.D[hh];
-         return bh && ("leaderboard" !== bh || (0, Oh.d)(hh, (0, Oh.b)())) ? Wh(bh) : null
+         if (pK.v.has(KK)) return NK();
+         const wK = pK.r[KK];
+         return wK && ("leaderboard" !== wK || (0, XK.i)(KK, (0, XK.e)())) ? vK(wK) : null
```

#### 39. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L466` → after: `L370`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R370) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L370)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/controller.js#L370) · [Before (L466)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/controller.js#L466)

```diff
-   12848: (hh, bh, Bh) => {
+   13163: (KK, wK, iK) => {
```

#### 40. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L475` → after: `L379`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R379) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L379)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/controller.js#L379) · [Before (L475)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/controller.js#L475)

```diff
-       getBoundButton: () => nh.j,
+       getBoundButton: () => WK.e,
```

#### 41. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L477` → after: `L381`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R381) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L381)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/controller.js#L381) · [Before (L477)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/controller.js#L477)

```diff
-       getGlyphForNoaAction: () => nh.o,
+       getGlyphForNoaAction: () => WK.j,
```

#### 42. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L482` → after: `L386`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R386) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L386)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/controller.js#L386) · [Before (L482)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/controller.js#L482)

```diff
-       getPadRepeatTiming: () => th.h,
+       getPadRepeatTiming: () => tK.e,
```

#### 43. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L488-L501` → after: `L392-L405`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R392) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L392-L405)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/controller.js#L392-L405) · [Before (L488-L501)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/controller.js#L488-L501)

```diff
-     var Vh = Bh(1467),
-       kh = Bh(1867),
-       Oh = Bh(12855),
-       vh = Bh(66),
-       Zh = Bh(19),
-       Rh = Bh(23),
-       nh = Bh(12890),
-       oh = Bh(12915),
-       Wh = Bh(12900),
-       Th = Bh(12918),
-       Hh = Bh(12860),
-       th = Bh(13389),
-       fh = Bh(13393),
-       Xh = Bh(2226);
+     var aK = iK(1496),
+       AK = iK(1921),
+       XK = iK(13168),
+       VK = iK(78),
+       rK = iK(26),
+       QK = iK(29),
+       WK = iK(13205),
+       UK = iK(13235),
+       vK = iK(13217),
+       sK = iK(13241),
+       jK = iK(13175),
+       tK = iK(13661),
+       RK = iK(13668),
+       cK = iK(2309);
```

#### 44. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L521` → after: `L425`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R425) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L425)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/controller.js#L425) · [Before (L521)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/controller.js#L521)

```diff
-           kh = (0, Hh.h)(bh.stick, wh(bh.moveDeadzone)),
+           AK = (0, jK.m)(wK.stick, YK(wK.moveDeadzone)),
```

#### 45. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L580` → after: `L484`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R484) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L484)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/controller.js#L484) · [Before (L580)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/controller.js#L580)

```diff
-         const bh = (0, Hh.h)(hh, .2);
+         const wK = (0, jK.m)(KK, .2);
```

#### 46. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L584` → after: `L488`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R488) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L488)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/controller.js#L488) · [Before (L584)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/controller.js#L584)

```diff
-         const Bh = (0, Hh.h)(hh, .2),
+         const iK = (0, jK.m)(KK, .2),
```

#### 47. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L597-L599` → after: `L501-L503`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R501) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L501-L503)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/controller.js#L501-L503) · [Before (L597-L599)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/controller.js#L597-L599)

```diff
-     var Qh = Bh(5840),
-       Lh = Bh(52),
-       ph = Bh(1326),
+     var HK = iK(6006),
+       hK = iK(59),
+       NK = iK(1340),
```

#### 48. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L601` → after: `L505`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R505) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L505)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/controller.js#L505) · [Before (L601)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/controller.js#L601)

```diff
-       Ih = Bh(1364);
+       CK = iK(1368);
```

#### 49. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L615` → after: `L519`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R519) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L519)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/controller.js#L519) · [Before (L615)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/controller.js#L615)

```diff
-           xh = Bh ? `${Bh.left},${Bh.top},${Bh.width},${Bh.height}` : "";
+           pK = iK ? `${iK.left},${iK.top},${iK.width},${iK.height}` : "";
```

#### 50. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L618` → after: `L522`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R522) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L522)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/controller.js#L522) · [Before (L618)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/controller.js#L618)

```diff
-         this.shownKey = xh, bh.classList.toggle("Visible", null !== Bh), Bh && (bh.classList.toggle("Snap", Vh), bh.style.width = `${Bh.width}px`, bh.style.height = `${Bh.height}px`, bh.style.transform = `translate(${Bh.left}px, ${Bh.top}px)`, Vh && (bh.offsetWidth, bh.classList. … [truncated]
+         this.shownKey = pK, wK.classList.toggle("Visible", null !== iK), iK && (wK.classList.toggle("Snap", aK), wK.style.width = `${iK.width}px`, wK.style.height = `${iK.height}px`, wK.style.transform = `translate(${iK.left}px, ${iK.top}px)`, aK && (wK.offsetWidth, wK.classList. … [truncated]
```

#### 51. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L625` → after: `L529`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R529) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L529)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/controller.js#L529) · [Before (L625)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/controller.js#L625)

```diff
-         const xh = `${window.innerWidth}x${window.innerHeight}@${(()=>{if("undefined"===typeof ResizeObserver)return getComputedStyle(document.documentElement).fontSize;if(!Sh){Sh=!0;const hh=document.createElement("div");hh.setAttribute("aria-hidden","true"),hh.style.cssText="po … [truncated]
+         const pK = `${window.innerWidth}x${window.innerHeight}@${(()=>{if("undefined"===typeof ResizeObserver)return getComputedStyle(document.documentElement).fontSize;if(!JK){JK=!0;const KK=document.createElement("div");KK.setAttribute("aria-hidden","true"),KK.style.cssText="po … [truncated]
```

#### 52. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L635` → after: `L539`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R539) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L539)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/controller.js#L539) · [Before (L635)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/controller.js#L635)

```diff
-         return vh <= kh || Zh <= Oh ? bh : {
+         return VK <= AK || rK <= XK ? wK : {
```

#### 53. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L657` → after: `L561`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R561) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L561)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/controller.js#L561) · [Before (L657)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/controller.js#L657)

```diff
-     var gh = Bh(13400);
+     var dK = iK(13670);
```

#### 54. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L687` → after: `L591`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R591) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L591)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/controller.js#L591) · [Before (L687)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/controller.js#L687)

```diff
-     var qh = Bh(13409);
+     var oK = iK(13679);
```

#### 55. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L791-L792` → after: `L695-L696`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R695) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L695-L696)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/controller.js#L695-L696) · [Before (L791-L792)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/controller.js#L791-L792)

```diff
-     var Dh = Bh(13412),
-       jh = Bh(3212);
+     var xK = iK(13682),
+       yK = iK(3336);
```

#### 56. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L798` → after: `L702`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R702) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L702)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/controller.js#L702) · [Before (L798)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/controller.js#L798)

```diff
-         const Bh = (0, Qh.i)(hh, "y", bh);
+         const iK = (0, HK.g)(KK, "y", wK);
```

#### 57. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L806` → after: `L710`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R710) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L710)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/controller.js#L710) · [Before (L806)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/controller.js#L806)

```diff
-           box: (0, Qh.m)(Bh),
+           box: (0, HK.k)(iK),
```

#### 58. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L889` → after: `L793`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R793) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L793)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/controller.js#L793) · [Before (L889)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/controller.js#L889)

```diff
-         return null !== Vh && void 0 !== Vh ? Vh : xh
+         return null !== aK && void 0 !== aK ? aK : pK
```

#### 59. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L964` → after: `L868`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R868) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L868)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/controller.js#L868) · [Before (L964)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/controller.js#L964)

```diff
-       Xb = hh => hh.hasAttribute("data-inven-idx") ? "slot" : hh.hasAttribute("data-recipe-key") ? "recipe" : hh.hasAttribute("data-craft-ingredient") || (0, jh.u)(hh) ? "info" : (0, gh.O)(hh) ? "textField" : "button",
+       Pw = KK => KK.hasAttribute("data-inven-idx") ? "slot" : KK.hasAttribute("data-recipe-key") ? "recipe" : KK.hasAttribute("data-craft-ingredient") || (0, yK.s)(KK) ? "info" : (0, dK.P)(KK) ? "textField" : "button",
```

#### 60. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L971` → after: `L875`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R875) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L875)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/controller.js#L875) · [Before (L971)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/controller.js#L971)

```diff
-           recipe: null !== (bh = hh && (null === (Bh = mb(hh)) || void 0 === Bh ? void 0 : Bh.getAttribute("data-recipe-key"))) && void 0 !== bh ? bh : null
+           recipe: null !== (wK = KK && (null === (iK = Yw(KK)) || void 0 === iK ? void 0 : iK.getAttribute("data-recipe-key"))) && void 0 !== wK ? wK : null
```

#### 61. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L1027` → after: `L931`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R931) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L931)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/controller.js#L931) · [Before (L1027)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/controller.js#L1027)

```diff
-           Xh = null !== (Kh = vh.get(hh)) && void 0 !== Kh ? Kh : null, Xh || (Xh = {
+           cK = null !== (PK = VK.get(KK)) && void 0 !== PK ? PK : null, cK || (cK = {
```

#### 62. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L1048` → after: `L952`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R952) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L952)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/controller.js#L952) · [Before (L1048)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/controller.js#L1048)

```diff
-             scrollGroup: null !== (wh = null === fh || void 0 === fh ? void 0 : fh.group) && void 0 !== wh ? wh : null,
+             scrollGroup: null !== (YK = null === RK || void 0 === RK ? void 0 : RK.group) && void 0 !== YK ? YK : null,
```

#### 63. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L1050` → after: `L954`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R954) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L954)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/controller.js#L954) · [Before (L1050)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/controller.js#L1050)

```diff
-             clip: null !== (lh = null === fh || void 0 === fh ? void 0 : fh.box) && void 0 !== lh ? lh : null,
+             clip: null !== (qK = null === RK || void 0 === RK ? void 0 : RK.box) && void 0 !== qK ? qK : null,
```

#### 64. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L1054` → after: `L958`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R958) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L958)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/controller.js#L958) · [Before (L1054)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/controller.js#L1054)

```diff
-             scrollContainer: null !== (Ch = null === fh || void 0 === fh ? void 0 : fh.container) && void 0 !== Ch ? Ch : null
+             scrollContainer: null !== (gK = null === RK || void 0 === RK ? void 0 : RK.container) && void 0 !== gK ? gK : null
```

#### 65. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L1082` → after: `L986`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R986) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L986)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/controller.js#L986) · [Before (L1082)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/controller.js#L1082)

```diff
-         return null !== (hh = null === (bh = this.latched) || void 0 === bh ? void 0 : bh.hold) && void 0 !== hh ? hh : null
+         return null !== (KK = null === (wK = this.latched) || void 0 === wK ? void 0 : wK.hold) && void 0 !== KK ? KK : null
```

#### 66. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L1088` → after: `L992`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R992) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L992)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/controller.js#L992) · [Before (L1088)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/controller.js#L1088)

```diff
-     var db = Bh(13417);
+     var Cw = iK(13689);
```

#### 67. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L1112` → after: `L1016`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R1016) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L1016)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/controller.js#L1016) · [Before (L1112)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/controller.js#L1112)

```diff
-           Oh = `${Vh}|${Math.round(xh.clientX)},${Math.round(xh.clientY)}`,
+           XK = `${aK}|${Math.round(pK.clientX)},${Math.round(pK.clientY)}`,
```

#### 68. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L1120` → after: `L1024`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R1024) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L1024)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/controller.js#L1024) · [Before (L1120)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/controller.js#L1120)

```diff
-         if (vh) return void("element" === kh.kind ? (0, gh.o)(kh.element, kh.element, Jb(xh)) : hh.hover(null, xh));
+         if (VK) return void("element" === AK.kind ? (0, dK.r)(AK.element, AK.element, Jw(pK)) : KK.hover(null, pK));
```

#### 69. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L1123` → after: `L1027`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R1027) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L1027)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/controller.js#L1027) · [Before (L1123)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/controller.js#L1123)

```diff
-         "element" === oh.kind ? (0, gh.o)(oh.element, Wh, Jb(xh)) : Wh && (0, gh.o)(null, Wh, Jb(xh))
+         "element" === UK.kind ? (0, dK.r)(UK.element, vK, Jw(pK)) : vK && (0, dK.r)(null, vK, Jw(pK))
```

#### 70. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L1133` → after: `L1037`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R1037) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L1037)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/controller.js#L1037) · [Before (L1133)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/controller.js#L1133)

```diff
-         "element" === hh.kind && (0, gh.o)(hh.element, bh, Jb(Bh))
+         "element" === KK.kind && (0, dK.r)(KK.element, wK, Jw(iK))
```

#### 71. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L1152` → after: `L1056`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R1056) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L1056)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/controller.js#L1056) · [Before (L1152)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/controller.js#L1152)

```diff
-         return 0 !== (0, Hh.h)(hh, .2).y
+         return 0 !== (0, jK.m)(KK, .2).y
```

#### 72. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L1172` → after: `L1076`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R1076) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L1076)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/controller.js#L1076) · [Before (L1172)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/controller.js#L1172)

```diff
-     var Fb = Bh(13426);
+     var ew = iK(13691);
```

#### 73. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L1205` → after: `L1109`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R1109) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L1109)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/controller.js#L1109) · [Before (L1205)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/controller.js#L1205)

```diff
-         return hh = (0, nh.j)("inventory"), !eb.map(nh.j).includes(hh) && !(0, Hh.A)(hh);
+         return KK = (0, WK.e)("inventory"), !Sw.map(WK.e).includes(KK) && !(0, jK.I)(KK);
```

#### 74. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L1252` → after: `L1156`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R1156) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L1156)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/controller.js#L1156) · [Before (L1252)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/controller.js#L1252)

```diff
-               for (const Bh of oh.querySelectorAll(`${Tb}:first-child`)) {
+               for (const iK of UK.querySelectorAll(`${sw}:first-child`)) {
```

#### 75. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L1270` → after: `L1174`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R1174) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L1174)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/controller.js#L1174) · [Before (L1270)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/controller.js#L1270)

```diff
-                   Xh = fh && !Vh.has(fh.container) ? fh : null;
+                   cK = RK && !aK.has(RK.container) ? RK : null;
```

#### 76. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L1275` → after: `L1179`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R1179) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L1179)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/controller.js#L1179) · [Before (L1275)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/controller.js#L1275)

```diff
-                   scrollGroup: null !== (vh = null === Xh || void 0 === Xh ? void 0 : Xh.group) && void 0 !== vh ? vh : null,
+                   scrollGroup: null !== (VK = null === cK || void 0 === cK ? void 0 : cK.group) && void 0 !== VK ? VK : null,
```

#### 77. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L1277` → after: `L1181`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R1181) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L1181)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/controller.js#L1181) · [Before (L1277)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/controller.js#L1277)

```diff
-                   clip: null !== (Zh = null === Xh || void 0 === Xh ? void 0 : Xh.box) && void 0 !== Zh ? Zh : null,
+                   clip: null !== (rK = null === cK || void 0 === cK ? void 0 : cK.box) && void 0 !== rK ? rK : null,
```

#### 78. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L1281` → after: `L1185`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R1185) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L1185)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/controller.js#L1185) · [Before (L1281)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/controller.js#L1281)

```diff
-                   scrollContainer: null !== (Rh = null === Xh || void 0 === Xh ? void 0 : Xh.container) && void 0 !== Rh ? Rh : null
+                   scrollContainer: null !== (QK = null === cK || void 0 === cK ? void 0 : cK.container) && void 0 !== QK ? QK : null
```

#### 79. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L1329-L1330` → after: `L1233-L1234`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R1233) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L1233-L1234)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/controller.js#L1233-L1234) · [Before (L1329-L1330)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/controller.js#L1329-L1330)

```diff
-           this.focused = null, this.focusTarget = null, this.lastRect = null, this.panelMemory = new Map, this.reopenSlotIdx = null, this.dpadTimers = new Map(Hh.x.map((hh => [hh, (0, th.e)(Hh.y)]))), this.stickRepeat = new Hh.c((0, th.e)(Hh.bb)), this.pageUpTimer = (0, th.e)(Hh. … [truncated]
-             this.endInteraction((0, Dh.f)()), (0, Dh.h)() || this.forgetSurface()
+           this.focused = null, this.focusTarget = null, this.lastRect = null, this.panelMemory = new Map, this.reopenSlotIdx = null, this.dpadTimers = new Map(jK.D.map((KK => [KK, (0, tK.b)(jK.G)]))), this.stickRepeat = new jK.c((0, tK.b)(jK.ib)), this.pageUpTimer = (0, tK.b)(jK. … [truncated]
+             this.endInteraction((0, xK.d)()), (0, xK.e)() || this.forgetSurface()
```

#### 80. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L1333` → after: `L1237`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R1237) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L1237)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/controller.js#L1237) · [Before (L1333)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/controller.js#L1333)

```diff
-             this.reopenSlotIdx = null !== (hh = this.focused ? lb(this.focused).idx : null) && void 0 !== hh ? hh : this.reopenSlotIdx, this.focused = null, this.focusTarget = null, this.lastRect = null, this.placeAfterCategory = null, (0, Dh.p)(), this.panelMemory.clear(), this. … [truncated]
+             this.reopenSlotIdx = null !== (KK = this.focused ? gw(this.focused).idx : null) && void 0 !== KK ? KK : this.reopenSlotIdx, this.focused = null, this.focusTarget = null, this.lastRect = null, this.placeAfterCategory = null, (0, xK.o)(), this.panelMemory.clear(), this. … [truncated]
```

#### 81. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L1338-L1339` → after: `L1242-L1243`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R1242) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L1242-L1243)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/controller.js#L1242-L1243) · [Before (L1338-L1339)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/controller.js#L1338-L1339)

```diff
-           }, this.shouldBlockRealPointer = hh => hh.isTrusted && !(0, Xh.o)(hh) && this.isShowing(), this.noteRealPointer = hh => {
-             hh instanceof MouseEvent && hh.isTrusted && !(0, Xh.o)(hh) && (this.lastRealPointer ??= {
+           }, this.shouldBlockRealPointer = KK => KK.isTrusted && !(0, cK.q)(KK) && this.isShowing(), this.noteRealPointer = KK => {
+             KK instanceof MouseEvent && KK.isTrusted && !(0, cK.q)(KK) && (this.lastRealPointer ??= {
```

#### 82. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L1345` → after: `L1249`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R1249) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L1249)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/controller.js#L1249) · [Before (L1345)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/controller.js#L1345)

```diff
-             return hh === (0, nh.j)("inventoryClose") ? !(null !== (bh = (0, Dh.f)()) && void 0 !== bh && bh.isHolding()) : !(hh !== (0, nh.j)("inventory") || !Gb()) || ((0, Hh.A)(hh) ? this.isNavButton(hh) : jb.some((bh => (0, nh.j)(bh) === hh)))
+             return KK === (0, WK.e)("inventoryClose") ? !(null !== (wK = (0, xK.d)()) && void 0 !== wK && wK.isHolding()) : !(KK !== (0, WK.e)("inventory") || !mw()) || ((0, jK.I)(KK) ? this.isNavButton(KK) : zw.some((wK => (0, WK.e)(wK) === KK)))
```

#### 83. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L1350-L1351` → after: `L1254-L1255`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R1254) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L1254-L1255)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/controller.js#L1254-L1255) · [Before (L1350-L1351)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/controller.js#L1350-L1351)

```diff
-           const Oh = (0, Dh.f)();
-           if (!(0, Th.h)()) return void(this.wasShowing && (this.endInteraction(Oh), this.rehoverRealPointer()));
+           const XK = (0, xK.d)();
+           if (!(0, sK.l)()) return void(this.wasShowing && (this.endInteraction(XK), this.rehoverRealPointer()));
```

#### 84. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L1359` → after: `L1263`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R1263) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L1263)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/controller.js#L1263) · [Before (L1359)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/controller.js#L1359)

```diff
-             Hh = null !== (bh = null === (Bh = Rh.actionElement) || void 0 === Bh ? void 0 : Bh.querySelector(".DoCraftItem")) && void 0 !== bh ? bh : Rh.actionElement;
+             jK = null !== (wK = null === (iK = QK.actionElement) || void 0 === iK ? void 0 : iK.querySelector(".DoCraftItem")) && void 0 !== wK ? wK : QK.actionElement;
```

#### 85. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L1370` → after: `L1274`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R1274) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L1274)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/controller.js#L1274) · [Before (L1370)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/controller.js#L1370)

```diff
-             pressed: hh.isHeld((0, nh.j)("inventoryPrimary"))
+             pressed: KK.isHeld((0, WK.e)("inventoryPrimary"))
```

#### 86. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L1386` → after: `L1290`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R1290) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L1290)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/controller.js#L1290) · [Before (L1386)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/controller.js#L1386)

```diff
-             pressHints: null !== (xh = null === (Vh = Rh.press) || void 0 === Vh ? void 0 : Vh.hints) && void 0 !== xh ? xh : null,
+             pressHints: null !== (pK = null === (aK = QK.press) || void 0 === aK ? void 0 : aK.hints) && void 0 !== pK ? pK : null,
```

#### 87. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L1398` → after: `L1302`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R1302) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L1302)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/controller.js#L1302) · [Before (L1398)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/controller.js#L1398)

```diff
-           const Bh = (0, Th.b)();
+           const iK = (0, sK.e)();
```

#### 88. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L1402` → after: `L1306`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R1306) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L1306)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/controller.js#L1306) · [Before (L1402)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/controller.js#L1402)

```diff
-           this.setFocus(null !== (bh = Rb(Bh, xh)) && void 0 !== bh ? bh : hh ? Ob(Bh, xh, (hh => {
+           this.setFocus(null !== (wK = Qw(iK, pK)) && void 0 !== wK ? wK : KK ? Xw(iK, pK, (KK => {
```

#### 89. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L1417` → after: `L1321`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R1321) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L1321)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/controller.js#L1321) · [Before (L1417)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/controller.js#L1417)

```diff
-           if (!hh || "keyboardMouse" !== Zh.d.get("activeInputDevice")) return;
+           if (!KK || "keyboardMouse" !== rK.e.get("activeInputDevice")) return;
```

#### 90. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L1419` → after: `L1323`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R1323) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L1323)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/controller.js#L1323) · [Before (L1419)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/controller.js#L1419)

```diff
-           bh && (0, gh.o)(null, bh, hh)
+           wK && (0, dK.r)(null, wK, KK)
```

#### 91. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L1424` → after: `L1328`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R1328) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L1328)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/controller.js#L1328) · [Before (L1424)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/controller.js#L1424)

```diff
-           this.stickRepeat.reset(), this.pageUpTimer.reset(), this.pageDownTimer.reset(), this.hover.clear(hh), this.ring.hide(), this.releasePointer(), this.publishState(db.e)
+           this.stickRepeat.reset(), this.pageUpTimer.reset(), this.pageDownTimer.reset(), this.hover.clear(KK), this.ring.hide(), this.releasePointer(), this.publishState(Cw.d)
```

#### 92. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L1432` → after: `L1336`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R1336) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L1336)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/controller.js#L1336) · [Before (L1432)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/controller.js#L1432)

```diff
-           return this.focused && null !== (hh = this.getTargets().byElement.get(this.focused)) && void 0 !== hh ? hh : null
+           return this.focused && null !== (KK = this.getTargets().byElement.get(this.focused)) && void 0 !== KK ? KK : null
```

#### 93. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L1460` → after: `L1364`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R1364) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L1364)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/controller.js#L1364) · [Before (L1460)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/controller.js#L1460)

```diff
-               })(bh, (0, Dh.f)()),
+               })(wK, (0, xK.d)()),
```

#### 94. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L1463` → after: `L1367`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R1367) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L1367)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/controller.js#L1367) · [Before (L1463)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/controller.js#L1463)

```diff
-             Vh = null !== hh || void 0 !== vh, xh = null !== (kh = null !== (Oh = null !== hh && void 0 !== hh ? hh : vh) && void 0 !== Oh ? Oh : Zh && Bh.get(Zh)) && void 0 !== kh ? kh : nb(bh)
+             aK = null !== KK || void 0 !== VK, pK = null !== (AK = null !== (XK = null !== KK && void 0 !== KK ? KK : VK) && void 0 !== XK ? XK : rK && iK.get(rK)) && void 0 !== AK ? AK : Ww(wK)
```

#### 95. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L1471` → after: `L1375`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R1375) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L1375)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/controller.js#L1375) · [Before (L1471)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/controller.js#L1471)

```diff
-               xh = (0, Qh.m)(bh),
+               pK = (0, HK.k)(wK),
```

#### 96. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L1506` → after: `L1410`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R1410) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L1410)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/controller.js#L1410) · [Before (L1506)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/controller.js#L1506)

```diff
-           this.focusTarget = bh, (null === bh || void 0 === bh ? void 0 : bh.element) !== this.focused && (this.focused = null !== (hh = null === bh || void 0 === bh ? void 0 : bh.element) && void 0 !== hh ? hh : null, bh && (this.panelMemory.set(bh.panel, bh.element), this.lastR … [truncated]
+           this.focusTarget = wK, (null === wK || void 0 === wK ? void 0 : wK.element) !== this.focused && (this.focused = null !== (KK = null === wK || void 0 === wK ? void 0 : wK.element) && void 0 !== KK ? KK : null, wK && (this.panelMemory.set(wK.panel, wK.element), this.lastR … [truncated]
```

#### 97. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L1549` → after: `L1453`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R1453) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L1453)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/controller.js#L1453) · [Before (L1549)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/controller.js#L1549)

```diff
-             return null !== (xh = kb(Vh, bh, Bh)) && void 0 !== xh ? xh : Ob(hh, bh)
+             return null !== (pK = Aw(aK, wK, iK)) && void 0 !== pK ? pK : Xw(KK, wK)
```

#### 98. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L1554` → after: `L1458`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R1458) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L1458)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/controller.js#L1458) · [Before (L1554)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/controller.js#L1554)

```diff
-           return !Db.some((bh => (0, nh.j)(bh) === hh)) && !(hh === (0, nh.j)("inventory") && Gb())
+           return !yw.some((wK => (0, WK.e)(wK) === KK)) && !(KK === (0, WK.e)("inventory") && mw())
```

#### 99. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L1563` → after: `L1467`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R1467) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L1467)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/controller.js#L1467) · [Before (L1563)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/controller.js#L1563)

```diff
-           for (const Zh of Hh.x) {
+           for (const rK of jK.D) {
```

#### 100. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L1569-L1570` → after: `L1473-L1474`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R1473) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L1473-L1474)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/controller.js#L1473-L1474) · [Before (L1569-L1570)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/controller.js#L1569-L1570)

```diff
-             const bh = ((hh, bh, Bh, xh) => "hybrid" !== hh ? "cursor" === hh : !xh && (bh || Bh))(Bh, null !== this.pointer, kh, null !== Vh);
-             return bh && !this.pointer && this.engagePointer(), void(this.pointer && this.moveCursor(hh, "cursor" === Bh ? xh : {
+             const wK = ((KK, wK, iK, pK) => "hybrid" !== KK ? "cursor" === KK : !pK && (wK || iK))(iK, null !== this.pointer, AK, null !== aK);
+             return wK && !this.pointer && this.engagePointer(), void(this.pointer && this.moveCursor(KK, "cursor" === iK ? pK : {
```

#### 101. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L1575-L1576` → after: `L1479-L1480`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R1479) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L1479-L1480)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/controller.js#L1479-L1480) · [Before (L1575-L1576)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/controller.js#L1575-L1576)

```diff
-           const Oh = (0, Hh.h)(hh.leftStick, (0, Wh.g)().moveDeadzone),
-             vh = this.stickRepeat.update(kh ? (0, Hh.eb)(Oh) : null, bh);
+           const XK = (0, jK.m)(KK.leftStick, (0, vK.g)().moveDeadzone),
+             VK = this.stickRepeat.update(AK ? (0, jK.kb)(XK) : null, wK);
```

#### 102. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L1587-L1588` → after: `L1491-L1492`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R1491) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L1491-L1492)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/controller.js#L1491-L1492) · [Before (L1587-L1588)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/controller.js#L1587-L1588)

```diff
-           const hh = (0, Dh.p)();
-           hh && (this.targets.invalidate(), this.setFocus((0, Dh.e)(this.getTargets().targets, hh)))
+           const KK = (0, xK.o)();
+           KK && (this.targets.invalidate(), this.setFocus((0, xK.c)(this.getTargets().targets, KK)))
```

#### 103. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L1592-L1593` → after: `L1496-L1497`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R1496) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L1496-L1497)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/controller.js#L1496-L1497) · [Before (L1592-L1593)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/controller.js#L1592-L1593)

```diff
-           const Vh = hh.wasPressed((0, nh.j)("inventoryPanelPrevious")),
-             kh = hh.wasPressed((0, nh.j)("inventoryPanelNext"));
+           const aK = KK.wasPressed((0, WK.e)("inventoryPanelPrevious")),
+             AK = KK.wasPressed((0, WK.e)("inventoryPanelNext"));
```

#### 104. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L1605` → after: `L1509`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R1509) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L1509)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/controller.js#L1509) · [Before (L1605)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/controller.js#L1605)

```diff
-           })(Oh, fb), Rh = null !== (bh = null === (Bh = this.focusTarget) || void 0 === Bh ? void 0 : Bh.panel) && void 0 !== bh ? bh : null, oh = kh ? 1 : -1, 0 === Zh.length ? null : Zh[uh(null === Rh ? -1 : Zh.indexOf(Rh), Zh.length, oh)]);
+           })(XK, Rw), QK = null !== (wK = null === (iK = this.focusTarget) || void 0 === iK ? void 0 : iK.panel) && void 0 !== wK ? wK : null, UK = AK ? 1 : -1, 0 === rK.length ? null : rK[BK(null === QK ? -1 : rK.indexOf(QK), rK.length, UK)]);
```

#### 105. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L1610` → after: `L1514`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R1514) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L1514)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/controller.js#L1514) · [Before (L1610)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/controller.js#L1610)

```diff
-             Hh = null !== (xh = Th.find((hh => hh.element === Wh && hh.visible))) && void 0 !== xh ? xh : Pb(Th, (0, Dh.f)());
+             jK = null !== (pK = sK.find((KK => KK.element === vK && KK.visible))) && void 0 !== pK ? pK : Gw(sK, (0, xK.d)());
```

#### 106. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L1614-L1615` → after: `L1518-L1519`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R1518) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L1518-L1519)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/controller.js#L1518-L1519) · [Before (L1614-L1615)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/controller.js#L1614-L1615)

```diff
-           const Bh = (0, nh.j)("menuPageUp"),
-             xh = (0, nh.j)("menuPageDown"),
+           const iK = (0, WK.e)("menuPageUp"),
+             pK = (0, WK.e)("menuPageDown"),
```

#### 107. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L1620` → after: `L1524`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R1524) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L1524)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/controller.js#L1524) · [Before (L1620)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/controller.js#L1620)

```diff
-           if (!hh.wasPressed(kh ? xh : Bh) && this.hasCategories) return;
+           if (!KK.wasPressed(AK ? pK : iK) && this.hasCategories) return;
```

#### 108. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L1626` → after: `L1530`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R1530) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L1530)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/controller.js#L1530) · [Before (L1626)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/controller.js#L1626)

```diff
-               return (0, gh.n)(xh, (0, gh.C)(xh)), !0
+               return (0, dK.p)(pK, (0, dK.A)(pK)), !0
```

#### 109. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L1630` → after: `L1534`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R1534) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L1534)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/controller.js#L1534) · [Before (L1630)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/controller.js#L1630)

```diff
-             const hh = null !== (vh = null === (Zh = this.focusTarget) || void 0 === Zh ? void 0 : Zh.scrollGroup) && void 0 !== vh ? vh : null,
+             const KK = null !== (VK = null === (rK = this.focusTarget) || void 0 === rK ? void 0 : rK.scrollGroup) && void 0 !== VK ? VK : null,
```

#### 110. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L1639` → after: `L1543`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R1543) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L1543)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/controller.js#L1543) · [Before (L1639)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/controller.js#L1639)

```diff
-           } = this.getTargets(), oh = this.currentTarget(), Wh = oh && Lb(oh) ? oh : Rh.find((hh => Lb(hh) && hh.visible));
+           } = this.getTargets(), UK = this.currentTarget(), vK = UK && Nw(UK) ? UK : QK.find((KK => Nw(KK) && KK.visible));
```

#### 111. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L1645` → after: `L1549`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R1549) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L1549)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/controller.js#L1549) · [Before (L1645)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/controller.js#L1645)

```diff
-               Oh = Vh.y + ("Down" === Bh ? xh : -xh);
+               XK = aK.y + ("Down" === iK ? pK : -pK);
```

#### 112. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L1657` → after: `L1561`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R1561) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L1561)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/controller.js#L1561) · [Before (L1657)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/controller.js#L1657)

```diff
-           this.setFocus(null !== Th && void 0 !== Th ? Th : Wh)
+           this.setFocus(null !== sK && void 0 !== sK ? sK : vK)
```

#### 113. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L1664` → after: `L1568`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R1568) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L1568)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/controller.js#L1568) · [Before (L1664)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/controller.js#L1664)

```diff
-           } = this.getTargets(), Zh = this.pointer, Rh = !Zh && this.focusTarget && Lb(this.focusTarget) ? this.focusTarget.scrollContainer : null, nh = Zh && (null === (bh = vh.find((hh => hh.clip && Zb(hh.clip, Zh)))) || void 0 === bh ? void 0 : bh.scrollContainer), oh = null ! … [truncated]
+           } = this.getTargets(), rK = this.pointer, QK = !rK && this.focusTarget && Nw(this.focusTarget) ? this.focusTarget.scrollContainer : null, WK = rK && (null === (wK = VK.find((KK => KK.clip && rw(KK.clip, rK)))) || void 0 === wK ? void 0 : wK.scrollContainer), UK = null ! … [truncated]
```

#### 114. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L1669` → after: `L1573`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R1573) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L1573)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/controller.js#L1573) · [Before (L1669)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/controller.js#L1669)

```diff
-           const Th = (0, Qh.m)(oh),
+           const sK = (0, HK.k)(UK),
```

#### 115. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L1684` → after: `L1588`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R1588) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L1588)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/controller.js#L1588) · [Before (L1684)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/controller.js#L1684)

```diff
-           }, xh = this.focused ? mb(this.focused) : null, Vh = xh ? (0, Fb.d)(xh) : null;
+           }, pK = this.focused ? Yw(this.focused) : null, aK = pK ? (0, ew.b)(pK) : null;
```

#### 116. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L1700` → after: `L1604`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R1604) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L1604)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/controller.js#L1604) · [Before (L1700)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/controller.js#L1700)

```diff
-               const kh = (0, nh.j)(Vh);
+               const AK = (0, WK.e)(aK);
```

#### 117. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L1713-L1714` → after: `L1617-L1618`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R1617) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L1617-L1618)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/controller.js#L1617-L1618) · [Before (L1713-L1714)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/controller.js#L1713-L1714)

```diff
-           const xh = hh.wasPressed((0, nh.j)("inventoryPrimary")) || hh.wasPressed((0, nh.j)("inventoryHotbarSwap"));
-           if (!xh && !hh.wasPressed((0, nh.j)("inventoryClose")) && !bh.isHolding()) return !(hh.wasPressed((0, nh.j)("inventory")) && Gb());
+           const pK = KK.wasPressed((0, WK.e)("inventoryPrimary")) || KK.wasPressed((0, WK.e)("inventoryHotbarSwap"));
+           if (!pK && !KK.wasPressed((0, WK.e)("inventoryClose")) && !wK.isHolding()) return !(KK.wasPressed((0, WK.e)("inventory")) && mw());
```

#### 118. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L1725` → after: `L1629`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R1629) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L1629)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/controller.js#L1629) · [Before (L1725)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/controller.js#L1725)

```diff
-           } = this.getTargets(), Vh = document.querySelector(qb), kh = null !== (bh = Vh && xh.get(Vh)) && void 0 !== bh ? bh : Bh.find((hh => "hotbar" === hh.panel));
+           } = this.getTargets(), aK = document.querySelector(Fw), AK = null !== (wK = aK && pK.get(aK)) && void 0 !== wK ? wK : iK.find((KK => "hotbar" === KK.panel));
```

#### 119. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L1735` → after: `L1639`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R1639) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L1639)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/controller.js#L1639) · [Before (L1735)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/controller.js#L1735)

```diff
-           const xh = (0, nh.j)("inventoryDrop");
+           const pK = (0, WK.e)("inventoryDrop");
```

#### 120. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L1743` → after: `L1647`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R1647) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L1647)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/controller.js#L1647) · [Before (L1743)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/controller.js#L1743)

```diff
-             return void(hh && (this.dropFrom(hh, !1, Bh), this.dropLatch.press(hh, this.focusKey(), bh, fh.e[(0, Wh.g)().tapHoldTime].dropStackMs), this.afterAction()))
+             return void(KK && (this.dropFrom(KK, !1, iK), this.dropLatch.press(KK, this.focusKey(), wK, RK.b[(0, vK.g)().tapHoldTime].dropStackMs), this.afterAction()))
```

#### 121. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L1747` → after: `L1651`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R1651) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L1651)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/controller.js#L1651) · [Before (L1747)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/controller.js#L1747)

```diff
-           kh && ((hh, bh, Bh) => "held" === hh.kind ? bh : !bh && Bh(hh.idx))(kh, Bh.isHolding(), Bh.hasItemAt) && (this.dropFrom(kh, !0, Bh), this.afterAction())
+           AK && ((KK, wK, iK) => "held" === KK.kind ? wK : !wK && iK(KK.idx))(AK, iK.isHolding(), iK.hasItemAt) && (this.dropFrom(AK, !0, iK), this.afterAction())
```

#### 122. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L1788` → after: `L1692`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R1692) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L1692)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/controller.js#L1692) · [Before (L1788)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/controller.js#L1788)

```diff
-               (0, gh.n)(kh, (0, gh.C)(kh));
+               (0, dK.p)(AK, (0, dK.A)(AK));
```

#### 123. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L1791` → after: `L1695`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R1695) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L1695)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/controller.js#L1695) · [Before (L1791)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/controller.js#L1791)

```diff
-               (0, gh.O)(kh) && (0, gh.K)(kh);
+               (0, dK.P)(AK) && (0, dK.M)(AK);
```

#### 124. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L1822` → after: `L1726`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R1726) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L1726)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/controller.js#L1726) · [Before (L1822)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/controller.js#L1822)

```diff
-           })(hh, this.state) || (this.state = hh, Rh.i.OW(db.g, hh))
+           })(KK, this.state) || (this.state = KK, QK.m.OU(Cw.e, KK))
```

#### 125. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L1826-L1830` → after: `L1730-L1733`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R1730) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L1730-L1733)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/controller.js#L1730-L1733) · [Before (L1826-L1830)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/controller.js#L1826-L1830)

```diff
-     var Mb = Bh(13429),
-       Eb = Bh(2236),
-       ub = Bh(429),
-       hB = Bh(2129),
-       bB = Bh(1334),
+     var nw = iK(13697),
+       Bw = iK(2328),
+       Ki = iK(438),
+       wi = iK(2190),
```

#### 126. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L1832-L1835` → after: `L1735-L1739`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R1735) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L1735-L1739)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/controller.js#L1735-L1739) · [Before (L1832-L1835)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/controller.js#L1832-L1835)

```diff
-       xB = Bh(2678),
-       VB = Bh(4922),
-       kB = Bh(4905),
-       OB = Bh(12898);
+       ai = iK(1353),
+       Ai = iK(2765),
+       Xi = iK(5063),
+       Vi = iK(5036),
+       ri = iK(13213);
```

#### 127. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L1837` → after: `L1741`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R1741) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L1741)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/controller.js#L1741) · [Before (L1837)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/controller.js#L1837)

```diff
-       ZB = hh => hh instanceof HTMLElement && (0, jh.p)(hh) && !(0, jh.u)(hh),
+       Wi = KK => KK instanceof HTMLElement && (0, yK.m)(KK) && !(0, yK.s)(KK),
```

#### 128. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L1841` → after: `L1745`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R1745) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L1745)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/controller.js#L1745) · [Before (L1841)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/controller.js#L1841)

```diff
-         for (const Vh of null !== (Bh = null === (xh = hh.parentElement) || void 0 === xh ? void 0 : xh.children) && void 0 !== Bh ? Bh : []) {
+         for (const aK of null !== (iK = null === (pK = KK.parentElement) || void 0 === pK ? void 0 : pK.children) && void 0 !== iK ? iK : []) {
```

#### 129. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L1900` → after: `L1804`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R1804) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L1804)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/controller.js#L1804) · [Before (L1900)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/controller.js#L1900)

```diff
-           xh[Bh] && !(Vh ? kh : Oh) || vh.add(Bh)
+           pK[iK] && !(aK ? AK : XK) || VK.add(iK)
```

#### 130. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L1969-L1971` → after: `L1873-L1875`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R1873) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L1873-L1875)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/controller.js#L1873-L1875) · [Before (L1969-L1971)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/controller.js#L1969-L1971)

```diff
-     var YB = Bh(2249),
-       QB = Bh(13432),
-       LB = Bh(13438);
+     var Ni = iK(2344),
+       bi = iK(13704),
+       Ci = iK(13707);
```

#### 131. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L1973-L1980` → after: `L1877-L1884`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R1877) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L1877-L1884)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/controller.js#L1877-L1884) · [Before (L1973-L1980)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/controller.js#L1973-L1980)

```diff
-         if ("death" !== hh || "inGame" !== Zh.d.get("gameState") || "off" === (0, Wh.g)().quickChat || null === (0, YB.e)()) return !1;
-         const bh = (0, nh.j)("chat");
-         return bh !== (0, nh.j)("menuConfirm") && bh !== (0, nh.j)("menuBack")
-       },
-       dB = new QB.e;
-     var IB = Bh(7139),
-       JB = Bh(13446),
-       SB = Bh(13452);
+         if ("death" !== KK || "inGame" !== rK.e.get("gameState") || "off" === (0, vK.g)().quickChat || null === (0, Ni.d)()) return !1;
+         const wK = (0, WK.e)("chat");
+         return wK !== (0, WK.e)("menuConfirm") && wK !== (0, WK.e)("menuBack")
+       },
+       Ji = new bi.d;
+     var Mi = iK(7330),
+       Oi = iK(13716),
+       di = iK(13721);
```

#### 132. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L1983` → after: `L1887`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R1887) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L1887)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/controller.js#L1887) · [Before (L1983)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/controller.js#L1983)

```diff
-         for (const Bh of hh.querySelectorAll("[data-pad-tabs]"))(0, jh.p)(Bh) && (!bh || Number(Bh.dataset.padTabs) < Number(bh.dataset.padTabs)) && (bh = Bh);
+         for (const iK of KK.querySelectorAll("[data-pad-tabs]"))(0, yK.m)(iK) && (!wK || Number(iK.dataset.padTabs) < Number(wK.dataset.padTabs)) && (wK = iK);
```

#### 133. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L1992` → after: `L1896`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R1896) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L1896)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/controller.js#L1896) · [Before (L1992)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/controller.js#L1992)

```diff
-               for (const xh of (0, jh.i)(bh)) {
+               for (const pK of (0, yK.g)(wK)) {
```

#### 134. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L2008` → after: `L1912`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R1912) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L1912)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/controller.js#L1912) · [Before (L2008)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/controller.js#L2008)

```diff
-         })([...Bh.querySelectorAll("[data-pad-tab]")].filter((hh => (0, jh.p)(hh) && !(0, jh.u)(hh))), xh);
+         })([...iK.querySelectorAll("[data-pad-tab]")].filter((KK => (0, yK.m)(KK) && !(0, yK.s)(KK))), pK);
```

#### 135. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L2010` → after: `L1914`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R1914) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L1914)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/controller.js#L1914) · [Before (L2010)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/controller.js#L2010)

```diff
-         const Oh = null !== (Vh = null === hh || void 0 === hh ? void 0 : hh.getFocused()) && void 0 !== Vh ? Vh : null,
+         const XK = null !== (aK = null === KK || void 0 === KK ? void 0 : KK.getFocused()) && void 0 !== aK ? aK : null,
```

#### 136. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L2013` → after: `L1917`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R1917) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L1917)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/controller.js#L1917) · [Before (L2013)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/controller.js#L2013)

```diff
-         (0, gh.e)(kh), hh && (Zh ? NB(hh, bh, Zh, Bh) : hh.setFocus(kh, {
+         (0, dK.b)(AK), KK && (rK ? ei(KK, wK, rK, iK) : KK.setFocus(AK, {
```

#### 137. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L2019-L2022` → after: `L1923-L1926`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R1923) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L1923-L1926)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/controller.js#L1923-L1926) · [Before (L2019-L2022)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/controller.js#L2019-L2022)

```diff
-         const Bh = (0, Qh.m)(null !== (bh = (0, Qh.i)(hh, "x")) && void 0 !== bh ? bh : hh),
-           xh = (0, jh.g)(hh).filter((hh => !(0, jh.u)(hh))),
-           Vh = xh.filter((hh => (0, Qh.q)(hh.getBoundingClientRect(), Bh)));
-         return (Vh.length > 0 ? Vh : xh).sort(((hh, bh) => CB(hh.getBoundingClientRect(), bh.getBoundingClientRect())))
+         const iK = (0, HK.k)(null !== (wK = (0, HK.g)(KK, "x")) && void 0 !== wK ? wK : KK),
+           pK = (0, yK.d)(KK).filter((KK => !(0, yK.s)(KK))),
+           aK = pK.filter((KK => (0, HK.o)(KK.getBoundingClientRect(), iK)));
+         return (aK.length > 0 ? aK : pK).sort(((KK, wK) => Li(KK.getBoundingClientRect(), wK.getBoundingClientRect())))
```

#### 138. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L2025` → after: `L1929`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R1929) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L1929)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/controller.js#L1929) · [Before (L2025)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/controller.js#L2025)

```diff
-         const xh = [...bh.querySelectorAll("[data-pad-row]")].filter(jh.p),
+         const pK = [...wK.querySelectorAll("[data-pad-row]")].filter(yK.m),
```

#### 139. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L2048` → after: `L1952`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R1952) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L1952)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/controller.js#L1952) · [Before (L2048)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/controller.js#L2048)

```diff
-         const kh = null !== (xh = null === hh || void 0 === hh ? void 0 : hh.getFocused()) && void 0 !== xh ? xh : null,
+         const AK = null !== (pK = null === KK || void 0 === KK ? void 0 : KK.getFocused()) && void 0 !== pK ? pK : null,
```

#### 140. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L2050` → after: `L1954`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R1954) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L1954)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/controller.js#L1954) · [Before (L2050)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/controller.js#L2050)

```diff
-           vh = null !== (Vh = kh ? (0, Qh.i)(kh, Oh, bh) : null) && void 0 !== Vh ? Vh : (0, Qh.f)(bh, Oh);
+           VK = null !== (aK = AK ? (0, HK.g)(AK, XK, wK) : null) && void 0 !== aK ? aK : (0, HK.e)(wK, XK);
```

#### 141. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L2052-L2055` → after: `L1956-L1959`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R1956) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L1956-L1959)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/controller.js#L1956-L1959) · [Before (L2052-L2055)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/controller.js#L2052-L2055)

```diff
-         const Zh = kh ? (0, gh.C)(kh) : null;
-         if ((0, Qh.u)(vh, Oh, Bh * ("y" === Oh ? vh.clientHeight : vh.clientWidth) * .85), !hh || !Zh) return;
-         const Rh = (0, Qh.m)(vh),
-           nh = hh.getEnabledCandidates(bh).filter((hh => vh.contains(hh) && (0, Qh.q)(hh.getBoundingClientRect(), Rh))),
+         const rK = AK ? (0, dK.A)(AK) : null;
+         if ((0, HK.q)(VK, XK, iK * ("y" === XK ? VK.clientHeight : VK.clientWidth) * .85), !KK || !rK) return;
+         const QK = (0, HK.k)(VK),
+           WK = KK.getEnabledCandidates(wK).filter((KK => VK.contains(KK) && (0, HK.o)(KK.getBoundingClientRect(), QK))),
```

#### 142. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L2069` → after: `L1973`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R1973) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L1973)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/controller.js#L1973) · [Before (L2069)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/controller.js#L2069)

```diff
-           vh = lB((0, gh.C)(kh), Oh.map((hh => hh.getBoundingClientRect()))),
+           VK = Ii((0, dK.A)(AK), XK.map((KK => KK.getBoundingClientRect()))),
```

#### 143. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L2071` → after: `L1975`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R1975) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L1975)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/controller.js#L1975) · [Before (L2071)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/controller.js#L2071)

```diff
-         return hh.setFocus(null !== Zh && void 0 !== Zh && Zh.isConnected ? Zh : null !== (xh = Oh[vh]) && void 0 !== xh ? xh : null, {
+         return KK.setFocus(null !== rK && void 0 !== rK && rK.isConnected ? rK : null !== (pK = XK[VK]) && void 0 !== pK ? pK : null, {
```

#### 144. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L2076-L2077` → after: `L1980-L1981`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R1980) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L1980-L1981)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/controller.js#L1980-L1981) · [Before (L2076-L2077)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/controller.js#L2076-L2077)

```diff
-         const bh = (0, nh.j)(hh);
-         return (0, Hh.A)(bh) || OB.A.some((hh => (0, nh.j)(hh) === bh)) ? null : bh
+         const wK = (0, WK.e)(KK);
+         return (0, jK.I)(wK) || ri.q.some((KK => (0, WK.e)(KK) === wK)) ? null : wK
```

#### 145. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L2083-L2086` → after: `L1987-L1990`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R1987) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L1987-L1990)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/controller.js#L1987-L1990) · [Before (L2083-L2086)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/controller.js#L2083-L2086)

```diff
-       eB = () => ((0, Mb.c)(), (0, SB.c)("padMenuShortcut")),
-       GB = () => (0, VB.f)(Zh.d.get("gameState"), {
-         lobbyLeaderboardInfo: xB.c.get("lobbyLeaderboardInfo"),
-         lobbyManage: xB.c.get("lobbyManage")
+       Ti = () => ((0, nw.d)(), (0, di.c)("padMenuShortcut")),
+       Gi = () => (0, Xi.f)(rK.e.get("gameState"), {
+         lobbyLeaderboardInfo: Ai.e.get("lobbyLeaderboardInfo"),
+         lobbyManage: Ai.e.get("lobbyManage")
```

#### 146. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L2089-L2091` → after: `L1993-L1995`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R1993) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L1993-L1995)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/controller.js#L1993-L1995) · [Before (L2089-L2091)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/controller.js#L2089-L2091)

```diff
-       PB = hh => null !== (0, JB.e)() && "popup" !== hh.layer.kind && !aB(hh.root) && !yB(hh.root),
-       rB = (0, th.e)(Hh.Y),
-       UB = (0, th.e)(Hh.Y),
+       ki = KK => null !== (0, Oi.d)() && "popup" !== KK.layer.kind && !fi(KK.root) && !Ei(KK.root),
+       li = (0, tK.b)(jK.db),
+       ni = (0, tK.b)(jK.db),
```

#### 147. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L2094-L2095` → after: `L1998-L1999`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R1998) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L1998-L1999)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/controller.js#L1998-L1999) · [Before (L2094-L2095)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/controller.js#L2094-L2095)

```diff
-             const Bh = (0, nh.j)("chat");
-             return pB(bh) && hh.isHeld(Bh) ? "hold" === dB.update(hh.wasPressed(Bh), hh.isHeld(Bh), performance.now(), fh.e[(0, Wh.g)().tapHoldTime].wheelMs) && (oh.b.consumeButton(Bh), Rh.i.OW(LB.g), !0) : (dB.release(), !1)
+             const iK = (0, WK.e)("chat");
+             return Di(wK) && KK.isHeld(iK) ? "hold" === Ji.update(KK.wasPressed(iK), KK.isHeld(iK), performance.now(), RK.b[(0, vK.g)().tapHoldTime].wheelMs) && (UK.b.consumeButton(iK), QK.m.OU(Ci.m), !0) : (Ji.release(), !1)
```

#### 148. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L2102` → after: `L2006`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R2006) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L2006)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/controller.js#L2006) · [Before (L2102)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/controller.js#L2102)

```diff
-           if (bh.wasPressed((0, nh.j)(Oh))) {
+           if (wK.wasPressed((0, WK.e)(XK))) {
```

#### 149. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L2108` → after: `L2012`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R2012) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L2012)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/controller.js#L2012) · [Before (L2108)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/controller.js#L2108)

```diff
-               null !== (Vh = (0, JB.e)()) && void 0 !== Vh && Vh(vh) && hh && bh && NB(hh, xh, bh, null)
+               null !== (aK = (0, Oi.d)()) && void 0 !== aK && aK(VK) && KK && wK && ei(KK, pK, wK, null)
```

#### 150. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L2115` → after: `L2019`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R2019) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L2019)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/controller.js#L2019) · [Before (L2115)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/controller.js#L2115)

```diff
-           const Bh = (0, nh.j)(Oh);
+           const iK = (0, WK.e)(XK);
```

#### 151. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L2119` → after: `L2023`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R2023) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L2023)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/controller.js#L2023) · [Before (L2119)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/controller.js#L2119)

```diff
-         if (jB(bh, "pause")) return kh || (0, hB.u)() && "menu" !== Bh.layer.kind || (0, IB.c)(eB()), !0;
+         if (mi(wK, "pause")) return AK || (0, wi.w)() && "menu" !== iK.layer.kind || (0, Mi.i)(Ti()), !0;
```

#### 152. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L2122-L2123` → after: `L2026-L2027`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R2026) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L2026-L2027)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/controller.js#L2026-L2027) · [Before (L2122-L2123)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/controller.js#L2122-L2123)

```diff
-             const bh = [...hh.querySelectorAll("[data-pad-notifications]")].find(jh.p);
-             bh && (0, gh.e)(bh)
+             const wK = [...KK.querySelectorAll("[data-pad-notifications]")].find(yK.m);
+             wK && (0, dK.b)(wK)
```

#### 153. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L2127-L2129` → after: `L2031-L2033`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R2031) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L2031-L2033)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/controller.js#L2031-L2033) · [Before (L2127-L2129)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/controller.js#L2127-L2129)

```diff
-               Bh = bh ? (0, kB.x)() : null,
-               Vh = hh && bh && null === Bh && (0, BB.o)(bB.f.stack()) ? new Set(hh.getEnabledCandidates(xh)) : null;
-             (0, hB.S)(eB(), bh, Bh), hh && Vh && NB(hh, xh, Vh, null)
+               iK = wK ? (0, Vi.q)() : null,
+               aK = KK && wK && null === iK && (0, ai.n)(ii.h.stack()) ? new Set(KK.getEnabledCandidates(pK)) : null;
+             (0, wi.U)(Ti(), wK, iK), KK && aK && ei(KK, pK, aK, null)
```

#### 154. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L2138` → after: `L2042`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R2042) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L2042)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/controller.js#L2042) · [Before (L2138)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/controller.js#L2138)

```diff
-         if (bh.wasPressed((0, nh.j)("menuSecondary"))) {
+         if (wK.wasPressed((0, WK.e)("menuSecondary"))) {
```

#### 155. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L2141` → after: `L2045`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R2045) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L2045)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/controller.js#L2045) · [Before (L2141)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/controller.js#L2141)

```diff
-           if (Vh) return (0, gh.e)(Vh), !0;
+           if (aK) return (0, dK.b)(aK), !0;
```

#### 156. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L2144` → after: `L2048`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R2048) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L2048)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/controller.js#L2048) · [Before (L2144)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/controller.js#L2144)

```diff
-             return bh && (0, jh.t)(bh, Bh.root) ? (hh.setFocus(bh, {
+             return wK && (0, yK.o)(wK, iK.root) ? (KK.setFocus(wK, {
```

#### 157. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L2146` → after: `L2050`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R2050) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L2050)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/controller.js#L2050) · [Before (L2146)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/controller.js#L2146)

```diff
-             }), (0, gh.e)(bh)) : Zh.d.set({
+             }), (0, dK.b)(wK)) : rK.e.set({
```

#### 158. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L2154` → after: `L2058`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R2058) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L2058)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/controller.js#L2058) · [Before (L2154)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/controller.js#L2154)

```diff
-           if (!Vh || !(0, jh.p)(Vh)) return void(0, hB.R)((0, SB.c)("padMenuShortcut"), ub.o.SOCIAL);
+           if (!aK || !(0, yK.m)(aK)) return void(0, wi.T)((0, di.c)("padMenuShortcut"), Ki.q.SOCIAL);
```

#### 159. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L2156` → after: `L2060`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R2060) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L2060)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/controller.js#L2060) · [Before (L2156)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/controller.js#L2156)

```diff
-           const kh = null !== (Bh = null === (xh = Vh.querySelector("[data-pad-friends-start]")) || void 0 === xh ? void 0 : xh.getBoundingClientRect().top) && void 0 !== Bh ? Bh : -1 / 0,
+           const AK = null !== (iK = null === (pK = aK.querySelector("[data-pad-friends-start]")) || void 0 === pK ? void 0 : pK.getBoundingClientRect().top) && void 0 !== iK ? iK : -1 / 0,
```

#### 160. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L2159` → after: `L2063`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R2063) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L2063)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/controller.js#L2063) · [Before (L2159)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/controller.js#L2159)

```diff
-             Zh = vh.length > 0 ? vh : Oh,
+             rK = VK.length > 0 ? VK : XK,
```

#### 161. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L2168` → after: `L2072`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R2072) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L2072)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/controller.js#L2072) · [Before (L2168)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/controller.js#L2168)

```diff
-         const Vh = (0, gh.D)(hh);
+         const aK = (0, dK.E)(KK);
```

#### 162. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L2170-L2171` → after: `L2074-L2075`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R2074) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L2074-L2075)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/controller.js#L2074-L2075) · [Before (L2170-L2171)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/controller.js#L2170-L2171)

```diff
-         const kh = (null !== (bh = null !== (Bh = null !== (xh = hh.getAttribute("aria-label")) && void 0 !== xh ? xh : hh.getAttribute("title")) && void 0 !== Bh ? Bh : hh.textContent) && void 0 !== bh ? bh : "").replace(/\s+/g, " ").trim();
-         return kh ? `${hh.tagName}:${kh.slice(0,100)}` : null
+         const AK = (null !== (wK = null !== (iK = null !== (pK = KK.getAttribute("aria-label")) && void 0 !== pK ? pK : KK.getAttribute("title")) && void 0 !== iK ? iK : KK.textContent) && void 0 !== wK ? wK : "").replace(/\s+/g, " ").trim();
+         return AK ? `${KK.tagName}:${AK.slice(0,100)}` : null
```

#### 163. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L2192` → after: `L2096`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R2096) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L2096)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/controller.js#L2096) · [Before (L2192)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/controller.js#L2192)

```diff
-           kh = (0, gh.D)(bh),
+           AK = (0, dK.E)(wK),
```

#### 164. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L2216` → after: `L2120`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R2120) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L2120)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/controller.js#L2120) · [Before (L2216)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/controller.js#L2216)

```diff
-         return null !== (Bh = null !== (xh = Oh[Vh.ordinal]) && void 0 !== xh ? xh : Oh[0]) && void 0 !== Bh ? Bh : null
+         return null !== (iK = null !== (pK = XK[aK.ordinal]) && void 0 !== pK ? pK : XK[0]) && void 0 !== iK ? iK : null
```

#### 165. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L2222` → after: `L2126`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R2126) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L2126)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/controller.js#L2126) · [Before (L2222)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/controller.js#L2222)

```diff
-     var hx = Bh(13460);
+     var pp = iK(13724);
```

#### 166. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L2225` → after: `L2129`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R2129) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L2129)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/controller.js#L2129) · [Before (L2225)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/controller.js#L2225)

```diff
-         return null !== (hh = null === (bh = (0, hx.f)()) || void 0 === bh ? void 0 : bh.root) && void 0 !== hh ? hh : null
+         return null !== (KK = null === (wK = (0, pp.e)()) || void 0 === wK ? void 0 : wK.root) && void 0 !== KK ? KK : null
```

#### 167. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L2237` → after: `L2141`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R2141) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L2141)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/controller.js#L2141) · [Before (L2237)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/controller.js#L2237)

```diff
-     Rh.i.subscribe(Wh.e, (() => {
+     QK.m.subscribe(vK.f, (() => {
```

#### 168. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L2243` → after: `L2147`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R2147) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L2147)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/controller.js#L2147) · [Before (L2243)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/controller.js#L2243)

```diff
-         return null !== (hh = xx) && void 0 !== hh ? hh : (0, Wh.g)().menuNavigation
+         return null !== (KK = Xp) && void 0 !== KK ? KK : (0, vK.g)().menuNavigation
```

#### 169. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L2270` → after: `L2174`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R2174) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L2174)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/controller.js#L2174) · [Before (L2270)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/controller.js#L2270)

```diff
-           has: (0, jh.k)(hh)
+           has: (0, yK.h)(KK)
```

#### 170. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L2278` → after: `L2182`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R2182) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L2182)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/controller.js#L2182) · [Before (L2278)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/controller.js#L2278)

```diff
-         const hh = (0, hx.f)();
+         const KK = (0, pp.e)();
```

#### 171. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L2296-L2297` → after: `L2200-L2201`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R2200) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L2200-L2201)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/controller.js#L2200-L2201) · [Before (L2296-L2297)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/controller.js#L2296-L2297)

```diff
-     var Kx = Bh(7510),
-       mx = Bh(10945);
+     var gp = iK(7714),
+       Ip = iK(11262);
```

#### 172. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L2299` → after: `L2203`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R2203) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L2203)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/controller.js#L2203) · [Before (L2299)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/controller.js#L2299)

```diff
-       lx = `${wx}, [data-pad-back]`,
+       Hp = `${Lp}, [data-pad-back]`,
```

#### 173. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L2330-L2331` → after: `L2234-L2235`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R2234) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L2234-L2235)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/controller.js#L2234-L2235) · [Before (L2330-L2331)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/controller.js#L2330-L2331)

```diff
-         const Bh = hh.querySelector(`${Lx}[data-pad-selected='true']`);
-         return Bh && bh.includes(Bh) ? Bh : null
+         const iK = KK.querySelector(`${Dp}[data-pad-selected='true']`);
+         return iK && wK.includes(iK) ? iK : null
```

#### 174. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L2348` → after: `L2252`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R2252) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L2252)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/controller.js#L2252) · [Before (L2348)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/controller.js#L2348)

```diff
-         if (vh && vh !== Oh) return Oh || (this.contentReturn = new WeakRef(hh)), null !== (Zh = px(vh, Bh)) && void 0 !== Zh ? Zh : bh;
+         if (VK && VK !== XK) return XK || (this.contentReturn = new WeakRef(KK)), null !== (rK = Jp(VK, iK)) && void 0 !== rK ? rK : wK;
```

#### 175. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L2352` → after: `L2256`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R2256) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L2256)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/controller.js#L2256) · [Before (L2352)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/controller.js#L2352)

```diff
-         return nh && Rh.contains(nh) && Bh.includes(nh) ? nh : null !== (kh = this.pickRegionStart(Rh, (0, Qh.i)(bh, "y", xh), Bh)) && void 0 !== kh ? kh : bh
+         return WK && QK.contains(WK) && iK.includes(WK) ? WK : null !== (AK = this.pickRegionStart(QK, (0, HK.g)(wK, "y", pK), iK)) && void 0 !== AK ? AK : wK
```

#### 176. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L2358` → after: `L2262`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R2262) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L2262)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/controller.js#L2262) · [Before (L2358)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/controller.js#L2358)

```diff
-         return null !== Vh && void 0 !== Vh && Vh.contains(bh) ? Vh : null
+         return null !== aK && void 0 !== aK && aK.contains(wK) ? aK : null
```

#### 177. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L2361` → after: `L2265`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R2265) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L2265)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/controller.js#L2265) · [Before (L2361)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/controller.js#L2361)

```diff
-         return this.contentReturn = null, this.pickRegionStart(hh, (0, Qh.i)(hh, "y", Bh), bh)
+         return this.contentReturn = null, this.pickRegionStart(KK, (0, HK.g)(KK, "y", iK), wK)
```

#### 178. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L2375` → after: `L2279`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R2279) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L2279)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/controller.js#L2279) · [Before (L2375)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/controller.js#L2375)

```diff
-         const xh = (0, Qh.m)(bh),
+         const pK = (0, HK.k)(wK),
```

#### 179. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L2377` → after: `L2281`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R2281) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L2281)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/controller.js#L2281) · [Before (L2377)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/controller.js#L2377)

```diff
-             const bh = Bh.filter((bh => hh.contains(bh) && !bh.closest(Qx) && (0, Qh.q)(bh.getBoundingClientRect(), xh))),
+             const wK = iK.filter((wK => KK.contains(wK) && !wK.closest(Cp) && (0, HK.o)(wK.getBoundingClientRect(), pK))),
```

#### 180. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L2381` → after: `L2285`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R2285) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L2285)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/controller.js#L2285) · [Before (L2381)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/controller.js#L2381)

```diff
-         for (const kh of (0, jh.i)(hh)) {
+         for (const AK of (0, yK.g)(KK)) {
```

#### 181. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L2401-L2402` → after: `L2305-L2306`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R2305) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L2305-L2306)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/controller.js#L2305-L2306) · [Before (L2401-L2402)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/controller.js#L2401-L2402)

```diff
-           if (Bh) return bh === hh || bh.querySelectorAll(jh.d).length <= 1 ? Bh : null;
-           if (bh !== hh && bh.querySelectorAll(jh.d).length > 1) return null
+           if (iK) return wK === KK || wK.querySelectorAll(yK.b).length <= 1 ? iK : null;
+           if (wK !== KK && wK.querySelectorAll(yK.b).length > 1) return null
```

#### 182. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L2407` → after: `L2311`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R2311) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L2311)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/controller.js#L2311) · [Before (L2407)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/controller.js#L2407)

```diff
-         (0, gh.o)(hh, bh, Bh);
+         (0, dK.r)(KK, wK, iK);
```

#### 183. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L2410` → after: `L2314`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R2314) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L2314)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/controller.js#L2314) · [Before (L2410)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/controller.js#L2410)

```diff
-         xh !== Vh && (0, gh.o)(xh, Vh, Vh ? (0, gh.C)(Vh) : Bh, {
+         pK !== aK && (0, dK.r)(pK, aK, aK ? (0, dK.A)(aK) : iK, {
```

#### 184. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L2425` → after: `L2329`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R2329) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L2329)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/controller.js#L2329) · [Before (L2425)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/controller.js#L2425)

```diff
-         this.focused = null, this.layerKey = null, this.layerRoot = null, this.memory = new uB, this.tabStripNav = new Ix, this.movedInLayer = !1, this.scrolledInLayer = !1, this.restoredFromMemory = !1, this.restoreOnFocusLoss = !1, this.confirmPressedOn = null, this.confirmRepe … [truncated]
+         this.focused = null, this.layerKey = null, this.layerRoot = null, this.memory = new ip, this.tabStripNav = new Op, this.movedInLayer = !1, this.scrolledInLayer = !1, this.restoredFromMemory = !1, this.restoreOnFocusLoss = !1, this.confirmPressedOn = null, this.confirmRepe … [truncated]
```

#### 185. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L2433` → after: `L2337`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R2337) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L2337)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/controller.js#L2337) · [Before (L2433)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/controller.js#L2433)

```diff
-             isActive: () => (0, Th.h)() && "focus" === tx(),
+             isActive: () => (0, sK.l)() && "focus" === Pp(),
```

#### 186. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L2440` → after: `L2344`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R2344) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L2344)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/controller.js#L2344) · [Before (L2440)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/controller.js#L2440)

```diff
-             wakePressActs: hh => (0, oh.c)(hh) || hh === (0, nh.j)("menuConfirm") && (0, gh.J)((0, Th.b)())
+             wakePressActs: KK => (0, UK.e)(KK) || KK === (0, WK.e)("menuConfirm") && (0, dK.I)((0, sK.e)())
```

#### 187. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L2442-L2443` → after: `L2346-L2347`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R2346) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L2346-L2347)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/controller.js#L2346-L2347) · [Before (L2442-L2443)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/controller.js#L2442-L2443)

```diff
-           bh = (0, hx.g)((hh => {
-             const bh = (0, hx.j)(hh);
+           wK = (0, pp.h)((KK => {
+             const wK = (0, pp.o)(KK);
```

#### 188. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L2447-L2448` → after: `L2351-L2352`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R2351) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L2351-L2352)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/controller.js#L2351-L2352) · [Before (L2447-L2448)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/controller.js#L2447-L2448)

```diff
-         const xh = Oh.g.onFrame((hh => {
-             (0, Th.h)() || hh.timestampMs - Bh < 100 || (Bh = hh.timestampMs, (0, hx.f)())
+         const pK = XK.f.onFrame((KK => {
+             (0, sK.l)() || KK.timestampMs - iK < 100 || (iK = KK.timestampMs, (0, pp.e)())
```

#### 189. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L2451` → after: `L2355`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R2355) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L2355)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/controller.js#L2355) · [Before (L2451)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/controller.js#L2451)

```diff
-             hh.isTrusted && hh.target instanceof Element && Oh.g.getActivePad() && this.noteChosenStop(hh.target)
+             KK.isTrusted && KK.target instanceof Element && XK.f.getActivePad() && this.noteChosenStop(KK.target)
```

#### 190. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L2459` → after: `L2363`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R2363) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L2363)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/controller.js#L2363) · [Before (L2459)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/controller.js#L2459)

```diff
-         const xh = (0, hx.f)();
+         const pK = (0, pp.e)();
```

#### 191. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L2461` → after: `L2365`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R2365) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L2365)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/controller.js#L2365) · [Before (L2461)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/controller.js#L2461)

```diff
-         const Vh = null !== (bh = null === (Bh = hh.closest(".Dropdown-root")) || void 0 === Bh ? void 0 : Bh.querySelector(".Dropdown-control")) && void 0 !== bh ? bh : hh,
+         const aK = null !== (wK = null === (iK = KK.closest(".Dropdown-root")) || void 0 === iK ? void 0 : iK.querySelector(".Dropdown-control")) && void 0 !== wK ? wK : KK,
```

#### 192. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L2464` → after: `L2368`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R2368) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L2368)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/controller.js#L2368) · [Before (L2464)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/controller.js#L2464)

```diff
-         const Oh = (0, hx.j)(xh.layer);
+         const XK = (0, pp.o)(pK.layer);
```

#### 193. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L2468` → after: `L2372`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R2372) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L2372)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/controller.js#L2372) · [Before (L2468)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/controller.js#L2468)

```diff
-         }) : (this.pendingFocus = null, this.movedInLayer = !0, this.restoredFromMemory = !1, this.restoreOnFocusLoss = !1, this.focused = kh, this.lastFocusedCentre = (0, gh.C)(kh), this.rememberFocus(kh), this.notify())
+         }) : (this.pendingFocus = null, this.movedInLayer = !0, this.restoredFromMemory = !1, this.restoreOnFocusLoss = !1, this.focused = AK, this.lastFocusedCentre = (0, dK.A)(AK), this.rememberFocus(AK), this.notify())
```

#### 194. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L2489` → after: `L2393`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R2393) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L2393)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/controller.js#L2393) · [Before (L2489)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/controller.js#L2489)

```diff
-           this.stickRepeat.reset(), null !== (hh = this.focused) && void 0 !== hh && hh.isConnected && sx(this.focused, null, (0, gh.C)(this.focused)), this.notify()
+           this.stickRepeat.reset(), null !== (KK = this.focused) && void 0 !== KK && KK.isConnected && xp(this.focused, null, (0, dK.A)(this.focused)), this.notify()
```

#### 195. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L2509-L2511` → after: `L2413-L2415`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R2413) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L2413-L2415)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/controller.js#L2413-L2415) · [Before (L2509-L2511)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/controller.js#L2509-L2511)

```diff
-           const bh = (0, gh.C)(hh);
-           this.lastFocusedCentre = bh, this.movedInLayer && this.rememberFocus(hh), sx(Vh, hh, bh), "false" === hh.getAttribute("aria-pressed") && hh.closest("[data-pad-select-on-focus]") && (0, gh.e)(hh)
-         } else Vh && sx(Vh, null, (0, gh.C)(Vh));
+           const wK = (0, dK.A)(KK);
+           this.lastFocusedCentre = wK, this.movedInLayer && this.rememberFocus(KK), xp(aK, KK, wK), "false" === KK.getAttribute("aria-pressed") && KK.closest("[data-pad-select-on-focus]") && (0, dK.b)(KK)
+         } else aK && xp(aK, null, (0, dK.A)(aK));
```

#### 196. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L2519` → after: `L2423`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R2423) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L2423)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/controller.js#L2423) · [Before (L2519)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/controller.js#L2519)

```diff
-         const bh = (0, hx.f)();
+         const wK = (0, pp.e)();
```

#### 197. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L2526` → after: `L2430`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R2430) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L2430)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/controller.js#L2430) · [Before (L2526)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/controller.js#L2526)

```diff
-         const kh = (0, hx.j)(bh.layer);
+         const AK = (0, pp.o)(wK.layer);
```

#### 198. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L2545` → after: `L2449`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R2449) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L2449)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/controller.js#L2449) · [Before (L2545)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/controller.js#L2545)

```diff
-         return (0, jh.g)(hh).filter((hh => !(0, jh.u)(hh)))
+         return (0, yK.d)(KK).filter((KK => !(0, yK.s)(KK)))
```

#### 199. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L2549` → after: `L2453`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R2453) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L2453)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/controller.js#L2453) · [Before (L2549)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/controller.js#L2549)

```diff
-         const Bh = (0, hx.f)();
+         const iK = (0, pp.e)();
```

#### 200. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L2551` → after: `L2455`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R2455) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L2455)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/controller.js#L2455) · [Before (L2551)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/controller.js#L2551)

```diff
-         const xh = null !== (bh = this.findOpenDropdown(Bh)) && void 0 !== bh ? bh : Bh,
+         const pK = null !== (wK = this.findOpenDropdown(iK)) && void 0 !== wK ? wK : iK,
```

#### 201. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L2553` → after: `L2457`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R2457) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L2457)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/controller.js#L2457) · [Before (L2553)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/controller.js#L2553)

```diff
-           kh = (0, hx.j)(xh.layer);
+           AK = (0, pp.o)(pK.layer);
```

#### 202. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L2556` → after: `L2460`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R2460) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L2460)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/controller.js#L2460) · [Before (L2556)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/controller.js#L2556)

```diff
-           if (null !== this.layerKey && xh.root === this.layerRoot && bh && (0, jh.t)(bh, xh.root)) this.continueLayer(kh, bh), this.wasActive || this.resume(xh.root, Vh);
+           if (null !== this.layerKey && pK.root === this.layerRoot && wK && (0, yK.o)(wK, pK.root)) this.continueLayer(AK, wK), this.wasActive || this.resume(pK.root, aK);
```

#### 203. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L2561` → after: `L2465`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R2465) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L2465)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/controller.js#L2465) · [Before (L2561)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/controller.js#L2561)

```diff
-             "popup" !== xh.layer.kind || xh !== Bh || vh ? "menu" === xh.layer.kind && Oh && "inGame" === Zh.d.get("gameState") && !(0, Mb.g)(3e3) && (this.pressGuardExtends = !0, this.pressGuardUntilMs = Vh + Kx.d) : (this.pressGuardExtends = bh, this.pressGuardUntilMs = Vh + (b … [truncated]
+             "popup" !== pK.layer.kind || pK !== iK || VK ? "menu" === pK.layer.kind && XK && "inGame" === rK.e.get("gameState") && !(0, nw.f)(3e3) && (this.pressGuardExtends = !0, this.pressGuardUntilMs = aK + gp.e) : (this.pressGuardExtends = wK, this.pressGuardUntilMs = aK + (w … [truncated]
```

#### 204. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L2564` → after: `L2468`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R2468) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L2468)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/controller.js#L2468) · [Before (L2564)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/controller.js#L2564)

```diff
-         if (this.layerKind = xh.layer.kind, this.wasActive || (this.wasActive = !0, this.notify()), hh.wokeDevice && this.focusPointedStop(xh.root), this.validateFocus(xh, Vh), Vh < this.pressGuardUntilMs && this.pressGuardExtends && (hh.wasPressed((0, nh.j)("menuConfirm")) || hh … [truncated]
+         if (this.layerKind = pK.layer.kind, this.wasActive || (this.wasActive = !0, this.notify()), KK.wokeDevice && this.focusPointedStop(pK.root), this.validateFocus(pK, aK), aK < this.pressGuardUntilMs && this.pressGuardExtends && (KK.wasPressed((0, WK.e)("menuConfirm")) || KK … [truncated]
```

#### 205. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L2575` → after: `L2479`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R2479) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L2479)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/controller.js#L2479) · [Before (L2575)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/controller.js#L2575)

```diff
-         if (!bh || !(0, jh.p)(bh)) return null;
+         if (!wK || !(0, yK.m)(wK)) return null;
```

#### 206. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L2592` → after: `L2496`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R2496) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L2496)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/controller.js#L2496) · [Before (L2592)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/controller.js#L2592)

```diff
-         const bh = (0, Th.b)(),
+         const wK = (0, sK.e)(),
```

#### 207. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L2611` → after: `L2515`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R2515) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L2515)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/controller.js#L2515) · [Before (L2611)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/controller.js#L2611)

```diff
-         this.restoredFromMemory = null !== Bh, this.setFocus(null !== Bh && void 0 !== Bh ? Bh : this.pickInitial(hh, {
+         this.restoredFromMemory = null !== iK, this.setFocus(null !== iK && void 0 !== iK ? iK : this.pickInitial(KK, {
```

#### 208. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L2623` → after: `L2527`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R2527) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L2527)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/controller.js#L2527) · [Before (L2623)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/controller.js#L2623)

```diff
-         xh && cx(xh, hh) ? this.takeOver(hh, xh, bh) : null !== (Bh = this.focused) && void 0 !== Bh && Bh.isConnected && sx(null, this.focused, (0, gh.C)(this.focused))
+         pK && Sp(pK, KK) ? this.takeOver(KK, pK, wK) : null !== (iK = this.focused) && void 0 !== iK && iK.isConnected && xp(null, this.focused, (0, dK.A)(this.focused))
```

#### 209. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L2627` → after: `L2531`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R2531) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L2531)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/controller.js#L2531) · [Before (L2627)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/controller.js#L2627)

```diff
-         return null !== (bh = this.layerKey ? this.findRemembered(hh, this.layerKey) : null) && void 0 !== bh ? bh : this.pickInitial(hh, {
+         return null !== (wK = this.layerKey ? this.findRemembered(KK, this.layerKey) : null) && void 0 !== wK ? wK : this.pickInitial(KK, {
```

#### 210. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L2639` → after: `L2543`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R2543) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L2543)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/controller.js#L2543) · [Before (L2639)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/controller.js#L2639)

```diff
-           point: xh ? (0, gh.C)(xh) : null !== (Bh = this.lastFocusedCentre) && void 0 !== Bh ? Bh : this.getLayerStartPoint(Vh),
+           point: pK ? (0, dK.A)(pK) : null !== (iK = this.lastFocusedCentre) && void 0 !== iK ? iK : this.getLayerStartPoint(aK),
```

#### 211. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L2652` → after: `L2556`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R2556) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L2556)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/controller.js#L2556) · [Before (L2652)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/controller.js#L2652)

```diff
-         return (0, gh.C)(null !== bh && void 0 !== bh ? bh : hh)
+         return (0, dK.A)(null !== wK && void 0 !== wK ? wK : KK)
```

#### 212. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L2659` → after: `L2563`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R2563) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L2563)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/controller.js#L2563) · [Before (L2659)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/controller.js#L2659)

```diff
-         } = bh, Oh = xh instanceof HTMLElement && (0, jh.t)(xh, hh) ? xh : null;
+         } = wK, XK = pK instanceof HTMLElement && (0, yK.o)(pK, KK) ? pK : null;
```

#### 213. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L2665` → after: `L2569`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R2569) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L2569)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/controller.js#L2569) · [Before (L2665)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/controller.js#L2665)

```diff
-           }) : this.focusNearest(hh, kh), void(this.focused && this.focused === bh && this.focused.isConnected && sx(null, this.focused, (0, gh.C)(this.focused)))
+           }) : this.focusNearest(KK, AK), void(this.focused && this.focused === wK && this.focused.isConnected && xp(null, this.focused, (0, dK.A)(this.focused)))
```

#### 214. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L2674` → after: `L2578`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R2578) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L2578)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/controller.js#L2578) · [Before (L2674)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/controller.js#L2674)

```diff
-           nh = Rh >= 0 ? Rh : lB(kh, Zh);
+           WK = QK >= 0 ? QK : Ii(AK, rK);
```

#### 215. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L2691` → after: `L2595`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R2595) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L2595)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/controller.js#L2595) · [Before (L2691)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/controller.js#L2691)

```diff
-         const xh = [...hh.querySelectorAll(Jx)].filter((xh => (null === Bh || void 0 === Bh || !Bh.has(xh)) && (bh ? (0, jh.x)(xh, hh) : (0, jh.t)(xh, hh)))),
+         const pK = [...KK.querySelectorAll(dp)].filter((pK => (null === iK || void 0 === iK || !iK.has(pK)) && (wK ? (0, yK.u)(pK, KK) : (0, yK.o)(pK, KK)))),
```

#### 216. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L2696-L2697` → after: `L2600-L2601`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R2600) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L2600-L2601)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/controller.js#L2600-L2601) · [Before (L2696-L2697)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/controller.js#L2696-L2697)

```diff
-         const Bh = [...hh.querySelectorAll(gx)].filter(jh.p);
-         for (const xh of [...(0, jh.i)(hh), ...Bh]) {
+         const iK = [...KK.querySelectorAll(Fp)].filter(yK.m);
+         for (const pK of [...(0, yK.g)(KK), ...iK]) {
```

#### 217. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L2715` → after: `L2619`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R2619) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L2619)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/controller.js#L2619) · [Before (L2715)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/controller.js#L2715)

```diff
-         const kh = hh => bh ? (0, jh.g)(hh) : this.getEnabledCandidates(hh);
+         const AK = KK => wK ? (0, yK.d)(KK) : this.getEnabledCandidates(KK);
```

#### 218. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L2717` → after: `L2621`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R2621) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L2621)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/controller.js#L2621) · [Before (L2717)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/controller.js#L2717)

```diff
-         for (const Wh of (0, jh.i)(hh))
+         for (const vK of (0, yK.g)(KK))
```

#### 219. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L2720` → after: `L2624`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R2624) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L2624)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/controller.js#L2624) · [Before (L2720)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/controller.js#L2720)

```diff
-           if (Bh && performance.now() - xh < 1e4 && (0, jh.n)(hh)) return null;
+           if (iK && performance.now() - pK < 1e4 && (0, yK.j)(KK)) return null;
```

#### 220. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L2724-L2726` → after: `L2628-L2630`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R2628) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L2628-L2630)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/controller.js#L2628-L2630) · [Before (L2724-L2726)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/controller.js#L2724-L2726)

```diff
-           Zh = (0, Qh.m)(null),
-           Rh = Oh.filter(((hh, bh) => (0, Qh.q)(vh[bh], Zh))),
-           nh = Rh.length > 0 ? Rh : Oh,
+           rK = (0, HK.k)(null),
+           QK = XK.filter(((KK, wK) => (0, HK.o)(VK[wK], rK))),
+           WK = QK.length > 0 ? QK : XK,
```

#### 221. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L2734` → after: `L2638`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R2638) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L2638)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/controller.js#L2638) · [Before (L2734)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/controller.js#L2734)

```diff
-           if (Vh && (0, jh.t)(Vh, hh.root)) return this.pendingFocus = null, void this.setFocus(Vh, {
+           if (aK && (0, yK.o)(aK, KK.root)) return this.pendingFocus = null, void this.setFocus(aK, {
```

#### 222. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L2740-L2741` → after: `L2644-L2645`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R2644) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L2644-L2645)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/controller.js#L2644-L2645) · [Before (L2740-L2741)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/controller.js#L2740-L2741)

```diff
-           kh = !!Vh && (0, jh.t)(Vh, hh.root);
-         if (!(!kh && Vh && Vh === this.lastActivated && bh - this.lastActivatedAtMs < 5e3 && hh.root.contains(Vh) && (0, jh.p)(Vh) && (0, jh.u)(Vh))) {
+           AK = !!aK && (0, yK.o)(aK, KK.root);
+         if (!(!AK && aK && aK === this.lastActivated && wK - this.lastActivatedAtMs < 5e3 && KK.root.contains(aK) && (0, yK.m)(aK) && (0, yK.s)(aK))) {
```

#### 223. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L2746` → after: `L2650`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R2650) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L2650)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/controller.js#L2650) · [Before (L2746)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/controller.js#L2746)

```diff
-                 xh = null !== Bh && void 0 !== Bh ? Bh : this.restoredFromMemory ? null : this.pickDefault(hh.root);
+                 pK = null !== iK && void 0 !== iK ? iK : this.restoredFromMemory ? null : this.pickDefault(KK.root);
```

#### 224. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L2758-L2759` → after: `L2662-L2663`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R2662) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L2662-L2663)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/controller.js#L2662-L2663) · [Before (L2758-L2759)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/controller.js#L2758-L2759)

```diff
-         if (hh.wasPressed((0, nh.j)("menuToggleCursor"))) return nx(this.getHandoff()), !0;
-         if (hh.wasPressed((0, nh.j)("menuBack"))) {
+         if (KK.wasPressed((0, WK.e)("menuToggleCursor"))) return sp(this.getHandoff()), !0;
+         if (KK.wasPressed((0, WK.e)("menuBack"))) {
```

#### 225. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L2763` → after: `L2667`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R2667) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L2667)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/controller.js#L2667) · [Before (L2763)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/controller.js#L2763)

```diff
-           }) : cB(this, bh.root) || ((0, gh.f)(bh.root) ? this.returnToOpener(bh.root) : this.backToStrip(bh.root) || (0, hx.e)()), !0
+           }) : zi(this, wK.root) || ((0, dK.e)(wK.root) ? this.returnToOpener(wK.root) : this.backToStrip(wK.root) || (0, pp.b)()), !0
```

#### 226. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L2765` → after: `L2669`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R2669) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L2669)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/controller.js#L2669) · [Before (L2765)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/controller.js#L2765)

```diff
-         const Bh = (0, nh.j)("menuConfirm");
+         const iK = (0, WK.e)("menuConfirm");
```

#### 227. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L2767` → after: `L2671`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R2671) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L2671)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/controller.js#L2671) · [Before (L2767)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/controller.js#L2767)

```diff
-         hh.wasPressed(Bh) && (this.confirmPressedOn = null !== (xh = this.focused) && void 0 !== xh && xh.closest("[data-pad-arming]") ? null : this.focused, this.confirmRepeatKey = null !== (Vh = null === (kh = this.focused) || void 0 === kh ? void 0 : kh.getAttribute("data-pad- … [truncated]
+         KK.wasPressed(iK) && (this.confirmPressedOn = null !== (pK = this.focused) && void 0 !== pK && pK.closest("[data-pad-arming]") ? null : this.focused, this.confirmRepeatKey = null !== (aK = null === (AK = this.focused) || void 0 === AK ? void 0 : AK.getAttribute("data-pad- … [truncated]
```

#### 228. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L2770` → after: `L2674`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R2674) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L2674)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/controller.js#L2674) · [Before (L2770)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/controller.js#L2770)

```diff
-           if (this.confirmPressedOn = null, hh && !this.confirmRepeated && hh === this.focused && hh.isConnected && !(0, jh.u)(hh)) {
+           if (this.confirmPressedOn = null, KK && !this.confirmRepeated && KK === this.focused && KK.isConnected && !(0, yK.s)(KK)) {
```

#### 229. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L2780` → after: `L2684`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R2684) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L2684)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/controller.js#L2684) · [Before (L2780)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/controller.js#L2780)

```diff
-         Bh && null !== this.confirmRepeatKey && hh.isHeld(bh) && (Bh === this.focused && Bh.isConnected && !(0, jh.u)(Bh) && Bh.getAttribute("data-pad-repeat") === this.confirmRepeatKey ? Bh.hasAttribute("data-pad-repeat-wait") || this.confirmRepeat.update(!0, performance.now())  … [truncated]
+         iK && null !== this.confirmRepeatKey && KK.isHeld(wK) && (iK === this.focused && iK.isConnected && !(0, yK.s)(iK) && iK.getAttribute("data-pad-repeat") === this.confirmRepeatKey ? iK.hasAttribute("data-pad-repeat-wait") || this.confirmRepeat.update(!0, performance.now())  … [truncated]
```

#### 230. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L2796` → after: `L2700`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R2700) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L2700)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/controller.js#L2700) · [Before (L2796)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/controller.js#L2796)

```diff
-           return null !== (Bh = this.getEnabledCandidates(hh).find((hh => (0, gh.D)(hh) === bh))) && void 0 !== Bh ? Bh : null
+           return null !== (iK = this.getEnabledCandidates(KK).find((KK => (0, dK.E)(KK) === wK))) && void 0 !== iK ? iK : null
```

#### 231. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L2801-L2802` → after: `L2705-L2706`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R2705) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L2705-L2706)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/controller.js#L2705-L2706) · [Before (L2801-L2802)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/controller.js#L2801-L2802)

```diff
-         if ((0, mx.b)(hh) || (0, gh.G)(hh)) return;
-         this.lastActivatedKey = null !== (bh = (0, gh.D)(hh)) && void 0 !== bh ? bh : this.lastActivatedKey, this.lastActivated = hh, this.lastActivatedAtMs = performance.now(), this.rememberFocus(hh);
+         if ((0, Ip.d)(KK) || (0, dK.H)(KK)) return;
+         this.lastActivatedKey = null !== (wK = (0, dK.E)(KK)) && void 0 !== wK ? wK : this.lastActivatedKey, this.lastActivated = KK, this.lastActivatedAtMs = performance.now(), this.rememberFocus(KK);
```

#### 232. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L2806` → after: `L2710`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R2710) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L2710)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/controller.js#L2710) · [Before (L2806)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/controller.js#L2806)

```diff
-             xh = new Set(Bh.querySelectorAll(`[data-pad-initial-area], ${gx}`)),
+             pK = new Set(iK.querySelectorAll(`[data-pad-initial-area], ${Fp}`)),
```

#### 233. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L2810` → after: `L2714`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R2714) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L2714)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/controller.js#L2714) · [Before (L2810)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/controller.js#L2810)

```diff
-             return (0, jh.t)(hh, Bh) ? null : null !== (Vh = this.pickDefault(Bh, {
+             return (0, yK.o)(KK, iK) ? null : null !== (aK = this.pickDefault(iK, {
```

#### 234. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L2812-L2814` → after: `L2716-L2718`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R2716) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L2716-L2718)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/controller.js#L2716-L2718) · [Before (L2812-L2814)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/controller.js#L2812-L2814)

```diff
-             })) && void 0 !== Vh ? Vh : this.pickNewAreaStart(Bh, xh)
-           }), 5e3, (() => hh.isConnected && (0, jh.u)(hh) && performance.now() - Vh < 6e4))
-         }(0, gh.e)(hh), (0, gh.i)(hh)
+             })) && void 0 !== aK ? aK : this.pickNewAreaStart(iK, pK)
+           }), 5e3, (() => KK.isConnected && (0, yK.s)(KK) && performance.now() - aK < 6e4))
+         }(0, dK.b)(KK), (0, dK.i)(KK)
```

#### 235. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L2817-L2818` → after: `L2721-L2722`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R2721) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L2721-L2722)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/controller.js#L2721-L2722) · [Before (L2817-L2818)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/controller.js#L2817-L2818)

```diff
-         const Vh = pB(bh.layer.kind) ? (0, nh.j)("chat") : null;
-         for (const vh of Hh.x) {
+         const aK = Di(wK.layer.kind) ? (0, WK.e)("chat") : null;
+         for (const VK of jK.D) {
```

#### 236. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L2821` → after: `L2725`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R2725) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L2725)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/controller.js#L2725) · [Before (L2821)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/controller.js#L2821)

```diff
-         const kh = xh ? (0, Hh.h)(hh.leftStick, (0, Wh.g)().moveDeadzone) : {
+         const AK = pK ? (0, jK.m)(KK.leftStick, (0, vK.g)().moveDeadzone) : {
```

#### 237. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L2825` → after: `L2729`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R2729) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L2729)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/controller.js#L2729) · [Before (L2825)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/controller.js#L2825)

```diff
-           Oh = this.stickRepeat.update((0, Hh.eb)(kh), Bh);
+           XK = this.stickRepeat.update((0, jK.kb)(AK), iK);
```

#### 238. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L2846` → after: `L2750`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R2750) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L2750)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/controller.js#L2750) · [Before (L2846)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/controller.js#L2846)

```diff
-           Zh = vh ? (0, mx.b)(Oh) : null;
+           rK = VK ? (0, Ip.d)(XK) : null;
```

#### 239. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L2867-L2870` → after: `L2771-L2774`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R2771) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L2771-L2774)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/controller.js#L2771-L2774) · [Before (L2867-L2870)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/controller.js#L2867-L2870)

```diff
-           fh = (0, Qh.i)(Oh, "y", hh),
-           Xh = (0, Qh.m)(fh);
-         if (!kh && !(0, Qh.q)(oh, Xh)) {
-           const hh = Hh.filter(((hh, bh) => (0, Qh.q)(th[bh], Xh)));
+           RK = (0, HK.g)(XK, "y", KK),
+           cK = (0, HK.k)(RK);
+         if (!AK && !(0, HK.o)(UK, cK)) {
+           const KK = jK.filter(((KK, wK) => (0, HK.o)(tK[wK], cK)));
```

#### 240. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L2913` → after: `L2817`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R2817) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L2817)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/controller.js#L2817) · [Before (L2913)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/controller.js#L2913)

```diff
-           Ch = (0, Qh.i)(Oh, lh, hh);
+           gK = (0, HK.g)(XK, qK, KK);
```

#### 241. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L2924` → after: `L2828`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R2828) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L2828)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/controller.js#L2828) · [Before (L2924)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/controller.js#L2924)

```diff
-         if (Ch && (0, Qh.b)(Ch, lh, Yh)) {
+         if (gK && (0, HK.d)(gK, qK, LK)) {
```

#### 242. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L2926` → after: `L2830`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R2830) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L2830)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/controller.js#L2830) · [Before (L2926)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/controller.js#L2926)

```diff
-           (0, Qh.u)(Ch, lh, Yh * hh * .5), this.retryMove = {
+           (0, HK.q)(gK, qK, LK * KK * .5), this.retryMove = {
```

#### 243. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L2939` → after: `L2843`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R2843) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L2843)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/controller.js#L2843) · [Before (L2939)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/controller.js#L2939)

```diff
-         (0, gh.e)(hh), this.focusWhenFound((() => "true" !== hh.dataset.padSelected ? null : this.tabStripNav.pickContentStart(bh, this.getEnabledCandidates(Bh), Bh)), 3e3), this.tabOpenWait = {
+         (0, dK.b)(KK), this.focusWhenFound((() => "true" !== KK.dataset.padSelected ? null : this.tabStripNav.pickContentStart(wK, this.getEnabledCandidates(iK), iK)), 3e3), this.tabOpenWait = {
```

#### 244. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L2957` → after: `L2861`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R2861) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L2861)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/controller.js#L2861) · [Before (L2957)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/controller.js#L2957)

```diff
-         const Bh = (0, Hh.h)(hh.rightStick, .2);
+         const iK = (0, jK.m)(KK.rightStick, .2);
```

#### 245. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L2967` → after: `L2871`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R2871) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L2871)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/controller.js#L2871) · [Before (L2967)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/controller.js#L2967)

```diff
-           const Oh = null !== (Vh = (0, Qh.i)(this.focused, kh, bh.root)) && void 0 !== Vh ? Vh : (0, Qh.f)(bh.root, kh);
+           const XK = null !== (aK = (0, HK.g)(this.focused, AK, wK.root)) && void 0 !== aK ? aK : (0, HK.e)(wK.root, AK);
```

#### 246. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L2971` → after: `L2875`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R2875) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L2875)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/controller.js#L2875) · [Before (L2971)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/controller.js#L2971)

```diff
-           this.scrollRemainder[kh] = vh - Zh, 0 !== Zh && ((0, Qh.u)(Oh, kh, Zh), this.scrolledInLayer = !0)
+           this.scrollRemainder[AK] = VK - rK, 0 !== rK && ((0, HK.q)(XK, AK, rK), this.scrolledInLayer = !0)
```

#### 247. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L2975-L2977` → after: `L2879-L2881`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R2879) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L2879-L2881)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/controller.js#L2879-L2881) · [Before (L2975-L2977)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/controller.js#L2975-L2977)

```diff
-     var jx = Bh(12927);
-     var ex = Bh(13467),
-       Gx = Bh(13471);
+     var Tp = iK(13243);
+     var Gp = iK(13733),
+       Ep = iK(13736);
```

#### 248. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L3048-L3049` → after: `L2952-L2953`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R2952) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L2952-L2953)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/controller.js#L2952-L2953) · [Before (L3048-L3049)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/controller.js#L3048-L3049)

```diff
-           return "function" === typeof(null === bh || void 0 === bh ? void 0 : bh.playEffect) ? bh : null
-         })(Oh.g.getActiveGamepad()),
+           return "function" === typeof(null === wK || void 0 === wK ? void 0 : wK.playEffect) ? wK : null
+         })(XK.f.getActiveGamepad()),
```

#### 249. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L3051` → after: `L2955`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R2955) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L2955)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/controller.js#L2955) · [Before (L3051)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/controller.js#L3051)

```diff
-         isPadInUse: Th.h
+         isPadInUse: sK.l
```

#### 250. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L3056-L3060` → after: `L2960-L2964`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R2960) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L2960-L2964)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/controller.js#L2960-L2964) · [Before (L3056-L3060)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/controller.js#L3056-L3060)

```diff
-     var Ax = Bh(12936),
-       Mx = Bh(6229),
-       Ex = Bh(757),
-       ux = Bh(34),
-       hV = Bh(1189);
+     var Ka = iK(13250),
+       wa = iK(6393),
+       ia = iK(732),
+       pa = iK(36),
+       aa = iK(1193);
```

#### 251. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L3074-L3077` → after: `L2978-L2981`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R2978) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L2978-L2981)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/controller.js#L2978-L2981) · [Before (L3074-L3077)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/controller.js#L3074-L3077)

```diff
-     var xV = Bh(1804),
-       VV = Bh(2374),
-       kV = Bh(1910),
-       OV = Bh(1514);
+     var Va = iK(1854),
+       ra = iK(2477),
+       Qa = iK(1966),
+       Wa = iK(1538);
```

#### 252. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L3079` → after: `L2983`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R2983) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L2983)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/controller.js#L2983) · [Before (L3079)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/controller.js#L3079)

```diff
-         translationKey: `controller:${hh}`
+         translationKey: `controller:${KK}`
```

#### 253. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L3141-L3142` → after: `L3045-L3046`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R3045) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L3045-L3046)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/controller.js#L3045-L3046) · [Before (L3141-L3142)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/controller.js#L3141-L3142)

```diff
-         const xh = null !== (Bh = RV[hh][bh]) && void 0 !== Bh ? Bh : ZV[bh];
-         return "string" === typeof xh ? xh : (0, Vh.w)(OV.f.get().getCurrentLanguageCode(), xh.translationKey)
+         const pK = null !== (iK = sa[KK][wK]) && void 0 !== iK ? iK : va[wK];
+         return "string" === typeof pK ? pK : (0, aK.z)(Wa.g.get().getCurrentLanguageCode(), pK.translationKey)
```

#### 254. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L3150-L3152` → after: `L3054-L3056`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R3054) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L3054-L3056)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/controller.js#L3054-L3056) · [Before (L3150-L3152)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/controller.js#L3150-L3152)

```diff
-         const Vh = (0, Th.w)(),
-           kh = null !== Bh && void 0 !== Bh ? Bh : Vh,
-           Oh = (0, Ax.f)(kh, bh);
+         const aK = (0, sK.z)(),
+           AK = null !== iK && void 0 !== iK ? iK : aK,
+           XK = (0, Ka.d)(AK, wK);
```

#### 255. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L3158-L3159` → after: `L3062-L3063`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R3062) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L3062-L3063)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/controller.js#L3062-L3063) · [Before (L3158-L3159)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/controller.js#L3158-L3159)

```diff
-             "--pad-glyph-mask": `url(${Oh})`,
-             "--pad-glyph-aspect": (0, Ax.e)(kh, bh)
+             "--pad-glyph-mask": `url(${XK})`,
+             "--pad-glyph-aspect": (0, Ka.c)(AK, wK)
```

#### 256. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L3163` → after: `L3067`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R3067) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L3067)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/controller.js#L3067) · [Before (L3163)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/controller.js#L3163)

```diff
-     var WV = Bh(2601);
+     var Ra = iK(2713);
```

#### 257. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L3170` → after: `L3074`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R3074) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L3074)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/controller.js#L3074) · [Before (L3170)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/controller.js#L3170)

```diff
-       } = (0, Vh.D)();
+       } = (0, aK.C)();
```

#### 258. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L3179` → after: `L3083`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R3083) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L3083)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/controller.js#L3083) · [Before (L3179)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/controller.js#L3179)

```diff
-           return (0, Ih.jsx)(WV.c, {
+           return (0, CK.jsx)(Ra.b, {
```

#### 259. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L3182` → after: `L3086`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R3086) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L3086)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/controller.js#L3086) · [Before (L3182)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/controller.js#L3182)

```diff
-             }, ` ${bh.description}`] : [{
+             }, ` ${wK.description}`] : [{
```

#### 260. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L3187` → after: `L3091`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R3091) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L3091)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/controller.js#L3091) · [Before (L3187)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/controller.js#L3187)

```diff
-           return (0, Ih.jsx)(WV.c, {
+           return (0, CK.jsx)(Ra.b, {
```

#### 261. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L3192` → after: `L3096`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R3096) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L3096)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/controller.js#L3096) · [Before (L3192)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/controller.js#L3192)

```diff
-     var HV = Bh(13476);
+     var Pa = iK(13739);
```

#### 262. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L3200` → after: `L3104`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R3104) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L3104)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/controller.js#L3104) · [Before (L3200)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/controller.js#L3200)

```diff
-           "--pad-drop-stack-hold": `${bh.holdMs}ms`
+           "--pad-drop-stack-hold": `${wK.holdMs}ms`
```

#### 263. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L3207-L3210` → after: `L3111-L3114`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R3111) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L3111-L3114)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/controller.js#L3111-L3114) · [Before (L3207-L3210)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/controller.js#L3207-L3210)

```diff
-     var fV = Bh(13490),
-       XV = Bh(13492),
-       KV = Bh(13496),
-       mV = Bh(13487);
+     var Ya = iK(13757),
+       qa = iK(13759),
+       ga = iK(13768),
+       Ia = iK(13753);
```

#### 264. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L3214` → after: `L3118`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R3118) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L3118)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/controller.js#L3118) · [Before (L3214)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/controller.js#L3214)

```diff
-         } = (0, Zh.m)(["gameState"]), bh = (0, Th.u)(), [xh, Vh] = (0, Lh.useState)(!1), [kh, Oh] = (0, Lh.useState)(!1);
+         } = (0, rK.t)(["gameState"]), wK = (0, sK.x)(), [pK, aK] = (0, hK.useState)(!1), [AK, XK] = (0, hK.useState)(!1);
```

#### 265. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L3221` → after: `L3125`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R3125) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L3125)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/controller.js#L3125) · [Before (L3221)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/controller.js#L3221)

```diff
-           return Promise.all([Bh.e(102), Bh.e(122), Bh.e(347), Bh.e(348), Bh.e(111), Bh.e(124), Bh.e(331)]).then((() => Bh(44379))).then((hh => hh.startWasmPadGameplay)).then((Bh => {
+           return Promise.all([iK.e(102), iK.e(122), iK.e(347), iK.e(348), iK.e(111), iK.e(124), iK.e(331)]).then((() => iK(44397))).then((KK => KK.startWasmPadGameplay)).then((iK => {
```

#### 266. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L3247` → after: `L3151`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R3151) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L3151)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/controller.js#L3151) · [Before (L3247)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/controller.js#L3247)

```diff
-         } = (0, Vh.D)(), bh = (0, Th.u)(), {
+         } = (0, aK.C)(), wK = (0, sK.x)(), {
```

#### 267. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L3250` → after: `L3154`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R3154) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L3154)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/controller.js#L3154) · [Before (L3250)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/controller.js#L3250)

```diff
-         } = (0, Zh.m)(["gameState", "isUiHidden"]), {
+         } = (0, rK.t)(["gameState", "isUiHidden"]), {
```

#### 268. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L3252-L3253` → after: `L3156-L3157`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R3156) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L3156-L3157)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/controller.js#L3156-L3157) · [Before (L3252-L3253)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/controller.js#L3252-L3253)

```diff
-         } = (0, Wh.m)(), Oh = (0, HV.k)(), vh = (0, HV.o)(), [Rh, oh] = (0, Lh.useState)(KV.e);
-         return (0, kV.h)(mV.p, oh), !bh || kh || xh || "inGame" !== Bh || !Oh && !Rh ? null : (0, Ih.jsxs)("div", {
+         } = (0, vK.n)(), XK = (0, Pa.g)(), VK = (0, Pa.j)(), [QK, UK] = (0, hK.useState)(ga.c);
+         return (0, Qa.f)(Ia.o, UK), !wK || AK || pK || "inGame" !== iK || !XK && !QK ? null : (0, CK.jsxs)("div", {
```

#### 269. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L3258` → after: `L3162`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R3162) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L3162)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/controller.js#L3162) · [Before (L3258)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/controller.js#L3258)

```diff
-               glyph: (0, nh.j)("actionButton")
+               glyph: (0, WK.e)("actionButton")
```

#### 270. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L3268` → after: `L3172`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R3172) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L3172)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/controller.js#L3172) · [Before (L3268)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/controller.js#L3268)

```diff
-               glyph: (0, nh.j)("pickBlock")
+               glyph: (0, WK.e)("pickBlock")
```

#### 271. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L3278` → after: `L3182`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R3182) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L3182)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/controller.js#L3182) · [Before (L3278)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/controller.js#L3278)

```diff
-         } = (0, Vh.D)(), bh = (0, Th.u)(), {
+         } = (0, aK.C)(), wK = (0, sK.x)(), {
```

#### 272. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L3281-L3282` → after: `L3185-L3186`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R3185) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L3185-L3186)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/controller.js#L3185-L3186) · [Before (L3281-L3282)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/controller.js#L3281-L3282)

```diff
-         } = (0, Zh.m)(["gameState", "isUiHidden"]), [kh, Oh] = (0, Lh.useState)(fV.b);
-         return (0, kV.h)(mV.n, Oh), bh && !xh && "inGame" === Bh && kh ? (0, Ih.jsxs)("div", {
+         } = (0, rK.t)(["gameState", "isUiHidden"]), [AK, XK] = (0, hK.useState)(Ya.d);
+         return (0, Qa.f)(Ia.n, XK), wK && !pK && "inGame" === iK && AK ? (0, CK.jsxs)("div", {
```

#### 273. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L3294` → after: `L3198`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R3198) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L3198)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/controller.js#L3198) · [Before (L3294)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/controller.js#L3294)

```diff
-         } = (0, Vh.D)(), bh = (0, Th.u)(), {
+         } = (0, aK.C)(), wK = (0, sK.x)(), {
```

#### 274. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L3297` → after: `L3201`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R3201) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L3201)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/controller.js#L3201) · [Before (L3297)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/controller.js#L3297)

```diff
-         } = (0, Zh.m)(["gameState", "isUiHidden"]), {
+         } = (0, rK.t)(["gameState", "isUiHidden"]), {
```

#### 275. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L3299-L3300` → after: `L3203-L3204`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R3203) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L3203-L3204)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/controller.js#L3203-L3204) · [Before (L3299-L3300)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/controller.js#L3299-L3300)

```diff
-         } = (0, Wh.m)(), [Oh, vh] = (0, Lh.useState)(XV.d);
-         return (0, kV.h)(mV.k, vh), bh && !xh && "inGame" === Bh && Oh ? (0, Ih.jsxs)("div", {
+         } = (0, vK.n)(), [XK, VK] = (0, hK.useState)(qa.b);
+         return (0, Qa.f)(Ia.m, VK), wK && !pK && "inGame" === iK && XK ? (0, CK.jsxs)("div", {
```

#### 276. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L3303` → after: `L3207`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R3207) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L3207)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/controller.js#L3207) · [Before (L3303)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/controller.js#L3303)

```diff
-             glyph: (0, nh.j)("attack")
+             glyph: (0, WK.e)("attack")
```

#### 277. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L3309-L3312` → after: `L3213-L3216`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R3213) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L3213-L3216)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/controller.js#L3213-L3216) · [Before (L3309-L3312)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/controller.js#L3309-L3312)

```diff
-     var YV = Bh(13501),
-       QV = Bh(4869),
-       LV = Bh(12909);
-     const pV = hh => hh && !(0, YV.c)(xB.c.get("shopInfo")),
+     var ba = iK(13774),
+       Ca = iK(4996),
+       Da = iK(13232);
+     const Ja = KK => KK && !(0, ba.d)(Ai.e.get("shopInfo")),
```

#### 278. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L3314-L3316` → after: `L3218-L3220`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R3218) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L3218-L3220)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/controller.js#L3218-L3220) · [Before (L3314-L3316)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/controller.js#L3314-L3316)

```diff
-         const hh = "inGame" === (0, Zh.m)(["gameState"]).gameState;
-         return (0, QV.g)("shopInfo", (() => {
-           (0, LV.f)(pV(hh))
+         const KK = "inGame" === (0, rK.t)(["gameState"]).gameState;
+         return (0, Ca.e)("shopInfo", (() => {
+           (0, Da.j)(Ja(KK))
```

#### 279. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L3318` → after: `L3222`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R3222) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L3222)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/controller.js#L3222) · [Before (L3318)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/controller.js#L3318)

```diff
-           (0, LV.f)(pV(hh))
+           (0, Da.j)(Ja(KK))
```

#### 280. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L3324` → after: `L3228`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R3228) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L3228)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/controller.js#L3228) · [Before (L3324)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/controller.js#L3324)

```diff
-         } = (0, Vh.D)(), {
+         } = (0, aK.C)(), {
```

#### 281. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L3326-L3328` → after: `L3230-L3232`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R3230) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L3230-L3232)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/controller.js#L3230-L3232) · [Before (L3326-L3328)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/controller.js#L3326-L3328)

```diff
-         } = (0, Wh.m)();
-         (0, Th.w)();
-         const Bh = (0, db.l)();
+         } = (0, vK.n)();
+         (0, sK.z)();
+         const iK = (0, Cw.i)();
```

#### 282. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L3341` → after: `L3245`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R3245) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L3245)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/controller.js#L3245) · [Before (L3341)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/controller.js#L3341)

```diff
-           const Bh = (0, Dh.l)((() => {
+           const iK = (0, xK.g)((() => {
```

#### 283. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L3346` → after: `L3250`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R3250) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L3250)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/controller.js#L3250) · [Before (L3346)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/controller.js#L3346)

```diff
-               (0, Th.h)() && (0, qh.h)(bh) && bh.closest(Wb) && (0, Dh.h)() && (0, Dh.o)(bh)
+               (0, sK.l)() && (0, oK.i)(wK) && wK.closest(vw) && (0, xK.e)() && (0, xK.k)(wK)
```

#### 284. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L3372` → after: `L3276`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R3276) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L3276)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/controller.js#L3276) · [Before (L3372)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/controller.js#L3372)

```diff
-                   glyph: (0, nh.j)(hh)
+                   glyph: (0, WK.e)(KK)
```

#### 285. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L3374` → after: `L3278`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R3278) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L3278)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/controller.js#L3278) · [Before (L3374)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/controller.js#L3374)

```diff
-                   children: hh(`controller:${Vh}`)
+                   children: KK(`controller:${aK}`)
```

#### 286. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L3459` → after: `L3363`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R3363) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L3363)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/controller.js#L3363) · [Before (L3459)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/controller.js#L3459)

```diff
-         const Bh = ((hh, bh) => [...qV[hh], bh ? gV : NV])(hh, arguments.length > 2 && void 0 !== arguments[2] && arguments[2]);
+         const iK = ((KK, wK) => [...ya[KK], wK ? Fa : oa])(KK, arguments.length > 2 && void 0 !== arguments[2] && arguments[2]);
```

#### 287. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L3502` → after: `L3406`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R3406) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L3406)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/controller.js#L3406) · [Before (L3502)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/controller.js#L3502)

```diff
-         return 1 === xh.length ? xh : hh
+         return 1 === pK.length ? pK : KK
```

#### 288. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L3504-L3505` → after: `L3408-L3409`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R3408) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L3408-L3409)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/controller.js#L3408-L3409) · [Before (L3504-L3505)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/controller.js#L3504-L3505)

```diff
-     var MV = Bh(13383),
-       EV = Bh(13511);
+     var wA = iK(13659),
+       iA = iK(13785);
```

#### 289. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L3521` → after: `L3425`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R3425) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L3425)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/controller.js#L3425) · [Before (L3521)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/controller.js#L3521)

```diff
-       hk = ["Rv", "nameTag"],
+       aA = ["BX", "nameTag"],
```

#### 290. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L3537` → after: `L3441`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R3441) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L3441)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/controller.js#L3441) · [Before (L3537)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/controller.js#L3537)

```diff
-         (0, YB.j)(hh) ? (0, YB.e)().close(): (Dx.noteChosenStop(hh), hh.blur())
+         (0, Ni.h)(KK) ? (0, Ni.d)().close(): (mp.noteChosenStop(KK), KK.blur())
```

#### 291. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L3560` → after: `L3464`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R3464) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L3464)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/controller.js#L3464) · [Before (L3560)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/controller.js#L3560)

```diff
-             (0, qh.d)(bh.target);
+             (0, oK.c)(wK.target);
```

#### 292. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L3563` → after: `L3467`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R3467) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L3467)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/controller.js#L3467) · [Before (L3563)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/controller.js#L3563)

```diff
-             (0, qh.g)(bh.target, " ");
+             (0, oK.f)(wK.target, " ");
```

#### 293. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L3566` → after: `L3470`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R3470) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L3470)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/controller.js#L3470) · [Before (L3566)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/controller.js#L3566)

```diff
-             (0, qh.g)(bh.target, "\n");
+             (0, oK.f)(wK.target, "\n");
```

#### 294. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L3569` → after: `L3473`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R3473) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L3473)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/controller.js#L3473) · [Before (L3569)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/controller.js#L3569)

```diff
-             (0, qh.j)(bh.target, -1);
+             (0, oK.l)(wK.target, -1);
```

#### 295. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L3572` → after: `L3476`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R3476) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L3476)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/controller.js#L3476) · [Before (L3572)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/controller.js#L3572)

```diff
-             (0, qh.j)(bh.target, 1);
+             (0, oK.l)(wK.target, 1);
```

#### 296. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L3602` → after: `L3506`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R3506) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L3506)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/controller.js#L3506) · [Before (L3602)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/controller.js#L3602)

```diff
-             (0, YB.j)(bh.target) && (0, YB.e)().selectNextChannel()
+             (0, Ni.h)(wK.target) && (0, Ni.d)().selectNextChannel()
```

#### 297. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L3610` → after: `L3514`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R3514) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L3514)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/controller.js#L3514) · [Before (L3610)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/controller.js#L3610)

```diff
-         this.host.hide(), (0, YB.j)(Bh) ? (0, YB.e)().submit() : (Dx.noteChosenStop(Bh), null === (hh = (bh = (0, YB.h)(Bh)).submit) || void 0 === hh || hh.call(bh), document.activeElement === Bh && Bh.blur())
+         this.host.hide(), (0, Ni.h)(iK) ? (0, Ni.d)().submit() : (mp.noteChosenStop(iK), null === (KK = (wK = (0, Ni.g)(iK)).submit) || void 0 === KK || KK.call(wK), document.activeElement === iK && iK.blur())
```

#### 298. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L3624` → after: `L3528`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R3528) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L3528)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/controller.js#L3528) · [Before (L3624)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/controller.js#L3624)

```diff
-         (0, qh.g)(bh, AV(hh, Bh, xh)), this.host.setState({
+         (0, oK.f)(wK, KA(KK, iK, pK)), this.host.setState({
```

#### 299. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L3634-L3635` → after: `L3538-L3539`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R3538) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L3538-L3539)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/controller.js#L3538-L3539) · [Before (L3634-L3635)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/controller.js#L3634-L3635)

```diff
-           Bh && (bh.setSelectionRange(0, bh.value.length), (0, qh.g)(bh, Bh))
-         } else EV.j.claim(performance.now()) && (this.host.hide(), (0, YB.e)().sendLine(this.phraseTexts[hh]))
+           iK && (wK.setSelectionRange(0, wK.value.length), (0, oK.f)(wK, iK))
+         } else iA.m.claim(performance.now()) && (this.host.hide(), (0, Ni.d)().sendLine(this.phraseTexts[KK]))
```

#### 300. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L3638` → after: `L3542`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R3542) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L3542)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/controller.js#L3542) · [Before (L3638)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/controller.js#L3638)

```diff
-     var kk = Bh(13402);
+     var QA = iK(13673);
```

#### 301. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L3649` → after: `L3553`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R3553) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L3553)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/controller.js#L3553) · [Before (L3649)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/controller.js#L3649)

```diff
-         this.host = hh, this.editor = bh, this.lastDirection = null, this.navRepeat = new Hh.c((0, th.e)(Ok)), this.commandRepeats = new Map(JV.filter((hh => {
+         this.host = KK, this.editor = wK, this.lastDirection = null, this.navRepeat = new jK.c((0, tK.b)(WA)), this.commandRepeats = new Map(da.filter((KK => {
```

#### 302. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L3658` → after: `L3562`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R3562) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L3562)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/controller.js#L3562) · [Before (L3658)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/controller.js#L3658)

```diff
-           return [bh, (0, th.e)(vk)]
+           return [wK, (0, tK.b)(UA)]
```

#### 303. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L3672` → after: `L3576`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R3576) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L3576)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/controller.js#L3576) · [Before (L3672)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/controller.js#L3672)

```diff
-           const Bh = (0, nh.j)(kh),
+           const iK = (0, WK.e)(AK),
```

#### 304. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L3676` → after: `L3580`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R3580) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L3580)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/controller.js#L3580) · [Before (L3676)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/controller.js#L3676)

```diff
-         if (hh.wasPressed((0, nh.j)("keyboardType")) && (this.editor.pressKey(this.host.getState().focus), !this.host.getState().visible)) return;
+         if (KK.wasPressed((0, WK.e)("keyboardType")) && (this.editor.pressKey(this.host.getState().focus), !this.host.getState().visible)) return;
```

#### 305. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L3684-L3685` → after: `L3588-L3589`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R3588) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L3588-L3589)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/controller.js#L3588-L3589) · [Before (L3684-L3685)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/controller.js#L3684-L3685)

```diff
-         if (hh.wasPressed((0, nh.j)("keyboardClose"))) return void xk(bh);
-         const xh = (0, nh.j)("keyboardType");
+         if (KK.wasPressed((0, WK.e)("keyboardClose"))) return void VA(wK);
+         const pK = (0, WK.e)("keyboardType");
```

#### 306. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L3689-L3690` → after: `L3593-L3594`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R3593) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L3593-L3594)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/controller.js#L3593-L3594) · [Before (L3689-L3690)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/controller.js#L3689-L3690)

```diff
-         if (this.lastDirection = Vh, !kh || (0, YB.j)(bh)) return;
-         const Oh = (null === (Bh = (0, hx.f)()) || void 0 === Bh ? void 0 : Bh.root.contains(bh)) || null !== bh.closest(".EntireInventoryWrapper");
+         if (this.lastDirection = aK, !AK || (0, Ni.h)(wK)) return;
+         const XK = (null === (iK = (0, pp.e)()) || void 0 === iK ? void 0 : iK.root.contains(wK)) || null !== wK.closest(".EntireInventoryWrapper");
```

#### 307. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L3695` → after: `L3599`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R3599) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L3599)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/controller.js#L3599) · [Before (L3695)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/controller.js#L3695)

```diff
-         if ("Up" === hh && 0 === bh.focus.row && "chat" === bh.kind) return (0, YB.e)().stepHistory(), void this.host.setState({
+         if ("Up" === KK && 0 === wK.focus.row && "chat" === wK.kind) return (0, Ni.d)().stepHistory(), void this.host.setState({
```

#### 308. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L3727` → after: `L3631`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R3631) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L3631)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/controller.js#L3631) · [Before (L3727)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/controller.js#L3727)

```diff
-         for (const bh of Hh.x)
+         for (const wK of jK.D)
```

#### 309. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L3729` → after: `L3633`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R3633) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L3633)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/controller.js#L3633) · [Before (L3729)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/controller.js#L3729)

```diff
-         return (0, Hh.eb)((0, Hh.h)(hh.leftStick, (0, Wh.g)().moveDeadzone))
+         return (0, jK.kb)((0, jK.m)(KK.leftStick, (0, vK.g)().moveDeadzone))
```

#### 310. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L3745` → after: `L3649`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R3649) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L3649)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/controller.js#L3649) · [Before (L3745)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/controller.js#L3745)

```diff
-         bh && Rh.i.OW(kk.b, hh.visible)
+         wK && QK.m.OU(QA.b, KK.visible)
```

#### 311. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L3755` → after: `L3659`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R3659) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L3659)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/controller.js#L3659) · [Before (L3755)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/controller.js#L3755)

```diff
-             isActive: () => this.state.visible || (0, qh.h)(document.activeElement),
+             isActive: () => this.state.visible || (0, oK.i)(document.activeElement),
```

#### 312. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L3762` → after: `L3666`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R3666) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L3666)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/controller.js#L3666) · [Before (L3762)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/controller.js#L3762)

```diff
-             wakePressActs: hh => Rk.includes(hh) || !this.state.visible && hh === (0, nh.j)("keyboardType")
+             wakePressActs: KK => sA.includes(KK) || !this.state.visible && KK === (0, WK.e)("keyboardType")
```

#### 313. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L3766` → after: `L3670`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R3670) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L3670)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/controller.js#L3670) · [Before (L3766)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/controller.js#L3766)

```diff
-             (0, qh.h)(bh) && (bh === this.pendingChatInput || (0, Th.h)() ? this.open(bh) : this.state.visible && bh !== this.state.target && (this.ownedField = null, this.hide()))
+             (0, oK.i)(wK) && (wK === this.pendingChatInput || (0, sK.l)() ? this.open(wK) : this.state.visible && wK !== this.state.target && (this.ownedField = null, this.hide()))
```

#### 314. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L3774` → after: `L3678`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R3678) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L3678)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/controller.js#L3678) · [Before (L3774)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/controller.js#L3774)

```diff
-             hh.isTrusted && this.state.visible && (hh => !hh.repeat && !nk.has(hh.key) && !(0, MV.d)(hh.key) && !/^(Audio|Media|Browser|Launch|Gamepad)/.test(hh.key))(hh) && this.hide()
+             KK.isTrusted && this.state.visible && (KK => !KK.repeat && !jA.has(KK.key) && !(0, wA.b)(KK.key) && !/^(Audio|Media|Browser|Launch|Gamepad)/.test(KK.key))(KK) && this.hide()
```

#### 315. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L3783` → after: `L3687`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R3687) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L3687)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/controller.js#L3687) · [Before (L3783)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/controller.js#L3783)

```diff
-         const kh = Rh.i.subscribe(mV.e, (() => {
+         const AK = QK.m.subscribe(Ia.c, (() => {
```

#### 316. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L3786` → after: `L3690`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R3690) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L3690)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/controller.js#L3690) · [Before (L3786)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/controller.js#L3786)

```diff
-           Oh = Rh.i.subscribe(kk.e, (hh => {
+           XK = QK.m.subscribe(QA.e, (KK => {
```

#### 317. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L3790` → after: `L3694`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R3694) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L3694)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/controller.js#L3694) · [Before (L3790)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/controller.js#L3790)

```diff
-           hh(), document.removeEventListener("focusin", bh, !0), document.removeEventListener("focusout", Bh, !0), window.removeEventListener("keydown", xh, !0), window.removeEventListener("resize", Vh), Rh.i.unsubscribe(kh), Rh.i.unsubscribe(Oh), this.clearPendingChat(), this.hi … [truncated]
+           KK(), document.removeEventListener("focusin", wK, !0), document.removeEventListener("focusout", iK, !0), window.removeEventListener("keydown", pK, !0), window.removeEventListener("resize", aK), QK.m.unsubscribe(AK), QK.m.unsubscribe(XK), this.clearPendingChat(), this.hi … [truncated]
```

#### 318. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L3794` → after: `L3698`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R3698) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L3698)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/controller.js#L3698) · [Before (L3794)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/controller.js#L3794)

```diff
-         const hh = (0, YB.e)();
+         const KK = (0, Ni.d)();
```

#### 319. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L3800` → after: `L3704`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R3704) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L3704)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/controller.js#L3704) · [Before (L3800)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/controller.js#L3800)

```diff
-         (0, qh.h)(hh) ? (document.activeElement !== hh && hh.focus(), document.activeElement === hh && this.open(hh)) : console.warn("controllerOpenKeyboard needs an editable input or textarea", hh)
+         (0, oK.i)(KK) ? (document.activeElement !== KK && KK.focus(), document.activeElement === KK && this.open(KK)) : console.warn("controllerOpenKeyboard needs an editable input or textarea", KK)
```

#### 320. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L3805` → after: `L3709`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R3709) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L3709)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/controller.js#L3709) · [Before (L3805)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/controller.js#L3805)

```diff
-         this.restoreInputMode(), (0, qh.m)(hh), this.savedInputMode = hh.getAttribute("inputmode"), hh.setAttribute("inputmode", "none");
+         this.restoreInputMode(), (0, oK.n)(KK), this.savedInputMode = KK.getAttribute("inputmode"), KK.setAttribute("inputmode", "none");
```

#### 321. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L3810-L3811` → after: `L3714-L3715`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R3714) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L3714-L3715)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/controller.js#L3714-L3715) · [Before (L3810-L3811)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/controller.js#L3810-L3811)

```diff
-           kind: (0, YB.j)(hh) ? "chat" : null !== (bh = (0, YB.h)(hh).kind) && void 0 !== bh ? bh : null,
-           accentsFirst: (xh = OV.f.get().getCurrentLanguageCode(), zV.has(xh)),
+           kind: (0, Ni.h)(KK) ? "chat" : null !== (wK = (0, Ni.g)(KK).kind) && void 0 !== wK ? wK : null,
+           accentsFirst: (pK = Wa.g.get().getCurrentLanguageCode(), za.has(pK)),
```

#### 322. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L3838` → after: `L3742`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R3742) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L3742)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/controller.js#L3742) · [Before (L3838)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/controller.js#L3838)

```diff
-         this.state.visible ? this.padInput.onVisibleFrame(hh) : (0, qh.h)(bh) && this.padInput.onHiddenFrame(hh, bh)
+         this.state.visible ? this.padInput.onVisibleFrame(KK) : (0, oK.i)(wK) && this.padInput.onHiddenFrame(KK, wK)
```

#### 323. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L3854-L3856` → after: `L3758-L3760`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R3758) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L3758-L3760)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/controller.js#L3758-L3760) · [Before (L3854-L3856)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/controller.js#L3854-L3856)

```diff
-     var Tk = Bh(13517),
-       Hk = Bh(3770),
-       tk = Bh(1546);
+     var RA = iK(13793),
+       cA = iK(3886),
+       PA = iK(1574);
```

#### 324. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L3874` → after: `L3778`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R3778) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L3778)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/controller.js#L3778) · [Before (L3874)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/controller.js#L3874)

```diff
-         Rv: "controller:keyboardTargetBookTitle"
+         BX: "controller:keyboardTargetBookTitle"
```

#### 325. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L3906` → after: `L3810`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R3810) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L3810)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/controller.js#L3810) · [Before (L3906)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/controller.js#L3906)

```diff
-         } = (0, Vh.D)(), Bh = (() => {
+         } = (0, aK.C)(), iK = (() => {
```

#### 326. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L3911-L3912` → after: `L3815-L3816`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R3815) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L3815-L3816)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/controller.js#L3815-L3816) · [Before (L3911-L3912)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/controller.js#L3911-L3912)

```diff
-         })(), xh = (0, Th.u)(), kh = (0, Lh.useRef)(null);
-         (0, Wh.m)(), (0, Th.w)(), (0, Lh.useEffect)((() => {
+         })(), pK = (0, sK.x)(), AK = (0, hK.useRef)(null);
+         (0, vK.n)(), (0, sK.z)(), (0, hK.useEffect)((() => {
```

#### 327. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L3919` → after: `L3823`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R3823) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L3823)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/controller.js#L3823) · [Before (L3919)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/controller.js#L3919)

```diff
-         const Oh = (0, Tk.q)(),
+         const XK = (0, RA.t)(),
```
