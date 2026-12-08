# Changed — Bundle Modifications Report (Part 019 / 082)

- **Updated at**: `2026-12-09T00:42 JST`
- **Part**: `19 / 82` (**325** changed item(s) on this page)
- **Navigation**: [Index (`changes/changed.md`)](../changed.md) · [← Part 018](part-018.md) · [Part 020 →](part-020.md)

## `bloxd.io` · `bundles/bloxd.io/chunks/js/297.js` (0b7cto.2022fe5f → i61msn.7a9e44af · continued)

- **File**: `bundles/bloxd.io/chunks/js/297.js` (433 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3)

#### 52. `bundles/bloxd.io/chunks/js/297.js` (Changed code · before: `L664-L665` → after: `L681-L698`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3R681) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3) · [After (L681-L698)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/297.js#L681-L698) · [Before (L664-L665)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/297.js#L664-L665)

```diff
-       minimizeInPlace(xx) {
-         return this.minimizeInPlaceFromFloats(xx._x, xx._y, xx._z)
+     }
+     var GP = 0,
+       lP = RP(57690);
+     class wP {
+       constructor() {
+         this.files = {}
+       }
+       get glTFFiles() {
+         return this.files
+       }
+       downloadFiles() {
+         for (const PP in this.files) {
+           const JP = this.files[PP],
+             RP = new Blob([JP], {
+               type: (0, lP.b)(PP)
+             });
+ ... (2 more added lines; see GitHub link above)
```

#### 53. `bundles/bloxd.io/chunks/js/297.js` (Changed code · before: `L667-L668` → after: `L700-L762`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3R700) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3) · [After (L700-L762)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/297.js#L700-L762) · [Before (L667-L668)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/297.js#L667-L668)

```diff
-       maximizeInPlace(xx) {
-         return this.maximizeInPlaceFromFloats(xx._x, xx._y, xx._z)
+     }
+     var IP = RP(45675),
+       gP = RP(45623),
+       jP = RP(57682),
+       vP = RP(45641),
+       yP = RP(44379),
+       zP = RP(40988),
+       pP = RP(41084),
+       xP = RP(41003);
+     const LP = xP.HighestCommonFactor,
+       HP = {
+         ...xP,
+         TwoPi: 2 * Math.PI,
+         Sign: Math.sign,
+         Log2: Math.log2,
+         HCF: LP
+ ... (47 more added lines; see GitHub link above)
```

#### 54. `bundles/bloxd.io/chunks/js/297.js` (Changed code · before: `L670-L671` → after: `L764-L7004`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3R764) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3) · [After (L764-L7004)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/297.js#L764-L7004) · [Before (L670-L671)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/297.js#L670-L671)

```diff
-       minimizeInPlaceFromFloats(xx, px, gx) {
-         return xx < this._x && (this.x = xx), px < this._y && (this.y = px), gx < this._z && (this.z = gx), this
+     }
+     let BP = (() => {
+       var PP, JP, RP, AP, fP, sP, SP, GP, lP, wP;
+       let IP, gP, jP, vP, yP, zP, pP, xP, LP, HP = dP.b,
+         ZP = [],
+         nP = [],
+         DP = [],
+         TP = [],
+         hP = [],
+         iP = [],
+         WP = [],
+         mP = [],
+         OP = [],
+         rP = [],
+         XP = [],
+         oP = [],
+ ... (6225 more added lines; see GitHub link above)
```

#### 55. `bundles/bloxd.io/chunks/js/297.js` (Changed code · before: `L673-L674` → after: `L7006-L7016`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3R7006) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3) · [After (L7006-L7016)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/297.js#L7006-L7016) · [Before (L673-L674)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/297.js#L673-L674)

```diff
-       maximizeInPlaceFromFloats(xx, px, gx) {
-         return xx > this._x && (this.x = xx), px > this._y && (this.y = px), gx > this._z && (this.z = gx), this
+       GP = GP || 512;
+       const lP = [],
+         wP = new Set;
+       for (let RP = 0; RP < 4; RP++) {
+         const PP = fP[RP],
+           JP = ["RED", "GREEN", "BLUE", "ALPHA"][RP];
+         if (PP && fR(PP)) {
+           lP.push(`${JP}_FROM_TEXTURE`);
+           const PP = SP[RP];
+           wP.add(PP)
+         }
```

#### 56. `bundles/bloxd.io/chunks/js/297.js` (Changed code · before: `L676-L681` → after: `L7018-L7046`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3R7018) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3) · [After (L7018-L7046)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/297.js#L7018-L7046) · [Before (L676-L681)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/297.js#L676-L681)

```diff
-       isNonUniformWithinEpsilon(xx) {
-         const px = Math.abs(this._x),
-           gx = Math.abs(this._y);
-         if (!(0, Fx.WithinEpsilon)(px, gx, xx)) return !0;
-         const Zx = Math.abs(this._z);
-         return !(0, Fx.WithinEpsilon)(px, Zx, xx) || !(0, Fx.WithinEpsilon)(gx, Zx, xx)
+       wP.forEach((PP => {
+         lP.push(`USE_TEXTURE${PP}`)
+       }));
+       const IP = {
+           type: 2,
+           format: 5,
+           samplingMode: 1,
+           generateDepthBuffer: !1,
+           generateMipMaps: !1,
+           shaderLanguage: AP.Ky().isWebGPU ? 1 : 0,
+           extraInitializationsAsync: async () => {
+             AP.Ky().isWebGPU ? await Promise.all([RP.e(749).then((() => RP(68821)))]) : await Promise.all([RP.e(750).then((() => RP(68827)))])
+           },
+           skipSceneRegistration: !0
+         },
+         gP = new AR(PP, GP, "textureMerger", AP, IP);
+ ... (13 more added lines; see GitHub link above)
```

#### 57. `bundles/bloxd.io/chunks/js/297.js` (Changed code · before: `L683-L686` → after: `L7048-L7062`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3R7048) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3) · [After (L7048-L7062)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/297.js#L7048-L7062) · [Before (L683-L686)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/297.js#L683-L686)

```diff
-       get isNonUniform() {
-         const xx = Math.abs(this._x);
-         if (xx !== Math.abs(this._y)) return !0;
-         return xx !== Math.abs(this._z)
+       return await new Promise(((PP, JP) => {
+         gP.executeWhenReady((() => {
+           try {
+             gP.render(), PP(gP)
+           } catch (RP) {
+             JP(RP instanceof Error ? RP : new Error(String(RP)))
+           }
+         }))
+       }))
+     }
+ 
+     function GR(PP, JP) {
+       return {
+         texture: PP,
+         sourceChannel: JP
```

#### 58. `bundles/bloxd.io/chunks/js/297.js` (Changed code · before: `L688-L689` → after: `L7064-L7068`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3R7064) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3) · [After (L7064-L7068)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/297.js#L7064-L7068) · [Before (L688-L689)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/297.js#L688-L689)

```diff
-       floorToRef(xx) {
-         return xx._x = Math.floor(this._x), xx._y = Math.floor(this._y), xx._z = Math.floor(this._z), xx._isDirty = !0, xx
+     }
+ 
+     function lR(PP) {
+       return {
+         value: PP
```

#### 59. `bundles/bloxd.io/chunks/js/297.js` (Changed code · before: `L691-L692` → after: `L7070-L7077`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3R7070) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3) · [After (L7070-L7077)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/297.js#L7070-L7077) · [Before (L691-L692)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/297.js#L691-L692)

```diff
-       floor() {
-         return new ax(Math.floor(this._x), Math.floor(this._y), Math.floor(this._z))
+     }
+ 
+     function wR(PP, JP, RP, AP) {
+       return {
+         red: PP,
+         green: JP,
+         blue: RP,
+         alpha: AP
```

#### 60. `bundles/bloxd.io/chunks/js/297.js` (Changed code · before: `L694-L695` → after: `L7079-L7087`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3R7079) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3) · [After (L7079-L7087)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/297.js#L7079-L7087) · [Before (L694-L695)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/297.js#L694-L695)

```diff
-       fractToRef(xx) {
-         return xx._x = this._x - Math.floor(this._x), xx._y = this._y - Math.floor(this._y), xx._z = this._z - Math.floor(this._z), xx._isDirty = !0, xx
+     }
+     var IR = RP(44381),
+       gR = RP(44479),
+       jR = RP(40984),
+       vR = RP(44533),
+       yR = RP(44471);
+     class zR {
+       constructor() {
+         this.renderWidth = 512, this.renderHeight = 256, this.textureSize = 512, this.deterministicLockstep = !1, this.lockstepMaxSteps = 4
```

#### 61. `bundles/bloxd.io/chunks/js/297.js` (Changed code · before: `L697-L698` → after: `L7089-L7092`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3R7089) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3) · [After (L7089-L7092)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/297.js#L7089-L7092) · [Before (L697-L698)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/297.js#L697-L698)

```diff
-       fract() {
-         return new ax(this._x - Math.floor(this._x), this._y - Math.floor(this._y), this._z - Math.floor(this._z))
+     }
+     class pR extends IR.c {
+       isDeterministicLockStep() {
+         return this._options.deterministicLockstep
```

#### 62. `bundles/bloxd.io/chunks/js/297.js` (Changed code · before: `L700-L701` → after: `L7094-L7095`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3R7094) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3) · [After (L7094-L7095)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/297.js#L7094-L7095) · [Before (L700-L701)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/297.js#L700-L701)

```diff
-       length() {
-         return Math.sqrt(this.lengthSquared())
+       getLockstepMaxSteps() {
+         return this._options.lockstepMaxSteps
```

#### 63. `bundles/bloxd.io/chunks/js/297.js` (Changed code · before: `L703-L704` → after: `L7097-L7098`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3R7097) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3) · [After (L7097-L7098)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/297.js#L7097-L7098) · [Before (L703-L704)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/297.js#L703-L704)

```diff
-       lengthSquared() {
-         return this._x * this._x + this._y * this._y + this._z * this._z
+       getHardwareScalingLevel() {
+         return 1
```

#### 64. `bundles/bloxd.io/chunks/js/297.js` (Changed code · before: `L706-L707` → after: `L7100-L7101`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3R7100) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3) · [After (L7100-L7101)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/297.js#L7100-L7101) · [Before (L706-L707)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/297.js#L706-L707)

```diff
-       get hasAZeroComponent() {
-         return this._x * this._y * this._z === 0
+       get supportsUniformBuffers() {
+         return !!this._options?.enableMultiview || this.Zz > 1 && !this.disableUniformBuffers
```

#### 65. `bundles/bloxd.io/chunks/js/297.js` (Changed code · before: `L709-L710` → after: `L7103-L7227`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3R7103) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3) · [After (L7103-L7227)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/297.js#L7103-L7227) · [Before (L709-L710)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/297.js#L709-L710)

```diff
-       normalize() {
-         return this.normalizeFromLength(this.length())
+       constructor() {
+         let PP = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : new zR;
+         super(null), void 0 === PP.deterministicLockstep && (PP.deterministicLockstep = !1), void 0 !== PP.timeStep && (this._timeStep = PP.timeStep), void 0 === PP.lockstepMaxSteps && (PP.lockstepMaxSteps = 4), this._options = PP, jR.e.SetMatrixPrecision(!!PP.useHighPrecisionMat … [truncated]
+           maxTexturesImageUnits: 16,
+           maxVertexTextureImageUnits: 16,
+           maxCombinedTexturesImageUnits: 32,
+           maxTextureSize: 512,
+           maxCubemapTextureSize: 512,
+           maxDrawBuffers: 0,
+           maxRenderTextureSize: 512,
+           maxVertexAttribs: 16,
+           maxVaryingVectors: 16,
+           maxFragmentUniformVectors: 16,
+           maxVertexUniformVectors: 16,
+           shaderFloatPrecision: 10,
+           standardDerivatives: !1,
+ ... (109 more added lines; see GitHub link above)
```

#### 66. `bundles/bloxd.io/chunks/js/297.js` (Changed code · before: `L712-L715` → after: `L7229-L7230`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3R7229) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3) · [After (L7229-L7230)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/297.js#L7229-L7230) · [Before (L712-L715)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/297.js#L712-L715)

```diff
-       reorderInPlace(xx) {
-         if ("xyz" === (xx = xx.toLowerCase())) return this;
-         const px = Ix.rN[0].iJ(this);
-         return this.x = px[xx[0]], this.y = px[xx[1]], this.z = px[xx[2]], this
+       getUniforms(PP, JP) {
+         return []
```

#### 67. `bundles/bloxd.io/chunks/js/297.js` (Changed code · before: `L717-L718` → after: `L7232-L7233`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3R7232) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3) · [After (L7232-L7233)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/297.js#L7232-L7233) · [Before (L717-L718)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/297.js#L717-L718)

```diff
-       rotateByQuaternionToRef(xx, px) {
-         return xx.toRotationMatrix(Ix.Matrix[0]), ax.TransformCoordinatesToRef(this, Ix.Matrix[0], px), px
+       getAttributes(PP, JP) {
+         return []
```

#### 68. `bundles/bloxd.io/chunks/js/297.js` (Changed code · before: `L720-L721` → after: `L7235-L7236`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3R7235) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3) · [After (L7235-L7236)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/297.js#L7235-L7236) · [Before (L720-L721)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/297.js#L720-L721)

```diff
-       rotateByQuaternionAroundPointToRef(xx, px, gx) {
-         return this.subtractToRef(px, Ix.rN[0]), Ix.rN[0].rotateByQuaternionToRef(xx, Ix.rN[0]), px.addToRef(Ix.rN[0], gx), gx
+       bindSamplers(PP) {
+         this._currentEffect = null
```

#### 69. `bundles/bloxd.io/chunks/js/297.js` (Changed code · before: `L723-L724` → after: `L7238-L7239`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3R7238) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3) · [After (L7238-L7239)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/297.js#L7238-L7239) · [Before (L723-L724)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/297.js#L723-L724)

```diff
-       cross(xx) {
-         return ax.CrossToRef(this, xx, new ax)
+       enableEffect(PP) {
+         PP = null !== PP && (0, yR.d)(PP) ? PP.effect : PP, this._currentEffect = PP, PP && (PP.onBind && PP.onBind(PP), PP._onBindObservable && PP._onBindObservable.notifyObservers(PP))
```

#### 70. `bundles/bloxd.io/chunks/js/297.js` (Changed code · before: `L726-L727` → after: `L7241-L7244`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3R7241) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3) · [After (L7241-L7244)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/297.js#L7241-L7244) · [Before (L726-L727)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/297.js#L726-L727)

```diff
-       normalizeFromLength(xx) {
-         return 0 === xx || 1 === xx ? this : this.scaleInPlace(1 / xx)
+       setStateCullFaceType(PP, JP) {}
+       setState(PP) {}
+       setIntArray(PP, JP) {
+         return !0
```

#### 71. `bundles/bloxd.io/chunks/js/297.js` (Changed code · before: `L729-L730` → after: `L7246-L7247`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3R7246) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3) · [After (L7246-L7247)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/297.js#L7246-L7247) · [Before (L729-L730)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/297.js#L729-L730)

```diff
-       normalizeToNew() {
-         return this.normalizeToRef(new ax)
+       setIntArray2(PP, JP) {
+         return !0
```

#### 72. `bundles/bloxd.io/chunks/js/297.js` (Changed code · before: `L732-L734` → after: `L7249-L7250`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3R7249) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3) · [After (L7249-L7250)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/297.js#L7249-L7250) · [Before (L732-L734)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/297.js#L732-L734)

```diff
-       normalizeToRef(xx) {
-         const px = this.length();
-         return 0 === px || 1 === px ? (xx._x = this._x, xx._y = this._y, xx._z = this._z, xx._isDirty = !0, xx) : this.scaleToRef(1 / px, xx)
+       setIntArray3(PP, JP) {
+         return !0
```

#### 73. `bundles/bloxd.io/chunks/js/297.js` (Changed code · before: `L736-L801` → after: `L7252-L7253`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3R7252) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3) · [After (L7252-L7253)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/297.js#L7252-L7253) · [Before (L736-L801)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/297.js#L736-L801)

```diff
-       clone() {
-         return new ax(this._x, this._y, this._z)
-       }
-       iJ(xx) {
-         return this.Egx(xx._x, xx._y, xx._z)
-       }
-       Egx(xx, px, gx) {
-         return this._x = xx, this._y = px, this._z = gx, this._isDirty = !0, this
-       }
-       set(xx, px, gx) {
-         return this.Egx(xx, px, gx)
-       }
-       dgx(xx) {
-         return this._x = this._y = this._z = xx, this._isDirty = !0, this
-       }
-       static GetClipFactor(xx, px, gx, Zx) {
- ... (50 more removed lines; see GitHub link above)
+       setIntArray4(PP, JP) {
+         return !0
```

#### 74. `bundles/bloxd.io/chunks/js/297.js` (Changed code · before: `L803-L804` → after: `L7255-L7256`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3R7255) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3) · [After (L7255-L7256)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/297.js#L7255-L7256) · [Before (L803-L804)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/297.js#L803-L804)

```diff
-       static SmoothToRef(xx, px, gx, Zx, Px) {
-         return ax.SlerpToRef(xx, px, 0 === Zx ? 1 : gx / Zx, Px), Px
+       setFloatArray(PP, JP) {
+         return !0
```

#### 75. `bundles/bloxd.io/chunks/js/297.js` (Changed code · before: `L806-L808` → after: `L7258-L7259`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3R7258) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3) · [After (L7258-L7259)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/297.js#L7258-L7259) · [Before (L806-L808)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/297.js#L806-L808)

```diff
-       static FromArray(xx) {
-         let px = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
-         return new ax(xx[px], xx[px + 1], xx[px + 2])
+       setFloatArray2(PP, JP) {
+         return !0
```

#### 76. `bundles/bloxd.io/chunks/js/297.js` (Changed code · before: `L810-L811` → after: `L7261-L7262`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3R7261) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3) · [After (L7261-L7262)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/297.js#L7261-L7262) · [Before (L810-L811)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/297.js#L810-L811)

```diff
-       static FromFloatArray(xx, px) {
-         return ax.FromArray(xx, px)
+       setFloatArray3(PP, JP) {
+         return !0
```

#### 77. `bundles/bloxd.io/chunks/js/297.js` (Changed code · before: `L813-L814` → after: `L7264-L7265`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3R7264) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3) · [After (L7264-L7265)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/297.js#L7264-L7265) · [Before (L813-L814)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/297.js#L813-L814)

```diff
-       static FromArrayToRef(xx, px, gx) {
-         return gx._x = xx[px], gx._y = xx[px + 1], gx._z = xx[px + 2], gx._isDirty = !0, gx
+       setFloatArray4(PP, JP) {
+         return !0
```

#### 78. `bundles/bloxd.io/chunks/js/297.js` (Changed code · before: `L816-L817` → after: `L7267-L7268`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3R7267) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3) · [After (L7267-L7268)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/297.js#L7267-L7268) · [Before (L816-L817)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/297.js#L816-L817)

```diff
-       static FromFloatArrayToRef(xx, px, gx) {
-         return ax.FromArrayToRef(xx, px, gx)
+       setArray(PP, JP) {
+         return !0
```

#### 79. `bundles/bloxd.io/chunks/js/297.js` (Changed code · before: `L819-L820` → after: `L7270-L7271`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3R7270) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3) · [After (L7270-L7271)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/297.js#L7270-L7271) · [Before (L819-L820)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/297.js#L819-L820)

```diff
-       static FromFloatsToRef(xx, px, gx, Zx) {
-         return Zx.Egx(xx, px, gx), Zx
+       setArray2(PP, JP) {
+         return !0
```

#### 80. `bundles/bloxd.io/chunks/js/297.js` (Changed code · before: `L822-L823` → after: `L7273-L7274`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3R7273) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3) · [After (L7273-L7274)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/297.js#L7273-L7274) · [Before (L822-L823)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/297.js#L822-L823)

```diff
-       static Zero() {
-         return new ax(0, 0, 0)
+       setArray3(PP, JP) {
+         return !0
```

#### 81. `bundles/bloxd.io/chunks/js/297.js` (Changed code · before: `L825-L826` → after: `L7276-L7277`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3R7276) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3) · [After (L7276-L7277)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/297.js#L7276-L7277) · [Before (L825-L826)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/297.js#L825-L826)

```diff
-       static One() {
-         return new ax(1, 1, 1)
+       setArray4(PP, JP) {
+         return !0
```

#### 82. `bundles/bloxd.io/chunks/js/297.js` (Changed code · before: `L828-L829` → after: `L7279-L7280`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3R7279) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3) · [After (L7279-L7280)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/297.js#L7279-L7280) · [Before (L828-L829)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/297.js#L828-L829)

```diff
-       static Up() {
-         return new ax(0, 1, 0)
+       setMatrices(PP, JP) {
+         return !0
```

#### 83. `bundles/bloxd.io/chunks/js/297.js` (Changed code · before: `L831-L832` → after: `L7282-L7283`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3R7282) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3) · [After (L7282-L7283)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/297.js#L7282-L7283) · [Before (L831-L832)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/297.js#L831-L832)

```diff
-       static get UpReadOnly() {
-         return ax._UpReadOnly
+       setMatrix3x3(PP, JP) {
+         return !0
```

#### 84. `bundles/bloxd.io/chunks/js/297.js` (Changed code · before: `L834-L835` → after: `L7285-L7286`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3R7285) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3) · [After (L7285-L7286)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/297.js#L7285-L7286) · [Before (L834-L835)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/297.js#L834-L835)

```diff
-       static get DownReadOnly() {
-         return ax._DownReadOnly
+       setMatrix2x2(PP, JP) {
+         return !0
```

#### 85. `bundles/bloxd.io/chunks/js/297.js` (Changed code · before: `L837-L838` → after: `L7288-L7289`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3R7288) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3) · [After (L7288-L7289)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/297.js#L7288-L7289) · [Before (L837-L838)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/297.js#L837-L838)

```diff
-       static get RightReadOnly() {
-         return ax._RightReadOnly
+       setFloat(PP, JP) {
+         return !0
```

#### 86. `bundles/bloxd.io/chunks/js/297.js` (Changed code · before: `L840-L841` → after: `L7291-L7292`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3R7291) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3) · [After (L7291-L7292)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/297.js#L7291-L7292) · [Before (L840-L841)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/297.js#L840-L841)

```diff
-       static get LeftReadOnly() {
-         return ax._LeftReadOnly
+       setFloat2(PP, JP, RP) {
+         return !0
```

#### 87. `bundles/bloxd.io/chunks/js/297.js` (Changed code · before: `L843-L844` → after: `L7294-L7295`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3R7294) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3) · [After (L7294-L7295)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/297.js#L7294-L7295) · [Before (L843-L844)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/297.js#L843-L844)

```diff
-       static get LeftHandedForwardReadOnly() {
-         return ax._LeftHandedForwardReadOnly
+       setFloat3(PP, JP, RP, AP) {
+         return !0
```

#### 88. `bundles/bloxd.io/chunks/js/297.js` (Changed code · before: `L846-L847` → after: `L7297-L7298`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3R7297) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3) · [After (L7297-L7298)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/297.js#L7297-L7298) · [Before (L846-L847)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/297.js#L846-L847)

```diff
-       static get RightHandedForwardReadOnly() {
-         return ax._RightHandedForwardReadOnly
+       setBool(PP, JP) {
+         return !0
```

#### 89. `bundles/bloxd.io/chunks/js/297.js` (Changed code · before: `L849-L850` → after: `L7300-L7301`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3R7300) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3) · [After (L7300-L7301)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/297.js#L7300-L7301) · [Before (L849-L850)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/297.js#L849-L850)

```diff
-       static get LeftHandedBackwardReadOnly() {
-         return ax._LeftHandedBackwardReadOnly
+       setFloat4(PP, JP, RP, AP, fP) {
+         return !0
```

#### 90. `bundles/bloxd.io/chunks/js/297.js` (Changed code · before: `L852-L853` → after: `L7303-L7385`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3R7303) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3) · [After (L7303-L7385)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/297.js#L7303-L7385) · [Before (L852-L853)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/297.js#L852-L853)

```diff
-       static get RightHandedBackwardReadOnly() {
-         return ax._RightHandedBackwardReadOnly
+       setAlphaMode(PP) {
+         let JP = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
+           RP = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
+         this._alphaMode[RP] !== PP && (this.alphaState.setAlphaBlend(0 !== PP, 0), JP || this.setDepthWrite(0 === PP), this._alphaMode[RP] = PP)
+       }
+       bindBuffers(PP, JP, RP) {}
+       wipeCaches(PP) {
+         this.preventCacheWipeBetweenFrames || (this.resetTextureCache(), this._currentEffect = null, PP && (this._currentProgram = null, this._stencilStateComposer.reset(), this.depthCullingState.reset(), this.alphaState.reset()), this._cachedVertexBuffers = null, this._cachedInd … [truncated]
+       }
+       draw(PP, JP, RP, AP) {}
+       drawElementsType(PP, JP, RP, AP) {}
+       drawArraysType(PP, JP, RP, AP) {}
+       _createTexture() {
+         return {}
+       }
+       _releaseTexture(PP) {}
+ ... (67 more added lines; see GitHub link above)
```

#### 91. `bundles/bloxd.io/chunks/js/297.js` (Changed code · before: `L855-L856` → after: `L7387-L7388`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3R7387) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3) · [After (L7387-L7388)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/297.js#L7387-L7388) · [Before (L855-L856)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/297.js#L855-L856)

```diff
-       static get ZeroReadOnly() {
-         return ax._ZeroReadOnly
+       bindFramebuffer(PP, JP, RP, AP, fP) {
+         this._currentRenderTarget && this.unBindFramebuffer(this._currentRenderTarget), this._currentRenderTarget = PP, this._currentFramebuffer = null, this._cachedViewport && !fP && this.setViewport(this._cachedViewport, RP, AP)
```

#### 92. `bundles/bloxd.io/chunks/js/297.js` (Changed code · before: `L858-L859` → after: `L7390-L7392`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3R7390) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3) · [After (L7390-L7392)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/297.js#L7390-L7392) · [Before (L858-L859)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/297.js#L858-L859)

```diff
-       static get OneReadOnly() {
-         return ax._OneReadOnly
+       unBindFramebuffer(PP) {
+         let JP = arguments.length > 2 ? arguments[2] : void 0;
+         this._currentRenderTarget = null, JP && JP(), this._currentFramebuffer = null
```

#### 93. `bundles/bloxd.io/chunks/js/297.js` (Changed code · before: `L861-L862` → after: `L7394-L7396`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3R7394) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3) · [After (L7394-L7396)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/297.js#L7394-L7396) · [Before (L861-L862)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/297.js#L861-L862)

```diff
-       static Down() {
-         return new ax(0, -1, 0)
+       createDynamicVertexBuffer(PP) {
+         const JP = new gR.d;
+         return JP.references = 1, JP.capacity = 1, JP
```

#### 94. `bundles/bloxd.io/chunks/js/297.js` (Changed code · before: `L864-L865` → after: `L7398-L7400`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3R7398) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3) · [After (L7398-L7400)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/297.js#L7398-L7400) · [Before (L864-L865)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/297.js#L864-L865)

```diff
-       static Forward() {
-         return new ax(0, 0, arguments.length > 0 && void 0 !== arguments[0] && arguments[0] ? -1 : 1)
+       updateDynamicTexture(PP, JP, RP) {}
+       areAllEffectsReady() {
+         return !0
```

#### 95. `bundles/bloxd.io/chunks/js/297.js` (Changed code · before: `L867-L868` → after: `L7402-L7467`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3R7402) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3) · [After (L7402-L7467)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/297.js#L7402-L7467) · [Before (L867-L868)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/297.js#L867-L868)

```diff
-       static Backward() {
-         return new ax(0, 0, arguments.length > 0 && void 0 !== arguments[0] && arguments[0] ? 1 : -1)
+       getError() {
+         return 0
+       }
+       _getUnpackAlignement() {
+         return 1
+       }
+       _unpackFlipY(PP) {}
+       updateDynamicIndexBuffer(PP, JP) {}
+       updateDynamicVertexBuffer(PP, JP, RP, AP) {}
+       _bindTextureDirectly(PP, JP) {
+         return this._boundTexturesCache[this._activeChannel] !== JP && (this._boundTexturesCache[this._activeChannel] = JP, !0)
+       }
+       _bindTexture(PP, JP) {
+         PP < 0 || this._bindTextureDirectly(0, JP)
+       }
+       _deleteBuffer(PP) {}
+ ... (50 more added lines; see GitHub link above)
```

#### 96. `bundles/bloxd.io/chunks/js/297.js` (Changed code · before: `L870-L871` → after: `L7469-L7494`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3R7469) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3) · [After (L7469-L7494)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/297.js#L7469-L7494) · [Before (L870-L871)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/297.js#L870-L871)

```diff
-       static Right() {
-         return new ax(1, 0, 0)
+     }
+ 
+     function hR(PP, JP, RP) {
+       if (JP < HR.r) return 0;
+       const AP = HR.r,
+         fP = PP * RP / (1 - HR.r) + JP - 2 * HR.r,
+         sP = fP * fP - 4 * AP * (HR.r - JP);
+       return HP.Clamp((-fP + Math.sqrt(sP)) / (2 * AP), 0, 1)
+     }
+ 
+     function aR(PP) {
+       const JP = PP.diffuseColor.toLinearSpace(PP.YM().Ky().useExactSrgbConversions).scale(.5),
+         RP = PP.alpha,
+         AP = function(PP) {
+           let JP = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : new kP.o(0, 1),
+             RP = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : new kP.o(0, .1),
+ ... (10 more added lines; see GitHub link above)
```

#### 97. `bundles/bloxd.io/chunks/js/297.js` (Changed code · before: `L873-L874` → after: `L7496-L7513`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3R7496) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3) · [After (L7496-L7513)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/297.js#L7496-L7513) · [Before (L873-L874)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/297.js#L873-L874)

```diff
-       static Left() {
-         return new ax(-1, 0, 0)
+     }
+ 
+     function YR(PP, JP) {
+       JP.needAlphaBlending() ? PP.alphaMode = "BLEND" : JP.needAlphaTesting() && (PP.alphaMode = "MASK", PP.alphaCutoff = JP.alphaCutOff)
+     }
+ 
+     function iR(PP, JP, RP) {
+       const AP = new Uint8Array(PP * JP * 4);
+       for (let fP = 0; fP < AP.length; fP += 4) AP[fP] = AP[fP + 1] = AP[fP + 2] = AP[fP + 3] = 255;
+       return DP.b.CreateRGBATexture(AP, PP, JP, RP)
+     }
+ 
+     function WR(PP) {
+       if (PP instanceof Uint8Array) {
+         const JP = PP.length,
+           RP = new Float32Array(PP.length);
+ ... (2 more added lines; see GitHub link above)
```

#### 98. `bundles/bloxd.io/chunks/js/297.js` (Changed code · before: `L876-L879` → after: `L7515-L7576`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3R7515) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3) · [After (L7515-L7576)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/297.js#L7515-L7576) · [Before (L876-L879)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/297.js#L876-L879)

```diff
-       static Random() {
-         let xx = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
-           px = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
-         return new ax((0, Fx.RandomRange)(xx, px), (0, Fx.RandomRange)(xx, px), (0, Fx.RandomRange)(xx, px))
+       if (PP instanceof Float32Array) return PP;
+       throw new Error("Unsupported pixel format!")
+     }
+     class mR {
+       constructor(PP) {
+         this._exporter = PP, this._textureMap = new Map, this._internalTextureToImage = {}
+       }
+       getTextureInfo(PP) {
+         return PP ? this._textureMap.get(PP.uniqueId) ?? null : null
+       }
+       async exportStandardMaterialAsync(PP, JP) {
+         const RP = aR(PP),
+           AP = {
+             name: PP.name
+           };
+         if (null == PP.backFaceCulling || PP.backFaceCulling || (PP.twoSidedLighting || fP.Tools.Warn(PP.name + ": Back-face culling disabled and two-sided lighting disabled is not supported in glTF."), AP.doubleSided = !0), JP) {
+ ... (46 more added lines; see GitHub link above)
```

#### 99. `bundles/bloxd.io/chunks/js/297.js` (Changed code · before: `L881-L884` → after: `L7578-L7647`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3R7578) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3) · [After (L7578-L7647)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/297.js#L7578-L7647) · [Before (L881-L884)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/297.js#L881-L884)

```diff
-       static RandomToRef() {
-         let xx = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
-           px = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
-         return (arguments.length > 2 ? arguments[2] : void 0).Egx((0, Fx.RandomRange)(xx, px), (0, Fx.RandomRange)(xx, px), (0, Fx.RandomRange)(xx, px))
+       async _convertSpecularGlossinessTexturesToMetallicRoughnessAsync(PP, JP, RP) {
+         const AP = new Array;
+         if (!PP && !JP) return await Promise.reject("diffuse and specular glossiness textures are not defined!");
+         const fP = PP ? PP.YM() : JP ? JP.YM() : null;
+         if (fP) {
+           const sP = this._resizeTexturesToSameDimensions(PP, JP, fP),
+             SP = sP.texture1?.getSize();
+           let GP, lP;
+           const wP = SP.width,
+             IP = SP.height,
+             gP = await sP.texture1.readPixels(),
+             jP = await sP.texture2.readPixels();
+           if (!gP) return await Promise.reject("Failed to retrieve pixels from diffuse texture!");
+           if (GP = WR(gP), !jP) return await Promise.reject("Failed to retrieve pixels from specular glossiness texture!");
+           lP = WR(jP);
+           const vP = lP.byteLength,
+ ... (54 more added lines; see GitHub link above)
```

#### 100. `bundles/bloxd.io/chunks/js/297.js` (Changed code · before: `L886-L888` → after: `L7649-L7739`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3R7649) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3) · [After (L7649-L7739)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/297.js#L7649-L7739) · [Before (L886-L888)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/297.js#L886-L888)

```diff
-       static TransformCoordinates(xx, px) {
-         const gx = ax.Zero();
-         return ax.TransformCoordinatesToRef(xx, px, gx), gx
+       _getPerceivedBrightness(PP) {
+         return Math.sqrt(.299 * PP.r * PP.r + .587 * PP.g * PP.g + .114 * PP.b * PP.b)
+       }
+       _getMaxComponent(PP) {
+         return Math.max(PP.r, Math.max(PP.g, PP.b))
+       }
+       async _convertMetalRoughFactorsToMetallicRoughnessAsync(PP, JP, RP, AP, fP, sP, SP, GP, lP) {
+         const wP = [],
+           IP = {
+             baseColor: PP,
+             metallic: JP,
+             roughness: RP
+           };
+         if (lP)
+           if (SP instanceof EJ) {
+             if (SP.geometryOpacityTexture) {
+ ... (75 more added lines; see GitHub link above)
```

#### 101. `bundles/bloxd.io/chunks/js/297.js` (Changed code · before: `L890-L891` → after: `L7741-L7751`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3R7741) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3) · [After (L7741-L7751)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/297.js#L7741-L7751) · [Before (L890-L891)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/297.js#L890-L891)

```diff
-       static TransformCoordinatesToRef(xx, px, gx) {
-         return ax.TransformCoordinatesFromFloatsToRef(xx._x, xx._y, xx._z, px, gx), gx
+       _getGLTFTextureWrapMode(PP) {
+         switch (PP) {
+           case nP.d.WRAP_ADDRESSMODE:
+             return 10497;
+           case nP.d.CLAMP_ADDRESSMODE:
+             return 33071;
+           case nP.d.MIRROR_ADDRESSMODE:
+             return 33648;
+           default:
+             return fP.Tools.Error(`Unsupported Texture Wrap Mode ${PP}!`), 10497
+         }
```

#### 102. `bundles/bloxd.io/chunks/js/297.js` (Changed code · before: `L893-L899` → after: `L7753-L7915`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3R7753) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3) · [After (L7753-L7915)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/297.js#L7753-L7915) · [Before (L893-L899)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/297.js#L893-L899)

```diff
-       static TransformCoordinatesFromFloatsToRef(xx, px, gx, Zx, Px) {
-         const Ux = Zx.m,
-           bx = xx * Ux[0] + px * Ux[4] + gx * Ux[8] + Ux[12],
-           Fx = xx * Ux[1] + px * Ux[5] + gx * Ux[9] + Ux[13],
-           fx = xx * Ux[2] + px * Ux[6] + gx * Ux[10] + Ux[14],
-           zx = 1 / (xx * Ux[3] + px * Ux[7] + gx * Ux[11] + Ux[15]);
-         return Px._x = bx * zx, Px._y = Fx * zx, Px._z = fx * zx, Px._isDirty = !0, Px
+       async _convertSpecGlossFactorsToMetallicRoughnessAsync(PP, JP, RP) {
+         const AP = {
+             diffuseColor: PP._albedoColor,
+             specularColor: PP._reflectivityColor,
+             glossiness: PP._microSurface
+           },
+           fP = PP._albedoTexture,
+           sP = PP._reflectivityTexture,
+           SP = PP._useMicroSurfaceFromReflectivityMapAlpha;
+         if (sP && !SP) return await Promise.reject("_ConvertPBRMaterial: Glossiness values not included in the reflectivity texture are currently not supported");
+         if ((fP || sP) && RP) {
+           this._exporter._materialNeedsUVsSet.add(PP);
+           const RP = this._exportTextureSampler(fP || sP),
+             SP = await this._convertSpecularGlossinessTexturesToMetallicRoughnessAsync(fP, sP, AP),
+             GP = this._exporter._textures;
+           if (SP.baseColorTextureData) {
+ ... (147 more added lines; see GitHub link above)
```

#### 103. `bundles/bloxd.io/chunks/js/297.js` (Changed code · before: `L901-L903` → after: `L7917-L7921`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3R7917) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3) · [After (L7917-L7921)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/297.js#L7917-L7921) · [Before (L901-L903)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/297.js#L901-L903)

```diff
-       static TransformNormal(xx, px) {
-         const gx = ax.Zero();
-         return ax.TransformNormalToRef(xx, px, gx), gx
+       _exportTextureSampler(PP) {
+         const JP = this._getTextureSampler(PP),
+           RP = this._exporter._samplers,
+           AP = RP.findIndex((PP => PP.minFilter === JP.minFilter && PP.magFilter === JP.magFilter && PP.wrapS === JP.wrapS && PP.wrapT === JP.wrapT));
+         return -1 !== AP ? AP : (RP.push(JP), RP.length - 1)
```

#### 104. `bundles/bloxd.io/chunks/js/297.js` (Changed code · before: `L905-L906` → after: `L7923-L7935`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3R7923) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3) · [After (L7923-L7935)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/297.js#L7923-L7935) · [Before (L905-L906)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/297.js#L905-L906)

```diff
-       static TransformNormalToRef(xx, px, gx) {
-         return this.TransformNormalFromFloatsToRef(xx._x, xx._y, xx._z, px, gx), gx
+     }
+     var OR = RP(44616),
+       rR = RP(44758);
+     (0, rR.e)();
+     var XR = RP(40976);
+     const oR = AP.Matrix.Compose(new AP.Cy(-1, 1, 1), AP.Quaternion.Identity(), AP.Cy.Zero());
+ 
+     function NR(PP, JP) {
+       if (!(PP instanceof gP.c)) return !1;
+       if (JP) {
+         if (!PP.getWorldMatrix().equalsWithEpsilon(AP.Matrix.IdentityReadOnly, XR.e)) return !1
+       } else {
+         if (!PP.getWorldMatrix().multiplyToRef(oR, AP.TmpVectors.Matrix[0]).equalsWithEpsilon(AP.Matrix.IdentityReadOnly, XR.e)) return !1
```

#### 105. `bundles/bloxd.io/chunks/js/297.js` (Changed code · before: `L908-L910` → after: `L7937-L7959`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3R7937) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3) · [After (L7937-L7959)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/297.js#L7937-L7959) · [Before (L908-L910)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/297.js#L908-L910)

```diff
-       static TransformNormalFromFloatsToRef(xx, px, gx, Zx, Px) {
-         const Ux = Zx.m;
-         return Px._x = xx * Ux[0] + px * Ux[4] + gx * Ux[8], Px._y = xx * Ux[1] + px * Ux[5] + gx * Ux[9], Px._z = xx * Ux[2] + px * Ux[6] + gx * Ux[10], Px._isDirty = !0, Px
+       return !(PP instanceof jP.e && PP.geometry)
+     }
+     const cR = AP.Cy.ZeroReadOnly,
+       FR = AP.Quaternion.Identity(),
+       kR = AP.Cy.OneReadOnly,
+       qR = new AP.Cy(-1, 1, 1);
+ 
+     function eR(PP, JP) {
+       const {
+         byteOffset: RP,
+         byteStride: AP,
+         type: fP,
+         normalized: sP
+       } = PP, SP = PP.getSize(), GP = JP.reduce(((PP, JP) => JP.getTotalVertices() > PP ? JP.getTotalVertices() : PP), -Number.MAX_VALUE);
+       return {
+         byteOffset: RP,
+ ... (7 more added lines; see GitHub link above)
```

#### 106. `bundles/bloxd.io/chunks/js/297.js` (Changed code · before: `L912-L918` → after: `L7961-L7977`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3R7961) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3) · [After (L7961-L7977)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/297.js#L7961-L7977) · [Before (L912-L918)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/297.js#L912-L918)

```diff
-       static CatmullRom(xx, px, gx, Zx, Px) {
-         const Ux = Px * Px,
-           bx = Px * Ux,
-           Fx = .5 * (2 * px._x + (-xx._x + gx._x) * Px + (2 * xx._x - 5 * px._x + 4 * gx._x - Zx._x) * Ux + (-xx._x + 3 * px._x - 3 * gx._x + Zx._x) * bx),
-           fx = .5 * (2 * px._y + (-xx._y + gx._y) * Px + (2 * xx._y - 5 * px._y + 4 * gx._y - Zx._y) * Ux + (-xx._y + 3 * px._y - 3 * gx._y + Zx._y) * bx),
-           zx = .5 * (2 * px._z + (-xx._z + gx._z) * Px + (2 * xx._z - 5 * px._z + 4 * gx._z - Zx._z) * Ux + (-xx._z + 3 * px._z - 3 * gx._z + Zx._z) * bx);
-         return new ax(Fx, fx, zx)
+     }
+ 
+     function dR(PP) {
+       switch (PP) {
+         case "MAT2":
+         case "VEC4":
+           return 4;
+         case "MAT3":
+           return 9;
+         case "MAT4":
+           return 16;
+         case "SCALAR":
+           return 1;
+         case "VEC2":
+           return 2;
+         case "VEC3":
+ ... (1 more added lines; see GitHub link above)
```

#### 107. `bundles/bloxd.io/chunks/js/297.js` (Changed code · before: `L920-L949` → after: `L7979-L8031`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3R7979) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3) · [After (L7979-L8031)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/297.js#L7979-L8031) · [Before (L920-L949)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/297.js#L920-L949)

```diff
-       static Clamp(xx, px, gx) {
-         const Zx = new ax;
-         return ax.ClampToRef(xx, px, gx, Zx), Zx
-       }
-       static ClampToRef(xx, px, gx, Zx) {
-         let Px = xx._x;
-         Px = Px > gx._x ? gx._x : Px, Px = Px < px._x ? px._x : Px;
-         let Ux = xx._y;
-         Ux = Ux > gx._y ? gx._y : Ux, Ux = Ux < px._y ? px._y : Ux;
-         let bx = xx._z;
-         return bx = bx > gx._z ? gx._z : bx, bx = bx < px._z ? px._z : bx, Zx.Egx(Px, Ux, bx), Zx
-       }
-       static CheckExtends(xx, px, gx) {
-         px.minimizeInPlace(xx), gx.maximizeInPlace(xx)
-       }
-       static Hermite(xx, px, gx, Zx, Px) {
- ... (14 more removed lines; see GitHub link above)
+     }
+ 
+     function KR(PP) {
+       switch (PP) {
+         case IP.f.PositionKind:
+         case IP.f.NormalKind:
+         case IP.f.TangentKind:
+         case IP.f.ColorKind:
+         case IP.f.MatricesIndicesKind:
+         case IP.f.MatricesIndicesExtraKind:
+         case IP.f.MatricesWeightsKind:
+         case IP.f.MatricesWeightsExtraKind:
+         case IP.f.UVKind:
+         case IP.f.UV2Kind:
+         case IP.f.UV3Kind:
+         case IP.f.UV4Kind:
+ ... (37 more added lines; see GitHub link above)
```

#### 108. `bundles/bloxd.io/chunks/js/297.js` (Changed code · before: `L951-L953` → after: `L8033-L8061`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3R8033) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3) · [After (L8033-L8061)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/297.js#L8033-L8061) · [Before (L951-L953)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/297.js#L951-L953)

```diff
-       static Hermite1stDerivativeToRef(xx, px, gx, Zx, Px, Ux) {
-         const bx = Px * Px;
-         return Ux._x = 6 * (bx - Px) * xx._x + (3 * bx - 4 * Px + 1) * px._x + 6 * (-bx + Px) * gx._x + (3 * bx - 2 * Px) * Zx._x, Ux._y = 6 * (bx - Px) * xx._y + (3 * bx - 4 * Px + 1) * px._y + 6 * (-bx + Px) * gx._y + (3 * bx - 2 * Px) * Zx._y, Ux._z = 6 * (bx - Px) * xx._z + ( … [truncated]
+       return PP
+     }
+ 
+     function MR(PP) {
+       PP.nAP(-PP.z, PP.w, PP.x, -PP.y)
+     }
+ 
+     function UR(PP, JP) {
+       const RP = AP.Cy.FromArrayToRef(JP.translation || [0, 0, 0], 0, AP.TmpVectors.Cy[0]),
+         fP = AP.Quaternion.FromArrayToRef(JP.rotation || [0, 0, 0, 1], 0, AP.TmpVectors.Quaternion[0]),
+         sP = AP.Matrix.ComposeToRef(kR, fP, RP, AP.TmpVectors.Matrix[0]),
+         SP = AP.Cy.FromArrayToRef(PP.translation || [0, 0, 0], 0, AP.TmpVectors.Cy[2]),
+         GP = AP.Quaternion.FromArrayToRef(PP.rotation || [0, 0, 0, 1], 0, AP.TmpVectors.Quaternion[1]),
+         lP = AP.Matrix.ComposeToRef(kR, GP, SP, AP.TmpVectors.Matrix[1]);
+       sP.multiplyToRef(lP, lP), lP.decompose(void 0, fP, RP), RP.equalsWithEpsilon(cR, XR.e) ? delete JP.translation : JP.translation = RP.sGP(), fP.equalsWithEpsilon(FR, XR.e) ? delete JP.rotation : JP.rotation = fP.sGP(), JP.scale && delete JP.scale
+     }
+ ... (13 more added lines; see GitHub link above)
```

#### 109. `bundles/bloxd.io/chunks/js/297.js` (Changed code · before: `L955-L957` → after: `L8063-L8069`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3R8063) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3) · [After (L8063-L8069)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/297.js#L8063-L8069) · [Before (L955-L957)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/297.js#L955-L957)

```diff
-       static Lerp(xx, px, gx) {
-         const Zx = new ax(0, 0, 0);
-         return ax.LerpToRef(xx, px, gx, Zx), Zx
+       return ArrayBuffer.isView(PP) ? new Uint8Array(PP.buffer, PP.byteOffset, PP.byteLength) : new Uint8Array(PP)
+     }
+ 
+     function VR(PP, JP) {
+       for (const [RP, AP] of Object.entries(PP)) {
+         const fP = JP[RP];
+         (Array.isArray(AP) && Array.isArray(fP) && ER(AP, fP) || AP === fP) && delete PP[RP]
```

#### 110. `bundles/bloxd.io/chunks/js/297.js` (Changed code · before: `L959-L960` → after: `L8071-L8092`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3R8071) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3) · [After (L8071-L8092)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/297.js#L8071-L8092) · [Before (L959-L960)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/297.js#L959-L960)

```diff
-       static LerpToRef(xx, px, gx, Zx) {
-         return Zx._x = xx._x + (px._x - xx._x) * gx, Zx._y = xx._y + (px._y - xx._y) * gx, Zx._z = xx._z + (px._z - xx._z) * gx, Zx._isDirty = !0, Zx
+       return PP
+     }
+ 
+     function ER(PP, JP) {
+       return PP.length === JP.length && PP.every(((PP, RP) => PP === JP[RP]))
+     }
+     const uR = new Map([
+       [Int8Array, (PP, JP, RP) => PP.setInt8(JP, RP)],
+       [Uint8Array, (PP, JP, RP) => PP.setUint8(JP, RP)],
+       [Uint8ClampedArray, (PP, JP, RP) => PP.setUint8(JP, RP)],
+       [Int16Array, (PP, JP, RP) => PP.setInt16(JP, RP, !0)],
+       [Uint16Array, (PP, JP, RP) => PP.setUint16(JP, RP, !0)],
+       [Int32Array, (PP, JP, RP) => PP.setInt32(JP, RP, !0)],
+       [Uint32Array, (PP, JP, RP) => PP.setUint32(JP, RP, !0)],
+       [Float32Array, (PP, JP, RP) => PP.setFloat32(JP, RP, !0)],
+       [Float64Array, (PP, JP, RP) => PP.setFloat64(JP, RP, !0)]
+ ... (6 more added lines; see GitHub link above)
```

#### 111. `bundles/bloxd.io/chunks/js/297.js` (Changed code · before: `L962-L963` → after: `L8094-L8095`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3R8094) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3) · [After (L8094-L8095)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/297.js#L8094-L8095) · [Before (L962-L963)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/297.js#L962-L963)

```diff
-       static Dot(xx, px) {
-         return xx._x * px._x + xx._y * px._y + xx._z * px._z
+       constructor(PP) {
+         this._data = new Uint8Array(PP), this._dataView = new DataView(this._data.buffer), this._byteOffset = 0
```

#### 112. `bundles/bloxd.io/chunks/js/297.js` (Changed code · before: `L965-L966` → after: `L8097-L8098`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3R8097) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3) · [After (L8097-L8098)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/297.js#L8097-L8098) · [Before (L965-L966)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/297.js#L965-L966)

```diff
-       dot(xx) {
-         return this._x * xx._x + this._y * xx._y + this._z * xx._z
+       get byteOffset() {
+         return this._byteOffset
```

#### 113. `bundles/bloxd.io/chunks/js/297.js` (Changed code · before: `L968-L970` → after: `L8100-L8101`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3R8100) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3) · [After (L8100-L8101)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/297.js#L8100-L8101) · [Before (L968-L970)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/297.js#L968-L970)

```diff
-       static Cross(xx, px) {
-         const gx = new ax;
-         return ax.CrossToRef(xx, px, gx), gx
+       getOutputData() {
+         return new Uint8Array(this._data.buffer, 0, this._byteOffset)
```

#### 114. `bundles/bloxd.io/chunks/js/297.js` (Changed code · before: `L972-L976` → after: `L8103-L8104`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3R8103) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3) · [After (L8103-L8104)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/297.js#L8103-L8104) · [Before (L972-L976)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/297.js#L972-L976)

```diff
-       static CrossToRef(xx, px, gx) {
-         const Zx = xx._y * px._z - xx._z * px._y,
-           Px = xx._z * px._x - xx._x * px._z,
-           Ux = xx._x * px._y - xx._y * px._x;
-         return gx.Egx(Zx, Px, Ux), gx
+       writeUInt8(PP) {
+         this._checkGrowBuffer(1), this._dataView.setUint8(this._byteOffset, PP), this._byteOffset++
```

#### 115. `bundles/bloxd.io/chunks/js/297.js` (Changed code · before: `L978-L980` → after: `L8106-L8107`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3R8106) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3) · [After (L8106-L8107)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/297.js#L8106-L8107) · [Before (L978-L980)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/297.js#L978-L980)

```diff
-       static Normalize(xx) {
-         const px = ax.Zero();
-         return ax.NormalizeToRef(xx, px), px
+       writeInt8(PP) {
+         this._checkGrowBuffer(1), this._dataView.setInt8(this._byteOffset, PP), this._byteOffset++
```

#### 116. `bundles/bloxd.io/chunks/js/297.js` (Changed code · before: `L982-L983` → after: `L8109-L8110`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3R8109) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3) · [After (L8109-L8110)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/297.js#L8109-L8110) · [Before (L982-L983)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/297.js#L982-L983)

```diff
-       static NormalizeToRef(xx, px) {
-         return xx.normalizeToRef(px), px
+       writeInt16(PP) {
+         this._checkGrowBuffer(2), this._dataView.setInt16(this._byteOffset, PP, !0), this._byteOffset += 2
```

#### 117. `bundles/bloxd.io/chunks/js/297.js` (Changed code · before: `L985-L1014` → after: `L8112-L8113`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3R8112) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3) · [After (L8112-L8113)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/297.js#L8112-L8113) · [Before (L985-L1014)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/297.js#L985-L1014)

```diff
-       static Project(xx, px, gx, Zx) {
-         const Px = new ax;
-         return ax.ProjectToRef(xx, px, gx, Zx, Px), Px
-       }
-       static ProjectToRef(xx, px, gx, Zx, Px) {
-         const Ux = Zx.width,
-           Fx = Zx.height,
-           fx = Zx.x,
-           zx = Zx.y,
-           kx = Ix.Matrix[1],
-           sx = bx.b.LastCreatedEngine?.isNDCHalfZRange,
-           wx = sx ? 1 : .5,
-           Nx = sx ? 0 : .5;
-         lx.FromValuesToRef(Ux / 2, 0, 0, 0, 0, -Fx / 2, 0, 0, 0, 0, wx, 0, fx + Ux / 2, Fx / 2 + zx, Nx, 1, kx);
-         const cx = Ix.Matrix[0];
-         return px.multiplyToRef(gx, cx), cx.multiplyToRef(kx, cx), ax.TransformCoordinatesToRef(xx, cx, Px), Px
- ... (14 more removed lines; see GitHub link above)
+       writeUInt16(PP) {
+         this._checkGrowBuffer(2), this._dataView.setUint16(this._byteOffset, PP, !0), this._byteOffset += 2
```

#### 118. `bundles/bloxd.io/chunks/js/297.js` (Changed code · before: `L1016-L1017` → after: `L8115-L8116`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3R8115) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3) · [After (L8115-L8116)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/297.js#L8115-L8116) · [Before (L1016-L1017)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/297.js#L1016-L1017)

```diff
-       static UnprojectToRef(xx, px, gx, Zx, Px, Ux, bx) {
-         return ax.UnprojectFloatsToRef(xx._x, xx._y, xx._z, px, gx, Zx, Px, Ux, bx), bx
+       writeInt32(PP) {
+         this._checkGrowBuffer(4), this._dataView.setInt32(this._byteOffset, PP, !0), this._byteOffset += 4
```

#### 119. `bundles/bloxd.io/chunks/js/297.js` (Changed code · before: `L1019-L1023` → after: `L8118-L8119`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3R8118) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3) · [After (L8118-L8119)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/297.js#L8118-L8119) · [Before (L1019-L1023)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/297.js#L1019-L1023)

```diff
-       static UnprojectFloatsToRef(xx, px, gx, Zx, Px, Ux, Fx, fx, zx) {
-         const kx = Ix.Matrix[0];
-         Ux.multiplyToRef(Fx, kx), kx.multiplyToRef(fx, kx), kx.invert();
-         const sx = Ix.rN[0];
-         return sx.x = xx / Zx * 2 - 1, sx.y = -(px / Px * 2 - 1), bx.b.LastCreatedEngine?.isNDCHalfZRange ? sx.z = gx : sx.z = 2 * gx - 1, ax.TransformCoordinatesToRef(sx, kx, zx), zx
+       writeUInt32(PP) {
+         this._checkGrowBuffer(4), this._dataView.setUint32(this._byteOffset, PP, !0), this._byteOffset += 4
```

#### 120. `bundles/bloxd.io/chunks/js/297.js` (Changed code · before: `L1025-L1027` → after: `L8121-L8122`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3R8121) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3) · [After (L8121-L8122)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/297.js#L8121-L8122) · [Before (L1025-L1027)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/297.js#L1025-L1027)

```diff
-       static Minimize(xx, px) {
-         const gx = new ax;
-         return gx.iJ(xx), gx.minimizeInPlace(px), gx
+       writeFloat32(PP) {
+         this._checkGrowBuffer(4), this._dataView.setFloat32(this._byteOffset, PP, !0), this._byteOffset += 4
```

#### 121. `bundles/bloxd.io/chunks/js/297.js` (Changed code · before: `L1029-L1069` → after: `L8124-L8432`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3R8124) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3) · [After (L8124-L8432)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/297.js#L8124-L8432) · [Before (L1029-L1069)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/297.js#L1029-L1069)

```diff
-       static Maximize(xx, px) {
-         const gx = new ax;
-         return gx.iJ(xx), gx.maximizeInPlace(px), gx
-       }
-       static Distance(xx, px) {
-         return Math.sqrt(ax.DistanceSquared(xx, px))
-       }
-       static DistanceSquared(xx, px) {
-         const gx = xx._x - px._x,
-           Zx = xx._y - px._y,
-           Px = xx._z - px._z;
-         return gx * gx + Zx * Zx + Px * Px
-       }
-       static ProjectOnTriangleToRef(xx, px, gx, Px, Ux) {
-         const bx = Ix.rN[0],
-           fx = Ix.rN[1],
- ... (25 more removed lines; see GitHub link above)
+       writeFloat64(PP) {
+         this._checkGrowBuffer(8), this._dataView.setFloat64(this._byteOffset, PP, !0), this._byteOffset += 8
+       }
+       _checkGrowBuffer(PP) {
+         const JP = this.byteOffset + PP;
+         if (JP > this._data.byteLength) {
+           const PP = new Uint8Array(2 * JP);
+           PP.set(this._data), this._data = PP, this._dataView = new DataView(this._data.buffer)
+         }
+       }
+     }
+ 
+     function JA(PP) {
+       return PP % 4 === 0 ? 4 : PP % 2 === 0 ? 2 : 1
+     }
+     class RA {
+ ... (293 more added lines; see GitHub link above)
```

#### 122. `bundles/bloxd.io/chunks/js/297.js` (Changed code · before: `L1071-L1105` → after: `L8434-L8727`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3R8434) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3) · [After (L8434-L8727)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/297.js#L8434-L8727) · [Before (L1071-L1105)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/297.js#L1071-L1105)

```diff
-         Tx.iJ(qx).wzx(px), ax.CrossToRef(hx, Tx, Lx), Cx = ax.Dot(Lx, kx);
-         const Hx = Cx;
-         Tx.iJ(qx).wzx(gx), ax.CrossToRef(nx, Tx, Lx), Cx = ax.Dot(Lx, kx);
-         const Bx = Cx;
-         Tx.iJ(qx).wzx(Px), ax.CrossToRef(ox, Tx, Lx), Cx = ax.Dot(Lx, kx);
-         const ex = Cx,
-           Xx = Ix.rN[10];
-         let yx, Dx;
-         Hx > 0 && Bx < 0 ? (Xx.iJ(bx), yx = px, Dx = gx) : Bx > 0 && ex < 0 ? (Xx.iJ(zx), yx = gx, Dx = Px) : (Xx.iJ(fx).scaleInPlace(-1), yx = Px, Dx = px);
-         const Jx = Ix.rN[9],
-           Qx = Ix.rN[4];
-         yx.subtractToRef(qx, Lx), Dx.subtractToRef(qx, Jx), ax.CrossToRef(Lx, Jx, Qx);
-         if (!(ax.Dot(Qx, kx) < 0)) return Ux.iJ(qx), Math.abs(vx * dx);
-         const Kx = Ix.rN[5];
-         ax.CrossToRef(Xx, Qx, Kx), Kx.normalize();
-         const Wx = Ix.rN[9];
- ... (19 more removed lines; see GitHub link above)
+         if (gA._IsTransformable(PP) && PP.animations)
+           for (const jP of PP.animations) {
+             if (IP && !IP(jP)) continue;
+             const fP = gA._DeduceAnimationInfo(jP);
+             fP && (gP = {
+               name: jP.name,
+               samplers: [],
+               channels: []
+             }, gA._AddAnimation(`${jP.name}`, jP.hasRunningRuntimeAnimations ? JP : gP, PP, jP, fP.dataAccessorType, fP.animationChannelTargetPath, AP, sP, SP, GP, fP.useQuaternion, lP, wP), gP.samplers.length && gP.channels.length && RP.push(gP))
+           }
+       }
+       static _CreateMorphTargetAnimationFromMorphTargetAnimations(PP, JP, RP, AP, fP, sP, SP, GP, lP, wP, IP) {
+         let gP;
+         if (PP instanceof wA.d) {
+           const fP = PP.morphTargetManager;
+           if (fP)
+ ... (278 more added lines; see GitHub link above)
```

#### 123. `bundles/bloxd.io/chunks/js/297.js` (Changed code · before: `L1107-L1109` → after: `L8729-L8737`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3R8729) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3) · [After (L8729-L8737)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/297.js#L8729-L8737) · [Before (L1107-L1109)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/297.js#L1107-L1109)

```diff
-       static RotationFromAxisToRef(xx, px, gx, Zx) {
-         const Px = Ix.Quaternion[0];
-         return Nx.RotationQuaternionFromAxisToRef(xx, px, gx, Px), Px.toEulerAnglesToRef(Zx), Zx
+       static _CalculateMinMaxKeyFrames(PP) {
+         let JP = 1 / 0,
+           RP = -1 / 0;
+         return PP.forEach((function(PP) {
+           JP = Math.min(JP, PP.frame), RP = Math.max(RP, PP.frame)
+         })), {
+           min: JP,
+           max: RP
+         }
```

#### 124. `bundles/bloxd.io/chunks/js/297.js` (Changed code · before: `L1112` → after: `L8740-L8833`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3R8740) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3) · [After (L8740-L8833)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/297.js#L8740-L8833) · [Before (L1112)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/297.js#L1112)

```diff
-     ax._V8PerformanceHack = new ax(.5, .5, .5), ax._UpReadOnly = ax.Up(), ax._DownReadOnly = ax.Down(), ax._LeftHandedForwardReadOnly = ax.Forward(!1), ax._RightHandedForwardReadOnly = ax.Forward(!0), ax._LeftHandedBackwardReadOnly = ax.Backward(!1), ax._RightHandedBackwardReadOn … [truncated]
+ 
+     function jA(PP, JP, RP, sP, SP, GP) {
+       const lP = {
+           attributes: {},
+           influence: PP.influence,
+           name: PP.name
+         },
+         wP = JP.geometry;
+       if (!wP) return fP.Tools.Warn("Attempted to export morph target data from a mesh without geometry. This should not happen."), lP;
+       const gP = GP ? -1 : 1,
+         jP = AP.Cy.Zero();
+       let vP, yP;
+       if (PP.hasPositions) {
+         const sP = PP.getPositions(),
+           GP = wP.getVerticesData(IP.f.PositionKind);
+         if (GP) {
+ ... (78 more added lines; see GitHub link above)
```

#### 125. `bundles/bloxd.io/chunks/js/297.js` (Changed code · before: `L1114-L1115` → after: `L8835-L8836`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3R8835) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3) · [After (L8835-L8836)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/297.js#L8835-L8836) · [Before (L1114-L1115)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/297.js#L1114-L1115)

```diff
-       get x() {
-         return this._x
+       constructor(PP) {
+         this._paths = [], this._tempPaths = [], this._holes = [], this._resolution = PP
```

#### 126. `bundles/bloxd.io/chunks/js/297.js` (Changed code · before: `L1117-L1118` → after: `L8838-L8839`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3R8838) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3) · [After (L8838-L8839)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/297.js#L8838-L8839) · [Before (L1117-L1118)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/297.js#L1117-L1118)

```diff
-       set x(xx) {
-         this._x = xx, this._isDirty = !0
+       moveTo(PP, JP) {
+         this._currentPath = new zA.g(PP, JP), this._tempPaths.push(this._currentPath)
```

#### 127. `bundles/bloxd.io/chunks/js/297.js` (Changed code · before: `L1120-L1121` → after: `L8841-L8842`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3R8841) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3) · [After (L8841-L8842)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/297.js#L8841-L8842) · [Before (L1120-L1121)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/297.js#L1120-L1121)

```diff
-       get y() {
-         return this._y
+       lineTo(PP, JP) {
+         this._currentPath.addLineTo(PP, JP)
```

#### 128. `bundles/bloxd.io/chunks/js/297.js` (Changed code · before: `L1123-L1124` → after: `L8844-L8845`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3R8844) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3) · [After (L8844-L8845)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/297.js#L8844-L8845) · [Before (L1123-L1124)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/297.js#L1123-L1124)

```diff
-       set y(xx) {
-         this._y = xx, this._isDirty = !0
+       quadraticCurveTo(PP, JP, RP, AP) {
+         this._currentPath.addQuadraticCurveTo(PP, JP, RP, AP, this._resolution)
```

#### 129. `bundles/bloxd.io/chunks/js/297.js` (Changed code · before: `L1126-L1127` → after: `L8847-L8848`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3R8847) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3) · [After (L8847-L8848)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/297.js#L8847-L8848) · [Before (L1126-L1127)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/297.js#L1126-L1127)

```diff
-       get z() {
-         return this._z
+       bezierCurveTo(PP, JP, RP, AP, fP, sP) {
+         this._currentPath.addBezierCurveTo(PP, JP, RP, AP, fP, sP, this._resolution)
```

#### 130. `bundles/bloxd.io/chunks/js/297.js` (Changed code · before: `L1129-L1130` → after: `L8850-L8856`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3R8850) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3) · [After (L8850-L8856)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/297.js#L8850-L8856) · [Before (L1129-L1130)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/297.js#L1129-L1130)

```diff
-       set z(xx) {
-         this._z = xx, this._isDirty = !0
+       extractHoles() {
+         for (const PP of this._tempPaths) PP.area() > 0 ? this._holes.push(PP) : this._paths.push(PP);
+         if (!this._paths.length && this._holes.length) {
+           const PP = this._holes;
+           this._holes = this._paths, this._paths = PP
+         }
+         this._tempPaths.length = 0
```

#### 131. `bundles/bloxd.io/chunks/js/297.js` (Changed code · before: `L1132-L1133` → after: `L8858-L8859`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3R8858) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3) · [After (L8858-L8859)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/297.js#L8858-L8859) · [Before (L1132-L1133)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/297.js#L1132-L1133)

```diff
-       get w() {
-         return this._w
+       get paths() {
+         return this._paths
```

#### 132. `bundles/bloxd.io/chunks/js/297.js` (Changed code · before: `L1135-L1136` → after: `L8861-L8862`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3R8861) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3) · [After (L8861-L8862)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/297.js#L8861-L8862) · [Before (L1135-L1136)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/297.js#L1135-L1136)

```diff
-       set w(xx) {
-         this._w = xx, this._isDirty = !0
+       get holes() {
+         return this._holes
```

#### 133. `bundles/bloxd.io/chunks/js/297.js` (Changed code · before: `L1138-L1143` → after: `L8864-L8905`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3R8864) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3) · [After (L8864-L8905)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/297.js#L8864-L8905) · [Before (L1138-L1143)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/297.js#L1138-L1143)

```diff
-       constructor() {
-         let xx = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
-           px = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
-           gx = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
-           Zx = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0;
-         this._isDirty = !0, this._x = xx, this._y = px, this._z = gx, this._w = Zx
+     }
+ 
+     function xA(PP, JP, RP, AP, fP, sP) {
+       const SP = sP.glyphs[PP] || sP.glyphs["?"];
+       if (!SP) return null;
+       const GP = new pA(fP);
+       if (SP.o) {
+         const PP = SP.o.split(" ");
+         for (let fP = 0, sP = PP.length; fP < sP;) {
+           switch (PP[fP++]) {
+             case "m": {
+               const sP = parseInt(PP[fP++]) * JP + RP,
+                 SP = parseInt(PP[fP++]) * JP + AP;
+               GP.moveTo(sP, SP);
+               break
+             }
+ ... (26 more added lines; see GitHub link above)
```

#### 134. `bundles/bloxd.io/chunks/js/297.js` (Changed code · before: `L1145-L1146` → after: `L8907-L8909`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3R8907) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3) · [After (L8907-L8909)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/297.js#L8907-L8909) · [Before (L1145-L1146)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/297.js#L1145-L1146)

```diff
-       toString() {
-         return `{X: ${this._x} Y: ${this._y} Z: ${this._z} W: ${this._w}}`
+       return GP.extractHoles(), {
+         offsetX: SP.ha * JP,
+         shapePath: GP
```

#### 135. `bundles/bloxd.io/chunks/js/297.js` (Changed code · before: `L1148-L1149` → after: `L8911-L8926`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3R8911) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3) · [After (L8911-L8926)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/297.js#L8911-L8926) · [Before (L1148-L1149)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/297.js#L1148-L1149)

```diff
-       getClassName() {
-         return "Vector4"
+     }
+ 
+     function LA(PP, JP, RP, AP) {
+       const fP = Array.from(PP),
+         sP = JP / AP.resolution,
+         SP = (AP.boundingBox.yMax - AP.boundingBox.yMin + AP.underlineThickness) * sP,
+         GP = [];
+       let lP = 0,
+         wP = 0;
+       for (let IP = 0; IP < fP.length; IP++) {
+         const PP = fP[IP];
+         if ("\n" === PP) lP = 0, wP -= SP;
+         else {
+           const JP = xA(PP, sP, lP, wP, RP, AP);
+           JP && (lP += JP.offsetX, GP.push(JP.shapePath))
+         }
```

#### 136. `bundles/bloxd.io/chunks/js/297.js` (Changed code · before: `L1151-L1153` → after: `L8928-L8966`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3R8928) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3) · [After (L8928-L8966)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/297.js#L8928-L8966) · [Before (L1151-L1153)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/297.js#L1151-L1153)

```diff
-       getHashCode() {
-         let xx = kx(this._x);
-         return xx = 397 * xx ^ kx(this._y), xx = 397 * xx ^ kx(this._z), xx = 397 * xx ^ kx(this._w), xx
+       return GP
+     }
+     class HA {
+       static ConvertPoints(PP, JP) {
+         if (PP.length && Array.isArray(PP) && "number" === typeof PP[0]) return [PP];
+         if (PP.length && Array.isArray(PP[0]) && "number" === typeof PP[0][0]) return PP;
+         if (PP.length && !Array.isArray(PP[0]) && PP[0] instanceof kP.s) {
+           const JP = [];
+           for (let RP = 0; RP < PP.length; RP++) {
+             const AP = PP[RP];
+             JP.push(AP.x, AP.y, AP.z)
+           }
+           return [JP]
+         }
+         if (PP.length > 0 && Array.isArray(PP[0]) && PP[0].length > 0 && PP[0][0] instanceof kP.s) {
+           const JP = [],
+ ... (23 more added lines; see GitHub link above)
```

#### 137. `bundles/bloxd.io/chunks/js/297.js` (Changed code · before: `L1155-L1156` → after: `L8968-L8970`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3R8968) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3) · [After (L8968-L8970)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/297.js#L8968-L8970) · [Before (L1155-L1156)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/297.js#L1155-L1156)

```diff
-       dbx() {
-         return [this._x, this._y, this._z, this._w]
+       static OmitZeroLengthPredicate(PP, JP, RP) {
+         const AP = [];
+         return JP.subtract(PP).lengthSquared() > 0 && AP.push([PP, JP]), RP.subtract(JP).lengthSquared() > 0 && AP.push([JP, RP]), PP.subtract(RP).lengthSquared() > 0 && AP.push([RP, PP]), 0 === AP.length ? null : AP
```

#### 138. `bundles/bloxd.io/chunks/js/297.js` (Changed code · before: `L1158-L1159` → after: `L8972-L8974`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3R8972) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3) · [After (L8972-L8974)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/297.js#L8972-L8974) · [Before (L1158-L1159)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/297.js#L1158-L1159)

```diff
-       toArray(xx, px) {
-         return void 0 === px && (px = 0), xx[px] = this._x, xx[px + 1] = this._y, xx[px + 2] = this._z, xx[px + 3] = this._w, this
+       static OmitDuplicatesPredicate(PP, JP, RP, AP) {
+         const fP = [];
+         return HA._SearchInPoints(PP, JP, AP) || fP.push([PP, JP]), HA._SearchInPoints(JP, RP, AP) || fP.push([JP, RP]), HA._SearchInPoints(RP, PP, AP) || fP.push([RP, PP]), 0 === fP.length ? null : fP
```

#### 139. `bundles/bloxd.io/chunks/js/297.js` (Changed code · before: `L1161-L1163` → after: `L8976-L9003`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3R8976) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3) · [After (L8976-L9003)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/297.js#L8976-L9003) · [Before (L1161-L1163)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/297.js#L1161-L1163)

```diff
-       ps(xx) {
-         let px = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
-         return wx.FromArrayToRef(xx, px, this), this
+       static _SearchInPoints(PP, JP, RP) {
+         for (const AP of RP)
+           for (let RP = 0; RP < AP.length; RP++)
+             if (AP[RP]?.equals(PP) && (AP[RP + 1]?.equals(JP) || AP[RP - 1]?.equals(JP))) return !0;
+         return !1
+       }
+       static MeshesToLines(PP, JP) {
+         const RP = [];
+         for (let AP = 0; AP < PP.length; AP++) {
+           const fP = PP[AP],
+             sP = fP.getVerticesData(qP.k.PositionKind),
+             SP = fP.SGP();
+           if (sP && SP)
+             for (let PP = 0, GP = 0; PP < SP.length; PP++) {
+               const lP = 3 * SP[GP++],
+                 wP = 3 * SP[GP++],
+ ... (12 more added lines; see GitHub link above)
```

#### 140. `bundles/bloxd.io/chunks/js/297.js` (Changed code · before: `L1165-L1166` → after: `L9005-L9019`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3R9005) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3) · [After (L9005-L9019)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/297.js#L9005-L9019) · [Before (L1165-L1166)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/297.js#L1165-L1166)

```diff
-       addInPlace(xx) {
-         return this.x += xx._x, this.y += xx._y, this.z += xx._z, this.w += xx._w, this
+       static ToVector3Array(PP) {
+         if (Array.isArray(PP[0])) {
+           const JP = [],
+             RP = PP;
+           for (const PP of RP) {
+             const RP = [];
+             for (let JP = 0; JP < PP.length; JP += 3) RP.push(new kP.s(PP[JP], PP[JP + 1], PP[JP + 2]));
+             JP.push(RP)
+           }
+           return JP
+         }
+         const JP = PP,
+           RP = [];
+         for (let AP = 0; AP < JP.length; AP += 3) RP.push(new kP.s(JP[AP], JP[AP + 1], JP[AP + 2]));
+         return RP
```

#### 141. `bundles/bloxd.io/chunks/js/297.js` (Changed code · before: `L1168-L1169` → after: `L9021-L9022`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3R9021) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3) · [After (L9021-L9022)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/297.js#L9021-L9022) · [Before (L1168-L1169)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/297.js#L1168-L1169)

```diff
-       addInPlaceFromFloats(xx, px, gx, Zx) {
-         return this.x += xx, this.y += px, this.z += gx, this.w += Zx, this
+       static ToNumberArray(PP) {
+         return PP.flatMap((PP => [PP.x, PP.y, PP.z]))
```

#### 142. `bundles/bloxd.io/chunks/js/297.js` (Changed code · before: `L1171-L1172` → after: `L9024-L9043`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3R9024) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3) · [After (L9024-L9043)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/297.js#L9024-L9043) · [Before (L1171-L1172)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/297.js#L1171-L1172)

```diff
-       add(xx) {
-         return new wx(this._x + xx.x, this._y + xx.y, this._z + xx.z, this._w + xx.w)
+       static GetPointsCountInfo(PP) {
+         const JP = new Array(PP.length);
+         let RP = 0;
+         for (let AP = PP.length; AP--;) JP[AP] = PP[AP].length / 3, RP += JP[AP];
+         return {
+           total: RP,
+           counts: JP
+         }
+       }
+       static GetLineLength(PP) {
+         if (0 === PP.length) return 0;
+         let JP;
+         JP = "number" === typeof PP[0] ? HA.ToVector3Array(PP) : PP;
+         const RP = kP.m.Cy[0];
+         let AP = 0;
+         for (let fP = 0; fP < JP.length - 1; fP++) {
+ ... (4 more added lines; see GitHub link above)
```

#### 143. `bundles/bloxd.io/chunks/js/297.js` (Changed code · before: `L1174-L1175` → after: `L9045-L9055`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3R9045) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3) · [After (L9045-L9055)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/297.js#L9045-L9055) · [Before (L1174-L1175)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/297.js#L1174-L1175)

```diff
-       addToRef(xx, px) {
-         return px.x = this._x + xx.x, px.y = this._y + xx.y, px.z = this._z + xx.z, px.w = this._w + xx.w, px
+       static GetLineLengthArray(PP, JP) {
+         const RP = JP ? new Float32Array(JP, 0, PP.length / 3) : new Float32Array(PP.length / 3);
+         let AP = 0;
+         for (let fP = 0, sP = PP.length / 3 - 1; fP < sP; fP++) {
+           let JP = PP[3 * fP + 0],
+             sP = PP[3 * fP + 1],
+             SP = PP[3 * fP + 2];
+           JP -= PP[3 * fP + 3], sP -= PP[3 * fP + 4], SP -= PP[3 * fP + 5];
+           AP += Math.sqrt(JP * JP + sP * sP + SP * SP), RP[fP + 1] = AP
+         }
+         return RP
```

#### 144. `bundles/bloxd.io/chunks/js/297.js` (Changed code · before: `L1177-L1178` → after: `L9057-L9067`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3R9057) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3) · [After (L9057-L9067)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/297.js#L9057-L9067) · [Before (L1177-L1178)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/297.js#L1177-L1178)

```diff
-       wzx(xx) {
-         return this.x -= xx.x, this.y -= xx.y, this.z -= xx.z, this.w -= xx.w, this
+       static SegmentizeSegmentByCount(PP, JP, RP) {
+         const AP = [],
+           fP = JP.subtract(PP),
+           sP = kP.m.Cy[0];
+         sP.BRP(RP);
+         const SP = kP.m.Cy[1];
+         fP.divideToRef(sP, SP);
+         let GP = PP.clone();
+         AP.push(GP);
+         for (let lP = 0; lP < RP; lP++) GP = GP.clone(), AP.push(GP.addInPlace(SP));
+         return AP
```

#### 145. `bundles/bloxd.io/chunks/js/297.js` (Changed code · before: `L1180-L1181` → after: `L9069-L9077`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3R9069) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3) · [After (L9069-L9077)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/297.js#L9069-L9077) · [Before (L1180-L1181)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/297.js#L1180-L1181)

```diff
-       subtract(xx) {
-         return new wx(this._x - xx.x, this._y - xx.y, this._z - xx.z, this._w - xx.w)
+       static SegmentizeLineBySegmentLength(PP, JP) {
+         const RP = PP[0] instanceof kP.s ? HA.GetLineSegments(PP) : "number" === typeof PP[0] ? HA.GetLineSegments(HA.ToVector3Array(PP)) : PP,
+           AP = [];
+         for (const fP of RP)
+           if (fP.length > JP) {
+             const PP = HA.SegmentizeSegmentByCount(fP.point1, fP.point2, Math.ceil(fP.length / JP));
+             for (const JP of PP) AP.push(JP)
+           } else AP.push(fP.point1), AP.push(fP.point2);
+         return AP
```

#### 146. `bundles/bloxd.io/chunks/js/297.js` (Changed code · before: `L1183-L1184` → after: `L9079-L9096`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3R9079) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3) · [After (L9079-L9096)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/297.js#L9079-L9096) · [Before (L1183-L1184)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/297.js#L1183-L1184)

```diff
-       subtractToRef(xx, px) {
-         return px.x = this._x - xx.x, px.y = this._y - xx.y, px.z = this._z - xx.z, px.w = this._w - xx.w, px
+       static SegmentizeLineBySegmentCount(PP, JP) {
+         const RP = "number" === typeof PP[0] ? HA.ToVector3Array(PP) : PP,
+           AP = HA.GetLineLength(RP) / JP;
+         return HA.SegmentizeLineBySegmentLength(RP, AP)
+       }
+       static GetLineSegments(PP) {
+         const JP = [];
+         for (let RP = 0; RP < PP.length - 1; RP++) {
+           const AP = PP[RP],
+             fP = PP[RP + 1],
+             sP = fP.subtract(AP).length();
+           JP.push({
+             point1: AP,
+             point2: fP,
+             length: sP
+           })
+ ... (2 more added lines; see GitHub link above)
```

#### 147. `bundles/bloxd.io/chunks/js/297.js` (Changed code · before: `L1186-L1187` → after: `L9098-L9103`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3R9098) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3) · [After (L9098-L9103)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/297.js#L9098-L9103) · [Before (L1186-L1187)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/297.js#L1186-L1187)

```diff
-       subtractFromFloats(xx, px, gx, Zx) {
-         return new wx(this._x - xx, this._y - px, this._z - gx, this._w - Zx)
+       static GetMinMaxSegmentLength(PP) {
+         const JP = HA.GetLineSegments(PP).sort((PP => PP.length));
+         return {
+           min: JP[0].length,
+           max: JP[JP.length - 1].length
+         }
```

#### 148. `bundles/bloxd.io/chunks/js/297.js` (Changed code · before: `L1189-L1190` → after: `L9105-L9127`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3R9105) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3) · [After (L9105-L9127)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/297.js#L9105-L9127) · [Before (L1189-L1190)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/297.js#L1189-L1190)

```diff
-       subtractFromFloatsToRef(xx, px, gx, Zx, Px) {
-         return Px.x = this._x - xx, Px.y = this._y - px, Px.z = this._z - gx, Px.w = this._w - Zx, Px
+       static GetPositionOnLineByVisibility(PP, JP, RP) {
+         let AP = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
+         const fP = JP * RP;
+         let sP = 0,
+           SP = 0;
+         const GP = PP.length;
+         for (let wP = 0; wP < GP; wP++) {
+           if (fP <= sP + PP[wP].length) {
+             SP = wP;
+             break
+           }
+           sP += PP[wP].length
+         }
+         const lP = (fP - sP) / PP[SP].length;
+         return PP[SP].point2.subtractToRef(PP[SP].point1, kP.m.Cy[0]), kP.m.Cy[0].scaleToRef(lP, kP.m.Cy[1]), AP || kP.m.Cy[1].addInPlace(PP[SP].point1), kP.m.Cy[1].clone()
+       }
+ ... (7 more added lines; see GitHub link above)
```

#### 149. `bundles/bloxd.io/chunks/js/297.js` (Changed code · before: `L1192-L1193` → after: `L9129-L9130`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3R9129) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3) · [After (L9129-L9130)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/297.js#L9129-L9130) · [Before (L1192-L1193)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/297.js#L1192-L1193)

```diff
-       kI() {
-         return new wx(-this._x, -this._y, -this._z, -this._w)
+       static GetBezierLinePoints(PP, JP, RP, AP) {
+         return zA.f.CreateQuadraticBezier(PP, JP, RP, AP).getPoints().flatMap((PP => [PP.x, PP.y, PP.z]))
```

#### 150. `bundles/bloxd.io/chunks/js/297.js` (Changed code · before: `L1195-L1196` → after: `L9132-L9138`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3R9132) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3) · [After (L9132-L9138)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/297.js#L9132-L9138) · [Before (L1195-L1196)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/297.js#L1195-L1196)

```diff
-       negateInPlace() {
-         return this.x *= -1, this.y *= -1, this.z *= -1, this.w *= -1, this
+       static GetArrowCap(PP, JP, RP, AP, fP) {
+         let sP = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : 0,
+           SP = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : 0;
+         return {
+           points: [PP.clone(), PP.add(JP.multiplyByFloats(RP, RP, RP))],
+           widths: [AP, fP, sP, SP]
+         }
```

#### 151. `bundles/bloxd.io/chunks/js/297.js` (Changed code · before: `L1198-L1199` → after: `L9140-L9160`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3R9140) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3) · [After (L9140-L9160)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/297.js#L9140-L9160) · [Before (L1198-L1199)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/297.js#L1198-L1199)

```diff
-       negateToRef(xx) {
-         return xx.x = -this._x, xx.y = -this._y, xx.z = -this._z, xx.w = -this._w, xx
+       static GetPointsFromText(PP, JP, RP, AP) {
+         let fP = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 0,
+           sP = !(arguments.length > 5 && void 0 !== arguments[5]) || arguments[5];
+         const SP = [],
+           GP = LA(PP, JP, RP, AP);
+         for (const lP of GP) {
+           for (const PP of lP.paths) {
+             const JP = [],
+               RP = PP.getPoints();
+             for (const PP of RP) JP.push(PP.x, PP.y, fP);
+             SP.push(JP)
+           }
+           if (sP)
+             for (const PP of lP.holes) {
+               const JP = [],
+                 RP = PP.getPoints();
+ ... (5 more added lines; see GitHub link above)
```

#### 152. `bundles/bloxd.io/chunks/js/297.js` (Changed code · before: `L1201-L1202` → after: `L9162-L9165`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3R9162) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3) · [After (L9162-L9165)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/297.js#L9162-L9165) · [Before (L1201-L1202)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/297.js#L1201-L1202)

```diff
-       scaleInPlace(xx) {
-         return this.x *= xx, this.y *= xx, this.z *= xx, this.w *= xx, this
+       static Color3toRGBAUint8(PP) {
+         const JP = new Uint8Array(4 * PP.length);
+         for (let RP = 0, AP = 0; RP < PP.length; RP++) JP[AP++] = 255 * PP[RP].r, JP[AP++] = 255 * PP[RP].g, JP[AP++] = 255 * PP[RP].b, JP[AP++] = 255;
+         return JP
```

#### 153. `bundles/bloxd.io/chunks/js/297.js` (Changed code · before: `L1204-L1205` → after: `L9167-L9183`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3R9167) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3) · [After (L9167-L9183)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/297.js#L9167-L9183) · [Before (L1204-L1205)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/297.js#L1204-L1205)

```diff
-       scale(xx) {
-         return new wx(this._x * xx, this._y * xx, this._z * xx, this._w * xx)
+       static CreateColorsTexture(PP, JP, RP, AP) {
+         const fP = AP.Ky().getCaps().maxTextureSize ?? 1,
+           sP = JP.length > fP ? fP : JP.length,
+           SP = Math.ceil(JP.length / fP);
+         SP > 1 && (JP = [...JP, ...Array(sP * SP - JP.length).fill(JP[0])]);
+         const GP = HA.Color3toRGBAUint8(JP),
+           lP = new DP.b(GP, sP, SP, IR.c.TEXTUREFORMAT_RGBA, AP, !1, !0, RP);
+         return lP.name = PP, lP
+       }
+       static PrepareEmptyColorsTexture(PP) {
+         if (!yA.EmptyColorsTexture) {
+           const JP = new Uint8Array(4);
+           yA.EmptyColorsTexture = new DP.b(JP, 1, 1, IR.c.TEXTUREFORMAT_RGBA, PP, !1, !1, DP.b.NEAREST_NEAREST), yA.EmptyColorsTexture.name = "grlEmptyColorsTexture", yA.EmptyColorsTexture.PU.addOnce((() => {
+             yA.EmptyColorsTexture = null
+           }))
+         }
+ ... (1 more added lines; see GitHub link above)
```

#### 154. `bundles/bloxd.io/chunks/js/297.js` (Changed code · before: `L1207-L1208` → after: `L9185-L9186`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3R9185) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3) · [After (L9185-L9186)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/297.js#L9185-L9186) · [Before (L1207-L1208)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/297.js#L1207-L1208)

```diff
-       scaleToRef(xx, px) {
-         return px.x = this._x * xx, px.y = this._y * xx, px.z = this._z * xx, px.w = this._w * xx, px
+       static DisposeEmptyColorsTexture() {
+         yA.EmptyColorsTexture?.dispose(), yA.EmptyColorsTexture = null
```

#### 155. `bundles/bloxd.io/chunks/js/297.js` (Changed code · before: `L1210-L1211` → after: `L9188-L9189`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3R9188) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3) · [After (L9188-L9189)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/297.js#L9188-L9189) · [Before (L1210-L1211)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/297.js#L1210-L1211)

```diff
-       scaleAndAddToRef(xx, px) {
-         return px.x += this._x * xx, px.y += this._y * xx, px.z += this._z * xx, px.w += this._w * xx, px
+       static BooleanToNumber(PP) {
+         return PP ? 1 : 0
```

#### 156. `bundles/bloxd.io/chunks/js/297.js` (Changed code · before: `L1213-L1214` → after: `L9191-L9194`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3R9191) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3) · [After (L9191-L9194)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/297.js#L9191-L9194) · [Before (L1213-L1214)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/297.js#L1213-L1214)

```diff
-       equals(xx) {
-         return xx && this._x === xx.x && this._y === xx.y && this._z === xx.z && this._w === xx.w
+     }
+     class ZA extends eP.c {
+       constructor() {
+         super(...arguments), this.GREASED_LINE_HAS_COLOR = !1, this.GREASED_LINE_SIZE_ATTENUATION = !1, this.GREASED_LINE_COLOR_DISTRIBUTION_TYPE_LINE = !1, this.GREASED_LINE_RIGHT_HANDED_COORDINATE_SYSTEM = !1, this.GREASED_LINE_CAMERA_FACING = !0, this.GREASED_LINE_USE_OFFSETS  … [truncated]
```

#### 157. `bundles/bloxd.io/chunks/js/297.js` (Changed code · before: `L1216-L1218` → after: `L9196-L9199`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3R9196) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3) · [After (L9196-L9199)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/297.js#L9196-L9199) · [Before (L1216-L1218)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/297.js#L1216-L1218)

```diff
-       equalsWithEpsilon(xx) {
-         let px = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Zx.e;
-         return xx && (0, Fx.WithinEpsilon)(this._x, xx.x, px) && (0, Fx.WithinEpsilon)(this._y, xx.y, px) && (0, Fx.WithinEpsilon)(this._z, xx.z, px) && (0, Fx.WithinEpsilon)(this._w, xx.w, px)
+     }
+     class nA extends dP.b {
+       isCompatible(PP) {
+         return !0
```

#### 158. `bundles/bloxd.io/chunks/js/297.js` (Changed code · before: `L1220-L1221` → after: `L9201-L9254`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3R9201) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3) · [After (L9201-L9254)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/297.js#L9201-L9254) · [Before (L1220-L1221)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/297.js#L1220-L1221)

```diff
-       rzx(xx, px, gx, Zx) {
-         return this._x === xx && this._y === px && this._z === gx && this._w === Zx
+       constructor(PP, JP, RP) {
+         RP = RP || {
+           color: yA.DEFAULT_COLOR
+         };
+         const AP = new ZA;
+         AP.GREASED_LINE_HAS_COLOR = !!RP.color && !RP.useColors, AP.GREASED_LINE_SIZE_ATTENUATION = RP.sizeAttenuation ?? !1, AP.GREASED_LINE_COLOR_DISTRIBUTION_TYPE_LINE = 1 === RP.colorDistributionType, AP.GREASED_LINE_RIGHT_HANDED_COORDINATE_SYSTEM = (JP ?? PP.YM()).useRightHa … [truncated]
+           HA.DisposeEmptyColorsTexture()
+         }))
+       }
+       getAttributes(PP) {
+         PP.push("grl_offsets"), PP.push("grl_widths"), PP.push("grl_colorPointers"), PP.push("grl_counters"), this._cameraFacing ? (PP.push("grl_previousAndSide"), PP.push("grl_nextAndCounters")) : PP.push("grl_slopes")
+       }
+       getSamplers(PP) {
+         PP.push("grl_colors")
+       }
+       getActiveTextures(PP) {
+ ... (38 more added lines; see GitHub link above)
```

#### 159. `bundles/bloxd.io/chunks/js/297.js` (Changed code · before: `L1223-L1224` → after: `L9256-L9257`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3R9256) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3) · [After (L9256-L9257)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/297.js#L9256-L9257) · [Before (L1223-L1224)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/297.js#L1223-L1224)

```diff
-       multiplyInPlace(xx) {
-         return this.x *= xx.x, this.y *= xx.y, this.z *= xx.z, this.w *= xx.w, this
+       get isEnabled() {
+         return !0
```

#### 160. `bundles/bloxd.io/chunks/js/297.js` (Changed code · before: `L1226-L1227` → after: `L9259-L9270`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3R9259) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3) · [After (L9259-L9270)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/297.js#L9259-L9270) · [Before (L1226-L1227)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/297.js#L1226-L1227)

```diff
-       multiply(xx) {
-         return new wx(this._x * xx.x, this._y * xx.y, this._z * xx.z, this._w * xx.w)
+       bindForSubMesh(PP) {
+         if (this._cameraFacing) {
+           PP.fAP("grl_projection", this._scene.getProjectionMatrix()), this._isGLSL(this._material.shaderLanguage) || PP.fAP("viewProjection", this._scene.getTransformMatrix());
+           const JP = kP.m.Vector4[0];
+           JP.x = this._aspect, JP.y = this._resolution.x, JP.z = this._resolution.y, JP.w = this.width, PP.updateVector4("grl_aspect_resolution_lineWidth", JP)
+         }
+         const JP = kP.m.Vector4[0];
+         JP.x = HA.BooleanToNumber(this.useDash), JP.y = this._dashArray, JP.z = this.dashOffset, JP.w = this.dashRatio, PP.updateVector4("grl_dashOptions", JP);
+         const RP = kP.m.Vector4[1];
+         RP.x = this.colorMode, RP.y = this.visibility, RP.z = this.colorsTexture ? this.colorsTexture.getSize().width : 0, RP.w = HA.BooleanToNumber(this.useColors), PP.updateVector4("grl_colorMode_visibility_colorsWidth_useColors", RP), this._color && PP.updateColor3("grl_single … [truncated]
+         const AP = this.colorsTexture ?? yA.EmptyColorsTexture;
+         PP.setTexture("grl_colors", AP), PP.updateFloat2("grl_textureSize", AP?.getSize().width ?? 1, AP?.getSize().height ?? 1)
```

#### 161. `bundles/bloxd.io/chunks/js/297.js` (Changed code · before: `L1229-L1230` → after: `L9272-L9273`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3R9272) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3) · [After (L9272-L9273)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/297.js#L9272-L9273) · [Before (L1229-L1230)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/297.js#L1229-L1230)

```diff
-       multiplyToRef(xx, px) {
-         return px.x = this._x * xx.x, px.y = this._y * xx.y, px.z = this._z * xx.z, px.w = this._w * xx.w, px
+       prepareDefines(PP, JP, RP) {
+         PP.GREASED_LINE_HAS_COLOR = !!this.color && !this.useColors, PP.GREASED_LINE_SIZE_ATTENUATION = this._sizeAttenuation, PP.GREASED_LINE_COLOR_DISTRIBUTION_TYPE_LINE = 1 === this._colorsDistributionType, PP.GREASED_LINE_RIGHT_HANDED_COORDINATE_SYSTEM = JP.useRightHandedSyst … [truncated]
```

#### 162. `bundles/bloxd.io/chunks/js/297.js` (Changed code · before: `L1232-L1233` → after: `L9275-L9276`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3R9275) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3) · [After (L9275-L9276)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/297.js#L9275-L9276) · [Before (L1232-L1233)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/297.js#L1232-L1233)

```diff
-       multiplyByFloats(xx, px, gx, Zx) {
-         return new wx(this._x * xx, this._y * px, this._z * gx, this._w * Zx)
+       getClassName() {
+         return nA.GREASED_LINE_MATERIAL_NAME
```

#### 163. `bundles/bloxd.io/chunks/js/297.js` (Changed code · before: `L1235-L1236` → after: `L9278-L9306`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3R9278) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3) · [After (L9278-L9306)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/297.js#L9278-L9306) · [Before (L1235-L1236)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/297.js#L1235-L1236)

```diff
-       divide(xx) {
-         return new wx(this._x / xx.x, this._y / xx.y, this._z / xx.z, this._w / xx.w)
+       getCustomCode(PP) {
+         let JP = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
+         return this._isGLSL(JP) ? function(PP, JP) {
+           if ("vertex" === PP) {
+             const PP = {
+               CUSTOM_VERTEX_DEFINITIONS: "\n                attribute float grl_widths;\n                #ifdef GREASED_LINE_USE_OFFSETS\n                    attribute vec3 grl_offsets;\n                #endif\n                attribute float grl_colorPointers;\n                v … [truncated]
+               CUSTOM_VERTEX_UPDATE_POSITION: "\n                #ifdef GREASED_LINE_USE_OFFSETS\n                    vec3 grlPositionOffset = grl_offsets;\n                #else\n                    vec3 grlPositionOffset = vec3(0.);\n                #endif\n\n                #if … [truncated]
+               CUSTOM_VERTEX_MAIN_END: "\n                grlColorPointer = grl_colorPointers;\n\n                #ifdef GREASED_LINE_CAMERA_FACING\n\n                    float grlAspect = grl_aspect_resolution_lineWidth.x;\n                    float grlBaseWidth = grl_aspect_reso … [truncated]
+             };
+             return JP && (PP["!gl_Position\\=viewProjection\\*worldPos;"] = "//"), PP
+           }
+           return "fragment" === PP ? {
+             CUSTOM_FRAGMENT_DEFINITIONS: "\n                    #ifdef PBR\n                         #define grlFinalColor finalColor\n                    #else\n                         #define grlFinalColor color\n                    #endif\n\n                    varying float  … [truncated]
+             CUSTOM_FRAGMENT_BEFORE_FRAGCOLOR: "\n                    float grlColorMode = grl_colorMode_visibility_colorsWidth_useColors.x;\n                    float grlVisibility = grl_colorMode_visibility_colorsWidth_useColors.y;\n                    float grlColorsWidth = grl … [truncated]
+           } : null
+         }(PP, this._cameraFacing) : function(PP, JP) {
+ ... (13 more added lines; see GitHub link above)
```

#### 164. `bundles/bloxd.io/chunks/js/297.js` (Changed code · before: `L1238-L1239` → after: `L9308-L9309`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3R9308) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3) · [After (L9308-L9309)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/297.js#L9308-L9309) · [Before (L1238-L1239)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/297.js#L1238-L1239)

```diff
-       divideToRef(xx, px) {
-         return px.x = this._x / xx.x, px.y = this._y / xx.y, px.z = this._z / xx.z, px.w = this._w / xx.w, px
+       dispose() {
+         this.colorsTexture?.dispose(), super.dispose()
```

#### 165. `bundles/bloxd.io/chunks/js/297.js` (Changed code · before: `L1241-L1242` → after: `L9311-L9312`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3R9311) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3) · [After (L9311-L9312)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/297.js#L9311-L9312) · [Before (L1241-L1242)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/297.js#L1241-L1242)

```diff
-       divideInPlace(xx) {
-         return this.divideToRef(xx, this)
+       get colors() {
+         return this._colors
```

#### 166. `bundles/bloxd.io/chunks/js/297.js` (Changed code · before: `L1244-L1245` → after: `L9314-L9315`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3R9314) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3) · [After (L9314-L9315)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/297.js#L9314-L9315) · [Before (L1244-L1245)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/297.js#L1244-L1245)

```diff
-       minimizeInPlace(xx) {
-         return xx.x < this._x && (this.x = xx.x), xx.y < this._y && (this.y = xx.y), xx.z < this._z && (this.z = xx.z), xx.w < this._w && (this.w = xx.w), this
+       set colors(PP) {
+         this.setColors(PP)
```

#### 167. `bundles/bloxd.io/chunks/js/297.js` (Changed code · before: `L1247-L1248` → after: `L9317-L9327`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3R9317) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3) · [After (L9317-L9327)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/297.js#L9317-L9327) · [Before (L1247-L1248)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/297.js#L1247-L1248)

```diff
-       maximizeInPlace(xx) {
-         return xx.x > this._x && (this.x = xx.x), xx.y > this._y && (this.y = xx.y), xx.z > this._z && (this.z = xx.z), xx.w > this._w && (this.w = xx.w), this
+       setColors(PP) {
+         let JP = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
+           RP = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
+         const AP = this._colors?.length ?? 0;
+         if (this._colors = PP, null !== PP && 0 !== PP.length) {
+           if (!JP || RP)
+             if (this.colorsTexture && AP === PP.length && !RP) {
+               const JP = HA.Color3toRGBAUint8(PP);
+               this.colorsTexture.update(JP)
+             } else this.colorsTexture?.dispose(), this.colorsTexture = HA.CreateColorsTexture(`${this._material.name}-colors-texture`, PP, this.colorsSampling, this._scene)
+         } else this.colorsTexture?.dispose()
```

#### 168. `bundles/bloxd.io/chunks/js/297.js` (Changed code · before: `L1250-L1251` → after: `L9329-L9330`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3R9329) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3) · [After (L9329-L9330)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/297.js#L9329-L9330) · [Before (L1250-L1251)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/297.js#L1250-L1251)

```diff
-       minimizeInPlaceFromFloats(xx, px, gx, Zx) {
-         return this.x = Math.min(xx, this._x), this.y = Math.min(px, this._y), this.z = Math.min(gx, this._z), this.w = Math.min(Zx, this._w), this
+       updateLazy() {
+         this._colors && this.setColors(this._colors, !1, !0)
```

#### 169. `bundles/bloxd.io/chunks/js/297.js` (Changed code · before: `L1253-L1254` → after: `L9332-L9333`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3R9332) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3) · [After (L9332-L9333)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/297.js#L9332-L9333) · [Before (L1253-L1254)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/297.js#L1253-L1254)

```diff
-       maximizeInPlaceFromFloats(xx, px, gx, Zx) {
-         return this.x = Math.max(xx, this._x), this.y = Math.max(px, this._y), this.z = Math.max(gx, this._z), this.w = Math.max(Zx, this._w), this
+       get dashCount() {
+         return this._dashCount
```

#### 170. `bundles/bloxd.io/chunks/js/297.js` (Changed code · before: `L1256-L1257` → after: `L9335-L9336`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3R9335) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3) · [After (L9335-L9336)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/297.js#L9335-L9336) · [Before (L1256-L1257)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/297.js#L1256-L1257)

```diff
-       floorToRef(xx) {
-         return xx.x = Math.floor(this._x), xx.y = Math.floor(this._y), xx.z = Math.floor(this._z), xx.w = Math.floor(this._w), xx
+       set dashCount(PP) {
+         this._dashCount = PP, this._dashArray = 1 / PP
```

#### 171. `bundles/bloxd.io/chunks/js/297.js` (Changed code · before: `L1259-L1260` → after: `L9338-L9339`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3R9338) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3) · [After (L9338-L9339)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/297.js#L9338-L9339) · [Before (L1259-L1260)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/297.js#L1259-L1260)

```diff
-       floor() {
-         return new wx(Math.floor(this._x), Math.floor(this._y), Math.floor(this._z), Math.floor(this._w))
+       get sizeAttenuation() {
+         return this._sizeAttenuation
```

#### 172. `bundles/bloxd.io/chunks/js/297.js` (Changed code · before: `L1262-L1263` → after: `L9341-L9342`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3R9341) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3) · [After (L9341-L9342)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/297.js#L9341-L9342) · [Before (L1262-L1263)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/297.js#L1262-L1263)

```diff
-       fractToRef(xx) {
-         return xx.x = this._x - Math.floor(this._x), xx.y = this._y - Math.floor(this._y), xx.z = this._z - Math.floor(this._z), xx.w = this._w - Math.floor(this._w), xx
+       set sizeAttenuation(PP) {
+         this._sizeAttenuation = PP, this.markAllDefinesAsDirty()
```

#### 173. `bundles/bloxd.io/chunks/js/297.js` (Changed code · before: `L1265-L1266` → after: `L9344-L9345`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3R9344) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3) · [After (L9344-L9345)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/297.js#L9344-L9345) · [Before (L1265-L1266)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/297.js#L1265-L1266)

```diff
-       fract() {
-         return new wx(this._x - Math.floor(this._x), this._y - Math.floor(this._y), this._z - Math.floor(this._z), this._w - Math.floor(this._w))
+       get color() {
+         return this._color
```

#### 174. `bundles/bloxd.io/chunks/js/297.js` (Changed code · before: `L1268-L1269` → after: `L9347-L9348`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3R9347) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3) · [After (L9347-L9348)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/297.js#L9347-L9348) · [Before (L1268-L1269)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/297.js#L1268-L1269)

```diff
-       length() {
-         return Math.sqrt(this._x * this._x + this._y * this._y + this._z * this._z + this._w * this._w)
+       set color(PP) {
+         this.setColor(PP)
```

#### 175. `bundles/bloxd.io/chunks/js/297.js` (Changed code · before: `L1271-L1272` → after: `L9350-L9391`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3R9350) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3) · [After (L9350-L9391)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/297.js#L9350-L9391) · [Before (L1271-L1272)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/297.js#L1271-L1272)

```diff
-       lengthSquared() {
-         return this._x * this._x + this._y * this._y + this._z * this._z + this._w * this._w
+       setColor(PP) {
+         let JP = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
+         null === this._color && null !== PP || null !== this._color && null === PP ? (this._color = PP, JP || this.markAllDefinesAsDirty()) : this._color = PP
+       }
+       get colorsDistributionType() {
+         return this._colorsDistributionType
+       }
+       set colorsDistributionType(PP) {
+         this._colorsDistributionType = PP, this.markAllDefinesAsDirty()
+       }
+       get resolution() {
+         return this._resolution
+       }
+       set resolution(PP) {
+         this._aspect = PP.x / PP.y, this._resolution = PP
+       }
+ ... (26 more added lines; see GitHub link above)
```

#### 176. `bundles/bloxd.io/chunks/js/297.js` (Changed code · before: `L1274-L1275` → after: `L9393-L9394`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3R9393) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3) · [After (L9393-L9394)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/297.js#L9393-L9394) · [Before (L1274-L1275)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/297.js#L1274-L1275)

```diff
-       normalize() {
-         return this.normalizeFromLength(this.length())
+       _isGLSL(PP) {
+         return 0 === PP || this._forceGLSL
```

#### 177. `bundles/bloxd.io/chunks/js/297.js` (Changed code · before: `L1277-L1278` → after: `L9396-L9433`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3R9396) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3) · [After (L9396-L9433)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/297.js#L9396-L9433) · [Before (L1277-L1278)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/297.js#L1277-L1278)

```diff
-       normalizeFromLength(xx) {
-         return 0 === xx || 1 === xx ? this : this.scaleInPlace(1 / xx)
+     }
+     nA.GREASED_LINE_MATERIAL_NAME = "GreasedLinePluginMaterial", nA.ForceGLSL = !1;
+     var DA = RP(44955),
+       TA = RP(44969),
+       hA = RP(42694),
+       aA = RP(45017),
+       YA = RP(44393);
+     class iA extends aA.s {
+       constructor(PP, JP, AP) {
+         const fP = JP.Ky(),
+           sP = fP.isWebGPU && !(AP.forceGLSL || iA.ForceGLSL),
+           SP = ["COLOR_DISTRIBUTION_TYPE_LINE 1.", "COLOR_DISTRIBUTION_TYPE_SEGMENT 0.", "COLOR_MODE_SET 0.", "COLOR_MODE_ADD 1.", "COLOR_MODE_MULTIPLY 2."];
+         JP.useRightHandedSystem && SP.push("GREASED_LINE_RIGHT_HANDED_COORDINATE_SYSTEM");
+         const GP = ["position", "grl_widths", "grl_offsets", "grl_colorPointers"];
+         AP.cameraFacing ? (SP.push("GREASED_LINE_CAMERA_FACING"), GP.push("grl_previousAndSide", "grl_nextAndCounters")) : (GP.push("grl_slopes"), GP.push("grl_counters"));
+         const lP = ["grlColorsWidth", "grlUseColors", "grlWidth", "grlColor", "grl_colorModeAndColorDistributionType", "grlResolution", "grlAspect", "grlAizeAttenuation", "grlDashArray", "grlDashOffset", "grlDashRatio", "grlUseDash", "grlVisibility", "grlColors"];
+ ... (22 more added lines; see GitHub link above)
```

#### 178. `bundles/bloxd.io/chunks/js/297.js` (Changed code · before: `L1280-L1281` → after: `L9435-L9436`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3R9435) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3) · [After (L9435-L9436)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/297.js#L9435-L9436) · [Before (L1280-L1281)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/297.js#L1280-L1281)

```diff
-       normalizeToNew() {
-         return this.normalizeToRef(new wx)
+       dispose() {
+         this._colorsTexture && this._colorsTexture !== yA.EmptyColorsTexture && this._colorsTexture.dispose(), super.dispose()
```

#### 179. `bundles/bloxd.io/chunks/js/297.js` (Changed code · before: `L1283-L1285` → after: `L9438-L9439`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3R9438) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3) · [After (L9438-L9439)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/297.js#L9438-L9439) · [Before (L1283-L1285)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/297.js#L1283-L1285)

```diff
-       normalizeToRef(xx) {
-         const px = this.length();
-         return 0 === px || 1 === px ? (xx.x = this._x, xx.y = this._y, xx.z = this._z, xx.w = this._w, xx) : this.scaleToRef(1 / px, xx)
+       _setColorModeAndColorDistributionType() {
+         this.setVector2("grl_colorModeAndColorDistributionType", new kP.o(this._colorMode, this._colorsDistributionType))
```

#### 180. `bundles/bloxd.io/chunks/js/297.js` (Changed code · before: `L1287-L1288` → after: `L9441-L9442`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3R9441) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3) · [After (L9441-L9442)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/297.js#L9441-L9442) · [Before (L1287-L1288)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/297.js#L1287-L1288)

```diff
-       toVector3() {
-         return new ax(this._x, this._y, this._z)
+       updateLazy() {
+         this._colors && this.setColors(this._colors, !1, !0)
```

#### 181. `bundles/bloxd.io/chunks/js/297.js` (Changed code · before: `L1290-L1291` → after: `L9444-L9445`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3R9444) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3) · [After (L9444-L9445)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/297.js#L9444-L9445) · [Before (L1290-L1291)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/297.js#L1290-L1291)

```diff
-       clone() {
-         return new wx(this._x, this._y, this._z, this._w)
+       get colors() {
+         return this._colors
```

#### 182. `bundles/bloxd.io/chunks/js/297.js` (Changed code · before: `L1293-L1294` → after: `L9447-L9448`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3R9447) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3) · [After (L9447-L9448)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/297.js#L9447-L9448) · [Before (L1293-L1294)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/297.js#L1293-L1294)

```diff
-       iJ(xx) {
-         return this.x = xx.x, this.y = xx.y, this.z = xx.z, this.w = xx.w, this
+       set colors(PP) {
+         this.setColors(PP)
```

#### 183. `bundles/bloxd.io/chunks/js/297.js` (Changed code · before: `L1296-L1297` → after: `L9450-L9464`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3R9450) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3) · [After (L9450-L9464)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/297.js#L9450-L9464) · [Before (L1296-L1297)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/297.js#L1296-L1297)

```diff
-       Egx(xx, px, gx, Zx) {
-         return this.x = xx, this.y = px, this.z = gx, this.w = Zx, this
+       setColors(PP) {
+         let JP = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
+           RP = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
+         const AP = this._colors?.length ?? 0;
+         if (this._colors = PP, null !== PP && 0 !== PP.length) {
+           if (!JP || RP)
+             if (this._colorsTexture && AP === PP.length && !RP) {
+               const JP = HA.Color3toRGBAUint8(PP);
+               this._colorsTexture.update(JP)
+             } else this._colorsTexture && this._colorsTexture !== yA.EmptyColorsTexture && this._colorsTexture.dispose(), this.colorsTexture = HA.CreateColorsTexture(`${this.name}-colors-texture`, PP, this.colorsSampling, this.YM())
+         } else {
+           this._colorsTexture && this._colorsTexture !== yA.EmptyColorsTexture && this._colorsTexture.dispose();
+           const PP = this.YM();
+           PP && (this.colorsTexture = HA.PrepareEmptyColorsTexture(PP))
+         }
```

#### 184. `bundles/bloxd.io/chunks/js/297.js` (Changed code · before: `L1299-L1300` → after: `L9466-L9467`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3R9466) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3) · [After (L9466-L9467)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/297.js#L9466-L9467) · [Before (L1299-L1300)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/297.js#L1299-L1300)

```diff
-       set(xx, px, gx, Zx) {
-         return this.Egx(xx, px, gx, Zx)
+       get colorsTexture() {
+         return this._colorsTexture ?? null
```

#### 185. `bundles/bloxd.io/chunks/js/297.js` (Changed code · before: `L1302-L1303` → after: `L9469-L9470`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3R9469) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3) · [After (L9469-L9470)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/297.js#L9469-L9470) · [Before (L1302-L1303)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/297.js#L1302-L1303)

```diff
-       dgx(xx) {
-         return this.x = this.y = this.z = this.w = xx, this
+       set colorsTexture(PP) {
+         this._colorsTexture = PP, this.setFloat("grlColorsWidth", this._colorsTexture.getSize().width), this.setTexture("grlColors", this._colorsTexture)
```

#### 186. `bundles/bloxd.io/chunks/js/297.js` (Changed code · before: `L1305-L1306` → after: `L9472-L9473`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3R9472) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3) · [After (L9472-L9473)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/297.js#L9472-L9473) · [Before (L1305-L1306)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/297.js#L1305-L1306)

```diff
-       dot(xx) {
-         return this._x * xx.x + this._y * xx.y + this._z * xx.z + this._w * xx.w
+       get width() {
+         return this._width
```

#### 187. `bundles/bloxd.io/chunks/js/297.js` (Changed code · before: `L1308-L1309` → after: `L9475-L9476`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3R9475) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3) · [After (L9475-L9476)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/297.js#L9475-L9476) · [Before (L1308-L1309)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/297.js#L1308-L1309)

```diff
-       static FromArray(xx, px) {
-         return px || (px = 0), new wx(xx[px], xx[px + 1], xx[px + 2], xx[px + 3])
+       set width(PP) {
+         this._width = PP, this.setFloat("grlWidth", PP)
```

#### 188. `bundles/bloxd.io/chunks/js/297.js` (Changed code · before: `L1311-L1312` → after: `L9478-L9479`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3R9478) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3) · [After (L9478-L9479)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/297.js#L9478-L9479) · [Before (L1311-L1312)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/297.js#L1311-L1312)

```diff
-       static FromArrayToRef(xx, px, gx) {
-         return gx.x = xx[px], gx.y = xx[px + 1], gx.z = xx[px + 2], gx.w = xx[px + 3], gx
+       get useColors() {
+         return this._useColors
```

#### 189. `bundles/bloxd.io/chunks/js/297.js` (Changed code · before: `L1314-L1315` → after: `L9481-L9482`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3R9481) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3) · [After (L9481-L9482)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/297.js#L9481-L9482) · [Before (L1314-L1315)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/297.js#L1314-L1315)

```diff
-       static FromFloatArrayToRef(xx, px, gx) {
-         return wx.FromArrayToRef(xx, px, gx), gx
+       set useColors(PP) {
+         this._useColors = PP, this.setFloat("grlUseColors", HA.BooleanToNumber(PP))
```

#### 190. `bundles/bloxd.io/chunks/js/297.js` (Changed code · before: `L1317-L1318` → after: `L9484-L9485`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3R9484) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3) · [After (L9484-L9485)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/297.js#L9484-L9485) · [Before (L1317-L1318)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/297.js#L1317-L1318)

```diff
-       static FromFloatsToRef(xx, px, gx, Zx, Px) {
-         return Px.x = xx, Px.y = px, Px.z = gx, Px.w = Zx, Px
+       get colorsSampling() {
+         return this._colorsSampling
```

#### 191. `bundles/bloxd.io/chunks/js/297.js` (Changed code · before: `L1320-L1321` → after: `L9487-L9488`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3R9487) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3) · [After (L9487-L9488)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/297.js#L9487-L9488) · [Before (L1320-L1321)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/297.js#L1320-L1321)

```diff
-       static Zero() {
-         return new wx(0, 0, 0, 0)
+       set colorsSampling(PP) {
+         this._colorsSampling = PP
```

#### 192. `bundles/bloxd.io/chunks/js/297.js` (Changed code · before: `L1323-L1324` → after: `L9490-L9491`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3R9490) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3) · [After (L9490-L9491)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/297.js#L9490-L9491) · [Before (L1323-L1324)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/297.js#L1323-L1324)

```diff
-       static One() {
-         return new wx(1, 1, 1, 1)
+       get visibility() {
+         return this._visibility
```

#### 193. `bundles/bloxd.io/chunks/js/297.js` (Changed code · before: `L1326-L1329` → after: `L9493-L9494`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3R9493) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3) · [After (L9493-L9494)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/297.js#L9493-L9494) · [Before (L1326-L1329)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/297.js#L1326-L1329)

```diff
-       static Random() {
-         let xx = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
-           px = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
-         return new wx((0, Fx.RandomRange)(xx, px), (0, Fx.RandomRange)(xx, px), (0, Fx.RandomRange)(xx, px), (0, Fx.RandomRange)(xx, px))
+       set visibility(PP) {
+         this._visibility = PP, this.setFloat("grlVisibility", PP)
```

#### 194. `bundles/bloxd.io/chunks/js/297.js` (Changed code · before: `L1331-L1335` → after: `L9496-L9497`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3R9496) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3) · [After (L9496-L9497)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/297.js#L9496-L9497) · [Before (L1331-L1335)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/297.js#L1331-L1335)

```diff
-       static RandomToRef() {
-         let xx = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
-           px = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1,
-           gx = arguments.length > 2 ? arguments[2] : void 0;
-         return gx.x = (0, Fx.RandomRange)(xx, px), gx.y = (0, Fx.RandomRange)(xx, px), gx.z = (0, Fx.RandomRange)(xx, px), gx.w = (0, Fx.RandomRange)(xx, px), gx
+       get useDash() {
+         return this._useDash
```

#### 195. `bundles/bloxd.io/chunks/js/297.js` (Changed code · before: `L1337-L1338` → after: `L9499-L9500`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3R9499) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3) · [After (L9499-L9500)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/297.js#L9499-L9500) · [Before (L1337-L1338)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/297.js#L1337-L1338)

```diff
-       static Clamp(xx, px, gx) {
-         return wx.ClampToRef(xx, px, gx, new wx)
+       set useDash(PP) {
+         this._useDash = PP, this.setFloat("grlUseDash", HA.BooleanToNumber(PP))
```

#### 196. `bundles/bloxd.io/chunks/js/297.js` (Changed code · before: `L1340-L1341` → after: `L9502-L9503`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3R9502) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3) · [After (L9502-L9503)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/297.js#L9502-L9503) · [Before (L1340-L1341)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/297.js#L1340-L1341)

```diff
-       static ClampToRef(xx, px, gx, Zx) {
-         return Zx.x = (0, Fx.Clamp)(xx.x, px.x, gx.x), Zx.y = (0, Fx.Clamp)(xx.y, px.y, gx.y), Zx.z = (0, Fx.Clamp)(xx.z, px.z, gx.z), Zx.w = (0, Fx.Clamp)(xx.w, px.w, gx.w), Zx
+       get dashOffset() {
+         return this._dashOffset
```

#### 197. `bundles/bloxd.io/chunks/js/297.js` (Changed code · before: `L1343-L1344` → after: `L9505-L9506`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3R9505) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3) · [After (L9505-L9506)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/297.js#L9505-L9506) · [Before (L1343-L1344)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/297.js#L1343-L1344)

```diff
-       static CheckExtends(xx, px, gx) {
-         px.minimizeInPlace(xx), gx.maximizeInPlace(xx)
+       set dashOffset(PP) {
+         this._dashOffset = PP, this.setFloat("grlDashOffset", PP)
```

#### 198. `bundles/bloxd.io/chunks/js/297.js` (Changed code · before: `L1346-L1347` → after: `L9508-L9509`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3R9508) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3) · [After (L9508-L9509)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/297.js#L9508-L9509) · [Before (L1346-L1347)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/297.js#L1346-L1347)

```diff
-       static get ZeroReadOnly() {
-         return wx._ZeroReadOnly
+       get dashRatio() {
+         return this._dashRatio
```

#### 199. `bundles/bloxd.io/chunks/js/297.js` (Changed code · before: `L1349-L1350` → after: `L9511-L9512`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3R9511) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3) · [After (L9511-L9512)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/297.js#L9511-L9512) · [Before (L1349-L1350)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/297.js#L1349-L1350)

```diff
-       static Normalize(xx) {
-         return wx.NormalizeToRef(xx, new wx)
+       set dashRatio(PP) {
+         this._dashRatio = PP, this.setFloat("grlDashRatio", PP)
```

#### 200. `bundles/bloxd.io/chunks/js/297.js` (Changed code · before: `L1352-L1353` → after: `L9514-L9515`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3R9514) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3) · [After (L9514-L9515)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/297.js#L9514-L9515) · [Before (L1352-L1353)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/297.js#L1352-L1353)

```diff
-       static NormalizeToRef(xx, px) {
-         return xx.normalizeToRef(px), px
+       get dashCount() {
+         return this._dashCount
```

#### 201. `bundles/bloxd.io/chunks/js/297.js` (Changed code · before: `L1355-L1357` → after: `L9517-L9518`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3R9517) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3) · [After (L9517-L9518)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/297.js#L9517-L9518) · [Before (L1355-L1357)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/297.js#L1355-L1357)

```diff
-       static Minimize(xx, px) {
-         const gx = new wx;
-         return gx.iJ(xx), gx.minimizeInPlace(px), gx
+       set dashCount(PP) {
+         this._dashCount = PP, this._dashArray = 1 / PP, this.setFloat("grlDashArray", this._dashArray)
```

#### 202. `bundles/bloxd.io/chunks/js/297.js` (Changed code · before: `L1359-L1361` → after: `L9520-L9521`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3R9520) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3) · [After (L9520-L9521)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/297.js#L9520-L9521) · [Before (L1359-L1361)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/297.js#L1359-L1361)

```diff
-       static Maximize(xx, px) {
-         const gx = new wx;
-         return gx.iJ(xx), gx.maximizeInPlace(px), gx
+       get sizeAttenuation() {
+         return this._sizeAttenuation
```

#### 203. `bundles/bloxd.io/chunks/js/297.js` (Changed code · before: `L1363-L1364` → after: `L9523-L9524`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3R9523) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3) · [After (L9523-L9524)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/297.js#L9523-L9524) · [Before (L1363-L1364)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/297.js#L1363-L1364)

```diff
-       static Distance(xx, px) {
-         return Math.sqrt(wx.DistanceSquared(xx, px))
+       set sizeAttenuation(PP) {
+         this._sizeAttenuation = PP, this.setFloat("grlSizeAttenuation", HA.BooleanToNumber(PP))
```

#### 204. `bundles/bloxd.io/chunks/js/297.js` (Changed code · before: `L1366-L1371` → after: `L9526-L9527`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3R9526) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3) · [After (L9526-L9527)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/297.js#L9526-L9527) · [Before (L1366-L1371)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/297.js#L1366-L1371)

```diff
-       static DistanceSquared(xx, px) {
-         const gx = xx.x - px.x,
-           Zx = xx.y - px.y,
-           Px = xx.z - px.z,
-           Ux = xx.w - px.w;
-         return gx * gx + Zx * Zx + Px * Px + Ux * Ux
+       get color() {
+         return this._color
```

#### 205. `bundles/bloxd.io/chunks/js/297.js` (Changed code · before: `L1373-L1374` → after: `L9529-L9530`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3R9529) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3) · [After (L9529-L9530)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/297.js#L9529-L9530) · [Before (L1373-L1374)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/297.js#L1373-L1374)

```diff
-       static Center(xx, px) {
-         return wx.CenterToRef(xx, px, new wx)
+       set color(PP) {
+         this.setColor(PP)
```

#### 206. `bundles/bloxd.io/chunks/js/297.js` (Changed code · before: `L1376-L1377` → after: `L9532-L9533`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3R9532) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3) · [After (L9532-L9533)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/297.js#L9532-L9533) · [Before (L1376-L1377)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/297.js#L1376-L1377)

```diff
-       static CenterToRef(xx, px, gx) {
-         return gx.x = (xx.x + px.x) / 2, gx.y = (xx.y + px.y) / 2, gx.z = (xx.z + px.z) / 2, gx.w = (xx.w + px.w) / 2, gx
+       setColor(PP) {
+         PP = PP ?? yA.DEFAULT_COLOR, this._color = PP, this.setColor3("grlColor", PP)
```

#### 207. `bundles/bloxd.io/chunks/js/297.js` (Changed code · before: `L1379-L1380` → after: `L9535-L9536`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3R9535) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3) · [After (L9535-L9536)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/297.js#L9535-L9536) · [Before (L1379-L1380)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/297.js#L1379-L1380)

```diff
-       static TransformCoordinates(xx, px) {
-         return wx.TransformCoordinatesToRef(xx, px, new wx)
+       get colorsDistributionType() {
+         return this._colorsDistributionType
```

#### 208. `bundles/bloxd.io/chunks/js/297.js` (Changed code · before: `L1382-L1383` → after: `L9538-L9539`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3R9538) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3) · [After (L9538-L9539)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/297.js#L9538-L9539) · [Before (L1382-L1383)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/297.js#L1382-L1383)

```diff
-       static TransformCoordinatesToRef(xx, px, gx) {
-         return wx.TransformCoordinatesFromFloatsToRef(xx._x, xx._y, xx._z, px, gx), gx
+       set colorsDistributionType(PP) {
+         this._colorsDistributionType = PP, this._setColorModeAndColorDistributionType()
```

#### 209. `bundles/bloxd.io/chunks/js/297.js` (Changed code · before: `L1385-L1391` → after: `L9541-L9542`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3R9541) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3) · [After (L9541-L9542)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/297.js#L9541-L9542) · [Before (L1385-L1391)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/297.js#L1385-L1391)

```diff
-       static TransformCoordinatesFromFloatsToRef(xx, px, gx, Zx, Px) {
-         const Ux = Zx.m,
-           bx = xx * Ux[0] + px * Ux[4] + gx * Ux[8] + Ux[12],
-           Fx = xx * Ux[1] + px * Ux[5] + gx * Ux[9] + Ux[13],
-           fx = xx * Ux[2] + px * Ux[6] + gx * Ux[10] + Ux[14],
-           zx = xx * Ux[3] + px * Ux[7] + gx * Ux[11] + Ux[15];
-         return Px.x = bx, Px.y = Fx, Px.z = fx, Px.w = zx, Px
+       get colorMode() {
+         return this._colorMode
```

#### 210. `bundles/bloxd.io/chunks/js/297.js` (Changed code · before: `L1393-L1394` → after: `L9544-L9545`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3R9544) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3) · [After (L9544-L9545)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/297.js#L9544-L9545) · [Before (L1393-L1394)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/297.js#L1393-L1394)

```diff
-       static TransformNormal(xx, px) {
-         return wx.TransformNormalToRef(xx, px, new wx)
+       set colorMode(PP) {
+         this._colorMode = PP, this._setColorModeAndColorDistributionType()
```

#### 211. `bundles/bloxd.io/chunks/js/297.js` (Changed code · before: `L1396-L1401` → after: `L9547-L9548`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3R9547) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3) · [After (L9547-L9548)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/297.js#L9547-L9548) · [Before (L1396-L1401)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/297.js#L1396-L1401)

```diff
-       static TransformNormalToRef(xx, px, gx) {
-         const Zx = px.m,
-           Px = xx.x * Zx[0] + xx.y * Zx[4] + xx.z * Zx[8],
-           Ux = xx.x * Zx[1] + xx.y * Zx[5] + xx.z * Zx[9],
-           bx = xx.x * Zx[2] + xx.y * Zx[6] + xx.z * Zx[10];
-         return gx.x = Px, gx.y = Ux, gx.z = bx, gx.w = xx.w, gx
+       get resolution() {
+         return this._resolution
```

#### 212. `bundles/bloxd.io/chunks/js/297.js` (Changed code · before: `L1403-L1405` → after: `L9550-L9551`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3R9550) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3) · [After (L9550-L9551)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/297.js#L9550-L9551) · [Before (L1403-L1405)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/297.js#L1403-L1405)

```diff
-       static TransformNormalFromFloatsToRef(xx, px, gx, Zx, Px, Ux) {
-         const bx = Px.m;
-         return Ux.x = xx * bx[0] + px * bx[4] + gx * bx[8], Ux.y = xx * bx[1] + px * bx[5] + gx * bx[9], Ux.z = xx * bx[2] + px * bx[6] + gx * bx[10], Ux.w = Zx, Ux
+       set resolution(PP) {
+         this._resolution = PP, this.setVector2("grlResolution", PP), this.setFloat("grlAspect", PP.x / PP.y)
```

#### 213. `bundles/bloxd.io/chunks/js/297.js` (Changed code · before: `L1407-L1409` → after: `L9553-L9571`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3R9553) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3) · [After (L9553-L9571)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/297.js#L9553-L9571) · [Before (L1407-L1409)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/297.js#L1407-L1409)

```diff
-       static FromVector3(xx) {
-         let px = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
-         return new wx(xx._x, xx._y, xx._z, px)
+       serialize() {
+         const PP = super.serialize(),
+           JP = {
+             colorDistributionType: this._colorsDistributionType,
+             colorsSampling: this._colorsSampling,
+             colorMode: this._colorMode,
+             color: this._color,
+             dashCount: this._dashCount,
+             dashOffset: this._dashOffset,
+             dashRatio: this._dashRatio,
+             resolution: this._resolution,
+             sizeAttenuation: this._sizeAttenuation,
+             useColors: this._useColors,
+             useDash: this._useDash,
+             visibility: this._visibility,
+             width: this._width,
+ ... (3 more added lines; see GitHub link above)
```

#### 214. `bundles/bloxd.io/chunks/js/297.js` (Changed code · before: `L1411-L1412` → after: `L9573-L9575`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3R9573) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3) · [After (L9573-L9575)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/297.js#L9573-L9575) · [Before (L1411-L1412)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/297.js#L1411-L1412)

```diff
-       static Dot(xx, px) {
-         return xx.x * px.x + xx.y * px.y + xx.z * px.z + xx.w * px.w
+       parse(PP, JP, RP) {
+         const AP = PP.greasedLineMaterialOptions;
+         this._colorsTexture?.dispose(), AP.color && (this.color = AP.color), AP.colorDistributionType && (this.colorsDistributionType = AP.colorDistributionType), AP.colorsSampling && (this.colorsSampling = AP.colorsSampling), AP.colorMode && (this.colorMode = AP.colorMode), AP.u … [truncated]
```

#### 215. `bundles/bloxd.io/chunks/js/297.js` (Changed code · before: `L1415-L1421` → after: `L9578-L9591`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3R9578) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3) · [After (L9578-L9591)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/297.js#L9578-L9591) · [Before (L1415-L1421)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/297.js#L1415-L1421)

```diff
-     wx._V8PerformanceHack = new wx(.5, .5, .5, .5), wx._ZeroReadOnly = wx.Zero();
-     class Nx {
-       get x() {
-         return this._x
-       }
-       set x(xx) {
-         this._x = xx, this._isDirty = !0
+     var WA, mA, OA;
+     iA.ForceGLSL = !1,
+       function(PP) {
+         PP[PP.POINTS_MODE_POINTS = 0] = "POINTS_MODE_POINTS", PP[PP.POINTS_MODE_PATHS = 1] = "POINTS_MODE_PATHS"
+       }(WA || (WA = {})),
+       function(PP) {
+         PP[PP.FACES_MODE_SINGLE_SIDED = 0] = "FACES_MODE_SINGLE_SIDED", PP[PP.FACES_MODE_SINGLE_SIDED_NO_BACKFACE_CULLING = 1] = "FACES_MODE_SINGLE_SIDED_NO_BACKFACE_CULLING", PP[PP.FACES_MODE_DOUBLE_SIDED = 2] = "FACES_MODE_DOUBLE_SIDED"
+       }(mA || (mA = {})),
+       function(PP) {
+         PP[PP.AUTO_DIRECTIONS_FROM_FIRST_SEGMENT = 0] = "AUTO_DIRECTIONS_FROM_FIRST_SEGMENT", PP[PP.AUTO_DIRECTIONS_FROM_ALL_SEGMENTS = 1] = "AUTO_DIRECTIONS_FROM_ALL_SEGMENTS", PP[PP.AUTO_DIRECTIONS_ENHANCED = 2] = "AUTO_DIRECTIONS_ENHANCED", PP[PP.AUTO_DIRECTIONS_FACE_TO = 3] = … [truncated]
+       }(OA || (OA = {}));
+     class rA extends DA.c {
+       constructor(PP, JP, RP) {
+         super(PP, JP, null, null, !1, !1), this.name = PP, this._options = RP, this._lazy = !1, this._updatable = !1, this._engine = JP.Ky(), this._lazy = RP.lazy ?? !1, this._updatable = RP.updatable ?? !1, this._vertexPositions = [], this._indices = [], this._uvs = [], this._po … [truncated]
```

#### 216. `bundles/bloxd.io/chunks/js/297.js` (Changed code · before: `L1423-L1424` → after: `L9593-L9594`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3R9593) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3) · [After (L9593-L9594)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/297.js#L9593-L9594) · [Before (L1423-L1424)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/297.js#L1423-L1424)

```diff
-       get y() {
-         return this._y
+       getClassName() {
+         return "GreasedLineMesh"
```

#### 217. `bundles/bloxd.io/chunks/js/297.js` (Changed code · before: `L1426-L1427` → after: `L9596-L9600`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3R9596) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3) · [After (L9596-L9600)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/297.js#L9596-L9600) · [Before (L1426-L1427)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/297.js#L1426-L1427)

```diff
-       set y(xx) {
-         this._y = xx, this._isDirty = !0
+       _updateWidthsWithValue(PP) {
+         let JP = 0;
+         for (const AP of this._points) JP += AP.length;
+         const RP = JP / 3 * 2 - this._widths.length;
+         for (let AP = 0; AP < RP; AP++) this._widths.push(PP)
```

#### 218. `bundles/bloxd.io/chunks/js/297.js` (Changed code · before: `L1429-L1430` → after: `L9602-L9603`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3R9602) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3) · [After (L9602-L9603)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/297.js#L9602-L9603) · [Before (L1429-L1430)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/297.js#L1429-L1430)

```diff
-       get z() {
-         return this._z
+       updateLazy() {
+         this._setPoints(this._points), this._options.colorPointers || this._updateColorPointers(), this._createVertexBuffers(this._options.ribbonOptions?.smoothShading), !this.Uy && this.refreshBoundingInfo(), this.greasedLineMaterial?.updateLazy()
```

#### 219. `bundles/bloxd.io/chunks/js/297.js` (Changed code · before: `L1432-L1433` → after: `L9605-L9607`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3R9605) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3) · [After (L9605-L9607)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/297.js#L9605-L9607) · [Before (L1432-L1433)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/297.js#L1432-L1433)

```diff
-       set z(xx) {
-         this._z = xx, this._isDirty = !0
+       addPoints(PP, JP) {
+         for (const RP of PP) this._points.push(RP);
+         this._lazy || this.setPoints(this._points, JP)
```

#### 220. `bundles/bloxd.io/chunks/js/297.js` (Changed code · before: `L1435-L1436` → after: `L9609-L9611`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3R9609) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3) · [After (L9609-L9611)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/297.js#L9609-L9611) · [Before (L1435-L1436)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/297.js#L1435-L1436)

```diff
-       get w() {
-         return this._w
+       dispose(PP) {
+         let JP = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
+         super.dispose(PP, JP)
```

#### 221. `bundles/bloxd.io/chunks/js/297.js` (Changed code · before: `L1438-L1439` → after: `L9613-L9614`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3R9613) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3) · [After (L9613-L9614)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/297.js#L9613-L9614) · [Before (L1438-L1439)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/297.js#L1438-L1439)

```diff
-       set w(xx) {
-         this._w = xx, this._isDirty = !0
+       isLazy() {
+         return this._lazy
```

#### 222. `bundles/bloxd.io/chunks/js/297.js` (Changed code · before: `L1441-L1446` → after: `L9616-L9617`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3R9616) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3) · [After (L9616-L9617)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/297.js#L9616-L9617) · [Before (L1441-L1446)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/297.js#L1441-L1446)

```diff
-       constructor() {
-         let xx = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
-           px = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
-           gx = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
-           Zx = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 1;
-         this._isDirty = !0, this._x = xx, this._y = px, this._z = gx, this._w = Zx
+       get uvs() {
+         return this._uvs
```

#### 223. `bundles/bloxd.io/chunks/js/297.js` (Changed code · before: `L1448-L1449` → after: `L9619-L9620`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3R9619) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3) · [After (L9619-L9620)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/297.js#L9619-L9620) · [Before (L1448-L1449)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/297.js#L1448-L1449)

```diff
-       toString() {
-         return `{X: ${this._x} Y: ${this._y} Z: ${this._z} W: ${this._w}}`
+       set uvs(PP) {
+         this._uvs = PP instanceof Float32Array ? PP : new Float32Array(PP), this._createVertexBuffers()
```

#### 224. `bundles/bloxd.io/chunks/js/297.js` (Changed code · before: `L1451-L1452` → after: `L9622-L9623`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3R9622) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3) · [After (L9622-L9623)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/297.js#L9622-L9623) · [Before (L1451-L1452)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/297.js#L1451-L1452)

```diff
-       getClassName() {
-         return "Quaternion"
+       get offsets() {
+         return this._offsets
```

#### 225. `bundles/bloxd.io/chunks/js/297.js` (Changed code · before: `L1454-L1456` → after: `L9625-L9626`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3R9625) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3) · [After (L9625-L9626)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/297.js#L9625-L9626) · [Before (L1454-L1456)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/297.js#L1454-L1456)

```diff
-       getHashCode() {
-         let xx = kx(this._x);
-         return xx = 397 * xx ^ kx(this._y), xx = 397 * xx ^ kx(this._z), xx = 397 * xx ^ kx(this._w), xx
+       set offsets(PP) {
+         this.material instanceof iA && this.material.setDefine("GREASED_LINE_USE_OFFSETS", PP?.length > 0), this._offsets = PP, this._offsetsBuffer ? this._offsetsBuffer.update(PP) : this._createOffsetsBuffer(PP)
```

#### 226. `bundles/bloxd.io/chunks/js/297.js` (Changed code · before: `L1458-L1459` → after: `L9628-L9629`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3R9628) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3) · [After (L9628-L9629)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/297.js#L9628-L9629) · [Before (L1458-L1459)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/297.js#L1458-L1459)

```diff
-       dbx() {
-         return [this._x, this._y, this._z, this._w]
+       get widths() {
+         return this._widths
```

#### 227. `bundles/bloxd.io/chunks/js/297.js` (Changed code · before: `L1461-L1463` → after: `L9631-L9632`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3R9631) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3) · [After (L9631-L9632)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/297.js#L9631-L9632) · [Before (L1461-L1463)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/297.js#L1461-L1463)

```diff
-       toArray(xx) {
-         let px = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
-         return xx[px] = this._x, xx[px + 1] = this._y, xx[px + 2] = this._z, xx[px + 3] = this._w, this
+       set widths(PP) {
+         this._widths = PP, this._lazy || this._widthsBuffer && this._widthsBuffer.update(PP)
```

#### 228. `bundles/bloxd.io/chunks/js/297.js` (Changed code · before: `L1465-L1467` → after: `L9634-L9635`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3R9634) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3) · [After (L9634-L9635)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/297.js#L9634-L9635) · [Before (L1465-L1467)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/297.js#L1465-L1467)

```diff
-       ps(xx) {
-         let px = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
-         return Nx.FromArrayToRef(xx, px, this)
+       get colorPointers() {
+         return this._colorPointers
```

#### 229. `bundles/bloxd.io/chunks/js/297.js` (Changed code · before: `L1469-L1470` → after: `L9637-L9638`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3R9637) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3) · [After (L9637-L9638)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/297.js#L9637-L9638) · [Before (L1469-L1470)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/297.js#L1469-L1470)

```diff
-       equals(xx) {
-         return xx && this._x === xx._x && this._y === xx._y && this._z === xx._z && this._w === xx._w
+       set colorPointers(PP) {
+         this._colorPointers = PP, this._lazy || this._colorPointersBuffer && this._colorPointersBuffer.update(PP)
```

#### 230. `bundles/bloxd.io/chunks/js/297.js` (Changed code · before: `L1472-L1474` → after: `L9640-L9643`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3R9640) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3) · [After (L9640-L9643)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/297.js#L9640-L9643) · [Before (L1472-L1474)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/297.js#L1472-L1474)

```diff
-       equalsWithEpsilon(xx) {
-         let px = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Zx.e;
-         return xx && (0, Fx.WithinEpsilon)(this._x, xx._x, px) && (0, Fx.WithinEpsilon)(this._y, xx._y, px) && (0, Fx.WithinEpsilon)(this._z, xx._z, px) && (0, Fx.WithinEpsilon)(this._w, xx._w, px)
+       get greasedLineMaterial() {
+         if (this.material && this.material instanceof iA) return this.material;
+         const PP = this.material?.pluginManager?.getPlugin(nA.GREASED_LINE_MATERIAL_NAME);
+         return PP || void 0
```

#### 231. `bundles/bloxd.io/chunks/js/297.js` (Changed code · before: `L1476-L1478` → after: `L9645-L9647`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3R9645) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3) · [After (L9645-L9647)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/297.js#L9645-L9647) · [Before (L1476-L1478)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/297.js#L1476-L1478)

```diff
-       isApprox(xx) {
-         let px = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Zx.e;
-         return xx && ((0, Fx.WithinEpsilon)(this._x, xx._x, px) && (0, Fx.WithinEpsilon)(this._y, xx._y, px) && (0, Fx.WithinEpsilon)(this._z, xx._z, px) && (0, Fx.WithinEpsilon)(this._w, xx._w, px) || (0, Fx.WithinEpsilon)(this._x, -xx._x, px) && (0, Fx.WithinEpsilon)(this._y, - … [truncated]
+       get points() {
+         const PP = [];
+         return hA.b.DeepCopy(this._points, PP), PP
```

#### 232. `bundles/bloxd.io/chunks/js/297.js` (Changed code · before: `L1480-L1481` → after: `L9649-L9650`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3R9649) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3) · [After (L9649-L9650)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/297.js#L9649-L9650) · [Before (L1480-L1481)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/297.js#L1480-L1481)

```diff
-       clone() {
-         return new Nx(this._x, this._y, this._z, this._w)
+       setPoints(PP, JP) {
+         this._points = HA.ConvertPoints(PP, JP?.pointsOptions ?? this._options.pointsOptions), this._updateWidths(), JP?.colorPointers || this._updateColorPointers(), this._setPoints(this._points, JP)
```

#### 233. `bundles/bloxd.io/chunks/js/297.js` (Changed code · before: `L1483-L1484` → after: `L9652-L9653`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3R9652) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3) · [After (L9652-L9653)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/297.js#L9652-L9653) · [Before (L1483-L1484)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/297.js#L1483-L1484)

```diff
-       iJ(xx) {
-         return this._x = xx._x, this._y = xx._y, this._z = xx._z, this._w = xx._w, this._isDirty = !0, this
+       _initGreasedLine() {
+         this._vertexPositions = [], this._indices = [], this._uvs = []
```

#### 234. `bundles/bloxd.io/chunks/js/297.js` (Changed code · before: `L1486-L1487` → after: `L9655-L9664`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3R9655) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3) · [After (L9655-L9664)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/297.js#L9655-L9664) · [Before (L1486-L1487)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/297.js#L1486-L1487)

```diff
-       Egx(xx, px, gx, Zx) {
-         return this._x = xx, this._y = px, this._z = gx, this._w = Zx, this._isDirty = !0, this
+       _createLineOptions() {
+         return {
+           points: this._points,
+           colorPointers: this._colorPointers,
+           lazy: this._lazy,
+           updatable: this._updatable,
+           uvs: this._uvs,
+           widths: this._widths,
+           ribbonOptions: this._options.ribbonOptions
+         }
```

#### 235. `bundles/bloxd.io/chunks/js/297.js` (Changed code · before: `L1489-L1490` → after: `L9666-L9667`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3R9666) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3) · [After (L9666-L9667)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/297.js#L9666-L9667) · [Before (L1489-L1490)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/297.js#L1489-L1490)

```diff
-       set(xx, px, gx, Zx) {
-         return this.Egx(xx, px, gx, Zx)
+       serialize(PP) {
+         super.serialize(PP), PP.type = this.getClassName(), PP.lineOptions = this._createLineOptions()
```

#### 236. `bundles/bloxd.io/chunks/js/297.js` (Changed code · before: `L1492-L1493` → after: `L9669-L9672`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3R9669) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3) · [After (L9669-L9672)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/297.js#L9669-L9672) · [Before (L1492-L1493)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/297.js#L1492-L1493)

```diff
-       dgx(xx) {
-         return this.Egx(xx, xx, xx, xx)
+       _createVertexBuffers() {
+         let PP = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
+         const JP = new TA.b;
+         return JP.positions = this._vertexPositions, JP.indices = this._indices, JP.uvs = this._uvs, PP && (JP.normals = [], TA.b.ComputeNormals(this._vertexPositions, this._indices, JP.normals)), JP.applyToMesh(this, this._options.updatable), JP
```

#### 237. `bundles/bloxd.io/chunks/js/297.js` (Changed code · before: `L1495-L1496` → after: `L9674-L9677`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3R9674) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3) · [After (L9674-L9677)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/297.js#L9674-L9677) · [Before (L1495-L1496)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/297.js#L1495-L1496)

```diff
-       add(xx) {
-         return new Nx(this._x + xx._x, this._y + xx._y, this._z + xx._z, this._w + xx._w)
+       _createOffsetsBuffer(PP) {
+         const JP = this._scene.Ky(),
+           RP = new qP.c(JP, PP, this._updatable, 3);
+         this.setVerticesBuffer(RP.createVertexBuffer("grl_offsets", 0, 3)), this._offsetsBuffer = RP
```

#### 238. `bundles/bloxd.io/chunks/js/297.js` (Changed code · before: `L1498-L1499` → after: `L9679-L9682`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3R9679) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3) · [After (L9679-L9682)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/297.js#L9679-L9682) · [Before (L1498-L1499)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/297.js#L1498-L1499)

```diff
-       addInPlace(xx) {
-         return this._x += xx._x, this._y += xx._y, this._z += xx._z, this._w += xx._w, this._isDirty = !0, this
+     }
+     class XA {
+       constructor(PP, JP) {
+         this._indicesAccessorMap = new Map, this._vertexBufferViewMap = new Map, this._vertexAccessorMap = new Map, this._remappedBufferView = new Map, this._meshMorphTargetMap = new Map, this._vertexMapColorAlpha = new Map, this._exportedNodes = new Set, this._meshMap = new Map, … [truncated]
```

#### 239. `bundles/bloxd.io/chunks/js/297.js` (Changed code · before: `L1501-L1502` → after: `L9684-L9685`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3R9684) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3) · [After (L9684-L9685)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/297.js#L9684-L9685) · [Before (L1501-L1502)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/297.js#L1501-L1502)

```diff
-       addToRef(xx, px) {
-         return px._x = this._x + xx._x, px._y = this._y + xx._y, px._z = this._z + xx._z, px._w = this._w + xx._w, px._isDirty = !0, px
+       getIndicesAccessor(PP, JP, RP, AP, fP) {
+         return this._indicesAccessorMap.get(PP)?.get(JP)?.get(RP)?.get(AP)?.get(fP)
```

#### 240. `bundles/bloxd.io/chunks/js/297.js` (Changed code · before: `L1504-L1505` → after: `L9687-L9695`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3R9687) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3) · [After (L9687-L9695)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/297.js#L9687-L9695) · [Before (L1504-L1505)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/297.js#L1504-L1505)

```diff
-       addInPlaceFromFloats(xx, px, gx, Zx) {
-         return this._x += xx, this._y += px, this._z += gx, this._w += Zx, this._isDirty = !0, this
+       setIndicesAccessor(PP, JP, RP, AP, fP, sP) {
+         let SP = this._indicesAccessorMap.get(PP);
+         SP || (SP = new Map, this._indicesAccessorMap.set(PP, SP));
+         let GP = SP.get(JP);
+         GP || (GP = new Map, SP.set(JP, GP));
+         let lP = GP.get(RP);
+         lP || (lP = new Map, GP.set(RP, lP));
+         let wP = lP.get(AP);
+         wP || (wP = new Map, lP.set(AP, wP)), wP.set(fP, sP)
```

#### 241. `bundles/bloxd.io/chunks/js/297.js` (Changed code · before: `L1507-L1508` → after: `L9697-L9698`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3R9697) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3) · [After (L9697-L9698)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/297.js#L9697-L9698) · [Before (L1507-L1508)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/297.js#L1507-L1508)

```diff
-       subtractToRef(xx, px) {
-         return px._x = this._x - xx._x, px._y = this._y - xx._y, px._z = this._z - xx._z, px._w = this._w - xx._w, px._isDirty = !0, px
+       pushExportedNode(PP) {
+         this._exportedNodes.has(PP) || this._exportedNodes.add(PP)
```

#### 242. `bundles/bloxd.io/chunks/js/297.js` (Changed code · before: `L1510-L1511` → after: `L9700-L9701`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3R9700) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3) · [After (L9700-L9701)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/297.js#L9700-L9701) · [Before (L1510-L1511)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/297.js#L1510-L1511)

```diff
-       subtractFromFloats(xx, px, gx, Zx) {
-         return this.subtractFromFloatsToRef(xx, px, gx, Zx, new Nx)
+       getNodesSet() {
+         return this._exportedNodes
```

#### 243. `bundles/bloxd.io/chunks/js/297.js` (Changed code · before: `L1513-L1514` → after: `L9703-L9704`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3R9703) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3) · [After (L9703-L9704)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/297.js#L9703-L9704) · [Before (L1513-L1514)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/297.js#L1513-L1514)

```diff
-       subtractFromFloatsToRef(xx, px, gx, Zx, Px) {
-         return Px._x = this._x - xx, Px._y = this._y - px, Px._z = this._z - gx, Px._w = this._w - Zx, Px._isDirty = !0, Px
+       getVertexBufferView(PP) {
+         return this._vertexBufferViewMap.get(PP)
```

#### 244. `bundles/bloxd.io/chunks/js/297.js` (Changed code · before: `L1516-L1517` → after: `L9706-L9707`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3R9706) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3) · [After (L9706-L9707)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/297.js#L9706-L9707) · [Before (L1516-L1517)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/297.js#L1516-L1517)

```diff
-       subtract(xx) {
-         return new Nx(this._x - xx._x, this._y - xx._y, this._z - xx._z, this._w - xx._w)
+       setVertexBufferView(PP, JP) {
+         this._vertexBufferViewMap.set(PP, JP)
```

#### 245. `bundles/bloxd.io/chunks/js/297.js` (Changed code · before: `L1519-L1520` → after: `L9709-L9710`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3R9709) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3) · [After (L9709-L9710)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/297.js#L9709-L9710) · [Before (L1519-L1520)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/297.js#L1519-L1520)

```diff
-       wzx(xx) {
-         return this._x -= xx._x, this._y -= xx._y, this._z -= xx._z, this._w -= xx._w, this._isDirty = !0, this
+       setRemappedBufferView(PP, JP, RP) {
+         this._remappedBufferView.set(PP, new Map), this._remappedBufferView.get(PP).set(JP, RP)
```

#### 246. `bundles/bloxd.io/chunks/js/297.js` (Changed code · before: `L1522-L1523` → after: `L9712-L9713`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3R9712) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3) · [After (L9712-L9713)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/297.js#L9712-L9713) · [Before (L1522-L1523)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/297.js#L1522-L1523)

```diff
-       scale(xx) {
-         return new Nx(this._x * xx, this._y * xx, this._z * xx, this._w * xx)
+       getRemappedBufferView(PP, JP) {
+         return this._remappedBufferView.get(PP)?.get(JP)
```

#### 247. `bundles/bloxd.io/chunks/js/297.js` (Changed code · before: `L1525-L1526` → after: `L9715-L9716`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3R9715) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3) · [After (L9715-L9716)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/297.js#L9715-L9716) · [Before (L1525-L1526)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/297.js#L1525-L1526)

```diff
-       scaleToRef(xx, px) {
-         return px._x = this._x * xx, px._y = this._y * xx, px._z = this._z * xx, px._w = this._w * xx, px._isDirty = !0, px
+       getVertexAccessor(PP, JP, RP) {
+         return this._vertexAccessorMap.get(PP)?.get(JP)?.get(RP)
```

#### 248. `bundles/bloxd.io/chunks/js/297.js` (Changed code · before: `L1528-L1529` → after: `L9718-L9722`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3R9718) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3) · [After (L9718-L9722)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/297.js#L9718-L9722) · [Before (L1528-L1529)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/297.js#L1528-L1529)

```diff
-       scaleInPlace(xx) {
-         return this._x *= xx, this._y *= xx, this._z *= xx, this._w *= xx, this._isDirty = !0, this
+       setVertexAccessor(PP, JP, RP, AP) {
+         let fP = this._vertexAccessorMap.get(PP);
+         fP || (fP = new Map, this._vertexAccessorMap.set(PP, fP));
+         let sP = fP.get(JP);
+         sP || (sP = new Map, fP.set(JP, sP)), sP.set(RP, AP)
```

#### 249. `bundles/bloxd.io/chunks/js/297.js` (Changed code · before: `L1531-L1532` → after: `L9724-L9725`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3R9724) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3) · [After (L9724-L9725)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/297.js#L9724-L9725) · [Before (L1531-L1532)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/297.js#L1531-L1532)

```diff
-       scaleAndAddToRef(xx, px) {
-         return px._x += this._x * xx, px._y += this._y * xx, px._z += this._z * xx, px._w += this._w * xx, px._isDirty = !0, px
+       hasVertexColorAlpha(PP) {
+         return this._vertexMapColorAlpha.get(PP) || !1
```

#### 250. `bundles/bloxd.io/chunks/js/297.js` (Changed code · before: `L1534-L1536` → after: `L9727-L9728`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3R9727) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3) · [After (L9727-L9728)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/297.js#L9727-L9728) · [Before (L1534-L1536)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/297.js#L1534-L1536)

```diff
-       multiply(xx) {
-         const px = new Nx(0, 0, 0, 1);
-         return this.multiplyToRef(xx, px), px
+       setHasVertexColorAlpha(PP, JP) {
+         return this._vertexMapColorAlpha.set(PP, JP)
```

#### 251. `bundles/bloxd.io/chunks/js/297.js` (Changed code · before: `L1538-L1543` → after: `L9730-L9731`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3R9730) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3) · [After (L9730-L9731)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/297.js#L9730-L9731) · [Before (L1538-L1543)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/297.js#L1538-L1543)

```diff
-       multiplyToRef(xx, px) {
-         const gx = this._x * xx._w + this._y * xx._z - this._z * xx._y + this._w * xx._x,
-           Zx = -this._x * xx._z + this._y * xx._w + this._z * xx._x + this._w * xx._y,
-           Px = this._x * xx._y - this._y * xx._x + this._z * xx._w + this._w * xx._z,
-           Ux = -this._x * xx._x - this._y * xx._y - this._z * xx._z + this._w * xx._w;
-         return px.Egx(gx, Zx, Px, Ux), px
+       getMesh(PP) {
+         return this._meshMap.get(PP)
```

#### 252. `bundles/bloxd.io/chunks/js/297.js` (Changed code · before: `L1545-L1546` → after: `L9733-L9734`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3R9733) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3) · [After (L9733-L9734)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/297.js#L9733-L9734) · [Before (L1545-L1546)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/297.js#L1545-L1546)

```diff
-       multiplyInPlace(xx) {
-         return this.multiplyToRef(xx, this)
+       setMesh(PP, JP) {
+         this._meshMap.set(PP, JP)
```

#### 253. `bundles/bloxd.io/chunks/js/297.js` (Changed code · before: `L1548-L1549` → after: `L9736-L9738`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3R9736) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3) · [After (L9736-L9738)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/297.js#L9736-L9738) · [Before (L1548-L1549)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/297.js#L1548-L1549)

```diff
-       multiplyByFloats(xx, px, gx, Zx) {
-         return this._x *= xx, this._y *= px, this._z *= gx, this._w *= Zx, this._isDirty = !0, this
+       bindMorphDataToMesh(PP, JP) {
+         const RP = this._meshMorphTargetMap.get(PP) || [];
+         this._meshMorphTargetMap.set(PP, RP), -1 === RP.indexOf(JP) && RP.push(JP)
```

#### 254. `bundles/bloxd.io/chunks/js/297.js` (Changed code · before: `L1551-L1552` → after: `L9740-L9741`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3R9740) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3) · [After (L9740-L9741)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/297.js#L9740-L9741) · [Before (L1551-L1552)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/297.js#L1551-L1552)

```diff
-       divide(xx) {
-         throw new ReferenceError("Can not divide a quaternion")
+       getMorphTargetsFromMesh(PP) {
+         return this._meshMorphTargetMap.get(PP)
```

#### 255. `bundles/bloxd.io/chunks/js/297.js` (Changed code · before: `L1554-L1555` → after: `L9743-L9769`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3R9743) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3) · [After (L9743-L9769)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/297.js#L9743-L9769) · [Before (L1554-L1555)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/297.js#L1554-L1555)

```diff
-       divideToRef(xx, px) {
-         throw new ReferenceError("Can not divide a quaternion")
+     }
+     class oA {
+       _ApplyExtension(PP, JP, RP, AP) {
+         if (RP >= JP.length) return Promise.resolve(PP);
+         const fP = AP(JP[RP], PP);
+         return fP ? fP.then((async PP => PP ? await this._ApplyExtension(PP, JP, RP + 1, AP) : null)) : this._ApplyExtension(PP, JP, RP + 1, AP)
+       }
+       _ApplyExtensions(PP, JP) {
+         const RP = [];
+         for (const AP of oA._ExtensionNames) RP.push(this._extensions[AP]);
+         return this._ApplyExtension(PP, RP, 0, JP)
+       }
+       _extensionsPostExportNodeAsync(PP, JP, RP, AP, fP) {
+         return this._ApplyExtensions(JP, ((JP, sP) => JP.postExportNodeAsync && JP.postExportNodeAsync(PP, sP, RP, AP, fP, this._bufferManager)))
+       }
+       _extensionsPostExportMaterialAsync(PP, JP, RP) {
+ ... (11 more added lines; see GitHub link above)
```

#### 256. `bundles/bloxd.io/chunks/js/297.js` (Changed code · before: `L1557-L1558` → after: `L9771-L9775`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3R9771) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3) · [After (L9771-L9775)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/297.js#L9771-L9775) · [Before (L1557-L1558)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/297.js#L1557-L1558)

```diff
-       divideInPlace(xx) {
-         throw new ReferenceError("Can not divide a quaternion")
+       _extensionsPostExportTextures(PP, JP, RP) {
+         for (const AP of oA._ExtensionNames) {
+           const fP = this._extensions[AP];
+           fP.postExportTexture && fP.postExportTexture(PP, JP, RP)
+         }
```

#### 257. `bundles/bloxd.io/chunks/js/297.js` (Changed code · before: `L1560-L1561` → after: `L9777-L9781`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3R9777) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3) · [After (L9777-L9781)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/297.js#L9777-L9781) · [Before (L1560-L1561)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/297.js#L1560-L1561)

```diff
-       minimizeInPlace() {
-         throw new ReferenceError("Can not minimize a quaternion")
+       _extensionsPostExportMeshPrimitive(PP) {
+         for (const JP of oA._ExtensionNames) {
+           const RP = this._extensions[JP];
+           RP.postExportMeshPrimitive && RP.postExportMeshPrimitive(PP, this._bufferManager, this._accessors)
+         }
```

#### 258. `bundles/bloxd.io/chunks/js/297.js` (Changed code · before: `L1563-L1564` → after: `L9783-L9787`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3R9783) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3) · [After (L9783-L9787)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/297.js#L9783-L9787) · [Before (L1563-L1564)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/297.js#L1563-L1564)

```diff
-       minimizeInPlaceFromFloats() {
-         throw new ReferenceError("Can not minimize a quaternion")
+       async _extensionsPreGenerateBinaryAsync() {
+         for (const PP of oA._ExtensionNames) {
+           const JP = this._extensions[PP];
+           JP.preGenerateBinaryAsync && await JP.preGenerateBinaryAsync(this._bufferManager)
+         }
```

#### 259. `bundles/bloxd.io/chunks/js/297.js` (Changed code · before: `L1566-L1567` → after: `L9789-L9793`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3R9789) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3) · [After (L9789-L9793)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/297.js#L9789-L9793) · [Before (L1566-L1567)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/297.js#L1566-L1567)

```diff
-       maximizeInPlace() {
-         throw new ReferenceError("Can not maximize a quaternion")
+       _forEachExtensions(PP) {
+         for (const JP of oA._ExtensionNames) {
+           const RP = this._extensions[JP];
+           RP.enabled && PP(RP)
+         }
```

#### 260. `bundles/bloxd.io/chunks/js/297.js` (Changed code · before: `L1569-L1570` → after: `L9795-L9799`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3R9795) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3) · [After (L9795-L9799)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/297.js#L9795-L9799) · [Before (L1569-L1570)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/297.js#L1569-L1570)

```diff
-       maximizeInPlaceFromFloats() {
-         throw new ReferenceError("Can not maximize a quaternion")
+       _extensionsOnExporting() {
+         this._forEachExtensions((PP => {
+           var JP, RP, AP;
+           PP.wasUsed && ((JP = this._glTF).extensionsUsed || (JP.extensionsUsed = []), -1 === this._glTF.extensionsUsed.indexOf(PP.name) && this._glTF.extensionsUsed.push(PP.name), PP.required && ((RP = this._glTF).extensionsRequired || (RP.extensionsRequired = []), -1 === this._ … [truncated]
+         }))
```

#### 261. `bundles/bloxd.io/chunks/js/297.js` (Changed code · before: `L1572-L1573` → after: `L9801-L9805`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3R9801) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3) · [After (L9801-L9805)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/297.js#L9801-L9805) · [Before (L1572-L1573)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/297.js#L1572-L1573)

```diff
-       kI() {
-         return this.negateToRef(new Nx)
+       _loadExtensions() {
+         for (const PP of oA._ExtensionNames) {
+           const JP = oA._ExtensionFactories[PP](this);
+           this._extensions[PP] = JP
+         }
```

#### 262. `bundles/bloxd.io/chunks/js/297.js` (Changed code · before: `L1575-L1576` → after: `L9807-L9833`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3R9807) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3) · [After (L9807-L9833)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/297.js#L9807-L9833) · [Before (L1575-L1576)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/297.js#L1575-L1576)

```diff
-       negateInPlace() {
-         return this._x = -this._x, this._y = -this._y, this._z = -this._z, this._w = -this._w, this._isDirty = !0, this
+       constructor() {
+         let PP = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : zP.b.LastCreatedScene,
+           JP = arguments.length > 1 ? arguments[1] : void 0;
+         if (this._glTF = {
+             asset: {
+               generator: `Babylon.js v${yP.c.Version}`,
+               version: "2.0"
+             }
+           }, this._animations = [], this._accessors = [], this._bufferViews = [], this._cameras = [], this._images = [], this._materials = [], this._meshes = [], this._nodes = [], this._samplers = [], this._scenes = [], this._skins = [], this._textures = [], this._imageData = {}, … [truncated]
+         this._babylonScene = PP, this._options = {
+           shouldExportNode: () => !0,
+           shouldExportAnimation: () => !0,
+           metadataSelector: PP => PP?.JC?.extras,
+           animationSampleRate: 1 / 60,
+           exportWithoutWaitingForScene: !1,
+           exportUnusedUVs: !1,
+ ... (11 more added lines; see GitHub link above)
```

#### 263. `bundles/bloxd.io/chunks/js/297.js` (Changed code · before: `L1578-L1579` → after: `L9835-L9851`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3R9835) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3) · [After (L9835-L9851)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/297.js#L9835-L9851) · [Before (L1578-L1579)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/297.js#L1578-L1579)

```diff
-       negateToRef(xx) {
-         return xx._x = -this._x, xx._y = -this._y, xx._z = -this._z, xx._w = -this._w, xx._isDirty = !0, xx
+       get options() {
+         return this._options
+       }
+       static RegisterExtension(PP, JP) {
+         let RP = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 100;
+         oA.UnregisterExtension(PP) && fP.Tools.Warn(`Extension with the name ${PP} already exists`), oA._ExtensionFactories[PP] = JP;
+         const AP = RP ?? 0;
+         oA._ExtensionOrders[PP] = AP;
+         let sP = oA._ExtensionNames.length;
+         for (let fP = 0; fP < oA._ExtensionNames.length; fP++) {
+           const PP = oA._ExtensionNames[fP];
+           if (AP < oA._ExtensionOrders[PP]) {
+             sP = fP;
+             break
+           }
+         }
+ ... (1 more added lines; see GitHub link above)
```

#### 264. `bundles/bloxd.io/chunks/js/297.js` (Changed code · before: `L1581-L1582` → after: `L9853-L9857`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3R9853) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3) · [After (L9853-L9857)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/297.js#L9853-L9857) · [Before (L1581-L1582)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/297.js#L1581-L1582)

```diff
-       rzx(xx, px, gx, Zx) {
-         return this._x === xx && this._y === px && this._z === gx && this._w === Zx
+       static UnregisterExtension(PP) {
+         if (!oA._ExtensionFactories[PP]) return !1;
+         delete oA._ExtensionFactories[PP], delete oA._ExtensionOrders[PP];
+         const JP = oA._ExtensionNames.indexOf(PP);
+         return -1 !== JP && oA._ExtensionNames.splice(JP, 1), !0
```

#### 265. `bundles/bloxd.io/chunks/js/297.js` (Changed code · before: `L1584-L1585` → after: `L9859-L9877`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3R9859) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3) · [After (L9859-L9877)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/297.js#L9859-L9877) · [Before (L1584-L1585)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/297.js#L1584-L1585)

```diff
-       floorToRef(xx) {
-         throw new ReferenceError("Can not floor a quaternion")
+       _generateJSON(PP, JP, RP) {
+         const AP = {
+           byteLength: PP
+         };
+         return AP.byteLength && (this._glTF.buffers = [AP]), this._nodes && this._nodes.length && (this._glTF.nodes = this._nodes), this._meshes && this._meshes.length && (this._glTF.meshes = this._meshes), this._scenes && this._scenes.length && (this._glTF.scenes = this._scenes, … [truncated]
+       }
+       async generateGLTFAsync(PP) {
+         const JP = await this._generateBinaryAsync();
+         this._extensionsOnExporting();
+         const RP = this._generateJSON(JP.byteLength, PP, !0),
+           AP = new Blob([JP], {
+             type: "application/octet-stream"
+           }),
+           fP = PP + ".gltf",
+           sP = PP + ".bin",
+           SP = new wP;
+ ... (3 more added lines; see GitHub link above)
```

#### 266. `bundles/bloxd.io/chunks/js/297.js` (Changed code · before: `L1587-L1588` → after: `L9879-L9957`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3R9879) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3) · [After (L9879-L9957)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/297.js#L9879-L9957) · [Before (L1587-L1588)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/297.js#L1587-L1588)

```diff
-       floor() {
-         throw new ReferenceError("Can not floor a quaternion")
+       async _generateBinaryAsync() {
+         return await this._exportSceneAsync(), await this._extensionsPreGenerateBinaryAsync(), this._bufferManager.generateBinary(this._bufferViews)
+       }
+       _getPadding(PP) {
+         const JP = PP % 4;
+         return 0 === JP ? JP : 4 - JP
+       }
+       async generateGLBAsync(PP) {
+         this._shouldUseGlb = !0;
+         const JP = await this._generateBinaryAsync();
+         this._extensionsOnExporting();
+         const RP = this._generateJSON(JP.byteLength),
+           AP = PP + ".glb";
+         let fP, sP = RP.length;
+         if ("undefined" !== typeof TextEncoder) {
+           fP = (new TextEncoder).encode(RP), sP = fP.length
+ ... (63 more added lines; see GitHub link above)
```

#### 267. `bundles/bloxd.io/chunks/js/297.js` (Changed code · before: `L1590-L1591` → after: `L9959-L9967`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3R9959) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3) · [After (L9959-L9967)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/297.js#L9959-L9967) · [Before (L1590-L1591)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/297.js#L1590-L1591)

```diff
-       fractToRef(xx) {
-         throw new ReferenceError("Can not fract a quaternion")
+       _exportAndAssignCameras() {
+         const PP = Array.from(this._camerasMap.values());
+         for (const JP of PP) {
+           const PP = this._nodesCameraMap.get(JP);
+           if (void 0 !== PP) {
+             this._cameras.push(JP);
+             for (const JP of PP) JP.camera = this._cameras.length - 1
+           }
+         }
```

#### 268. `bundles/bloxd.io/chunks/js/297.js` (Changed code · before: `L1593-L1594` → after: `L9969-L9976`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3R9969) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3) · [After (L9969-L9976)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/297.js#L9969-L9976) · [Before (L1593-L1594)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/297.js#L1593-L1594)

```diff
-       fract() {
-         throw new ReferenceError("Can not fract a quaternion")
+       _listAvailableSkeletons() {
+         for (const PP of this._babylonScene.skeletons) {
+           if (PP.bones.length <= 0) continue;
+           const JP = {
+             joints: []
+           };
+           this._skinMap.set(PP, JP)
+         }
```

#### 269. `bundles/bloxd.io/chunks/js/297.js` (Changed code · before: `L1596-L1597` → after: `L9978-L10014`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3R9978) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3) · [After (L9978-L10014)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/297.js#L9978-L10014) · [Before (L1596-L1597)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/297.js#L1596-L1597)

```diff
-       conjugateToRef(xx) {
-         return xx.Egx(-this._x, -this._y, -this._z, this._w), xx
+       _exportAndAssignSkeletons(PP) {
+         for (const RP of this._babylonScene.skeletons) {
+           if (RP.bones.length <= 0) continue;
+           const sP = this._skinMap.get(RP);
+           if (void 0 == sP) continue;
+           const SP = {};
+           let GP = -1;
+           for (let PP = 0; PP < RP.bones.length; ++PP) {
+             const JP = RP.bones[PP],
+               AP = JP.getIndex() ?? PP; - 1 !== AP && (SP[AP] = JP, AP > GP && (GP = AP))
+           }
+           const lP = [];
+           for (let RP = 0; RP <= GP; ++RP) {
+             const GP = SP[RP],
+               wP = GP.getTransformNode(),
+               IP = wP ? this._nodeMap.get(wP) : void 0;
+ ... (21 more added lines; see GitHub link above)
```

#### 270. `bundles/bloxd.io/chunks/js/297.js` (Changed code · before: `L1599-L1600` → after: `L10016-L10100`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3R10016) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3) · [After (L10016-L10100)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/297.js#L10016-L10100) · [Before (L1599-L1600)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/297.js#L1599-L1600)

```diff
-       conjugateInPlace() {
-         return this._x *= -1, this._y *= -1, this._z *= -1, this._isDirty = !0, this
+       async _exportSceneAsync() {
+         const PP = {
+           nodes: []
+         };
+         if (this._babylonScene.metadata) {
+           const JP = this._options.metadataSelector(this._babylonScene.metadata);
+           JP && (PP.extras = JP)
+         }
+         const JP = new Array,
+           RP = new Array,
+           AP = new Array,
+           fP = this._options.removeNoopRootNodes && !this._options.khrInteractivity;
+         let sP;
+         if (fP && !this._options.includeCoordinateSystemConversionNodes)
+           for (const wP of this._babylonScene.animationGroups)
+             for (const PP of wP.targetedAnimations) {
+ ... (69 more added lines; see GitHub link above)
```

#### 271. `bundles/bloxd.io/chunks/js/297.js` (Changed code · before: `L1602-L1603` → after: `L10102-L10105`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3R10102) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3) · [After (L10102-L10105)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/297.js#L10102-L10105) · [Before (L1602-L1603)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/297.js#L1602-L1603)

```diff
-       conjugate() {
-         return new Nx(-this._x, -this._y, -this._z, this._w)
+       _setNodeExtension(PP, JP, RP) {
+         const AP = this._nodes[PP];
+         if (!AP) throw new Error(`Cannot write ${JP}: glTF node ${PP} does not exist.`);
+         AP.extensions || (AP.extensions = {}), AP.extensions[JP] = RP
```

#### 272. `bundles/bloxd.io/chunks/js/297.js` (Changed code · before: `L1605-L1608` → after: `L10107-L10109`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3R10107) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3) · [After (L10107-L10109)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/297.js#L10107-L10109) · [Before (L1605-L1608)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/297.js#L1605-L1608)

```diff
-       invert() {
-         const xx = this.conjugate(),
-           px = this.lengthSquared();
-         return 0 == px || 1 == px || xx.scaleInPlace(1 / px), xx
+       _shouldExportNode(PP) {
+         let JP = this._shouldExportNodeMap.get(PP);
+         return void 0 === JP && (JP = this._options.shouldExportNode(PP), this._shouldExportNodeMap.set(PP, JP)), JP
```

#### 273. `bundles/bloxd.io/chunks/js/297.js` (Changed code · before: `L1610-L1613` → after: `L10111-L10115`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3R10111) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3) · [After (L10111-L10115)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/297.js#L10111-L10115) · [Before (L1610-L1613)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/297.js#L1610-L1613)

```diff
-       invertInPlace() {
-         this.conjugateInPlace();
-         const xx = this.lengthSquared();
-         return 0 == xx || 1 == xx || this.scaleInPlace(1 / xx), this
+       async _exportNodesAsync(PP, JP) {
+         const RP = new Array;
+         this._exportBuffers(PP, JP);
+         for (const AP of PP) await this._exportNodeAsync(AP, RP, JP);
+         return RP
```

#### 274. `bundles/bloxd.io/chunks/js/297.js` (Changed code · before: `L1615-L1616` → after: `L10117-L10253`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3R10117) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3) · [After (L10117-L10253)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/297.js#L10117-L10253) · [Before (L1615-L1616)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/297.js#L1615-L1616)

```diff
-       lengthSquared() {
-         return this._x * this._x + this._y * this._y + this._z * this._z + this._w * this._w
+       _collectBuffers(PP, JP, RP, AP, fP) {
+         if (this._shouldExportNode(PP) && PP instanceof jP.e && PP.geometry) {
+           const sP = PP.geometry.getVertexBuffers();
+           if (sP)
+             for (const AP in sP) {
+               if (!KR(AP)) continue;
+               const SP = sP[AP];
+               fP.setHasVertexColorAlpha(SP, PP.hasVertexAlpha);
+               const GP = SP._buffer,
+                 lP = JP.get(GP) || [];
+               JP.set(GP, lP), -1 === lP.indexOf(SP) && lP.push(SP);
+               const wP = RP.get(SP) || [];
+               RP.set(SP, wP), -1 === wP.indexOf(PP) && wP.push(PP)
+             }
+           const SP = PP.morphTargetManager;
+           if (SP)
+ ... (121 more added lines; see GitHub link above)
```

#### 275. `bundles/bloxd.io/chunks/js/297.js` (Changed code · before: `L1618-L1619` → after: `L10255-L10361`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3R10255) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3) · [After (L10255-L10361)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/297.js#L10255-L10361) · [Before (L1618-L1619)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/297.js#L1618-L1619)

```diff
-       length() {
-         return Math.sqrt(this.lengthSquared())
+       async _exportNodeAsync(PP, JP, RP) {
+         let AP = this._nodeMap.get(PP);
+         if (void 0 !== AP) return void(JP.includes(AP) || JP.push(AP));
+         const fP = await this._createNodeAsync(PP, RP);
+         if (fP) {
+           AP = this._nodes.length, this._nodes.push(fP), this._nodeMap.set(PP, AP), RP.pushExportedNode(PP), JP.push(AP);
+           const sP = {
+               name: "runtime animations",
+               channels: [],
+               samplers: []
+             },
+             SP = [];
+           this._babylonScene.animationGroups.length || (gA._CreateMorphTargetAnimationFromMorphTargetAnimations(PP, sP, SP, this._nodeMap, this._nodes, this._bufferManager, this._bufferViews, this._accessors, this._animationSampleRate, RP.convertToRightHanded, this._options.shoul … [truncated]
+             PP.channels.length && PP.samplers.length && this._animations.push(PP)
+           }))
+         }
+ ... (91 more added lines; see GitHub link above)
```

#### 276. `bundles/bloxd.io/chunks/js/297.js` (Changed code · before: `L1621-L1622` → after: `L10363-L10458`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3R10363) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3) · [After (L10363-L10458)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/297.js#L10363-L10458) · [Before (L1621-L1622)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/297.js#L1621-L1622)

```diff
-       normalize() {
-         return this.normalizeFromLength(this.length())
+       _exportVertexBuffer(PP, JP, RP, AP, fP, sP) {
+         const SP = PP.getKind();
+         if (!KR(SP)) return;
+         if (SP.startsWith("uv") && !this._options.exportUnusedUVs && (!JP || !this._materialNeedsUVsSet.has(JP))) return;
+         let GP = fP.getVertexAccessor(PP, RP, AP);
+         if (void 0 === GP) {
+           const JP = fP.convertedToRightHandedBuffers.get(PP._buffer) || PP._buffer.getData(),
+             sP = SP === IP.f.PositionKind ? function(PP, JP, RP, AP) {
+               const {
+                 byteOffset: fP,
+                 byteStride: sP,
+                 type: SP,
+                 normalized: GP
+               } = JP, lP = JP.getSize(), wP = new Array(lP).fill(1 / 0), IP = new Array(lP).fill(-1 / 0);
+               return (0, OR.m)(PP, fP + RP * sP, sP, lP, SP, AP * lP, GP, (PP => {
+                 for (let JP = 0; JP < lP; JP++) wP[JP] = Math.min(wP[JP], PP[JP]), IP[JP] = Math.max(IP[JP], PP[JP])
+ ... (80 more added lines; see GitHub link above)
```

#### 277. `bundles/bloxd.io/chunks/js/297.js` (Changed code · before: `L1624-L1625` → after: `L10460-L10513`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3R10460) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3) · [After (L10460-L10513)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/297.js#L10460-L10513) · [Before (L1624-L1625)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/297.js#L1624-L1625)

```diff
-       normalizeFromLength(xx) {
-         return 0 === xx || 1 === xx ? this : this.scaleInPlace(1 / xx)
+       async _exportMeshAsync(PP, JP) {
+         let RP = JP.getMesh(PP);
+         if (void 0 !== RP) return RP;
+         const AP = {
+           primitives: []
+         };
+         RP = this._meshes.length, this._meshes.push(AP), JP.setMesh(PP, RP);
+         const fP = PP.isUnIndexed ? null : PP.SGP(),
+           SP = PP.geometry?.getVertexBuffers(),
+           GP = JP.getMorphTargetsFromMesh(PP),
+           lP = PP instanceof vA.c,
+           wP = PP instanceof rA,
+           IP = PP.wW;
+         if (SP && IP && IP.length > 0)
+           for (const gP of IP) {
+             const RP = {
+ ... (38 more added lines; see GitHub link above)
```

#### 278. `bundles/bloxd.io/chunks/js/297.js` (Changed code · before: `L1627-L1629` → after: `L10515-L10528`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3R10515) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3) · [After (L10515-L10528)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/297.js#L10515-L10528) · [Before (L1627-L1629)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/297.js#L1627-L1629)

```diff
-       normalizeToNew() {
-         const xx = new Nx(0, 0, 0, 1);
-         return this.normalizeToRef(xx), xx
+     }
+     oA._ExtensionNames = new Array, oA._ExtensionFactories = {}, oA._ExtensionOrders = {};
+     class NA {
+       static async GLTFAsync(PP, JP, RP) {
+         RP && RP.exportWithoutWaitingForScene || await PP.whenReadyAsync();
+         const AP = new oA(PP, RP),
+           fP = await AP.generateGLTFAsync(JP.replace(/\.[^/.]+$/, ""));
+         return AP.dispose(), fP
+       }
+       static async GLBAsync(PP, JP, RP) {
+         RP && RP.exportWithoutWaitingForScene || await PP.whenReadyAsync();
+         const AP = new oA(PP, RP),
+           fP = await AP.generateGLBAsync(JP.replace(/\.[^/.]+$/, ""));
+         return AP.dispose(), fP
```

#### 279. `bundles/bloxd.io/chunks/js/297.js` (Changed code · before: `L1631-L1633` → after: `L10530-L10578`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3R10530) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3) · [After (L10530-L10578)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/297.js#L10530-L10578) · [Before (L1631-L1633)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/297.js#L1631-L1633)

```diff
-       normalizeToRef(xx) {
-         const px = this.length();
-         return 0 === px || 1 === px ? xx.Egx(this._x, this._y, this._z, this._w) : this.scaleToRef(1 / px, xx)
+     }
+     const cA = "EXT_mesh_gpu_instancing";
+ 
+     function FA(PP, JP) {
+       const RP = new Float32Array(3 * JP);
+       for (let AP = 0; AP < JP; AP++) RP[3 * AP + 0] = PP[4 * AP + 0], RP[3 * AP + 1] = PP[4 * AP + 1], RP[3 * AP + 2] = PP[4 * AP + 2];
+       return RP
+     }
+     class kA {
+       constructor(PP) {
+         this.name = cA, this.enabled = !0, this.required = !1, this._instanceColorWarned = !1, this._wasUsed = !1, this._exporter = PP
+       }
+       dispose() {}
+       get wasUsed() {
+         return this._wasUsed
+       }
+ ... (33 more added lines; see GitHub link above)
```

#### 280. `bundles/bloxd.io/chunks/js/297.js` (Changed code · before: `L1635-L1637` → after: `L10580-L10583`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3R10580) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3) · [After (L10580-L10583)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/297.js#L10580-L10583) · [Before (L1635-L1637)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/297.js#L1635-L1637)

```diff
-       toEulerAngles() {
-         const xx = ax.Zero();
-         return this.toEulerAnglesToRef(xx), xx
+       _buildAccessor(PP, JP, RP, AP) {
+         const fP = AP.createBufferView(PP),
+           sP = AP.createAccessor(fP, JP, 5126, RP);
+         return this._exporter._accessors.push(sP), this._exporter._accessors.length - 1
```

#### 281. `bundles/bloxd.io/chunks/js/297.js` (Changed code · before: `L1639-L1653` → after: `L10585-L10624`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3R10585) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3) · [After (L10585-L10624)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/297.js#L10585-L10624) · [Before (L1639-L1653)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/297.js#L1639-L1653)

```diff
-       toEulerAnglesToRef(xx) {
-         const px = this._z,
-           gx = this._x,
-           Zx = this._y,
-           Px = this._w,
-           Ux = Zx * px - gx * Px,
-           bx = .4999999;
-         if (Ux < -bx) xx._y = 2 * Math.atan2(Zx, Px), xx._x = Math.PI / 2, xx._z = 0, xx._isDirty = !0;
-         else if (Ux > bx) xx._y = 2 * Math.atan2(Zx, Px), xx._x = -Math.PI / 2, xx._z = 0, xx._isDirty = !0;
-         else {
-           const bx = Px * Px,
-             Fx = px * px,
-             fx = gx * gx,
-             zx = Zx * Zx;
-           xx._z = Math.atan2(2 * (gx * Zx + px * Px), -Fx - fx + zx + bx), xx._x = Math.asin(-2 * Ux), xx._y = Math.atan2(2 * (px * gx + Zx * Px), Fx - fx - zx + bx), xx._isDirty = !0
+     }
+     let qA = !1;
+ 
+     function eA() {
+       qA || (qA = !0, oA.RegisterExtension(cA, (PP => new kA(PP))))
+     }
+     RP(45029);
+     eA();
+     var dA = RP(57909);
+ 
+     function KA(PP, JP, RP, AP) {
+       const fP = PP;
+       let sP = null,
+         SP = null,
+         GP = null,
+         lP = null;
+ ... (24 more added lines; see GitHub link above)
```

#### 282. `bundles/bloxd.io/chunks/js/297.js` (Changed code · before: `L1655-L1681` → after: `L10626-L10630`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3R10626) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3) · [After (L10626-L10630)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/297.js#L10626-L10630) · [Before (L1655-L1681)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/297.js#L1655-L1681)

```diff
-         return xx
-       }
-       toAlphaBetaGammaToRef(xx) {
-         const px = this._z,
-           gx = this._x,
-           Zx = this._y,
-           Px = this._w,
-           Ux = Math.sqrt(gx * gx + Zx * Zx),
-           bx = Math.sqrt(px * px + Px * Px),
-           Fx = 2 * Math.atan2(Ux, bx),
-           fx = 2 * Math.atan2(px, Px),
-           zx = 2 * Math.atan2(Zx, gx),
-           kx = (fx + zx) / 2,
-           sx = (fx - zx) / 2;
-         return xx.set(sx, Fx, kx), xx
-       }
- ... (11 more removed lines; see GitHub link above)
+         AP.method && sP.SetEncodingMethod(fP[AP.method]), void 0 !== AP.encodeSpeed && void 0 !== AP.decodeSpeed && sP.SetSpeedOptions(AP.encodeSpeed, AP.decodeSpeed), lP = new fP.DracoInt8Array;
+         const IP = sP.EncodeMeshToDracoBuffer(GP, lP);
+         if (IP <= 0) throw new Error("Draco: Failed to encode.");
+         const gP = new Int8Array(IP);
+         for (let JP = 0; JP < IP; JP++) gP[JP] = lP.GetValue(JP);
```

#### 283. `bundles/bloxd.io/chunks/js/297.js` (Changed code · before: `L1683-L1684` → after: `L10632-L10633`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3R10632) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3) · [After (L10632-L10633)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/297.js#L10632-L10633) · [Before (L1683-L1684)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/297.js#L1683-L1684)

```diff
-           axis: xx,
-           angle: this.toAxisAngleToRef(xx)
+           data: gP,
+           attributeIds: wP
```

#### 284. `bundles/bloxd.io/chunks/js/297.js` (Changed code · before: `L1687-L1691` → after: `L10638-L10669`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3R10638) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3) · [After (L10638-L10669)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/297.js#L10638-L10669) · [Before (L1687-L1691)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/297.js#L1687-L1691)

```diff
-       toAxisAngleToRef(xx) {
-         let px;
-         const gx = Math.sqrt(this._x * this._x + this._y * this._y + this._z * this._z),
-           Zx = this._w;
-         return gx > 0 ? (px = 2 * Math.atan2(gx, Zx), xx.set(this._x / gx, this._y / gx, this._z / gx)) : (px = 0, xx.set(1, 0, 0)), px
+     }
+ 
+     function BA() {
+       let PP;
+       onmessage = JP => {
+         const RP = JP.data;
+         switch (RP.id) {
+           case "init": {
+             RP.url && importScripts(RP.url);
+             const JP = RP.wasmBinary ? {
+               wasmBinary: RP.wasmBinary
+             } : {};
+             PP = DracoEncoderModule(JP), postMessage({
+               id: "initDone"
+             });
+             break
+ ... (16 more added lines; see GitHub link above)
```

#### 285. `bundles/bloxd.io/chunks/js/297.js` (Changed code · before: `L1693-L1695` → after: `L10671-L10718`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3R10671) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3) · [After (L10671-L10718)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/297.js#L10671-L10718) · [Before (L1693-L1695)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/297.js#L1693-L1695)

```diff
-       static FromRotationMatrix(xx) {
-         const px = new Nx;
-         return Nx.FromRotationMatrixToRef(xx, px), px
+     }
+     class QA {
+       constructor(PP) {
+         if (PP.workerPool) return void(this._workerPoolPromise = Promise.resolve(PP.workerPool));
+         const JP = PP.wasmBinary,
+           RP = PP.numWorkers ?? ("object" === typeof navigator && navigator.hardwareConcurrency ? Math.min(Math.floor(.5 * navigator.hardwareConcurrency), 4) : 1),
+           AP = RP && "function" === typeof Worker && "function" === typeof URL,
+           fP = AP || !PP.jsModule,
+           sP = PP.wasmUrl && PP.wasmBinaryUrl && "object" === typeof WebAssembly ? {
+             url: fP ? hJ.e.GetBabylonScriptURL(PP.wasmUrl, !0) : "",
+             wasmBinaryPromise: JP ? Promise.resolve(JP) : hJ.e.LoadFileAsync(hJ.e.GetBabylonScriptURL(PP.wasmBinaryUrl, !0))
+           } : {
+             url: fP ? hJ.e.GetBabylonScriptURL(PP.fallbackUrl) : "",
+             wasmBinaryPromise: Promise.resolve(void 0)
+           };
+         AP ? this._workerPoolPromise = sP.wasmBinaryPromise.then((PP => {
+ ... (32 more added lines; see GitHub link above)
```

#### 286. `bundles/bloxd.io/chunks/js/297.js` (Changed code · before: `L1697-L1710` → after: `L10720-L10721`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3R10720) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3) · [After (L10720-L10721)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/297.js#L10720-L10721) · [Before (L1697-L1710)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/297.js#L1697-L1710)

```diff
-       static FromRotationMatrixToRef(xx, px) {
-         const gx = xx.m,
-           Zx = gx[0],
-           Px = gx[4],
-           Ux = gx[8],
-           bx = gx[1],
-           Fx = gx[5],
-           fx = gx[9],
-           zx = gx[2],
-           kx = gx[6],
-           sx = gx[10],
-           ax = Zx + Fx + sx;
-         let wx;
-         return ax > 0 ? (wx = .5 / Math.sqrt(ax + 1), px._w = .25 / wx, px._x = (kx - fx) * wx, px._y = (Ux - zx) * wx, px._z = (bx - Px) * wx, px._isDirty = !0) : Zx > Fx && Zx > sx ? (wx = 2 * Math.sqrt(1 + Zx - Fx - sx), px._w = (kx - fx) / wx, px._x = .25 * wx, px._y = (Px +  … [truncated]
+       async whenReadyAsync() {
+         this._workerPoolPromise ? await this._workerPoolPromise : this._modulePromise && await this._modulePromise
```

#### 287. `bundles/bloxd.io/chunks/js/297.js` (Changed code · before: `L1712-L1713` → after: `L10723-L10726`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3R10723) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3) · [After (L10723-L10726)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/297.js#L10723-L10726) · [Before (L1712-L1713)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/297.js#L1712-L1713)

```diff
-       static Dot(xx, px) {
-         return xx._x * px._x + xx._y * px._y + xx._z * px._z + xx._w * px._w
+       dispose() {
+         this._workerPoolPromise && this._workerPoolPromise.then((PP => {
+           PP.dispose()
+         })), delete this._workerPoolPromise, delete this._modulePromise
```

#### 288. `bundles/bloxd.io/chunks/js/297.js` (Changed code · before: `L1715-L1718` → after: `L10728-L10778`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3R10728) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3) · [After (L10728-L10778)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/297.js#L10728-L10778) · [Before (L1715-L1718)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/297.js#L1715-L1718)

```diff
-       static AreClose(xx, px) {
-         let gx = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : .1;
-         const Zx = Nx.Dot(xx, px);
-         return 1 - Zx * Zx <= gx
+     }
+ 
+     function CA() {
+       const PP = PP => !!PP && "object" === typeof PP;
+       for (var JP = arguments.length, RP = new Array(JP), AP = 0; AP < JP; AP++) RP[AP] = arguments[AP];
+       return RP.reduce(((JP, RP) => {
+         const AP = Object.keys(RP);
+         for (const fP of AP) {
+           const AP = JP[fP],
+             sP = RP[fP];
+           Array.isArray(AP) && Array.isArray(sP) ? JP[fP] = AP.concat(sP) : PP(AP) && PP(sP) ? JP[fP] = CA(AP, sP) : JP[fP] = sP
+         }
+         return JP
+       }), {})
+     }
+ 
+ ... (35 more added lines; see GitHub link above)
```

#### 289. `bundles/bloxd.io/chunks/js/297.js` (Changed code · before: `L1720-L1722` → after: `L10780-L10781`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3R10780) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3) · [After (L10780-L10781)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/297.js#L10780-L10781) · [Before (L1720-L1722)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/297.js#L1720-L1722)

```diff
-       static SmoothToRef(xx, px, gx, Zx, Px) {
-         let Ux = 0 === Zx ? 1 : gx / Zx;
-         return Ux = (0, Fx.Clamp)(Ux, 0, 1), Nx.SlerpToRef(xx, px, Ux, Px), Px
+       _getWorkerContent() {
+         return `${KA}(${BA})()`
```

#### 290. `bundles/bloxd.io/chunks/js/297.js` (Changed code · before: `L1724-L1725` → after: `L10783-L10841`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3R10783) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3) · [After (L10783-L10841)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/297.js#L10783-L10841) · [Before (L1724-L1725)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/297.js#L1724-L1725)

```diff
-       static Zero() {
-         return new Nx(0, 0, 0, 0)
+       constructor() {
+         super(arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : tA.DefaultConfiguration)
+       }
+       async _encodeAsync(PP, JP, RP) {
+         const AP = RP ? CA(UA, RP) : UA;
+         if (this._workerPoolPromise) {
+           const RP = await this._workerPoolPromise;
+           return await new Promise(((fP, sP) => {
+             RP.push(((RP, SP) => {
+               const GP = PP => {
+                   RP.removeEventListener("error", GP), RP.removeEventListener("message", lP), sP(PP), SP()
+                 },
+                 lP = PP => {
+                   "encodeMeshSuccess" === PP.data.id ? (RP.removeEventListener("error", GP), RP.removeEventListener("message", lP), fP(PP.data.encodedMeshData), SP()) : "encodeMeshError" === PP.data.id && (RP.removeEventListener("error", GP), RP.removeEventListener("message", lP) … [truncated]
+                 };
+               RP.addEventListener("error", GP), RP.addEventListener("message", lP);
+ ... (43 more added lines; see GitHub link above)
```

#### 291. `bundles/bloxd.io/chunks/js/297.js` (Changed code · before: `L1727-L1728` → after: `L10843-L10852`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3R10843) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3) · [After (L10843-L10852)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/297.js#L10843-L10852) · [Before (L1727-L1728)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/297.js#L1727-L1728)

```diff
-       static Inverse(xx) {
-         return new Nx(-xx._x, -xx._y, -xx._z, xx._w)
+     }
+     tA.DefaultConfiguration = {
+       wasmUrl: `${hJ.e._DefaultCdnUrl}/draco_encoder_wasm_wrapper.js`,
+       wasmBinaryUrl: `${hJ.e._DefaultCdnUrl}/draco_encoder.wasm`,
+       fallbackUrl: `${hJ.e._DefaultCdnUrl}/draco_encoder.js`
+     }, tA._Default = null;
+     const bA = "KHR_draco_mesh_compression";
+     class VA {
+       get wasUsed() {
+         return this._wasUsed
```

#### 292. `bundles/bloxd.io/chunks/js/297.js` (Changed code · before: `L1730-L1731` → after: `L10854-L10904`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3R10854) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3) · [After (L10854-L10904)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/297.js#L10854-L10904) · [Before (L1730-L1731)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/297.js#L1730-L1731)

```diff
-       static InverseToRef(xx, px) {
-         return px.set(-xx._x, -xx._y, -xx._z, xx._w), px
+       constructor(PP) {
+         this.name = bA, this.required = !0, this._bufferViewsUsed = new Set, this._accessorsUsed = new Set, this._encodePromises = [], this._wasUsed = !1, this.enabled = "Draco" === PP.options.meshCompressionMethod && tA.DefaultAvailable
+       }
+       dispose() {}
+       postExportMeshPrimitive(PP, JP, RP) {
+         if (!this.enabled) return;
+         if (4 !== PP.mode && 5 !== PP.mode) return void iP.e.Warn("Cannot compress primitive with mode " + PP.mode + ".");
+         const AP = [],
+           fP = [];
+         let sP = null;
+         if (void 0 !== PP.indices) {
+           const SP = RP[PP.indices],
+             GP = JP.getBufferView(SP);
+           sP = JP.getData(GP).slice(), AP.push(GP), fP.push(SP)
+         }
+         const SP = [];
+ ... (35 more added lines; see GitHub link above)
```

#### 293. `bundles/bloxd.io/chunks/js/297.js` (Changed code · before: `L1733-L1734` → after: `L10906-L10928`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3R10906) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3) · [After (L10906-L10928)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/297.js#L10906-L10928) · [Before (L1733-L1734)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/297.js#L1733-L1734)

```diff
-       static Identity() {
-         return new Nx(0, 0, 0, 1)
+     }
+     let EA = !1;
+ 
+     function uA() {
+       EA || (EA = !0, oA.RegisterExtension(bA, (PP => new VA(PP))))
+     }
+     uA();
+     var Pf = RP(57625);
+     const Jf = "KHR_lights_punctual",
+       Rf = {
+         name: "",
+         color: [1, 1, 1],
+         intensity: 1,
+         range: Number.MAX_VALUE
+       },
+       Af = {
+ ... (7 more added lines; see GitHub link above)
```

#### 294. `bundles/bloxd.io/chunks/js/297.js` (Changed code · before: `L1736-L1737` → after: `L10930-L10931`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3R10930) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3) · [After (L10930-L10931)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/297.js#L10930-L10931) · [Before (L1736-L1737)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/297.js#L1736-L1737)

```diff
-       static IsIdentity(xx) {
-         return xx && 0 === xx._x && 0 === xx._y && 0 === xx._z && 1 === xx._w
+       dispose() {
+         this._lights = null
```

#### 295. `bundles/bloxd.io/chunks/js/297.js` (Changed code · before: `L1739-L1740` → after: `L10933-L10934`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3R10933) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3) · [After (L10933-L10934)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/297.js#L10933-L10934) · [Before (L1739-L1740)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/297.js#L1739-L1740)

```diff
-       static RotationAxis(xx, px) {
-         return Nx.RotationAxisToRef(xx, px, new Nx)
+       get wasUsed() {
+         return !!this._lights
```

#### 296. `bundles/bloxd.io/chunks/js/297.js` (Changed code · before: `L1742-L1745` → after: `L10936-L10937`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3R10936) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3) · [After (L10936-L10937)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/297.js#L10936-L10937) · [Before (L1742-L1745)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/297.js#L1742-L1745)

```diff
-       static RotationAxisToRef(xx, px, gx) {
-         gx._w = Math.cos(px / 2);
-         const Zx = Math.sin(px / 2) / xx.length();
-         return gx._x = xx._x * Zx, gx._y = xx._y * Zx, gx._z = xx._z * Zx, gx._isDirty = !0, gx
+       onExporting() {
+         this._exporter._glTF.extensions[Jf] = this._lights
```

#### 297. `bundles/bloxd.io/chunks/js/297.js` (Changed code · before: `L1747-L1748` → after: `L10939-L10983`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3R10939) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3) · [After (L10939-L10983)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/297.js#L10939-L10983) · [Before (L1747-L1748)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/297.js#L1747-L1748)

```diff
-       static FromArray(xx, px) {
-         return px || (px = 0), new Nx(xx[px], xx[px + 1], xx[px + 2], xx[px + 3])
+       async postExportNodeAsync(PP, JP, RP, AP, fP) {
+         return await new Promise((sP => {
+           if (!(RP instanceof IA.d)) return void sP(JP);
+           const SP = RP.getTypeID() == IA.d.LIGHTTYPEID_POINTLIGHT ? "point" : RP.getTypeID() == IA.d.LIGHTTYPEID_DIRECTIONALLIGHT ? "directional" : RP.getTypeID() == IA.d.LIGHTTYPEID_SPOTLIGHT ? "spot" : null;
+           if (!SP || !(RP instanceof Pf.d)) return iP.e.Warn(`${PP}: Light ${RP.name} is not supported in ${Jf}`), void sP(JP);
+           if (RP.falloffType !== IA.d.FALLOFF_GLTF && iP.e.Warn(`${PP}: Light falloff for ${RP.name} does not match the ${Jf} specification!`), !RP.position.GgP(0, 0, 0)) {
+             const PP = kP.m.Cy[0].Wk(RP.position);
+             fP && QR(PP), JP.translation = PP.sGP()
+           }
+           if ("point" !== SP) {
+             const PP = RP.direction.normalizeToRef(kP.m.Cy[0]);
+             fP && QR(PP);
+             const AP = kP.g.FromUnitVectorsToRef(ff, PP, kP.m.Quaternion[0]);
+             kP.g.IsIdentity(AP) || (JP.rotation = AP.sGP())
+           }
+           const GP = {
+ ... (29 more added lines; see GitHub link above)
```

#### 298. `bundles/bloxd.io/chunks/js/297.js` (Changed code · before: `L1750-L1751` → after: `L10985-L11018`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3R10985) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3) · [After (L10985-L11018)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/297.js#L10985-L11018) · [Before (L1750-L1751)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/297.js#L1750-L1751)

```diff
-       static FromArrayToRef(xx, px, gx) {
-         return gx._x = xx[px], gx._y = xx[px + 1], gx._z = xx[px + 2], gx._w = xx[px + 3], gx._isDirty = !0, gx
+     }
+     let Sf = !1;
+ 
+     function Gf() {
+       Sf || (Sf = !0, oA.RegisterExtension(Jf, (PP => new sf(PP))))
+     }
+     Gf();
+     const lf = "KHR_interactivity";
+     class wf {
+       constructor(PP) {
+         this._exporter = PP, this.name = lf, this.enabled = !!PP.options.khrInteractivity, this.required = PP.options.khrInteractivity?.required ?? !1
+       }
+       dispose() {
+         this._exporter = null
+       }
+       get wasUsed() {
+ ... (18 more added lines; see GitHub link above)
```

#### 299. `bundles/bloxd.io/chunks/js/297.js` (Changed code · before: `L1753-L1754` → after: `L11020-L11090`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3R11020) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3) · [After (L11020-L11090)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/297.js#L11020-L11090) · [Before (L1753-L1754)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/297.js#L1753-L1754)

```diff
-       static FromFloatsToRef(xx, px, gx, Zx, Px) {
-         return Px.Egx(xx, px, gx, Zx), Px
+     }
+     let If = !1;
+ 
+     function gf() {
+       If || (If = !0, oA.RegisterExtension(lf, (PP => new wf(PP)), 200))
+     }
+     gf();
+     const jf = "EXT_lights_area",
+       vf = {
+         name: "",
+         color: [1, 1, 1],
+         intensity: 1,
+         size: 1
+       },
+       yf = {
+         aspect: 1
+ ... (55 more added lines; see GitHub link above)
```

#### 300. `bundles/bloxd.io/chunks/js/297.js` (Changed code · before: `L1756-L1758` → after: `L11092-L11183`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3R11092) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3) · [After (L11092-L11183)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/297.js#L11092-L11183) · [Before (L1756-L1758)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/297.js#L1756-L1758)

```diff
-       static FromEulerAngles(xx, px, gx) {
-         const Zx = new Nx;
-         return Nx.RotationYawPitchRollToRef(px, xx, gx, Zx), Zx
+     }
+     let xf = !1;
+ 
+     function Lf() {
+       xf || (xf = !0, oA.RegisterExtension(jf, (PP => new pf(PP))))
+     }
+     Lf();
+     const Hf = "KHR_materials_anisotropy";
+     class Zf {
+       constructor(PP) {
+         this.name = Hf, this.enabled = !0, this.required = !1, this._wasUsed = !1, this._anisoTexturesMap = {}, this._exporter = PP
+       }
+       dispose() {}
+       get wasUsed() {
+         return this._wasUsed
+       }
+ ... (76 more added lines; see GitHub link above)
```

#### 301. `bundles/bloxd.io/chunks/js/297.js` (Changed code · before: `L1760-L1761` → after: `L11185-L11200`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3R11185) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3) · [After (L11185-L11200)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/297.js#L11185-L11200) · [Before (L1760-L1761)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/297.js#L1760-L1761)

```diff
-       static FromEulerAnglesToRef(xx, px, gx, Zx) {
-         return Nx.RotationYawPitchRollToRef(px, xx, gx, Zx), Zx
+     }
+     let nf = !1;
+ 
+     function Df() {
+       nf || (nf = !0, oA.RegisterExtension(Hf, (PP => new Zf(PP))))
+     }
+     Df();
+     const Tf = "KHR_materials_clearcoat";
+ 
+     function hf(PP, JP) {
+       const RP = new mP.h(JP.name, JP.YM());
+       return RP._texture = PP, RP.coordinatesIndex = JP.coordinatesIndex, JP instanceof mP.h && (RP.uOffset = JP.uOffset, RP.vOffset = JP.vOffset, RP.uScale = JP.uScale, RP.vScale = JP.vScale, RP.wAng = JP.wAng), RP.wrapU = JP.wrapU, RP.wrapV = JP.wrapV, RP
+     }
+     class af {
+       constructor(PP) {
+         this.name = Tf, this.enabled = !0, this.required = !1, this._wasUsed = !1, this._mergedTexturesMap = {}, this._cachedInternalTexturesMap = {}, this._exporter = PP
```

#### 302. `bundles/bloxd.io/chunks/js/297.js` (Changed code · before: `L1763-L1765` → after: `L11202-L11275`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3R11202) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3) · [After (L11202-L11275)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/297.js#L11202-L11275) · [Before (L1763-L1765)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/297.js#L1763-L1765)

```diff
-       static FromEulerVector(xx) {
-         const px = new Nx;
-         return Nx.RotationYawPitchRollToRef(xx._y, xx._x, xx._z, px), px
+       dispose() {
+         for (const PP of Object.keys(this._mergedTexturesMap)) {
+           this._mergedTexturesMap[PP].dispose()
+         }
+         this._mergedTexturesMap = {};
+         for (const PP of Object.keys(this._cachedInternalTexturesMap)) {
+           this._cachedInternalTexturesMap[PP].dispose()
+         }
+         this._cachedInternalTexturesMap = {}
+       }
+       get wasUsed() {
+         return this._wasUsed
+       }
+       async postExportMaterialAdditionalTexturesAsync(PP, JP, RP) {
+         const AP = [];
+         if (RP instanceof DJ) {
+ ... (58 more added lines; see GitHub link above)
```

#### 303. `bundles/bloxd.io/chunks/js/297.js` (Changed code · before: `L1767-L1768` → after: `L11277-L11298`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3R11277) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3) · [After (L11277-L11298)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/297.js#L11277-L11298) · [Before (L1767-L1768)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/297.js#L1767-L1768)

```diff
-       static FromEulerVectorToRef(xx, px) {
-         return Nx.RotationYawPitchRollToRef(xx._y, xx._x, xx._z, px), px
+     }
+     let Yf = !1;
+ 
+     function Wf() {
+       Yf || (Yf = !0, oA.RegisterExtension(Tf, (PP => new af(PP))))
+     }
+     Wf();
+     const mf = "KHR_materials_coat";
+ 
+     function Of(PP) {
+       const JP = PP.coatRoughnessAnisotropyTexture,
+         RP = PP.geometryCoatTangentTexture;
+       return `${JP&&JP.getInternalTexture()?JP.getInternalTexture().uniqueId:"NoStrength"}_${RP&&RP.getInternalTexture()?RP.getInternalTexture().uniqueId:"NoTangent"}`
+     }
+ 
+     function rf(PP, JP) {
+ ... (6 more added lines; see GitHub link above)
```

#### 304. `bundles/bloxd.io/chunks/js/297.js` (Changed code · before: `L1770-L1773` → after: `L11300-L11430`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3R11300) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3) · [After (L11300-L11430)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/297.js#L11300-L11430) · [Before (L1770-L1773)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/297.js#L1770-L1773)

```diff
-       static FromUnitVectorsToRef(xx, px, gx) {
-         let Px = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : Zx.e;
-         const Ux = ax.Dot(xx, px) + 1;
-         return Ux < Px ? Math.abs(xx.x) > Math.abs(xx.z) ? gx.set(-xx.y, xx.x, 0, 0) : gx.set(0, -xx.z, xx.y, 0) : (ax.CrossToRef(xx, px, cx.rN[0]), gx.set(cx.rN[0].x, cx.rN[0].y, cx.rN[0].z, Ux)), gx.normalize()
+       dispose() {
+         for (const PP of Object.keys(this._mergedTexturesMap)) {
+           this._mergedTexturesMap[PP].dispose()
+         }
+         this._mergedTexturesMap = {};
+         for (const PP of Object.keys(this._cachedInternalTexturesMap)) {
+           this._cachedInternalTexturesMap[PP].dispose()
+         }
+         this._cachedInternalTexturesMap = {}
+       }
+       get wasUsed() {
+         return this._wasUsed
+       }
+       async postExportMaterialAdditionalTexturesAsync(PP, JP, RP) {
+         const AP = [];
+         if (RP instanceof DJ) {
+ ... (115 more added lines; see GitHub link above)
```

#### 305. `bundles/bloxd.io/chunks/js/297.js` (Changed code · before: `L1775-L1777` → after: `L11432-L12927`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3R11432) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3) · [After (L11432-L12927)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/297.js#L11432-L12927) · [Before (L1775-L1777)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/297.js#L1775-L1777)

```diff
-       static RotationYawPitchRoll(xx, px, gx) {
-         const Zx = new Nx;
-         return Nx.RotationYawPitchRollToRef(xx, px, gx, Zx), Zx
+     }
+     let of = !1;
+ 
+     function Nf() {
+       of || (of = !0, oA.RegisterExtension(mf, (PP => new Xf(PP))))
+     }
+     Nf();
+     let Ff = (() => {
+       var PP, JP, RP, AP, fP, SP, GP, lP, wP, IP, gP, jP, vP, yP, zP, pP, xP, LP, HP, ZP, nP, DP, TP, hP, iP, WP, mP, OP, rP, XP, NP, cP, FP, kP, qP, eP, dP, KP, BP, QP, MP, UP, tP, bP, VP, EP, uP, PJ, JJ, RJ, AJ, fJ, sJ, SJ, GJ, lJ, wJ, IJ, gJ, jJ, vJ, yJ, zJ, pJ, xJ, LJ, HJ;
+       let ZJ, nJ, hJ, aJ, YJ, iJ, WJ, mJ, OJ, rJ, XJ, oJ, NJ, cJ, FJ, kJ, qJ, eJ, dJ, KJ, BJ, QJ, CJ, MJ, UJ, tJ, bJ, VJ, EJ, uJ, PR, JR, RR, AR, fR, sR, SR, GR, lR, wR, IR, gR, jR, vR, yR, zR, pR, xR, LR, HR, ZR, nR, DR, TR, hR, aR, YR, iR, WR, mR, OR, rR, XR, oR, NR, cR, FR, kR … [truncated]
+         eR = [],
+         dR = [],
+         KR = [],
+         BR = [],
+         QR = [],
+         CR = [],
+ ... (1480 more added lines; see GitHub link above)
```

#### 306. `bundles/bloxd.io/chunks/js/297.js` (Changed code · before: `L1779-L1793` → after: `L12929-L12931`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3R12929) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3) · [After (L12929-L12931)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/297.js#L12929-L12931) · [Before (L1779-L1793)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/297.js#L1779-L1793)

```diff
-       static RotationYawPitchRollToRef(xx, px, gx, Zx) {
-         const Px = .5 * gx,
-           Ux = .5 * px,
-           bx = .5 * xx,
-           Fx = Math.sin(Px),
-           fx = Math.cos(Px),
-           zx = Math.sin(Ux),
-           kx = Math.cos(Ux),
-           sx = Math.sin(bx),
-           ax = Math.cos(bx);
-         return Zx._x = ax * zx * fx + sx * kx * Fx, Zx._y = sx * kx * fx - ax * zx * Fx, Zx._z = ax * kx * Fx - sx * zx * fx, Zx._w = ax * kx * fx + sx * zx * Fx, Zx._isDirty = !0, Zx
-       }
-       static RotationAlphaBetaGamma(xx, px, gx) {
-         const Zx = new Nx;
-         return Nx.RotationAlphaBetaGammaToRef(xx, px, gx, Zx), Zx
+       dispose() {}
+       get wasUsed() {
+         return this._wasUsed
```

#### 307. `bundles/bloxd.io/chunks/js/297.js` (Changed code · before: `L1795-L1799` → after: `L12933-L12939`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3R12933) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3) · [After (L12933-L12939)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/297.js#L12933-L12939) · [Before (L1795-L1799)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/297.js#L1795-L1799)

```diff
-       static RotationAlphaBetaGammaToRef(xx, px, gx, Zx) {
-         const Px = .5 * (gx + xx),
-           Ux = .5 * (gx - xx),
-           bx = .5 * px;
-         return Zx._x = Math.cos(Ux) * Math.sin(bx), Zx._y = Math.sin(Ux) * Math.sin(bx), Zx._z = Math.sin(Px) * Math.cos(bx), Zx._w = Math.cos(Px) * Math.cos(bx), Zx._isDirty = !0, Zx
+       async postExportMaterialAdditionalTexturesAsync(PP, JP, RP) {
+         const AP = [];
+         if (RP instanceof Ff && this._isExtensionEnabled(RP)) {
+           const JP = qf(PP, RP);
+           return JP && AP.push(JP), RP.subSurface.translucencyColorTexture && AP.push(RP.subSurface.translucencyColorTexture), AP
+         }
+         return AP
```

#### 308. `bundles/bloxd.io/chunks/js/297.js` (Changed code · before: `L1801-L1803` → after: `L12941-L12965`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3R12941) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3) · [After (L12941-L12965)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/297.js#L12941-L12965) · [Before (L1801-L1803)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/297.js#L1801-L1803)

```diff
-       static RotationQuaternionFromAxis(xx, px, gx) {
-         const Zx = new Nx(0, 0, 0, 0);
-         return Nx.RotationQuaternionFromAxisToRef(xx, px, gx, Zx), Zx
+       _isExtensionEnabled(PP) {
+         if (PP.unlit) return !1;
+         const JP = PP.subSurface;
+         return !!JP.isTranslucencyEnabled && (!PP.unlit && !JP.useAlbedoToTintTranslucency && JP.useGltfStyleTextures && 1 === JP.volumeIndexOfRefraction && 0 === JP.minimumThickness && 0 === JP.maximumThickness)
+       }
+       postExportMaterialAsync(PP, JP, RP) {
+         return new Promise((AP => {
+           if (RP instanceof Ff && this._isExtensionEnabled(RP)) {
+             this._wasUsed = !0;
+             const AP = RP.subSurface,
+               fP = qf(PP, RP),
+               sP = 0 == AP.translucencyIntensity ? void 0 : AP.translucencyIntensity,
+               SP = this._exporter._materialExporter.getTextureInfo(fP) ?? void 0,
+               GP = !AP.translucencyColor || AP.translucencyColor.equalsFloats(1, 1, 1) ? void 0 : AP.translucencyColor.sGP(),
+               lP = this._exporter._materialExporter.getTextureInfo(AP.translucencyColorTexture) ?? void 0,
+               wP = {
+ ... (9 more added lines; see GitHub link above)
```

#### 309. `bundles/bloxd.io/chunks/js/297.js` (Changed code · before: `L1805-L1807` → after: `L12967-L12998`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3R12967) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3) · [After (L12967-L12998)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/297.js#L12967-L12998) · [Before (L1805-L1807)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/297.js#L1805-L1807)

```diff
-       static RotationQuaternionFromAxisToRef(xx, px, gx, Zx) {
-         const Px = Ix.Matrix[0];
-         return xx = xx.normalizeToRef(Ix.rN[0]), px = px.normalizeToRef(Ix.rN[1]), gx = gx.normalizeToRef(Ix.rN[2]), lx.FromXYZAxesToRef(xx, px, gx, Px), Nx.FromRotationMatrixToRef(Px, Zx), Zx
+     }
+     let df = !1;
+ 
+     function Kf() {
+       df || (df = !0, oA.RegisterExtension(kf, (PP => new ef(PP))))
+     }
+     Kf();
+     const Bf = "KHR_materials_dispersion";
+     class Qf {
+       constructor() {
+         this.name = Bf, this.enabled = !0, this.required = !1, this._wasUsed = !1
+       }
+       dispose() {}
+       get wasUsed() {
+         return this._wasUsed
+       }
+ ... (16 more added lines; see GitHub link above)
```

#### 310. `bundles/bloxd.io/chunks/js/297.js` (Changed code · before: `L1809-L1811` → after: `L13000-L13029`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3R13000) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3) · [After (L13000-L13029)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/297.js#L13000-L13029) · [Before (L1809-L1811)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/297.js#L1809-L1811)

```diff
-       static FromLookDirectionLH(xx, px) {
-         const gx = new Nx;
-         return Nx.FromLookDirectionLHToRef(xx, px, gx), gx
+     }
+     let Cf = !1;
+ 
+     function Mf() {
+       Cf || (Cf = !0, oA.RegisterExtension(Bf, (() => new Qf)))
+     }
+     Mf();
+     const Uf = "KHR_materials_emissive_strength";
+     class tf {
+       constructor() {
+         this.name = Uf, this.enabled = !0, this.required = !1, this._wasUsed = !1
+       }
+       dispose() {}
+       get wasUsed() {
+         return this._wasUsed
+       }
+ ... (14 more added lines; see GitHub link above)
```

#### 311. `bundles/bloxd.io/chunks/js/297.js` (Changed code · before: `L1813-L1815` → after: `L13031-L13066`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3R13031) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3) · [After (L13031-L13066)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/297.js#L13031-L13066) · [Before (L1813-L1815)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/297.js#L1813-L1815)

```diff
-       static FromLookDirectionLHToRef(xx, px, gx) {
-         const Zx = Ix.Matrix[0];
-         return lx.LookDirectionLHToRef(xx, px, Zx), Nx.FromRotationMatrixToRef(Zx, gx), gx
+     }
+     let bf = !1;
+ 
+     function Vf() {
+       bf || (bf = !0, oA.RegisterExtension(Uf, (() => new tf)))
+     }
+     Vf();
+     const Ef = "KHR_materials_ior";
+     class uf {
+       constructor() {
+         this.name = Ef, this.enabled = !0, this.required = !1, this._wasUsed = !1
+       }
+       dispose() {}
+       get wasUsed() {
+         return this._wasUsed
+       }
+ ... (20 more added lines; see GitHub link above)
```

#### 312. `bundles/bloxd.io/chunks/js/297.js` (Changed code · before: `L1817-L1819` → after: `L13068-L13123`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3R13068) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3) · [After (L13068-L13123)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/297.js#L13068-L13123) · [Before (L1817-L1819)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/297.js#L1817-L1819)

```diff
-       static FromLookDirectionRH(xx, px) {
-         const gx = new Nx;
-         return Nx.FromLookDirectionRHToRef(xx, px, gx), gx
+     }
+     let Ps = !1;
+ 
+     function Rs() {
+       Ps || (Ps = !0, oA.RegisterExtension(Ef, (() => new uf)))
+     }
+     Rs();
+     const As = "KHR_materials_iridescence";
+     class fs {
+       constructor(PP) {
+         this.name = As, this.enabled = !0, this.required = !1, this._wasUsed = !1, this._exporter = PP
+       }
+       dispose() {}
+       get wasUsed() {
+         return this._wasUsed
+       }
+ ... (40 more added lines; see GitHub link above)
```

#### 313. `bundles/bloxd.io/chunks/js/297.js` (Changed code · before: `L1821-L1823` → after: `L13125-L13156`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3R13125) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3) · [After (L13125-L13156)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/297.js#L13125-L13156) · [Before (L1821-L1823)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/297.js#L1821-L1823)

```diff
-       static FromLookDirectionRHToRef(xx, px, gx) {
-         const Zx = Ix.Matrix[0];
-         return lx.LookDirectionRHToRef(xx, px, Zx), Nx.FromRotationMatrixToRef(Zx, gx)
+     }
+     let ss = !1;
+ 
+     function Ss() {
+       ss || (ss = !0, oA.RegisterExtension(As, (PP => new fs(PP))))
+     }
+     Ss();
+     const Gs = "KHR_materials_sheen";
+     class ls {
+       constructor(PP) {
+         this.name = Gs, this.enabled = !0, this.required = !1, this._wasUsed = !1, this._exporter = PP
+       }
+       dispose() {}
+       get wasUsed() {
+         return this._wasUsed
+       }
+ ... (16 more added lines; see GitHub link above)
```

#### 314. `bundles/bloxd.io/chunks/js/297.js` (Changed code · before: `L1825-L1827` → after: `L13158-L13173`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3R13158) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3) · [After (L13158-L13173)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/297.js#L13158-L13173) · [Before (L1825-L1827)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/297.js#L1825-L1827)

```diff
-       static Slerp(xx, px, gx) {
-         const Zx = Nx.Identity();
-         return Nx.SlerpToRef(xx, px, gx, Zx), Zx
+     }
+     let ws = !1;
+ 
+     function Is() {
+       ws || (ws = !0, oA.RegisterExtension(Gs, (PP => new ls(PP))))
+     }
+     Is();
+     const gs = "KHR_materials_fuzz";
+ 
+     function vs(PP, JP) {
+       const RP = new mP.h(JP.name, JP.YM());
+       return RP._texture = PP, RP.coordinatesIndex = JP.coordinatesIndex, JP instanceof mP.h && (RP.uOffset = JP.uOffset, RP.vOffset = JP.vOffset, RP.uScale = JP.uScale, RP.vScale = JP.vScale, RP.wAng = JP.wAng), RP.wrapU = JP.wrapU, RP.wrapV = JP.wrapV, RP
+     }
+     class ys {
+       constructor(PP) {
+         this.name = gs, this.enabled = !0, this.required = !1, this._wasUsed = !1, this._mergedTexturesMap = {}, this._cachedInternalTexturesMap = {}, this._exporter = PP
```

#### 315. `bundles/bloxd.io/chunks/js/297.js` (Changed code · before: `L1829-L1851` → after: `L13175-L13231`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3R13175) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3) · [After (L13175-L13231)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/297.js#L13175-L13231) · [Before (L1829-L1851)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/297.js#L1829-L1851)

```diff
-       static SlerpToRef(xx, px, gx, Zx) {
-         let Px, Ux, bx = xx._x * px._x + xx._y * px._y + xx._z * px._z + xx._w * px._w,
-           Fx = !1;
-         if (bx < 0 && (Fx = !0, bx = -bx), bx > .999999) Ux = 1 - gx, Px = Fx ? -gx : gx;
-         else {
-           const xx = Math.acos(bx),
-             px = 1 / Math.sin(xx);
-           Ux = Math.sin((1 - gx) * xx) * px, Px = Fx ? -Math.sin(gx * xx) * px : Math.sin(gx * xx) * px
-         }
-         return Zx._x = Ux * xx._x + Px * px._x, Zx._y = Ux * xx._y + Px * px._y, Zx._z = Ux * xx._z + Px * px._z, Zx._w = Ux * xx._w + Px * px._w, Zx._isDirty = !0, Zx
-       }
-       static Hermite(xx, px, gx, Zx, Px) {
-         const Ux = Px * Px,
-           bx = Px * Ux,
-           Fx = 2 * bx - 3 * Ux + 1,
-           fx = -2 * bx + 3 * Ux,
- ... (7 more removed lines; see GitHub link above)
+       dispose() {
+         for (const PP of Object.keys(this._mergedTexturesMap)) {
+           this._mergedTexturesMap[PP].dispose()
+         }
+         this._mergedTexturesMap = {};
+         for (const PP of Object.keys(this._cachedInternalTexturesMap)) {
+           this._cachedInternalTexturesMap[PP].dispose()
+         }
+         this._cachedInternalTexturesMap = {}
+       }
+       get wasUsed() {
+         return this._wasUsed
+       }
+       async postExportMaterialAdditionalTexturesAsync(PP, JP, RP) {
+         if (RP instanceof EJ) {
+           const PP = [];
+ ... (41 more added lines; see GitHub link above)
```

#### 316. `bundles/bloxd.io/chunks/js/297.js` (Changed code · before: `L1853-L1855` → after: `L13233-L13294`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3R13233) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3) · [After (L13233-L13294)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/297.js#L13233-L13294) · [Before (L1853-L1855)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/297.js#L1853-L1855)

```diff
-       static Hermite1stDerivative(xx, px, gx, Zx, Px) {
-         const Ux = new Nx;
-         return this.Hermite1stDerivativeToRef(xx, px, gx, Zx, Px, Ux), Ux
+     }
+     let zs = !1;
+ 
+     function ps() {
+       zs || (zs = !0, oA.RegisterExtension(gs, (PP => new ys(PP))))
+     }
+     ps();
+     const xs = "KHR_materials_specular";
+     class Ls {
+       constructor(PP) {
+         this.name = xs, this.enabled = !0, this.required = !1, this._wasUsed = !1, this._exporter = PP
+       }
+       dispose() {}
+       get wasUsed() {
+         return this._wasUsed
+       }
+ ... (46 more added lines; see GitHub link above)
```

#### 317. `bundles/bloxd.io/chunks/js/297.js` (Changed code · before: `L1857-L1859` → after: `L13296-L13306`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3R13296) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3) · [After (L13296-L13306)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/297.js#L13296-L13306) · [Before (L1857-L1859)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/297.js#L1857-L1859)

```diff
-       static Hermite1stDerivativeToRef(xx, px, gx, Zx, Px, Ux) {
-         const bx = Px * Px;
-         return Ux._x = 6 * (bx - Px) * xx._x + (3 * bx - 4 * Px + 1) * px._x + 6 * (-bx + Px) * gx._x + (3 * bx - 2 * Px) * Zx._x, Ux._y = 6 * (bx - Px) * xx._y + (3 * bx - 4 * Px + 1) * px._y + 6 * (-bx + Px) * gx._y + (3 * bx - 2 * Px) * Zx._y, Ux._z = 6 * (bx - Px) * xx._z + ( … [truncated]
+     }
+     let Hs = !1;
+ 
+     function Zs() {
+       Hs || (Hs = !0, oA.RegisterExtension(xs, (PP => new Ls(PP))))
+     }
+     Zs();
+     const ns = "KHR_materials_transmission";
+     class Ds {
+       constructor(PP) {
+         this.name = ns, this.enabled = !0, this.required = !1, this._wasUsed = !1, this._exporter = PP
```

#### 318. `bundles/bloxd.io/chunks/js/297.js` (Changed code · before: `L1861-L1863` → after: `L13308-L13310`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3R13308) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3) · [After (L13308-L13310)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/297.js#L13308-L13310) · [Before (L1861-L1863)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/297.js#L1861-L1863)

```diff
-       static Normalize(xx) {
-         const px = Nx.Zero();
-         return Nx.NormalizeToRef(xx, px), px
+       dispose() {}
+       get wasUsed() {
+         return this._wasUsed
```

#### 319. `bundles/bloxd.io/chunks/js/297.js` (Changed code · before: `L1865-L1866` → after: `L13312-L13317`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3R13312) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3) · [After (L13312-L13317)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/297.js#L13312-L13317) · [Before (L1865-L1866)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/297.js#L1865-L1866)

```diff
-       static NormalizeToRef(xx, px) {
-         return xx.normalizeToRef(px), px
+       async postExportMaterialAdditionalTexturesAsync(PP, JP, RP) {
+         const AP = [];
+         if (RP instanceof Ff) {
+           if (this._isExtensionEnabled(RP)) return RP.subSurface.refractionIntensityTexture && RP.subSurface.useGltfStyleTextures && AP.push(RP.subSurface.refractionIntensityTexture), AP
+         } else RP instanceof EJ && (RP.transmissionWeight > 0 && RP.transmissionWeightTexture && (AP.push(RP.transmissionWeightTexture), RP.transmissionColorTexture && AP.push(RP.transmissionColorTexture)), RP.subsurfaceWeight > 0 && RP.subsurfaceWeightTexture && AP.push(RP.subsu … [truncated]
+         return AP
```

#### 320. `bundles/bloxd.io/chunks/js/297.js` (Changed code · before: `L1868-L1870` → after: `L13319-L13325`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3R13319) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3) · [After (L13319-L13325)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/297.js#L13319-L13325) · [Before (L1868-L1870)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/297.js#L1868-L1870)

```diff
-       static Clamp(xx, px, gx) {
-         const Zx = new Nx;
-         return Nx.ClampToRef(xx, px, gx, Zx), Zx
+       _isExtensionEnabled(PP) {
+         if (PP instanceof EJ && !PP.unlit) return PP.transmissionWeight > 0 || PP.subsurfaceWeight > 0;
+         if (PP instanceof Ff && !PP.unlit) {
+           const JP = PP.subSurface;
+           return JP.isRefractionEnabled && void 0 != JP.refractionIntensity && 0 != JP.refractionIntensity || null != JP.refractionIntensityTexture && JP.useGltfStyleTextures
+         }
+         return !1
```

#### 321. `bundles/bloxd.io/chunks/js/297.js` (Changed code · before: `L1872-L1873` → after: `L13327-L13362`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3R13327) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3) · [After (L13327-L13362)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/297.js#L13327-L13362) · [Before (L1872-L1873)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/297.js#L1872-L1873)

```diff
-       static ClampToRef(xx, px, gx, Zx) {
-         return Zx.Egx((0, Fx.Clamp)(xx.x, px.x, gx.x), (0, Fx.Clamp)(xx.y, px.y, gx.y), (0, Fx.Clamp)(xx.z, px.z, gx.z), (0, Fx.Clamp)(xx.w, px.w, gx.w))
+       async postExportMaterialAsync(PP, JP, RP) {
+         if (!this._isExtensionEnabled(RP)) return JP;
+         if (RP instanceof Ff) {
+           this._wasUsed = !0;
+           const AP = RP.subSurface,
+             fP = {
+               transmissionFactor: 0 === AP.refractionIntensity ? void 0 : AP.refractionIntensity
+             };
+           if (AP.refractionIntensityTexture)
+             if (AP.useGltfStyleTextures) {
+               this._exporter._materialNeedsUVsSet.add(RP);
+               const PP = this._exporter._materialExporter.getTextureInfo(AP.refractionIntensityTexture);
+               PP && (fP.transmissionTexture = PP)
+             } else iP.e.Warn(`${PP}: Exporting a subsurface refraction intensity texture without \`useGltfStyleTextures\` is not supported`);
+           JP.extensions || (JP.extensions = {}), JP.extensions[ns] = fP
+         } else if (RP instanceof EJ) {
+ ... (20 more added lines; see GitHub link above)
```

#### 322. `bundles/bloxd.io/chunks/js/297.js` (Changed code · before: `L1875-L1878` → after: `L13364-L13375`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3R13364) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3) · [After (L13364-L13375)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/297.js#L13364-L13375) · [Before (L1875-L1878)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/297.js#L1875-L1878)

```diff
-       static Random() {
-         let xx = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
-           px = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
-         return new Nx((0, Fx.RandomRange)(xx, px), (0, Fx.RandomRange)(xx, px), (0, Fx.RandomRange)(xx, px), (0, Fx.RandomRange)(xx, px))
+     }
+     let Ts = !1;
+ 
+     function hs() {
+       Ts || (Ts = !0, oA.RegisterExtension(ns, (PP => new Ds(PP))))
+     }
+     hs();
+     var as = RP(44825);
+     const Ys = "KHR_materials_unlit";
+     class is {
+       constructor() {
+         this.name = Ys, this.enabled = !0, this.required = !1, this._wasUsed = !1
```

#### 323. `bundles/bloxd.io/chunks/js/297.js` (Changed code · before: `L1880-L1883` → after: `L13377-L13378`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3R13377) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3) · [After (L13377-L13378)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/297.js#L13377-L13378) · [Before (L1880-L1883)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/297.js#L1880-L1883)

```diff
-       static RandomToRef() {
-         let xx = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
-           px = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
-         return (arguments.length > 2 ? arguments[2] : void 0).Egx((0, Fx.RandomRange)(xx, px), (0, Fx.RandomRange)(xx, px), (0, Fx.RandomRange)(xx, px), (0, Fx.RandomRange)(xx, px))
+       get wasUsed() {
+         return this._wasUsed
```

#### 324. `bundles/bloxd.io/chunks/js/297.js` (Changed code · before: `L1885-L1886` → after: `L13380-L13385`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3R13380) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3) · [After (L13380-L13385)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/297.js#L13380-L13385) · [Before (L1885-L1886)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/297.js#L1885-L1886)

```diff
-       static Minimize() {
-         throw new ReferenceError("Quaternion.Minimize does not make sense")
+       dispose() {}
+       postExportMaterialAsync(PP, JP, RP) {
+         return new Promise((PP => {
+           let AP = !1;
+           RP instanceof Ff ? AP = RP.unlit : RP instanceof as.c && (AP = RP.disableLighting), AP && (this._wasUsed = !0, null == JP.extensions && (JP.extensions = {}), JP.extensions[Ys] = {}), PP(JP)
+         }))
```

#### 325. `bundles/bloxd.io/chunks/js/297.js` (Changed code · before: `L1888-L1889` → after: `L13387-L13397`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3R13387) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3) · [After (L13387-L13397)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/297.js#L13387-L13397) · [Before (L1888-L1889)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/297.js#L1888-L1889)

```diff
-       static Maximize() {
-         throw new ReferenceError("Quaternion.Maximize does not make sense")
+     }
+     let Ws = !1;
+ 
+     function ms() {
+       Ws || (Ws = !0, oA.RegisterExtension(Ys, (() => new is)))
+     }
+     ms();
+     const Os = "KHR_materials_volume";
+     class rs {
+       constructor(PP) {
+         this.name = Os, this.enabled = !0, this.required = !1, this._wasUsed = !1, this._exporter = PP
```

#### 326. `bundles/bloxd.io/chunks/js/297.js` (Changed code · before: `L1891-L1892` → after: `L13399-L13401`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3R13399) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3) · [After (L13399-L13401)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/297.js#L13399-L13401) · [Before (L1891-L1892)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/297.js#L1891-L1892)

```diff
-       static Distance(xx, px) {
-         return Math.sqrt(Nx.DistanceSquared(xx, px))
+       dispose() {}
+       get wasUsed() {
+         return this._wasUsed
```

#### 327. `bundles/bloxd.io/chunks/js/297.js` (Changed code · before: `L1894-L1899` → after: `L13403-L13408`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3R13403) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3) · [After (L13403-L13408)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/297.js#L13403-L13408) · [Before (L1894-L1899)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/297.js#L1894-L1899)

```diff
-       static DistanceSquared(xx, px) {
-         const gx = xx.x - px.x,
-           Zx = xx.y - px.y,
-           Px = xx.z - px.z,
-           Ux = xx.w - px.w;
-         return gx * gx + Zx * Zx + Px * Px + Ux * Ux
+       async postExportMaterialAdditionalTexturesAsync(PP, JP, RP) {
+         const AP = [];
+         if (RP instanceof Ff) {
+           if (this._isExtensionEnabled(RP)) return RP.subSurface.thicknessTexture && AP.push(RP.subSurface.thicknessTexture), AP
+         } else RP instanceof EJ && (RP.transmissionWeight > 0 || RP.subsurfaceWeight > 0) && RP.geometryThicknessTexture && AP.push(RP.geometryThicknessTexture);
+         return AP
```

#### 328. `bundles/bloxd.io/chunks/js/297.js` (Changed code · before: `L1901-L1902` → after: `L13410-L13474`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3R13410) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3) · [After (L13410-L13474)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/297.js#L13410-L13474) · [Before (L1901-L1902)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/297.js#L1901-L1902)

```diff
-       static Center(xx, px) {
-         return Nx.CenterToRef(xx, px, Nx.Zero())
+       _isExtensionEnabled(PP) {
+         if (PP.unlit) return !1;
+         const JP = PP.subSurface;
+         return !(!JP.isRefractionEnabled && !JP.isTranslucencyEnabled) && (void 0 != JP.maximumThickness && 0 != JP.maximumThickness || void 0 != JP.tintColorAtDistance && JP.tintColorAtDistance != Number.POSITIVE_INFINITY || void 0 != JP.tintColor && JP.tintColor != CP.c.White() … [truncated]
+       }
+       _hasTexturesExtension(PP) {
+         return null != PP.subSurface.thicknessTexture
+       }
+       postExportMaterialAsync(PP, JP, RP) {
+         return new Promise((PP => {
+           if (RP instanceof Ff && this._isExtensionEnabled(RP)) {
+             this._wasUsed = !0;
+             const PP = RP.subSurface,
+               AP = {
+                 thicknessFactor: 0 == PP.maximumThickness ? void 0 : PP.maximumThickness,
+                 thicknessTexture: this._exporter._materialExporter.getTextureInfo(PP.thicknessTexture) ?? void 0,
+ ... (49 more added lines; see GitHub link above)
```

#### 329. `bundles/bloxd.io/chunks/js/297.js` (Changed code · before: `L1904-L1905` → after: `L13476-L13542`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3R13476) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3) · [After (L13476-L13542)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/297.js#L13476-L13542) · [Before (L1904-L1905)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/297.js#L1904-L1905)

```diff
-       static CenterToRef(xx, px, gx) {
-         return gx.Egx((xx.x + px.x) / 2, (xx.y + px.y) / 2, (xx.z + px.z) / 2, (xx.w + px.w) / 2)
+     }
+     let Xs = !1;
+ 
+     function os() {
+       Xs || (Xs = !0, oA.RegisterExtension(Os, (PP => new rs(PP))))
+     }
+     os();
+     const Ns = "KHR_materials_volume_scatter";
+     class cs {
+       constructor(PP) {
+         this.name = Ns, this.enabled = !0, this.required = !1, this._wasUsed = !1, this._exporter = PP
+       }
+       dispose() {}
+       get wasUsed() {
+         return this._wasUsed
+       }
+ ... (51 more added lines; see GitHub link above)
```

#### 330. `bundles/bloxd.io/chunks/js/297.js` (Changed code · before: `L1908` → after: `L13545-L13551`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3R13545) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3) · [After (L13545-L13551)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/297.js#L13545-L13551) · [Before (L1908)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/297.js#L1908)

```diff
-     Nx._V8PerformanceHack = new Nx(.5, .5, .5, .5);
+     let Fs = !1;
+ 
+     function ks() {
+       Fs || (Fs = !0, oA.RegisterExtension(Ns, (PP => new cs(PP)), 101))
+     }
+     ks();
+     const qs = "KHR_materials_diffuse_roughness";
```

#### 331. `bundles/bloxd.io/chunks/js/297.js` (Changed code · before: `L1910-L1911` → after: `L13553-L13578`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3R13553) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3) · [After (L13553-L13578)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/297.js#L13553-L13578) · [Before (L1910-L1911)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/297.js#L1910-L1911)

```diff
-       static get Use64Bits() {
-         return Ux.e.MatrixUse64Bits
+       constructor(PP) {
+         this.name = qs, this.enabled = !0, this.required = !1, this._wasUsed = !1, this._exporter = PP
+       }
+       dispose() {}
+       get wasUsed() {
+         return this._wasUsed
+       }
+       async postExportMaterialAdditionalTexturesAsync(PP, JP, RP) {
+         const AP = [];
+         if (RP instanceof DJ) {
+           if (RP._baseDiffuseRoughness) return RP._baseDiffuseRoughnessTexture && AP.push(RP._baseDiffuseRoughnessTexture), AP
+         } else if (RP instanceof EJ && RP.baseDiffuseRoughness) return RP.baseDiffuseRoughnessTexture && AP.push(RP.baseDiffuseRoughnessTexture), AP;
+         return []
+       }
+       postExportMaterialAsync(PP, JP, RP) {
+         return new Promise((PP => {
+ ... (10 more added lines; see GitHub link above)
```

#### 332. `bundles/bloxd.io/chunks/js/297.js` (Changed code · before: `L1913-L1914` → after: `L13580-L13590`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3R13580) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3) · [After (L13580-L13590)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/297.js#L13580-L13590) · [Before (L1913-L1914)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/297.js#L1913-L1914)

```diff
-       get m() {
-         return this._m
+     }
+     let ds = !1;
+ 
+     function Ks() {
+       ds || (ds = !0, oA.RegisterExtension(qs, (PP => new es(PP))))
+     }
+     Ks();
+     const Bs = "KHR_materials_openpbr";
+     class Qs {
+       constructor() {
+         this.name = Bs, this.enabled = !0, this.required = !1, this._wasUsed = !1
```

#### 333. `bundles/bloxd.io/chunks/js/297.js` (Changed code · before: `L1916-L1917` → after: `L13592-L13594`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3R13592) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3) · [After (L13592-L13594)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/297.js#L13592-L13594) · [Before (L1916-L1917)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/297.js#L1916-L1917)

```diff
-       markAsUpdated() {
-         this.updateFlag = fx.l._UpdateFlagSeed++, this._isIdentity = !1, this._isIdentity3x2 = !1, this._isIdentityDirty = !0, this._isIdentity3x2Dirty = !0
+       dispose() {}
+       get wasUsed() {
+         return this._wasUsed
```

#### 334. `bundles/bloxd.io/chunks/js/297.js` (Changed code · before: `L1919-L1923` → after: `L13596-L13599`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3R13596) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3) · [After (L13596-L13599)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/297.js#L13596-L13599) · [Before (L1919-L1923)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/297.js#L1919-L1923)

```diff
-       _updateIdentityStatus(xx) {
-         let px = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
-           gx = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
-           Zx = !(arguments.length > 3 && void 0 !== arguments[3]) || arguments[3];
-         this._isIdentity = xx, this._isIdentity3x2 = xx || gx, this._isIdentityDirty = !this._isIdentity && px, this._isIdentity3x2Dirty = !this._isIdentity3x2 && Zx
+       postExportMaterialAsync(PP, JP, RP) {
+         return new Promise((PP => {
+           RP instanceof EJ && (this._wasUsed = !0, JP.extensions = JP.extensions || {}, JP.extensions[Bs] = {}), PP(JP)
+         }))
```

#### 335. `bundles/bloxd.io/chunks/js/297.js` (Changed code · before: `L1926-L1964` → after: `L13611-L13639`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3R13611) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3) · [After (L13611-L13639)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/297.js#L13611-L13639) · [Before (L1926-L1964)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/297.js#L1926-L1964)

```diff
-         this._isIdentity = !1, this._isIdentityDirty = !0, this._isIdentity3x2 = !0, this._isIdentity3x2Dirty = !0, this.updateFlag = -1, Ux.e.MatrixTrackPrecisionChange && Ux.e.MatrixTrackedMatrices.push(this), this._m = new Ux.e.MatrixCurrentType(16), this.markAsUpdated()
-       }
-       isIdentity() {
-         if (this._isIdentityDirty) {
-           this._isIdentityDirty = !1;
-           const xx = this._m;
-           this._isIdentity = 1 === xx[0] && 0 === xx[1] && 0 === xx[2] && 0 === xx[3] && 0 === xx[4] && 1 === xx[5] && 0 === xx[6] && 0 === xx[7] && 0 === xx[8] && 0 === xx[9] && 1 === xx[10] && 0 === xx[11] && 0 === xx[12] && 0 === xx[13] && 0 === xx[14] && 1 === xx[15]
-         }
-         return this._isIdentity
-       }
-       isIdentityAs3x2() {
-         return this._isIdentity3x2Dirty && (this._isIdentity3x2Dirty = !1, 1 !== this._m[0] || 1 !== this._m[5] || 1 !== this._m[15] || 0 !== this._m[1] || 0 !== this._m[2] || 0 !== this._m[3] || 0 !== this._m[4] || 0 !== this._m[6] || 0 !== this._m[7] || 0 !== this._m[8] || 0 != … [truncated]
-       }
-       determinant() {
-         if (!0 === this._isIdentity) return 1;
-         const xx = this._m,
- ... (23 more removed lines; see GitHub link above)
+         this.name = Us, this.enabled = !0, this.required = !1, this._wasUsed = !1
+       }
+       dispose() {}
+       get wasUsed() {
+         return this._wasUsed
+       }
+       postExportTexture(PP, JP, RP) {
+         if (RP.YM() || hJ.e.Warn(`${PP}: "scene" is not defined for Babylon texture ${RP.name}!`), (0 !== RP.uAng || 0 !== RP.vAng) && (hJ.e.Warn(`${PP}: Texture ${RP.name} with rotation in the u or v axis is not supported in glTF.`), 0 !== RP.uRotationCenter || 0 !== RP.vRotatio … [truncated]
+         const AP = {};
+         let fP = !1;
+         if (0 === RP.uOffset && 0 === RP.vOffset || (AP.offset = [RP.uOffset, RP.vOffset], fP = !0), 1 === RP.uScale && 1 === RP.vScale || (AP.scale = [RP.uScale, RP.vScale], fP = !0), 0 !== RP.wAng) {
+           if (0 !== RP.uRotationCenter || 0 !== RP.vRotationCenter) {
+             if (RP.homogeneousRotationInUVTransform && RP.uScale !== RP.vScale) return void hJ.e.Warn(`${PP}: Texture ${RP.name} with homogenousRotationInUVTransform, non-uniform scaling, and non-zero rotation cannot be exported with ${Us}.`);
+             hJ.e.Warn(`${PP}: Texture ${RP.name} with non-origin rotation center will be exported using an adjusted offset with ${Us}.`), AP.offset = function(PP) {
+               const {
+                 uOffset: JP,
+ ... (13 more added lines; see GitHub link above)
```

#### 336. `bundles/bloxd.io/chunks/js/297.js` (Changed code · before: `L1966-L1975` → after: `L13641-L13652`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3R13641) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3) · [After (L13641-L13652)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/297.js#L13641-L13652) · [Before (L1966-L1975)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/297.js#L1966-L1975)

```diff
-       toString() {
-         return `{${this.m[0]}, ${this.m[1]}, ${this.m[2]}, ${this.m[3]}\n${this.m[4]}, ${this.m[5]}, ${this.m[6]}, ${this.m[7]}\n${this.m[8]}, ${this.m[9]}, ${this.m[10]}, ${this.m[11]}\n${this.m[12]}, ${this.m[13]}, ${this.m[14]}, ${this.m[15]}}`
-       }
-       toArray() {
-         let xx = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null,
-           px = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
-         if (!xx) return this._m;
-         const gx = this._m;
-         for (let Zx = 0; Zx < 16; Zx++) xx[px + Zx] = gx[Zx];
-         return this
+     }
+     let bs = !1;
+ 
+     function Vs() {
+       bs || (bs = !0, oA.RegisterExtension(Us, (() => new ts)))
+     }
+     Vs();
+     var Es = RP(44591);
+     const us = "KHR_texture_basisu";
+     class PS {
+       get wasUsed() {
+         return this._wasUsed
```

#### 337. `bundles/bloxd.io/chunks/js/297.js` (Changed code · before: `L1977-L1978` → after: `L13654-L13665`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3R13654) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3) · [After (L13654-L13665)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/297.js#L13654-L13665) · [Before (L1977-L1978)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/297.js#L1977-L1978)

```diff
-       dbx() {
-         return this._m
+       constructor(PP) {
+         this.name = us, this.enabled = !0, this.required = !0, this._wasUsed = !1, this._exporter = PP
+       }
+       dispose() {}
+       postExportTexture(PP, JP) {
+         const RP = this._exporter._textures[JP.index],
+           AP = RP.source;
+         if (void 0 === AP) return;
+         const fP = this._exporter._images[AP];
+         "image/ktx2" === (fP.mimeType || (0, Es.h)(fP.uri)) && (RP.source = void 0, RP.extensions || (RP.extensions = {}), RP.extensions[us] = {
+           source: AP
+         }, this._wasUsed = !0)
```

#### 338. `bundles/bloxd.io/chunks/js/297.js` (Changed code · before: `L1980-L1982` → after: `L13667-L13677`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3R13667) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3) · [After (L13667-L13677)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/297.js#L13667-L13677) · [Before (L1980-L1982)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/297.js#L1980-L1982)

```diff
-       ps(xx) {
-         let px = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
-         return lx.FromArrayToRef(xx, px, this)
+     }
+     let JS = !1;
+ 
+     function RS() {
+       JS || (JS = !0, oA.RegisterExtension(us, (PP => new PS(PP))))
+     }
+     RS();
+     const AS = "EXT_texture_webp";
+     class fS {
+       get wasUsed() {
+         return this._wasUsed
```

#### 339. `bundles/bloxd.io/chunks/js/297.js` (Changed code · before: `L1984-L1986` → after: `L13679-L13690`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3R13679) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3) · [After (L13679-L13690)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/297.js#L13679-L13690) · [Before (L1984-L1986)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/297.js#L1984-L1986)

```diff
-       Egx() {
-         for (var xx = arguments.length, px = new Array(xx), gx = 0; gx < xx; gx++) px[gx] = arguments[gx];
-         return lx.FromArrayToRef(px, 0, this)
+       constructor(PP) {
+         this.name = AS, this.enabled = !0, this.required = !0, this._wasUsed = !1, this._exporter = PP
+       }
+       dispose() {}
+       postExportTexture(PP, JP) {
+         const RP = this._exporter._textures[JP.index],
+           AP = RP.source;
+         if (void 0 === AP) return;
+         const fP = this._exporter._images[AP];
+         "image/webp" === (fP.mimeType || (0, Es.h)(fP.uri)) && (RP.source = void 0, RP.extensions || (RP.extensions = {}), RP.extensions[AS] = {
+           source: AP
+         }, this._wasUsed = !0)
```

#### 340. `bundles/bloxd.io/chunks/js/297.js` (Changed code · before: `L1988-L1991` → after: `L13692-L13702`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3R13692) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3) · [After (L13692-L13702)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/297.js#L13692-L13702) · [Before (L1988-L1991)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/297.js#L1988-L1991)

```diff
-       set() {
-         const xx = this._m;
-         for (let px = 0; px < 16; px++) xx[px] = px < 0 || arguments.length <= px ? void 0 : arguments[px];
-         return this.markAsUpdated(), this
+     }
+     let sS = !1;
+ 
+     function SS() {
+       sS || (sS = !0, oA.RegisterExtension(AS, (PP => new fS(PP))))
+     }
+     SS();
+     const GS = "EXT_texture_avif";
+     class lS {
+       get wasUsed() {
+         return this._wasUsed
```

#### 341. `bundles/bloxd.io/chunks/js/297.js` (Changed code · before: `L1993-L1996` → after: `L13704-L13715`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3R13704) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3) · [After (L13704-L13715)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/297.js#L13704-L13715) · [Before (L1993-L1996)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/297.js#L1993-L1996)

```diff
-       dgx(xx) {
-         const px = this._m;
-         for (let gx = 0; gx < 16; gx++) px[gx] = xx;
-         return this.markAsUpdated(), this
+       constructor(PP) {
+         this.name = GS, this.enabled = !0, this.required = !0, this._wasUsed = !1, this._exporter = PP
+       }
+       dispose() {}
+       postExportTexture(PP, JP) {
+         const RP = this._exporter._textures[JP.index],
+           AP = RP.source;
+         if (void 0 === AP) return;
+         const fP = this._exporter._images[AP];
+         "image/avif" === (fP.mimeType || (0, Es.h)(fP.uri)) && (RP.source = void 0, RP.extensions || (RP.extensions = {}), RP.extensions[GS] = {
+           source: AP
+         }, this._wasUsed = !0)
```

#### 342. `bundles/bloxd.io/chunks/js/297.js` (Changed code · before: `L1998-L1999` → after: `L13717-L13791`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3R13717) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3) · [After (L13717-L13791)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/297.js#L13717-L13791) · [Before (L1998-L1999)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/297.js#L1998-L1999)

```diff
-       invert() {
-         return this.invertToRef(this), this
+     }
+     let wS = !1;
+ 
+     function IS() {
+       wS || (wS = !0, oA.RegisterExtension(GS, (PP => new lS(PP))))
+     }
+     IS();
+     class gS {
+       static CreateSTL(PP) {
+         let JP = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1],
+           RP = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "stlmesh",
+           fP = arguments.length > 3 && void 0 !== arguments[3] && arguments[3],
+           sP = !(arguments.length > 4 && void 0 !== arguments[4]) || arguments[4],
+           SP = arguments.length > 5 && void 0 !== arguments[5] && arguments[5],
+           GP = arguments.length > 6 && void 0 !== arguments[6] && arguments[6],
+           lP = arguments.length > 7 && void 0 !== arguments[7] && arguments[7];
+ ... (59 more added lines; see GitHub link above)
```

#### 343. `bundles/bloxd.io/chunks/js/297.js` (Changed code · before: `L2001-L2002` → after: `L13793-L13813`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3R13793) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3) · [After (L13793-L13813)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/297.js#L13793-L13813) · [Before (L2001-L2002)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/297.js#L2001-L2002)

```diff
-       reset() {
-         return lx.FromValuesToRef(0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, this), this._updateIdentityStatus(!1), this
+     }
+ 
+     function jS(PP, JP) {
+       let RP = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 3,
+         AP = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
+       const fP = [];
+       for (let sP = 0; sP < PP.length / RP; sP++) {
+         const SP = PP[sP * RP] * (AP ? -1 : 1),
+           GP = PP[sP * RP + 1],
+           lP = PP[sP * RP + 2];
+         fP.push(`(${SP.toPrecision(JP.precision)}, ${GP.toPrecision(JP.precision)}, ${lP.toPrecision(JP.precision)})`)
+       }
+       return fP.join(", ")
+     }
+ 
+     function vS(PP, JP) {
+ ... (5 more added lines; see GitHub link above)
```

#### 344. `bundles/bloxd.io/chunks/js/297.js` (Changed code · before: `L2004-L2052` → after: `L13815-L13860`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3R13815) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3) · [After (L13815-L13860)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/297.js#L13815-L13860) · [Before (L2004-L2052)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/297.js#L2004-L2052)

```diff
-       add(xx) {
-         const px = new lx;
-         return this.addToRef(xx, px), px
-       }
-       addToRef(xx, px) {
-         const gx = this._m,
-           Zx = px._m,
-           Px = xx.m;
-         for (let Ux = 0; Ux < 16; Ux++) Zx[Ux] = gx[Ux] + Px[Ux];
-         return px.markAsUpdated(), px
-       }
-       addToSelf(xx) {
-         const px = this._m,
-           gx = xx.m;
-         return px[0] += gx[0], px[1] += gx[1], px[2] += gx[2], px[3] += gx[3], px[4] += gx[4], px[5] += gx[5], px[6] += gx[6], px[7] += gx[7], px[8] += gx[8], px[9] += gx[9], px[10] += gx[10], px[11] += gx[11], px[12] += gx[12], px[13] += gx[13], px[14] += gx[14], px[15] += gx[15 … [truncated]
-       }
- ... (33 more removed lines; see GitHub link above)
+       return RP.join(", ")
+     }
+ 
+     function yS(PP, JP, RP, AP) {
+       const fP = PP.getVerticesData(IP.f.PositionKind),
+         sP = PP.getVerticesData(IP.f.NormalKind);
+       if (fP && sP) return `\n\tdef Mesh "Geometry"\n\t{\n        uniform token orientation = "${RP}"\n\t\tint[] faceVertexCounts = [${function(PP){const JP=PP.SGP()?.length?PP.getTotalIndices():PP.getTotalVertices();return Array(JP/3).fill(3).join(", ")}(PP)}]\n\t\tint[] faceVer … [truncated]
+       n\ tcolor3f[] primvars: displayColor = [$ {
+         jS(AP, JP, AP.length / PP.getTotalVertices())
+       }](\n\ t\ tinterpolation = "vertex"\
+         n\ t\ t)`),RP}(PP,JP)}\n\t\tuniform token subdivisionScheme = "none"\n\t}\n`
+     }
+ 
+     function zS(PP, JP, RP, AP) {
+       return `\n        def "Geometry"\n        {\n        ${yS(PP,JP,RP,AP)}\n        }\n        `
+     }
+ ... (30 more added lines; see GitHub link above)
```

#### 345. `bundles/bloxd.io/chunks/js/297.js` (Changed code · before: `L2054-L2061` → after: `L13862-L13997`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3R13862) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3) · [After (L13862-L13997)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/297.js#L13862-L13997) · [Before (L2054-L2061)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/297.js#L2054-L2061)

```diff
-       subtractFromFloatsToRef() {
-         for (var xx = arguments.length, px = new Array(xx), gx = 0; gx < xx; gx++) px[gx] = arguments[gx];
-         const Zx = px.pop(),
-           Px = this._m,
-           Ux = Zx._m,
-           bx = px;
-         for (let Fx = 0; Fx < 16; Fx++) Ux[Fx] = Px[Fx] - bx[Fx];
-         return Zx.markAsUpdated(), Zx
+     }
+ 
+     function nS(PP) {
+       return `(${PP.x}, ${PP.y})`
+     }
+ 
+     function DS(PP) {
+       return `(${PP.r}, ${PP.g}, ${PP.b})`
+     }
+ 
+     function TS(PP) {
+       return "image/jpeg" === PP || "image/png" === PP
+     }
+ 
+     function hS(PP, JP, RP, fP, sP, SP) {
+       const GP = PP.getInternalTexture().uniqueId + "_" + PP.invertY,
+ ... (120 more added lines; see GitHub link above)
```

#### 346. `bundles/bloxd.io/chunks/js/297.js` (Changed code · before: `L2063-L2064` → after: `L13999-L14002`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3R13999) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3) · [After (L13999-L14002)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/297.js#L13999-L14002) · [Before (L2063-L2064)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/297.js#L2063-L2064)

```diff
-       invertToRef(xx) {
-         return !0 === this._isIdentity ? (lx.IdentityToRef(xx), xx) : ((0, fx.h)(this, xx.dbx()) ? xx.markAsUpdated() : xx.iJ(this), xx)
+       return JP.determinant() < 0 && fP.Tools.Warn(`Mesh ${PP.name} has a negative scale, which may look incorrect in destinations like QuickLook.`), {
+         matrix: JP,
+         windingOrder: AP === sP.c.ClockWiseSideOrientation ? "leftHanded" : "rightHanded",
+         convertToRightHanded: SP
```

#### 347. `bundles/bloxd.io/chunks/js/297.js` (Changed code · before: `L2066-L2067` → after: `L14004-L14076`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3R14004) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3) · [After (L14004-L14076)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/297.js#L14004-L14076) · [Before (L2066-L2067)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/297.js#L2066-L2067)

```diff
-       addAtIndex(xx, px) {
-         return this._m[xx] += px, this.markAsUpdated(), this
+     }
+     async function iS(PP, JP, RP) {
+       const sP = {
+         fflateUrl: "https://unpkg.com/fflate@0.8.2",
+         includeAnchoringProperties: !0,
+         anchoringType: "plane",
+         planeAnchoringAlignment: "horizontal",
+         modelFileName: "model.usda",
+         precision: 5,
+         exportCamera: !1,
+         cameraSensorWidth: 35,
+         ...JP
+       };
+       "undefined" === typeof fflate && await fP.Tools.LoadScriptAsync(sP.fflateUrl);
+       const SP = {};
+       SP[sP.modelFileName] = null;
+ ... (57 more added lines; see GitHub link above)
```

#### 348. `bundles/bloxd.io/chunks/js/297.js` (Changed code · before: `L2069-L2070` → after: `L14078-L14092`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3R14078) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3) · [After (L14078-L14092)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/297.js#L14078-L14092) · [Before (L2069-L2070)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/297.js#L2069-L2070)

```diff
-       multiplyAtIndex(xx, px) {
-         return this._m[xx] *= px, this.markAsUpdated(), this
+       let IP = 0;
+       for (const AP in SP) {
+         const PP = SP[AP];
+         if (!PP) continue;
+         IP += 34 + AP.length;
+         const JP = 63 & IP;
+         if (4 !== JP) {
+           const RP = new Uint8Array(64 - JP);
+           SP[AP] = [PP, {
+             extra: {
+               12345: RP
+             }
+           }]
+         }
+         IP = PP.length
```

#### 349. `bundles/bloxd.io/chunks/js/297.js` (Changed code · before: `L2072-L2073` → after: `L14094-L14143`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3R14094) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3) · [After (L14094-L14143)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/297.js#L14094-L14143) · [Before (L2072-L2073)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/297.js#L2072-L2073)

```diff
-       setTranslationFromFloats(xx, px, gx) {
-         return this._m[12] = xx, this._m[13] = px, this._m[14] = gx, this.markAsUpdated(), this
+       return fflate.zipSync(SP, {
+         level: 0
+       })
+     }
+     var WS = RP(45614);
+     class mS {
+       static Export(PP) {
+         let JP = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : [],
+           RP = arguments.length > 2 ? arguments[2] : void 0;
+         if (!PP || 0 === PP.bones.length) throw new Error("Invalid or empty skeleton provided");
+         let AP = JP;
+         JP && 0 !== JP.length || (AP = PP.animations.map((PP => PP.name)));
+         let fP = null;
+         for (const wP of AP) {
+           const JP = PP.getAnimationRange(wP);
+           JP && (fP = fP ? new WS.e("animation-range", Math.min(fP.from, JP.from), Math.max(fP.to, JP.to)) : JP)
+ ... (34 more added lines; see GitHub link above)
```

#### 350. `bundles/bloxd.io/chunks/js/297.js` (Changed code · before: `L2075-L2076` → after: `L14145-L14162`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3R14145) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3) · [After (L14145-L14162)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/297.js#L14145-L14162) · [Before (L2075-L2076)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/297.js#L2075-L2076)

```diff
-       addTranslationFromFloats(xx, px, gx) {
-         return this._m[12] += xx, this._m[13] += px, this._m[14] += gx, this.markAsUpdated(), this
+       static _ExportHierarchy(PP, JP) {
+         let RP = "";
+         const AP = "    ".repeat(JP);
+         for (const fP of PP) {
+           const PP = fP.bone;
+           if (this._IsEndSite(fP)) {
+             RP += `${AP}End Site\n`, RP += `${AP}{\n`;
+             const JP = this._GetBoneOffset(PP);
+             RP += `${AP}    OFFSET ${JP.x.toFixed(6)} ${JP.y.toFixed(6)} ${JP.z.toFixed(6)}\n`, RP += `${AP}}\n`
+           } else {
+             RP += `${0===JP?"ROOT":`${AP}JOINT`} ${PP.name}\n`, RP += `${AP}{\n`;
+             const sP = this._GetBoneOffset(PP);
+             RP += `${AP}    OFFSET ${sP.x.toFixed(6)} ${sP.y.toFixed(6)} ${sP.z.toFixed(6)}\n`;
+             const SP = [];
+             fP.hasPositionChannels && SP.push("Xposition", "Yposition", "Zposition"), fP.hasRotationChannels && SP.push("Zrotation", "Xrotation", "Yrotation"), SP.length > 0 && (RP += `${AP}    CHANNELS ${SP.length} ${SP.join(" ")}\n`), fP.children.length > 0 && (RP += this._Expo … [truncated]
+           }
+ ... (2 more added lines; see GitHub link above)
```

#### 351. `bundles/bloxd.io/chunks/js/297.js` (Changed code · before: `L2078-L2079` → after: `L14164-L14165`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3R14164) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3) · [After (L14164-L14165)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/297.js#L14164-L14165) · [Before (L2078-L2079)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/297.js#L2078-L2079)

```diff
-       setTranslation(xx) {
-         return this.setTranslationFromFloats(xx._x, xx._y, xx._z)
+       static _IsEndSite(PP) {
+         return 0 === PP.children.length
```

#### 352. `bundles/bloxd.io/chunks/js/297.js` (Changed code · before: `L2081-L2082` → after: `L14167-L14173`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3R14167) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3) · [After (L14167-L14173)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/297.js#L14167-L14173) · [Before (L2081-L2082)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/297.js#L2081-L2082)

```diff
-       getTranslation() {
-         return new ax(this._m[12], this._m[13], this._m[14])
+       static _GetBoneOffset(PP) {
+         try {
+           if (!PP.getParent()) return PP.getRestMatrix().getTranslation();
+           return PP.getLocalMatrix().getTranslation()
+         } catch (JP) {
+           return AP.Cy.Zero()
+         }
```

#### 353. `bundles/bloxd.io/chunks/js/297.js` (Changed code · before: `L2084-L2085` → after: `L14175-L14181`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3R14175) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3) · [After (L14175-L14181)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/297.js#L14175-L14181) · [Before (L2084-L2085)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/297.js#L2084-L2085)

```diff
-       getTranslationToRef(xx) {
-         return xx.x = this._m[12], xx.y = this._m[13], xx.z = this._m[14], xx
+       static _ExportMotionData(PP, JP, RP, AP) {
+         let fP = "";
+         for (let sP = 0; sP < JP; sP++) {
+           const JP = [];
+           this._CollectFrameValues(PP, sP + RP, JP, AP), fP += JP.map((PP => PP.toFixed(6))).join(" ") + "\n"
+         }
+         return fP
```

#### 354. `bundles/bloxd.io/chunks/js/297.js` (Changed code · before: `L2087-L2089` → after: `L14183-L14196`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3R14183) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3) · [After (L14183-L14196)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/297.js#L14183-L14196) · [Before (L2087-L2089)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/297.js#L2087-L2089)

```diff
-       removeRotationAndScaling() {
-         const xx = this.m;
-         return lx.FromValuesToRef(1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0, xx[12], xx[13], xx[14], xx[15], this), this._updateIdentityStatus(0 === xx[12] && 0 === xx[13] && 0 === xx[14] && 1 === xx[15]), this
+       static _CollectFrameValues(PP, JP, RP, AP) {
+         for (const fP of PP)
+           if (!this._IsEndSite(fP)) {
+             if (fP.hasPositionChannels) {
+               const PP = this._GetPositionAtFrameIndex(fP.positionKeys, JP);
+               RP.push(PP.x, PP.y, PP.z)
+             }
+             if (fP.hasRotationChannels) {
+               const PP = this._GetRotationAtFrameIndex(fP.rotationKeys, JP),
+                 AP = this._QuaternionToEuler(PP);
+               RP.push(AP.z, AP.x, AP.y)
+             }
+             fP.children.length > 0 && this._CollectFrameValues(fP.children, JP, RP, AP)
+           }
```

#### 355. `bundles/bloxd.io/chunks/js/297.js` (Changed code · before: `L2091-L2094` → after: `L14198-L14200`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3R14198) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3) · [After (L14198-L14200)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/297.js#L14198-L14200) · [Before (L2091-L2094)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/297.js#L2091-L2094)

```diff
-       iJ(xx) {
-         xx.copyToArray(this._m);
-         const px = xx;
-         return this.updateFlag = px.updateFlag, this._updateIdentityStatus(px._isIdentity, px._isIdentityDirty, px._isIdentity3x2, px._isIdentity3x2Dirty), this
+       static _GetPositionAtFrameIndex(PP, JP) {
+         if (0 === PP.length) return AP.Cy.Zero();
+         return PP[Math.max(0, Math.min(JP, PP.length - 1))].value.clone()
```

#### 356. `bundles/bloxd.io/chunks/js/297.js` (Changed code · before: `L2096-L2098` → after: `L14202-L14204`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3R14202) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3) · [After (L14202-L14204)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/297.js#L14202-L14204) · [Before (L2096-L2098)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/297.js#L2096-L2098)

```diff
-       copyToArray(xx) {
-         let px = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
-         return (0, fx.e)(this, xx, px), this
+       static _GetRotationAtFrameIndex(PP, JP) {
+         if (0 === PP.length) return AP.Quaternion.Identity();
+         return PP[Math.max(0, Math.min(JP, PP.length - 1))].value.clone()
```

#### 357. `bundles/bloxd.io/chunks/js/297.js` (Changed code · before: `L2100-L2102` → after: `L14206-L14212`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3R14206) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3) · [After (L14206-L14212)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/297.js#L14206-L14212) · [Before (L2100-L2102)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/297.js#L2100-L2102)

```diff
-       multiply(xx) {
-         const px = new lx;
-         return this.multiplyToRef(xx, px), px
+       static _QuaternionToEuler(PP) {
+         const JP = new AP.Matrix;
+         PP.toRotationMatrix(JP);
+         const RP = JP.m;
+         let sP, SP, GP;
+         const lP = Math.sqrt(RP[0] * RP[0] + RP[1] * RP[1]);
+         return lP > XR.e ? (sP = Math.atan2(RP[6], RP[10]), SP = Math.atan2(-RP[2], lP), GP = Math.atan2(RP[1], RP[0])) : (sP = Math.atan2(-RP[9], RP[5]), SP = Math.atan2(-RP[2], lP), GP = 0), new AP.Cy(fP.Tools.ToDegrees(sP), fP.Tools.ToDegrees(SP), fP.Tools.ToDegrees(GP))
```

#### 358. `bundles/bloxd.io/chunks/js/297.js` (Changed code · before: `L2104-L2108` → after: `L14214-L14228`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3R14214) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3) · [After (L14214-L14228)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/297.js#L14214-L14228) · [Before (L2104-L2108)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/297.js#L2104-L2108)

```diff
-       multiplyInPlace(xx) {
-         const px = this._m,
-           gx = xx.m;
-         for (let Zx = 0; Zx < 16; Zx++) px[Zx] *= gx[Zx];
-         return this.markAsUpdated(), this
+     }
+ 
+     function OS(PP) {
+       return "string" === typeof PP?.name
+     }
+     const rS = Symbol("__xml:meta$__"),
+       XS = Symbol("__xml:name$__");
+ 
+     function oS(PP, JP) {
+       Object.prototype.hasOwnProperty.call(PP.metadata, rS) || (PP.metadata[rS] = []), PP.metadata[rS].push(JP)
+     }
+ 
+     function NS(PP) {
+       return (JP, RP) => {
+         JP[XS] = PP
```

#### 359. `bundles/bloxd.io/chunks/js/297.js` (Changed code · before: `L2110-L2113` → after: `L14230-L14294`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3R14230) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3) · [After (L14230-L14294)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/297.js#L14230-L14294) · [Before (L2110-L2113)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/297.js#L2110-L2113)

```diff
-       multiplyByFloats() {
-         const xx = this._m;
-         for (let px = 0; px < 16; px++) xx[px] *= px < 0 || arguments.length <= px ? void 0 : arguments[px];
-         return this.markAsUpdated(), this
+     }
+ 
+     function cS() {
+       return (PP, JP) => oS(JP, {
+         kind: "none",
+         prop: String(JP.name),
+         ignore: !0
+       })
+     }
+ 
+     function FS(PP) {
+       return (JP, RP) => oS(RP, {
+         kind: "attr",
+         prop: String(RP.name),
+         ...PP
+       })
+ ... (49 more added lines; see GitHub link above)
```

#### 360. `bundles/bloxd.io/chunks/js/297.js` (Changed code · before: `L2115-L2188` → after: `L14296-L14322`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3R14296) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3) · [After (L14296-L14322)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/297.js#L14296-L14322) · [Before (L2115-L2188)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/297.js#L2115-L2188)

```diff
-       multiplyByFloatsToRef() {
-         for (var xx = arguments.length, px = new Array(xx), gx = 0; gx < xx; gx++) px[gx] = arguments[gx];
-         const Zx = px.pop(),
-           Px = this._m,
-           Ux = Zx._m,
-           bx = px;
-         for (let Fx = 0; Fx < 16; Fx++) Ux[Fx] = Px[Fx] * bx[Fx];
-         return Zx.markAsUpdated(), Zx
-       }
-       multiplyToRef(xx, px) {
-         return this._isIdentity ? (px.iJ(xx), px) : xx._isIdentity ? (px.iJ(this), px) : (this.multiplyToArray(xx, px._m, 0), px.markAsUpdated(), px)
-       }
-       multiplyToArray(xx, px, gx) {
-         return (0, fx.n)(this, xx, px, gx), this
-       }
-       divide(xx) {
- ... (58 more removed lines; see GitHub link above)
+     }
+ 
+     function BS(PP, JP) {
+       return JP ? `${JP}:${PP}` : PP
+     }
+     const QS = Object.freeze({
+         eps: 1e-6,
+         maxDecimalsCap: 15,
+         trimTrailingZeros: !0,
+         allowScientific: !1,
+         snapNearZero: !0
+       }),
+       CS = Object.freeze({
+         number: QS
+       });
+ 
+ ... (11 more added lines; see GitHub link above)
```

#### 361. `bundles/bloxd.io/chunks/js/297.js` (Changed code · before: `L2190-L2196` → after: `L14324-L14328`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3R14324) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3) · [After (L14324-L14328)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/297.js#L14324-L14328) · [Before (L2190-L2196)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/297.js#L2190-L2196)

```diff
-       equalsWithEpsilon(xx) {
-         let px = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
-         const gx = this._m,
-           Zx = xx.m;
-         for (let Px = 0; Px < 16; Px++)
-           if (!(0, Fx.WithinEpsilon)(gx[Px], Zx[Px], px)) return !1;
-         return !0
+     }
+ 
+     function US(PP) {
+       return {
+         number: MS(PP?.number)
```

#### 362. `bundles/bloxd.io/chunks/js/297.js` (Changed code · before: `L2198-L2202` → after: `L14330-L14347`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3R14330) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3) · [After (L14330-L14347)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/297.js#L14330-L14347) · [Before (L2198-L2202)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/297.js#L2198-L2202)

```diff
-       rzx() {
-         const xx = this._m;
-         for (let px = 0; px < 16; px++)
-           if (xx[px] != (px < 0 || arguments.length <= px ? void 0 : arguments[px])) return !1;
-         return !0
+     }
+     class tS {
+       constructor(PP) {
+         if (this.o = PP, this._o = PP.number, !Number.isFinite(this._o.eps) || this._o.eps <= 0) throw new Error("opts.eps must be a finite, positive number")
+       }
+       toString(PP) {
+         if (!Number.isFinite(PP)) throw new Error(`Cannot format non-finite number: ${PP}`);
+         const JP = this._o,
+           RP = this._clampInt(JP.maxDecimalsCap ?? 15, 0, 20),
+           AP = JP.trimTrailingZeros ?? !0,
+           fP = JP.snapNearZero ?? !0,
+           sP = JP.zeroThreshold ?? JP.eps,
+           SP = 1 / JP.eps;
+         let GP, lP = Math.round(PP * SP) / SP;
+         if (Object.is(lP, -0) && (lP = 0), fP && Math.abs(lP) <= sP && (lP = 0), GP = void 0 !== JP.fixedDecimals ? this._clampInt(JP.fixedDecimals, 0, RP) : this._clampInt(Math.ceil(-Math.log10(JP.eps)), 0, RP), JP.allowScientific, 0 === GP) return String(Math.trunc(lP));
+         let wP = lP.toFixed(GP);
+ ... (2 more added lines; see GitHub link above)
```

#### 363. `bundles/bloxd.io/chunks/js/297.js` (Changed code · before: `L2204-L2205` → after: `L14349-L14350`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3R14349) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3) · [After (L14349-L14350)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/297.js#L14349-L14350) · [Before (L2204-L2205)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/297.js#L2204-L2205)

```diff
-       floor() {
-         return this.floorToRef(new lx)
+       _clampInt(PP, JP, RP) {
+         return Number.isFinite(PP) ? (PP = Math.trunc(PP), Math.max(JP, Math.min(RP, PP))) : JP
```

#### 364. `bundles/bloxd.io/chunks/js/297.js` (Changed code · before: `L2207-L2211` → after: `L14352-L14371`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3R14352) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3) · [After (L14352-L14371)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/297.js#L14352-L14371) · [Before (L2207-L2211)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/297.js#L2207-L2211)

```diff
-       floorToRef(xx) {
-         const px = this._m,
-           gx = xx._m;
-         for (let Zx = 0; Zx < 16; Zx++) gx[Zx] = Math.floor(px[Zx]);
-         return xx.markAsUpdated(), xx
+     }
+ 
+     function bS(PP) {
+       return PP instanceof Date
+     }
+ 
+     function VS(PP) {
+       return "string" === typeof PP
+     }
+ 
+     function ES(PP) {
+       return "string" === typeof PP || "number" === typeof PP || "boolean" === typeof PP || "bigint" === typeof PP || bS(PP)
+     }
+ 
+     function uS(PP) {
+       return "number" === typeof PP || "boolean" === typeof PP || "bigint" === typeof PP || bS(PP)
+ ... (4 more added lines; see GitHub link above)
```

#### 365. `bundles/bloxd.io/chunks/js/297.js` (Changed code · before: `L2213-L2214` → after: `L14373-L14376`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3R14373) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3) · [After (L14373-L14376)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/297.js#L14373-L14376) · [Before (L2213-L2214)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/297.js#L2213-L2214)

```diff
-       fract() {
-         return this.fractToRef(new lx)
+       withNamespace() {
+         for (var PP = arguments.length, JP = new Array(PP), RP = 0; RP < PP; RP++) JP[RP] = arguments[RP];
+         for (const AP of JP) this._assignNamespace(AP);
+         return this
```

#### 366. `bundles/bloxd.io/chunks/js/297.js` (Changed code · before: `L2216-L2220` → after: `L14378-L14403`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3R14378) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3) · [After (L14378-L14403)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/297.js#L14378-L14403) · [Before (L2216-L2220)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/297.js#L2216-L2220)

```diff
-       fractToRef(xx) {
-         const px = this._m,
-           gx = xx._m;
-         for (let Zx = 0; Zx < 16; Zx++) gx[Zx] = px[Zx] - Math.floor(px[Zx]);
-         return xx.markAsUpdated(), xx
+       serialize(PP, JP) {
+         if (!(JP = JP ?? eS(PP))) throw new Error("can not find name for given object");
+         const RP = KS(JP);
+         RP.ns && this._assignNamespace(RP.ns, "xmlns"), this._gatherNamespaces(PP, new WeakSet);
+         const AP = this._builder.ele(null, RP.name);
+         for (const [fP, sP] of Array.from(this._ns.entries())) AP.att("xmlns", sP, fP);
+         this._writeObjectContent(AP, PP, (new WeakSet).add(PP)), this._builder.end()
+       }
+       _writeObject(PP, JP, RP) {
+         if (RP.has(JP)) return;
+         if (RP.add(JP), Array.isArray(JP)) {
+           for (const AP of JP) uS(AP) || (VS(AP) ? this._builder.text(AP) : this._writeObject(PP, AP, RP));
+           return
+         }
+         const AP = eS(JP);
+         if (!AP) return;
+ ... (10 more added lines; see GitHub link above)
```

#### 367. `bundles/bloxd.io/chunks/js/297.js` (Changed code · before: `L2222-L2224` → after: `L14405-L14441`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3R14405) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3) · [After (L14405-L14441)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/297.js#L14405-L14441) · [Before (L2222-L2224)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/297.js#L2222-L2224)

```diff
-       clone() {
-         const xx = new lx;
-         return xx.iJ(this), xx
+       _writeObjectContent(PP, JP, RP) {
+         const AP = qS(JP) ?? [],
+           fP = new Map;
+         for (const SP of AP) {
+           const PP = fP.get(SP.prop) ?? [];
+           PP.push(SP), fP.set(SP.prop, PP)
+         }
+         const sP = Object.keys(JP).sort(((PP, JP) => {
+           const RP = (fP.get(PP) ?? []).some((PP => "attr" === PP.kind));
+           return RP === (fP.get(JP) ?? []).some((PP => "attr" === PP.kind)) ? 0 : RP ? -1 : 1
+         }));
+         for (const SP of sP) {
+           const AP = JP[SP];
+           if (null === AP || void 0 === AP) continue;
+           const sP = fP.get(SP);
+           if (sP) {
+ ... (21 more added lines; see GitHub link above)
```

#### 368. `bundles/bloxd.io/chunks/js/297.js` (Changed code · before: `L2226-L2227` → after: `L14443-L14478`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3R14443) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3) · [After (L14443-L14478)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/297.js#L14443-L14478) · [Before (L2226-L2227)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/297.js#L2226-L2227)

```diff
-       getClassName() {
-         return "Matrix"
+       _gatherNamespaces(PP, JP) {
+         if (JP.has(PP)) return;
+         if (JP.add(PP), Array.isArray(PP)) {
+           for (const RP of PP) ES(RP) || this._gatherNamespaces(RP, JP);
+           return
+         }
+         const RP = eS(PP);
+         RP && this._assignNamespace(RP);
+         const AP = qS(PP) ?? [],
+           fP = new Map;
+         for (const SP of AP) {
+           const PP = fP.get(SP.prop) ?? [];
+           PP.push(SP), fP.set(SP.prop, PP)
+         }
+         const sP = [];
+         for (const SP of Object.keys(PP)) {
+ ... (20 more added lines; see GitHub link above)
```

#### 369. `bundles/bloxd.io/chunks/js/297.js` (Changed code · before: `L2229-L2231` → after: `L14480-L14489`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3R14480) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3) · [After (L14480-L14489)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/297.js#L14480-L14489) · [Before (L2229-L2231)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/297.js#L2229-L2231)

```diff
-       getHashCode() {
-         let xx = kx(this._m[0]);
-         for (let px = 1; px < 16; px++) xx = 397 * xx ^ kx(this._m[px]);
+       _buildNsPrefix(PP) {
+         let JP, RP = !1;
+         do {
+           JP = "ns" + this._prefixCount++;
+           for (const PP of Array.from(this._ns.values()))
+             if (PP === JP) {
+               RP = !0;
+               break
+             }
+         } while (RP);
```

#### 370. `bundles/bloxd.io/chunks/js/297.js` (Changed code · before: `L2234-L2247` → after: `L14492-L14519`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3R14492) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3) · [After (L14492-L14519)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/297.js#L14492-L14519) · [Before (L2234-L2247)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/297.js#L2234-L2247)

```diff
-       decomposeToTransformNode(xx) {
-         return xx.rotationQuaternion = xx.rotationQuaternion || new Nx, this.decompose(xx.os, xx.rotationQuaternion, xx.position)
-       }
-       decompose(xx, px, gx, Zx) {
-         let Px = !(arguments.length > 4 && void 0 !== arguments[4]) || arguments[4];
-         if (this._isIdentity) return gx && gx.dgx(0), xx && xx.dgx(1), px && px.Egx(0, 0, 0, 1), !0;
-         const Ux = this._m;
-         if (gx && gx.Egx(Ux[12], Ux[13], Ux[14]), (xx = xx || Ix.rN[0]).x = Math.sqrt(Ux[0] * Ux[0] + Ux[1] * Ux[1] + Ux[2] * Ux[2]), xx.y = Math.sqrt(Ux[4] * Ux[4] + Ux[5] * Ux[5] + Ux[6] * Ux[6]), xx.z = Math.sqrt(Ux[8] * Ux[8] + Ux[9] * Ux[9] + Ux[10] * Ux[10]), Zx) {
-           const px = (Px ? Zx.absoluteScaling.x : Zx.os.x) < 0 ? -1 : 1,
-             gx = (Px ? Zx.absoluteScaling.y : Zx.os.y) < 0 ? -1 : 1,
-             Ux = (Px ? Zx.absoluteScaling.z : Zx.os.z) < 0 ? -1 : 1;
-           xx.x *= px, xx.y *= gx, xx.z *= Ux
-         } else this.determinant() <= 0 && (xx.y *= -1);
-         if (0 === xx._x || 0 === xx._y || 0 === xx._z) return px && px.Egx(0, 0, 0, 1), !1;
+     }
+     class JG {}
+     var RG;
+     JG.OpenTag = "<", JG.CloseTag = ">", JG.Slash = "/", JG.Question = "?", JG.Quote = '"', JG.Equal = "=", JG.Space = " ", JG.Semicolon = ":", JG.Dec = "<?xml", JG.Xml = "xml", JG.Xmlns = "xmlns", JG.Xsi = "xsi", JG.VersionKeyword = "version", JG.EncodingKeyword = "encoding", JG … [truncated]
+       function(PP) {
+         PP[PP.Declaration = 0] = "Declaration", PP[PP.Tag = 1] = "Tag", PP[PP.Attribute = 2] = "Attribute", PP[PP.Text = 3] = "Text"
+       }(RG || (RG = {}));
+     class AG {
+       constructor(PP) {
+         this._ctxStack = [], this._d = 0, this._w = PP
+       }
+       dec(PP, JP, RP) {
+         return this._w.write(JG.Dec), this._writeAttStr(JG.VersionKeyword, PP), JP && this._writeAttStr(JG.EncodingKeyword, JP), void 0 !== RP && this._writeAttStr(JG.StandaloneKeyword, RP ? "yes" : "no"), this._w.write(JG.Question, JG.CloseTag), this
+       }
+       att(PP, JP, RP) {
+         const AP = this._peekContext();
+ ... (12 more added lines; see GitHub link above)
```

#### 371. `bundles/bloxd.io/chunks/js/297.js` (Changed code · before: `L2249-L2252` → after: `L14521`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3R14521) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3) · [After (L14521)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/297.js#L14521) · [Before (L2249-L2252)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/297.js#L2249-L2252)

```diff
-           const gx = 1 / xx._x,
-             Zx = 1 / xx._y,
-             Px = 1 / xx._z;
-           lx.FromValuesToRef(Ux[0] * gx, Ux[1] * gx, Ux[2] * gx, 0, Ux[4] * Zx, Ux[5] * Zx, Ux[6] * Zx, 0, Ux[8] * Px, Ux[9] * Px, Ux[10] * Px, 0, 0, 0, 0, 1, Ix.Matrix[0]), Nx.FromRotationMatrixToRef(Ix.Matrix[0], px)
+           fP = `${this._ensurePrefixDeclared(AP,PP)}:${JP}`
```

#### 372. `bundles/bloxd.io/chunks/js/297.js` (Changed code · before: `L2254` → after: `L14523`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3R14523) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3) · [After (L14523)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/297.js#L14523) · [Before (L2254)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/297.js#L2254)

```diff
-         return !0
+         return AP.lastToken = RG.Attribute, this._writeAttStr(fP, RP), this
```

#### 373. `bundles/bloxd.io/chunks/js/297.js` (Changed code · before: `L2256-L2264` → after: `L14525-L14590`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3R14525) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3) · [After (L14525-L14590)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/297.js#L14525-L14590) · [Before (L2256-L2264)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/297.js#L2256-L2264)

```diff
-       getRow(xx) {
-         if (xx < 0 || xx > 3) return null;
-         const px = 4 * xx;
-         return new wx(this._m[px + 0], this._m[px + 1], this._m[px + 2], this._m[px + 3])
-       }
-       getRowToRef(xx, px) {
-         if (xx >= 0 && xx <= 3) {
-           const gx = 4 * xx;
-           px.x = this._m[gx + 0], px.y = this._m[gx + 1], px.z = this._m[gx + 2], px.w = this._m[gx + 3]
+       ele(PP, JP) {
+         const RP = this._peekContext();
+         RP && this._closeOpenTagIfNeeded(RP);
+         let AP = JP;
+         if (PP) {
+           AP = `${this._lookupPrefix(PP)??PP}:${JP}`
+         }
+         return this._pushContext(AP, ++this._d), this._w.write(JG.OpenTag, AP), this
+       }
+       text(PP) {
+         const JP = this._peekContext();
+         if (!JP) throw new Error("text() without open element");
+         return this._closeOpenTagIfNeeded(JP), JP.lastToken = RG.Text, this._w.write(this._escText(PP)), this
+       }
+       end() {
+         const PP = this._popContext();
+ ... (50 more added lines; see GitHub link above)
```

#### 374. `bundles/bloxd.io/chunks/js/297.js` (Changed code · before: `L2291-L2293` → after: `L14593-L14598`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3R14593) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3) · [After (L14593-L14598)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/297.js#L14593-L14598) · [Before (L2291-L2293)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/297.js#L2291-L2293)

```diff
-       scaleAndAddToRef(xx, px) {
-         for (let gx = 0; gx < 16; gx++) px._m[gx] += this._m[gx] * xx;
-         return px.markAsUpdated(), px
+       _ensurePrefixDeclared(PP, JP) {
+         const RP = this._lookupPrefix(JP);
+         if (RP) return RP;
+         if (PP.closed) throw new Error(`can not declare namespace after start tag closed for <${PP.name}>`);
+         const AP = this._allocPrefix(PP);
+         return this._writeAttStr(`${JG.Xmlns}:${AP}`, JP), this._registerNamespace(PP, AP, JP), AP
```

#### 375. `bundles/bloxd.io/chunks/js/297.js` (Changed code · before: `L2295-L2298` → after: `L14600-L14601`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3R14600) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3) · [After (L14600-L14601)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/297.js#L14600-L14601) · [Before (L2295-L2298)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/297.js#L2295-L2298)

```diff
-       scaleInPlace(xx) {
-         const px = this._m;
-         for (let gx = 0; gx < 16; gx++) px[gx] *= xx;
-         return this.markAsUpdated(), this
+       _closeOpenTagIfNeeded(PP) {
+         PP.closed || (this._w.write(JG.CloseTag), PP.closed = !0)
```

#### 376. `bundles/bloxd.io/chunks/js/297.js` (Changed code · before: `L2300-L2304` → after: `L14603-L14606`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3R14603) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3) · [After (L14603-L14606)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/297.js#L14603-L14606) · [Before (L2300-L2304)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/297.js#L2300-L2304)

```diff
-       toNormalMatrix(xx) {
-         const px = Ix.Matrix[0];
-         this.invertToRef(px), px.transposeToRef(xx);
-         const gx = xx._m;
-         return lx.FromValuesToRef(gx[0], gx[1], gx[2], 0, gx[4], gx[5], gx[6], 0, gx[8], gx[9], gx[10], 0, 0, 0, 0, 1, xx), xx
+     }
+     AG.Context = class {
+       constructor(PP, JP) {
+         this.name = "", this.closed = !1, this.lastToken = null, this.ns2prefix = new Map, this.prefix2ns = new Map, this.defaultNs = null, this.name = PP, this.depth = JP
```
