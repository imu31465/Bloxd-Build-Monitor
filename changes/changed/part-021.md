# Changed — Bundle Modifications Report (Part 021 / 082)

- **Updated at**: `2026-12-08T00:22 JST`
- **Part**: `21 / 82` (**294** changed item(s) on this page)
- **Navigation**: [Index (`changes/changed.md`)](../changed.md) · [← Part 020](part-020.md) · [Part 022 →](part-022.md)

## `bloxd.io` · `bundles/bloxd.io/chunks/js/323.js` (g2svyd.62c6887b → c6caxy.bad429cd · continued)

- **File**: `bundles/bloxd.io/chunks/js/323.js` (105 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-dc0c13ed72ed7128d86f6785943c7ad7c18d908dc765370cd764dcf9951e23c3)

#### 105. `bundles/bloxd.io/chunks/js/323.js` (Changed code · before: `L2648` → after: `L570-L613`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-dc0c13ed72ed7128d86f6785943c7ad7c18d908dc765370cd764dcf9951e23c3R570) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-dc0c13ed72ed7128d86f6785943c7ad7c18d908dc765370cd764dcf9951e23c3) · [After (L570-L613)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/323.js#L570-L613) · [Before (L2648)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/323.js#L2648)

```diff
-     }(ks = ps.prototype).projectToRef ?? (ks.projectToRef = (0, hs.i)("SubMesh", "projectToRef"))
+     }
+     Yb = ib, ib.AssetBaseUrl = "", ib.UseCustomRequestHeaders = !1, ib.CustomRequestHeaders = Ab.e.CustomRequestHeaders, ib.GetDOMTextContent = Hb.d, ib._DefaultCdnUrl = "https://cdn.babylonjs.com", ib._CdnVersion = "9.28.0", ib._DefaultAssetsUrl = "https://assets.babylonjs.com/c … [truncated]
+       const Lb = document.createElement("a");
+       return Lb.href = bb, Lb.href
+     } : "function" === typeof URL && "object" === typeof location ? bb => new URL(bb, location.origin).href : () => {
+       throw new Error("Unable to get absolute URL. Override BABYLON.Tools.GetAbsoluteUrl to a custom implementation for the current context.")
+     }, ib.NoneLogLevel = Sb.d.NoneLogLevel, ib.MessageLogLevel = Sb.d.MessageLogLevel, ib.WarningLogLevel = Sb.d.WarningLogLevel, ib.ErrorLogLevel = Sb.d.ErrorLogLevel, ib.AllLogLevel = Sb.d.AllLogLevel, ib.IsWindowObjectExist = Hb.g, ib.PerformanceNoneLogLevel = 0, ib.Performanc … [truncated]
+     class lb {
+       constructor(bb, Lb, Qb) {
+         let Yb = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0;
+         this.iterations = bb, this.index = Yb - 1, this._done = !1, this._fn = Lb, this._successCallback = Qb
+       }
+       executeNext() {
+         this._done || (this.index + 1 < this.iterations ? (++this.index, this._fn(this)) : this.breakLoop())
+       }
+       breakLoop() {
+ ... (28 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/324.js` (g2svyd.62c6887b → c6caxy.bad429cd)

- **File**: `bundles/bloxd.io/chunks/js/324.js` (69 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-1339c2ba5696d55bfc330bb693f43fe327bb9cb7a71b7e0479a9b35f967966f2)

#### 1. `bundles/bloxd.io/chunks/js/324.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-1339c2ba5696d55bfc330bb693f43fe327bb9cb7a71b7e0479a9b35f967966f2R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-1339c2ba5696d55bfc330bb693f43fe327bb9cb7a71b7e0479a9b35f967966f2) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/324.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/324.js#L4)

```diff
-   56497: (ss, Cs, ts) => {
+   44625: (bb, Lb, Qb) => {
```

#### 2. `bundles/bloxd.io/chunks/js/324.js` (Changed code · before: `L6` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-1339c2ba5696d55bfc330bb693f43fe327bb9cb7a71b7e0479a9b35f967966f2R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-1339c2ba5696d55bfc330bb693f43fe327bb9cb7a71b7e0479a9b35f967966f2) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/324.js#L6) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/324.js#L6)

```diff
-       c: () => ks
+       d: () => Yb
```

#### 3. `bundles/bloxd.io/chunks/js/324.js` (Changed code · before: `L8-L9` → after: `L8`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-1339c2ba5696d55bfc330bb693f43fe327bb9cb7a71b7e0479a9b35f967966f2R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-1339c2ba5696d55bfc330bb693f43fe327bb9cb7a71b7e0479a9b35f967966f2) · [After (L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/324.js#L8) · [Before (L8-L9)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/324.js#L8-L9)

```diff
-     class ks {}
-     ks.AUTOSAMPLERSUFFIX = "Sampler", ks.DISABLEUA = "#define DISABLE_UNIFORMITY_ANALYSIS", ks.ALPHA_DISABLE = 0, ks.ALPHA_ADD = 1, ks.ALPHA_COMBINE = 2, ks.ALPHA_SUBTRACT = 3, ks.ALPHA_MULTIPLY = 4, ks.ALPHA_MAXIMIZED = 5, ks.ALPHA_ONEONE = 6, ks.ALPHA_PREMULTIPLIED = 7, ks.ALPH … [truncated]
+     let Yb = !1
```

#### 4. `bundles/bloxd.io/chunks/js/324.js` (Changed code · before: `L11` → after: `L10`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-1339c2ba5696d55bfc330bb693f43fe327bb9cb7a71b7e0479a9b35f967966f2R10) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-1339c2ba5696d55bfc330bb693f43fe327bb9cb7a71b7e0479a9b35f967966f2) · [After (L10)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/324.js#L10) · [Before (L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/324.js#L11)

```diff
-   56474: (ss, Cs, ts) => {
+   44180: (bb, Lb, Qb) => {
```

#### 5. `bundles/bloxd.io/chunks/js/324.js` (Changed code · before: `L15-L19` → after: `L14-L96`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-1339c2ba5696d55bfc330bb693f43fe327bb9cb7a71b7e0479a9b35f967966f2R14) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-1339c2ba5696d55bfc330bb693f43fe327bb9cb7a71b7e0479a9b35f967966f2) · [After (L14-L96)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/324.js#L14-L96) · [Before (L15-L19)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/324.js#L15-L19)

```diff
-     var ks = ts(43585),
-       os = ts(43588),
-       Es = ts(40170),
-       Ps = ts(43814),
-       Os = ts(43789);
+     var Yb = Qb(44185),
+       Vb = Qb(44189),
+       Hb = Qb(40655),
+       Sb = Qb(40628),
+       rb = Qb(40647),
+       fb = Qb(41507),
+       mb = Qb(44197);
+     class Ab {
+       get wrapU() {
+         return this._wrapU
+       }
+       set wrapU(bb) {
+         this._wrapU = bb
+       }
+       get wrapV() {
+         return this._wrapV
+ ... (67 more added lines; see GitHub link above)
```

#### 6. `bundles/bloxd.io/chunks/js/324.js` (Changed code · before: `L22` → after: `L99-L129`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-1339c2ba5696d55bfc330bb693f43fe327bb9cb7a71b7e0479a9b35f967966f2R99) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-1339c2ba5696d55bfc330bb693f43fe327bb9cb7a71b7e0479a9b35f967966f2) · [After (L99-L129)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/324.js#L99-L129) · [Before (L22)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/324.js#L22)

```diff
-       let Cs, ts, zs, hs, ps = Ps.c,
+       let Lb, Qb, mb, Fb, Xb, Gb, Tb, kb, ib, ab, lb, Nb, sb, xb, zb, Pb, gb, Jb, eb, Kb, pb, Mb, ob, jb, Ib, Eb = Ab,
+         Ob = [],
+         Bb = [],
+         hb = [],
+         tb = [],
+         Cb = [],
+         qb = [],
+         ub = [],
+         cb = [],
+         yb = [],
+         Wb = [],
+         Db = [],
+         Ub = [],
+         Zb = [],
+         nb = [],
+         vb = [],
+ ... (15 more added lines; see GitHub link above)
```

#### 7. `bundles/bloxd.io/chunks/js/324.js` (Changed code · before: `L25-L26` → after: `L132-L148`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-1339c2ba5696d55bfc330bb693f43fe327bb9cb7a71b7e0479a9b35f967966f2R132) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-1339c2ba5696d55bfc330bb693f43fe327bb9cb7a71b7e0479a9b35f967966f2) · [After (L132-L148)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/324.js#L132-L148) · [Before (L25-L26)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/324.js#L25-L26)

```diff
-         constructor() {
-           super(...arguments), this._position = (0, ks.k)(this, xs), this._needProjectionMatrixCompute = !0, this._viewMatrix = Es.b.Identity(), this._projectionMatrix = Es.b.Identity()
+         set hasAlpha(bb) {
+           this._hasAlpha = bb
+         }
+         get hasAlpha() {
+           return this._hasAlpha
+         }
+         set getAlphaFromRGB(bb) {
+           this._getAlphaFromRGB !== bb && (this._getAlphaFromRGB = bb, this._scene && this._scene.markAllMaterialsAsDirty(1, (bb => bb.hasTexture(this))))
+         }
+         get getAlphaFromRGB() {
+           return this._getAlphaFromRGB
+         }
+         set coordinatesIndex(bb) {
+           this._coordinatesIndex !== bb && (this._coordinatesIndex = bb, this._scene && this._scene.markAllMaterialsAsDirty(1, (bb => bb.hasTexture(this))))
+         }
+         get coordinatesIndex() {
+ ... (1 more added lines; see GitHub link above)
```

#### 8. `bundles/bloxd.io/chunks/js/324.js` (Changed code · before: `L28-L29` → after: `L150-L151`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-1339c2ba5696d55bfc330bb693f43fe327bb9cb7a71b7e0479a9b35f967966f2R150) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-1339c2ba5696d55bfc330bb693f43fe327bb9cb7a71b7e0479a9b35f967966f2) · [After (L150-L151)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/324.js#L150-L151) · [Before (L28-L29)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/324.js#L28-L29)

```diff
-         _setPosition(ss) {
-           this._position = ss
+         set coordinatesMode(bb) {
+           this._coordinatesMode !== bb && (this._coordinatesMode = bb, this._scene && this._scene.markAllMaterialsAsDirty(1, (bb => bb.hasTexture(this))))
```

#### 9. `bundles/bloxd.io/chunks/js/324.js` (Changed code · before: `L31-L32` → after: `L153-L154`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-1339c2ba5696d55bfc330bb693f43fe327bb9cb7a71b7e0479a9b35f967966f2R153) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-1339c2ba5696d55bfc330bb693f43fe327bb9cb7a71b7e0479a9b35f967966f2) · [After (L153-L154)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/324.js#L153-L154) · [Before (L31-L32)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/324.js#L31-L32)

```diff
-         get position() {
-           return this._position
+         get coordinatesMode() {
+           return this._coordinatesMode
```

#### 10. `bundles/bloxd.io/chunks/js/324.js` (Changed code · before: `L34-L35` → after: `L156-L157`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-1339c2ba5696d55bfc330bb693f43fe327bb9cb7a71b7e0479a9b35f967966f2R156) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-1339c2ba5696d55bfc330bb693f43fe327bb9cb7a71b7e0479a9b35f967966f2) · [After (L156-L157)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/324.js#L156-L157) · [Before (L34-L35)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/324.js#L34-L35)

```diff
-         set position(ss) {
-           this._setPosition(ss)
+         get wrapU() {
+           return this._wrapU
```

#### 11. `bundles/bloxd.io/chunks/js/324.js` (Changed code · before: `L37-L38` → after: `L159-L160`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-1339c2ba5696d55bfc330bb693f43fe327bb9cb7a71b7e0479a9b35f967966f2R159) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-1339c2ba5696d55bfc330bb693f43fe327bb9cb7a71b7e0479a9b35f967966f2) · [After (L159-L160)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/324.js#L159-L160) · [Before (L37-L38)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/324.js#L37-L38)

```diff
-         _setDirection(ss) {
-           this._direction = ss
+         set wrapU(bb) {
+           this._wrapU = bb
```

#### 12. `bundles/bloxd.io/chunks/js/324.js` (Changed code · before: `L40-L41` → after: `L162-L163`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-1339c2ba5696d55bfc330bb693f43fe327bb9cb7a71b7e0479a9b35f967966f2R162) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-1339c2ba5696d55bfc330bb693f43fe327bb9cb7a71b7e0479a9b35f967966f2) · [After (L162-L163)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/324.js#L162-L163) · [Before (L40-L41)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/324.js#L40-L41)

```diff
-         get direction() {
-           return this._direction
+         get wrapV() {
+           return this._wrapV
```

#### 13. `bundles/bloxd.io/chunks/js/324.js` (Changed code · before: `L43-L44` → after: `L165-L166`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-1339c2ba5696d55bfc330bb693f43fe327bb9cb7a71b7e0479a9b35f967966f2R165) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-1339c2ba5696d55bfc330bb693f43fe327bb9cb7a71b7e0479a9b35f967966f2) · [After (L165-L166)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/324.js#L165-L166) · [Before (L43-L44)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/324.js#L43-L44)

```diff
-         set direction(ss) {
-           this._setDirection(ss)
+         set wrapV(bb) {
+           this._wrapV = bb
```

#### 14. `bundles/bloxd.io/chunks/js/324.js` (Changed code · before: `L46-L47` → after: `L168-L169`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-1339c2ba5696d55bfc330bb693f43fe327bb9cb7a71b7e0479a9b35f967966f2R168) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-1339c2ba5696d55bfc330bb693f43fe327bb9cb7a71b7e0479a9b35f967966f2) · [After (L168-L169)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/324.js#L168-L169) · [Before (L46-L47)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/324.js#L46-L47)

```diff
-         get shadowMinZ() {
-           return this._shadowMinZ
+         get isCube() {
+           return this._texture ? this._texture.isCube : this._isCube
```

#### 15. `bundles/bloxd.io/chunks/js/324.js` (Changed code · before: `L49-L50` → after: `L171-L172`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-1339c2ba5696d55bfc330bb693f43fe327bb9cb7a71b7e0479a9b35f967966f2R171) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-1339c2ba5696d55bfc330bb693f43fe327bb9cb7a71b7e0479a9b35f967966f2) · [After (L171-L172)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/324.js#L171-L172) · [Before (L49-L50)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/324.js#L49-L50)

```diff
-         set shadowMinZ(ss) {
-           this._shadowMinZ = ss, this.forceProjectionMatrixCompute()
+         set isCube(bb) {
+           this._texture ? this._texture.isCube = bb : this._isCube = bb
```

#### 16. `bundles/bloxd.io/chunks/js/324.js` (Changed code · before: `L52-L53` → after: `L174-L175`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-1339c2ba5696d55bfc330bb693f43fe327bb9cb7a71b7e0479a9b35f967966f2R174) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-1339c2ba5696d55bfc330bb693f43fe327bb9cb7a71b7e0479a9b35f967966f2) · [After (L174-L175)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/324.js#L174-L175) · [Before (L52-L53)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/324.js#L52-L53)

```diff
-         get shadowMaxZ() {
-           return this._shadowMaxZ
+         get is3D() {
+           return !!this._texture && this._texture.is3D
```

#### 17. `bundles/bloxd.io/chunks/js/324.js` (Changed code · before: `L55-L56` → after: `L177-L178`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-1339c2ba5696d55bfc330bb693f43fe327bb9cb7a71b7e0479a9b35f967966f2R177) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-1339c2ba5696d55bfc330bb693f43fe327bb9cb7a71b7e0479a9b35f967966f2) · [After (L177-L178)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/324.js#L177-L178) · [Before (L55-L56)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/324.js#L55-L56)

```diff
-         set shadowMaxZ(ss) {
-           this._shadowMaxZ = ss, this.forceProjectionMatrixCompute()
+         set is3D(bb) {
+           this._texture && (this._texture.is3D = bb)
```

#### 18. `bundles/bloxd.io/chunks/js/324.js` (Changed code · before: `L58-L59` → after: `L180-L181`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-1339c2ba5696d55bfc330bb693f43fe327bb9cb7a71b7e0479a9b35f967966f2R180) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-1339c2ba5696d55bfc330bb693f43fe327bb9cb7a71b7e0479a9b35f967966f2) · [After (L180-L181)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/324.js#L180-L181) · [Before (L58-L59)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/324.js#L58-L59)

```diff
-         computeTransformedInformation() {
-           return !(!this.parent || !this.parent.getWorldMatrix) && (this.transformedPosition || (this.transformedPosition = Es.r.Zero()), Es.r.TransformCoordinatesToRef(this.position, this.parent.getWorldMatrix(), this.transformedPosition), this.direction && (this.transformedDire … [truncated]
+         get is2DArray() {
+           return !!this._texture && this._texture.is2DArray
```

#### 19. `bundles/bloxd.io/chunks/js/324.js` (Changed code · before: `L61-L62` → after: `L183-L184`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-1339c2ba5696d55bfc330bb693f43fe327bb9cb7a71b7e0479a9b35f967966f2R183) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-1339c2ba5696d55bfc330bb693f43fe327bb9cb7a71b7e0479a9b35f967966f2) · [After (L183-L184)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/324.js#L183-L184) · [Before (L61-L62)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/324.js#L61-L62)

```diff
-         getDepthScale() {
-           return 50
+         set is2DArray(bb) {
+           this._texture && (this._texture.is2DArray = bb)
```

#### 20. `bundles/bloxd.io/chunks/js/324.js` (Changed code · before: `L64-L65` → after: `L186-L187`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-1339c2ba5696d55bfc330bb693f43fe327bb9cb7a71b7e0479a9b35f967966f2R186) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-1339c2ba5696d55bfc330bb693f43fe327bb9cb7a71b7e0479a9b35f967966f2) · [After (L186-L187)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/324.js#L186-L187) · [Before (L64-L65)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/324.js#L64-L65)

```diff
-         getShadowDirection(ss) {
-           return this.transformedDirection ? this.transformedDirection : this.direction
+         get gammaSpace() {
+           return this._texture ? (null === this._texture._gammaSpace && (this._texture._gammaSpace = this._gammaSpace), this._texture._gammaSpace && !this._texture._useSRGBBuffer) : this._gammaSpace
```

#### 21. `bundles/bloxd.io/chunks/js/324.js` (Changed code · before: `L67-L68` → after: `L189-L197`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-1339c2ba5696d55bfc330bb693f43fe327bb9cb7a71b7e0479a9b35f967966f2R189) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-1339c2ba5696d55bfc330bb693f43fe327bb9cb7a71b7e0479a9b35f967966f2) · [After (L189-L197)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/324.js#L189-L197) · [Before (L67-L68)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/324.js#L67-L68)

```diff
-         getAbsolutePosition() {
-           return this.transformedPosition ? this.transformedPosition : this.position
+         set gammaSpace(bb) {
+           if (this._texture) {
+             if (this._texture._gammaSpace === bb) return;
+             this._texture._gammaSpace = bb
+           } else {
+             if (this._gammaSpace === bb) return;
+             this._gammaSpace = bb
+           }
+           this.N_()?.markAllMaterialsAsDirty(1, (bb => bb.hasTexture(this)))
```

#### 22. `bundles/bloxd.io/chunks/js/324.js` (Changed code · before: `L70-L71` → after: `L199-L200`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-1339c2ba5696d55bfc330bb693f43fe327bb9cb7a71b7e0479a9b35f967966f2R199) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-1339c2ba5696d55bfc330bb693f43fe327bb9cb7a71b7e0479a9b35f967966f2) · [After (L199-L200)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/324.js#L199-L200) · [Before (L70-L71)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/324.js#L70-L71)

```diff
-         setDirectionToTarget(ss) {
-           return this.direction = Es.r.Normalize(ss.subtract(this.position)), this.direction
+         get isRGBD() {
+           return null != this._texture && this._texture._isRGBD
```

#### 23. `bundles/bloxd.io/chunks/js/324.js` (Changed code · before: `L73-L77` → after: `L202-L203`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-1339c2ba5696d55bfc330bb693f43fe327bb9cb7a71b7e0479a9b35f967966f2R202) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-1339c2ba5696d55bfc330bb693f43fe327bb9cb7a71b7e0479a9b35f967966f2) · [After (L202-L203)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/324.js#L202-L203) · [Before (L73-L77)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/324.js#L73-L77)

```diff
-         getRotation() {
-           this.direction.normalize();
-           const ss = Es.r.Cross(this.direction, Os.b.Y),
-             Cs = Es.r.Cross(ss, this.direction);
-           return Es.r.RotationFromAxis(ss, Cs, this.direction)
+         set isRGBD(bb) {
+           bb !== this.isRGBD && (this._texture && (this._texture._isRGBD = bb), this.N_()?.markAllMaterialsAsDirty(1, (bb => bb.hasTexture(this))))
```

#### 24. `bundles/bloxd.io/chunks/js/324.js` (Changed code · before: `L79` → after: `L205`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-1339c2ba5696d55bfc330bb693f43fe327bb9cb7a71b7e0479a9b35f967966f2R205) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-1339c2ba5696d55bfc330bb693f43fe327bb9cb7a71b7e0479a9b35f967966f2) · [After (L205)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/324.js#L205) · [Before (L79)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/324.js#L79)

```diff
-         needCube() {
+         get noMipmap() {
```

#### 25. `bundles/bloxd.io/chunks/js/324.js` (Changed code · before: `L82-L83` → after: `L208-L230`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-1339c2ba5696d55bfc330bb693f43fe327bb9cb7a71b7e0479a9b35f967966f2R208) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-1339c2ba5696d55bfc330bb693f43fe327bb9cb7a71b7e0479a9b35f967966f2) · [After (L208-L230)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/324.js#L208-L230) · [Before (L82-L83)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/324.js#L82-L83)

```diff
-         needProjectionMatrixCompute() {
-           return this._needProjectionMatrixCompute
+         get lodGenerationOffset() {
+           return this._texture ? this._texture._lodGenerationOffset : 0
+         }
+         set lodGenerationOffset(bb) {
+           this._texture && (this._texture._lodGenerationOffset = bb)
+         }
+         get lodGenerationScale() {
+           return this._texture ? this._texture._lodGenerationScale : 0
+         }
+         set lodGenerationScale(bb) {
+           this._texture && (this._texture._lodGenerationScale = bb)
+         }
+         get linearSpecularLOD() {
+           return !!this._texture && this._texture._linearSpecularLOD
+         }
+         set linearSpecularLOD(bb) {
+ ... (7 more added lines; see GitHub link above)
```

#### 26. `bundles/bloxd.io/chunks/js/324.js` (Changed code · before: `L85-L86` → after: `L232-L233`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-1339c2ba5696d55bfc330bb693f43fe327bb9cb7a71b7e0479a9b35f967966f2R232) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-1339c2ba5696d55bfc330bb693f43fe327bb9cb7a71b7e0479a9b35f967966f2) · [After (L232-L233)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/324.js#L232-L233) · [Before (L85-L86)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/324.js#L85-L86)

```diff
-         forceProjectionMatrixCompute() {
-           this._needProjectionMatrixCompute = !0
+         get uid() {
+           return this._uid || (this._uid = (0, fb.b)()), this._uid
```

#### 27. `bundles/bloxd.io/chunks/js/324.js` (Changed code · before: `L88-L89` → after: `L235-L236`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-1339c2ba5696d55bfc330bb693f43fe327bb9cb7a71b7e0479a9b35f967966f2R235) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-1339c2ba5696d55bfc330bb693f43fe327bb9cb7a71b7e0479a9b35f967966f2) · [After (L235-L236)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/324.js#L235-L236) · [Before (L88-L89)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/324.js#L88-L89)

```diff
-         _initCache() {
-           super._initCache(), this._cache.position = Es.r.Zero()
+         toString() {
+           return this.name
```

#### 28. `bundles/bloxd.io/chunks/js/324.js` (Changed code · before: `L91-L92` → after: `L238-L277`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-1339c2ba5696d55bfc330bb693f43fe327bb9cb7a71b7e0479a9b35f967966f2R238) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-1339c2ba5696d55bfc330bb693f43fe327bb9cb7a71b7e0479a9b35f967966f2) · [After (L238-L277)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/324.js#L238-L277) · [Before (L91-L92)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/324.js#L91-L92)

```diff
-         _isSynchronized() {
-           return !!this._cache.position.equals(this.position)
+         getClassName() {
+           return "BaseTexture"
+         }
+         set onDispose(bb) {
+           this._onDisposeObserver && this.x_.remove(this._onDisposeObserver), this._onDisposeObserver = this.x_.add(bb)
+         }
+         get isBlocking() {
+           return !0
+         }
+         get loadingError() {
+           return this._loadingError
+         }
+         get errorObject() {
+           return this._errorObject
+         }
+         constructor(Lb) {
+ ... (24 more added lines; see GitHub link above)
```

#### 29. `bundles/bloxd.io/chunks/js/324.js` (Changed code · before: `L94-L95` → after: `L279-L288`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-1339c2ba5696d55bfc330bb693f43fe327bb9cb7a71b7e0479a9b35f967966f2R279) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-1339c2ba5696d55bfc330bb693f43fe327bb9cb7a71b7e0479a9b35f967966f2) · [After (L279-L288)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/324.js#L279-L288) · [Before (L94-L95)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/324.js#L94-L95)

```diff
-         computeWorldMatrix(ss) {
-           return !ss && this.isSynchronized() ? (this._currentRenderId = this.JY().getRenderId(), this._worldMatrix) : (this._updateCache(), this._cache.position.UW(this.position), this._worldMatrix || (this._worldMatrix = Es.b.Identity()), Es.b.TranslationToRef(this.position.x,  … [truncated]
+         _getFromCache(bb, Lb, Qb, Yb, Vb, Hb) {
+           const Sb = this._getEngine();
+           if (!Sb) return null;
+           const rb = Sb._getUseSRGBBuffer(!!Vb, Lb),
+             fb = Sb.getLoadedTexturesCache();
+           for (let mb = 0; mb < fb.length; mb++) {
+             const Sb = fb[mb];
+             if ((void 0 === Vb || rb === Sb._useSRGBBuffer) && (void 0 === Yb || Yb === Sb.invertY) && Sb.url === bb && Sb.generateMipMaps === !Lb && (!Qb || Qb === Sb.samplingMode) && (void 0 === Hb || Hb === Sb.isCube)) return Sb.incrementReferences(), Sb
+           }
+           return null
```

#### 30. `bundles/bloxd.io/chunks/js/324.js` (Changed code · before: `L97-L98` → after: `L290-L292`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-1339c2ba5696d55bfc330bb693f43fe327bb9cb7a71b7e0479a9b35f967966f2R290) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-1339c2ba5696d55bfc330bb693f43fe327bb9cb7a71b7e0479a9b35f967966f2) · [After (L290-L292)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/324.js#L290-L292) · [Before (L97-L98)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/324.js#L97-L98)

```diff
-         getDepthMinZ(ss) {
-           return void 0 !== this.shadowMinZ ? this.shadowMinZ : ss?.minZ || 0
+         _rebuild() {}
+         clone() {
+           return null
```

#### 31. `bundles/bloxd.io/chunks/js/324.js` (Changed code · before: `L100-L101` → after: `L294-L295`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-1339c2ba5696d55bfc330bb693f43fe327bb9cb7a71b7e0479a9b35f967966f2R294) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-1339c2ba5696d55bfc330bb693f43fe327bb9cb7a71b7e0479a9b35f967966f2) · [After (L294-L295)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/324.js#L294-L295) · [Before (L100-L101)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/324.js#L100-L101)

```diff
-         getDepthMaxZ(ss) {
-           return void 0 !== this.shadowMaxZ ? this.shadowMaxZ : ss?.maxZ || 1e4
+         get textureType() {
+           return this._texture && void 0 !== this._texture.type ? this._texture.type : 0
```

#### 32. `bundles/bloxd.io/chunks/js/324.js` (Changed code · before: `L103-L104` → after: `L297-L298`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-1339c2ba5696d55bfc330bb693f43fe327bb9cb7a71b7e0479a9b35f967966f2R297) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-1339c2ba5696d55bfc330bb693f43fe327bb9cb7a71b7e0479a9b35f967966f2) · [After (L297-L298)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/324.js#L297-L298) · [Before (L103-L104)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/324.js#L103-L104)

```diff
-         setShadowProjectionMatrix(ss, Cs, ts) {
-           return this.customProjectionMatrixBuilder ? this.customProjectionMatrixBuilder(Cs, ts, ss) : this._setDefaultShadowProjectionMatrix(ss, Cs, ts), this
+         get textureFormat() {
+           return this._texture && void 0 !== this._texture.format ? this._texture.format : 5
```

#### 33. `bundles/bloxd.io/chunks/js/324.js` (Changed code · before: `L106-L107` → after: `L300-L302`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-1339c2ba5696d55bfc330bb693f43fe327bb9cb7a71b7e0479a9b35f967966f2R300) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-1339c2ba5696d55bfc330bb693f43fe327bb9cb7a71b7e0479a9b35f967966f2) · [After (L300-L302)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/324.js#L300-L302) · [Before (L106-L107)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/324.js#L106-L107)

```diff
-         _syncParentEnabledState() {
-           super._syncParentEnabledState(), this.parent && this.parent.getWorldMatrix || (this.transformedPosition = null, this.transformedDirection = null)
+         _markAllSubMeshesAsTexturesDirty() {
+           const bb = this.N_();
+           bb && bb.markAllMaterialsAsDirty(1)
```

#### 34. `bundles/bloxd.io/chunks/js/324.js` (Changed code · before: `L109-L114` → after: `L304-L325`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-1339c2ba5696d55bfc330bb693f43fe327bb9cb7a71b7e0479a9b35f967966f2R304) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-1339c2ba5696d55bfc330bb693f43fe327bb9cb7a71b7e0479a9b35f967966f2) · [After (L304-L325)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/324.js#L304-L325) · [Before (L109-L114)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/324.js#L109-L114)

```diff
-         getViewMatrix(ss) {
-           const Cs = Es.j.pH[0];
-           let ts = this.position;
-           this.computeTransformedInformation() && (ts = this.transformedPosition), Es.r.NormalizeToRef(this.getShadowDirection(ss), Cs), 1 === Math.abs(Es.r.Dot(Cs, Es.r.Up())) && (Cs.z = 1e-13);
-           const ks = Es.j.pH[1];
-           return ts.addToRef(Cs, ks), Es.b.LookAtLHToRef(ts, ks, Es.r.Up(), this._viewMatrix), this._viewMatrix
+         readPixels() {
+           let bb = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
+             Lb = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
+             Qb = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null,
+             Yb = !(arguments.length > 3 && void 0 !== arguments[3]) || arguments[3],
+             Vb = arguments.length > 4 && void 0 !== arguments[4] && arguments[4],
+             Hb = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : 0,
+             Sb = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : 0,
+             rb = arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : Number.MAX_VALUE,
+             fb = arguments.length > 8 && void 0 !== arguments[8] ? arguments[8] : Number.MAX_VALUE;
+           if (!this._texture) return null;
+           const mb = this._getEngine();
+           if (!mb) return null;
+           const Ab = this.getSize();
+           let Fb = Ab.width,
+             wb = Ab.height;
+ ... (6 more added lines; see GitHub link above)
```

#### 35. `bundles/bloxd.io/chunks/js/324.js` (Changed code · before: `L116-L117` → after: `L327-L387`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-1339c2ba5696d55bfc330bb693f43fe327bb9cb7a71b7e0479a9b35f967966f2R327) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-1339c2ba5696d55bfc330bb693f43fe327bb9cb7a71b7e0479a9b35f967966f2) · [After (L327-L387)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/324.js#L327-L387) · [Before (L116-L117)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/324.js#L116-L117)

```diff
-         getProjectionMatrix(ss, Cs) {
-           return this.setShadowProjectionMatrix(this._projectionMatrix, ss ?? this._viewMatrix, Cs ?? []), this._projectionMatrix
+         _readPixelsSync() {
+           let bb = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
+             Lb = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
+             Qb = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null,
+             Yb = !(arguments.length > 3 && void 0 !== arguments[3]) || arguments[3],
+             Vb = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
+           if (!this._texture) return null;
+           const Hb = this.getSize();
+           let Sb = Hb.width,
+             rb = Hb.height;
+           const fb = this._getEngine();
+           if (!fb) return null;
+           0 != Lb && (Sb /= Math.pow(2, Lb), rb /= Math.pow(2, Lb), Sb = Math.round(Sb), rb = Math.round(rb));
+           try {
+             return this._texture.isCube ? fb._readTexturePixelsSync(this._texture, Sb, rb, bb, Lb, Qb, Yb, Vb) : fb._readTexturePixelsSync(this._texture, Sb, rb, -1, Lb, Qb, Yb, Vb)
+           } catch (mb) {
+ ... (45 more added lines; see GitHub link above)
```

#### 36. `bundles/bloxd.io/chunks/js/324.js` (Changed code · before: `L121` → after: `L391-L441`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-1339c2ba5696d55bfc330bb693f43fe327bb9cb7a71b7e0479a9b35f967966f2R391) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-1339c2ba5696d55bfc330bb693f43fe327bb9cb7a71b7e0479a9b35f967966f2) · [After (L391-L441)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/324.js#L391-L441) · [Before (L121)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/324.js#L121)

```diff
-         Cs = [(0, os.A)()], ts = [(0, os.A)()], zs = [(0, os.C)()], hs = [(0, os.C)()], (0, ks.h)(ss, null, Cs, {
+         Lb = [(0, Vb.E)()], Qb = [(0, Vb.E)()], mb = [(0, Vb.E)()], Fb = [(0, Vb.E)()], Xb = [(0, Vb.E)("hasAlpha")], Gb = [(0, Vb.E)("getAlphaFromRGB")], Tb = [(0, Vb.E)()], kb = [(0, Vb.E)("coordinatesIndex")], ib = [(0, Vb.E)()], ab = [(0, Vb.E)("coordinatesMode")], lb = [(0,  … [truncated]
+           kind: "getter",
+           name: "wrapU",
+           static: !1,
+           private: !1,
+           access: {
+             has: bb => "wrapU" in bb,
+             get: bb => bb.wrapU
+           },
+           metadata: Hb
+         }, null, Ob), (0, Yb.i)(bb, null, Nb, {
+           kind: "getter",
+           name: "wrapV",
+           static: !1,
+           private: !1,
+           access: {
+ ... (35 more added lines; see GitHub link above)
```

#### 37. `bundles/bloxd.io/chunks/js/324.js` (Changed code · before: `L123` → after: `L443`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-1339c2ba5696d55bfc330bb693f43fe327bb9cb7a71b7e0479a9b35f967966f2R443) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-1339c2ba5696d55bfc330bb693f43fe327bb9cb7a71b7e0479a9b35f967966f2) · [After (L443)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/324.js#L443) · [Before (L123)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/324.js#L123)

```diff
-           name: "position",
+           name: "gammaSpace",
```

#### 38. `bundles/bloxd.io/chunks/js/324.js` (Changed code · before: `L127-L128` → after: `L447-L448`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-1339c2ba5696d55bfc330bb693f43fe327bb9cb7a71b7e0479a9b35f967966f2R447) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-1339c2ba5696d55bfc330bb693f43fe327bb9cb7a71b7e0479a9b35f967966f2) · [After (L447-L448)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/324.js#L447-L448) · [Before (L127-L128)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/324.js#L127-L128)

```diff
-             has: ss => "position" in ss,
-             get: ss => ss.position
+             has: bb => "gammaSpace" in bb,
+             get: bb => bb.gammaSpace
```

#### 39. `bundles/bloxd.io/chunks/js/324.js` (Changed code · before: `L131` → after: `L451`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-1339c2ba5696d55bfc330bb693f43fe327bb9cb7a71b7e0479a9b35f967966f2R451) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-1339c2ba5696d55bfc330bb693f43fe327bb9cb7a71b7e0479a9b35f967966f2) · [After (L451)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/324.js#L451) · [Before (L131)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/324.js#L131)

```diff
-         }, null, xs), (0, ks.h)(ss, null, ts, {
+         }, null, Ob), (0, Yb.i)(bb, null, pb, {
```

#### 40. `bundles/bloxd.io/chunks/js/324.js` (Changed code · before: `L133` → after: `L453`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-1339c2ba5696d55bfc330bb693f43fe327bb9cb7a71b7e0479a9b35f967966f2R453) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-1339c2ba5696d55bfc330bb693f43fe327bb9cb7a71b7e0479a9b35f967966f2) · [After (L453)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/324.js#L453) · [Before (L133)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/324.js#L133)

```diff
-           name: "direction",
+           name: "lodGenerationOffset",
```

#### 41. `bundles/bloxd.io/chunks/js/324.js` (Changed code · before: `L137-L138` → after: `L457-L458`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-1339c2ba5696d55bfc330bb693f43fe327bb9cb7a71b7e0479a9b35f967966f2R457) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-1339c2ba5696d55bfc330bb693f43fe327bb9cb7a71b7e0479a9b35f967966f2) · [After (L457-L458)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/324.js#L457-L458) · [Before (L137-L138)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/324.js#L137-L138)

```diff
-             has: ss => "direction" in ss,
-             get: ss => ss.direction
+             has: bb => "lodGenerationOffset" in bb,
+             get: bb => bb.lodGenerationOffset
```

#### 42. `bundles/bloxd.io/chunks/js/324.js` (Changed code · before: `L141` → after: `L461`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-1339c2ba5696d55bfc330bb693f43fe327bb9cb7a71b7e0479a9b35f967966f2R461) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-1339c2ba5696d55bfc330bb693f43fe327bb9cb7a71b7e0479a9b35f967966f2) · [After (L461)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/324.js#L461) · [Before (L141)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/324.js#L141)

```diff
-         }, null, xs), (0, ks.h)(ss, null, zs, {
+         }, null, Ob), (0, Yb.i)(bb, null, Mb, {
```

#### 43. `bundles/bloxd.io/chunks/js/324.js` (Changed code · before: `L143` → after: `L463`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-1339c2ba5696d55bfc330bb693f43fe327bb9cb7a71b7e0479a9b35f967966f2R463) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-1339c2ba5696d55bfc330bb693f43fe327bb9cb7a71b7e0479a9b35f967966f2) · [After (L463)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/324.js#L463) · [Before (L143)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/324.js#L143)

```diff
-           name: "shadowMinZ",
+           name: "lodGenerationScale",
```

#### 44. `bundles/bloxd.io/chunks/js/324.js` (Changed code · before: `L147-L148` → after: `L467-L468`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-1339c2ba5696d55bfc330bb693f43fe327bb9cb7a71b7e0479a9b35f967966f2R467) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-1339c2ba5696d55bfc330bb693f43fe327bb9cb7a71b7e0479a9b35f967966f2) · [After (L467-L468)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/324.js#L467-L468) · [Before (L147-L148)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/324.js#L147-L148)

```diff
-             has: ss => "shadowMinZ" in ss,
-             get: ss => ss.shadowMinZ
+             has: bb => "lodGenerationScale" in bb,
+             get: bb => bb.lodGenerationScale
```

#### 45. `bundles/bloxd.io/chunks/js/324.js` (Changed code · before: `L151` → after: `L471`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-1339c2ba5696d55bfc330bb693f43fe327bb9cb7a71b7e0479a9b35f967966f2R471) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-1339c2ba5696d55bfc330bb693f43fe327bb9cb7a71b7e0479a9b35f967966f2) · [After (L471)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/324.js#L471) · [Before (L151)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/324.js#L151)

```diff
-         }, null, xs), (0, ks.h)(ss, null, hs, {
+         }, null, Ob), (0, Yb.i)(bb, null, ob, {
```

#### 46. `bundles/bloxd.io/chunks/js/324.js` (Changed code · before: `L153` → after: `L473`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-1339c2ba5696d55bfc330bb693f43fe327bb9cb7a71b7e0479a9b35f967966f2R473) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-1339c2ba5696d55bfc330bb693f43fe327bb9cb7a71b7e0479a9b35f967966f2) · [After (L473)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/324.js#L473) · [Before (L153)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/324.js#L153)

```diff
-           name: "shadowMaxZ",
+           name: "linearSpecularLOD",
```

#### 47. `bundles/bloxd.io/chunks/js/324.js` (Changed code · before: `L157-L158` → after: `L477-L478`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-1339c2ba5696d55bfc330bb693f43fe327bb9cb7a71b7e0479a9b35f967966f2R477) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-1339c2ba5696d55bfc330bb693f43fe327bb9cb7a71b7e0479a9b35f967966f2) · [After (L477-L478)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/324.js#L477-L478) · [Before (L157-L158)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/324.js#L157-L158)

```diff
-             has: ss => "shadowMaxZ" in ss,
-             get: ss => ss.shadowMaxZ
+             has: bb => "linearSpecularLOD" in bb,
+             get: bb => bb.linearSpecularLOD
```

#### 48. `bundles/bloxd.io/chunks/js/324.js` (Changed code · before: `L161` → after: `L481-L686`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-1339c2ba5696d55bfc330bb693f43fe327bb9cb7a71b7e0479a9b35f967966f2R481) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-1339c2ba5696d55bfc330bb693f43fe327bb9cb7a71b7e0479a9b35f967966f2) · [After (L481-L686)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/324.js#L481-L686) · [Before (L161)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/324.js#L161)

```diff
-         }, null, xs), Es && Object.defineProperty(ss, Symbol.metadata, {
+         }, null, Ob), (0, Yb.i)(bb, null, jb, {
+           kind: "getter",
+           name: "irradianceTexture",
+           static: !1,
+           private: !1,
+           access: {
+             has: bb => "irradianceTexture" in bb,
+             get: bb => bb.irradianceTexture
+           },
+           metadata: Hb
+         }, null, Ob), (0, Yb.i)(null, null, Lb, {
+           kind: "field",
+           name: "uniqueId",
+           static: !1,
+           private: !1,
+           access: {
+ ... (190 more added lines; see GitHub link above)
```

#### 49. `bundles/bloxd.io/chunks/js/324.js` (Changed code · before: `L167-L168` → after: `L692-L694`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-1339c2ba5696d55bfc330bb693f43fe327bb9cb7a71b7e0479a9b35f967966f2R692) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-1339c2ba5696d55bfc330bb693f43fe327bb9cb7a71b7e0479a9b35f967966f2) · [After (L692-L694)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/324.js#L692-L694) · [Before (L167-L168)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/324.js#L167-L168)

```diff
-       })(), ss
-     })()
+       })(), bb.DEFAULT_ANISOTROPIC_FILTERING_LEVEL = 4, bb
+     })();
+     (Fb = Gb.prototype).forceSphericalPolynomialsRecompute ?? (Fb.forceSphericalPolynomialsRecompute = (0, Xb.e)("BaseTexture", "forceSphericalPolynomialsRecompute")), Object.getOwnPropertyDescriptor(Gb.prototype, "sphericalPolynomial") || Object.defineProperty(Gb.prototype, "sph … [truncated]
```

#### 50. `bundles/bloxd.io/chunks/js/324.js` (Changed code · before: `L170` → after: `L696`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-1339c2ba5696d55bfc330bb693f43fe327bb9cb7a71b7e0479a9b35f967966f2R696) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-1339c2ba5696d55bfc330bb693f43fe327bb9cb7a71b7e0479a9b35f967966f2) · [After (L696)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/324.js#L696) · [Before (L170)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/324.js#L170)

```diff
-   56491: (ss, Cs, ts) => {
+   44671: (bb, Lb, Qb) => {
```

#### 51. `bundles/bloxd.io/chunks/js/324.js` (Changed code · before: `L172` → after: `L698-L699`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-1339c2ba5696d55bfc330bb693f43fe327bb9cb7a71b7e0479a9b35f967966f2R698) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-1339c2ba5696d55bfc330bb693f43fe327bb9cb7a71b7e0479a9b35f967966f2) · [After (L698-L699)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/324.js#L698-L699) · [Before (L172)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/324.js#L172)

```diff
-       d: () => os
+       b: () => sb,
+       f: () => lb
```

#### 52. `bundles/bloxd.io/chunks/js/324.js` (Changed code · before: `L174-L199` → after: `L701-L724`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-1339c2ba5696d55bfc330bb693f43fe327bb9cb7a71b7e0479a9b35f967966f2R701) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-1339c2ba5696d55bfc330bb693f43fe327bb9cb7a71b7e0479a9b35f967966f2) · [After (L701-L724)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/324.js#L701-L724) · [Before (L174-L199)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/324.js#L174-L199)

```diff
-     var ks = ts(44036);
-     class os extends ks.f {
-       constructor(ss, Cs, ts, os, Es) {
-         let Ps = !(arguments.length > 5 && void 0 !== arguments[5]) || arguments[5],
-           Os = arguments.length > 6 && void 0 !== arguments[6] && arguments[6],
-           zs = arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : 3,
-           hs = arguments.length > 8 && void 0 !== arguments[8] ? arguments[8] : 0,
-           ps = arguments.length > 9 ? arguments[9] : void 0,
-           xs = arguments.length > 10 ? arguments[10] : void 0,
-           Ds = arguments.length > 11 ? arguments[11] : void 0,
-           qs = arguments.length > 12 ? arguments[12] : void 0;
-         super(null, Es, !Ps, Os, void 0, void 0, void 0, void 0, void 0, void 0, void 0, void 0, ps), this.format = os, this._engine && (this._engine._caps.textureFloatLinearFiltering || 1 !== hs || (zs = 1), this._engine._caps.textureHalfFloatLinearFiltering || 2 !== hs || (zs = … [truncated]
-       }
-       update(ss) {
-         this.updateMipLevel(ss, 0)
-       }
- ... (10 more removed lines; see GitHub link above)
+     var Yb = Qb(44185),
+       Vb = Qb(44189),
+       Hb = Qb(40655),
+       Sb = Qb(40628),
+       rb = Qb(44180),
+       fb = Qb(40674),
+       mb = Qb(44066),
+       Ab = Qb(44076),
+       Fb = Qb(44297),
+       wb = Qb(41349),
+       Xb = Qb(44250);
+ 
+     function Gb(bb, Lb) {
+       let Qb = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
+       const Yb = Lb.width,
+         Vb = Lb.height;
+ ... (8 more added lines; see GitHub link above)
```

#### 53. `bundles/bloxd.io/chunks/js/324.js` (Changed code · before: `L201-L202` → after: `L726-L735`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-1339c2ba5696d55bfc330bb693f43fe327bb9cb7a71b7e0479a9b35f967966f2R726) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-1339c2ba5696d55bfc330bb693f43fe327bb9cb7a71b7e0479a9b35f967966f2) · [After (L726-L735)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/324.js#L726-L735) · [Before (L201-L202)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/324.js#L201-L202)

```diff
-       static CreateLuminanceTexture(ss, Cs, ts, ks) {
-         return new os(ss, Cs, ts, 1, ks, !(arguments.length > 4 && void 0 !== arguments[4]) || arguments[4], arguments.length > 5 && void 0 !== arguments[5] && arguments[5], arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : 3)
+       const Hb = document.createElement("canvas");
+       Hb.width = Yb, Hb.height = Vb;
+       const Sb = Hb.getContext("2d");
+       if (!Sb) return null;
+       const rb = Sb.createImageData(Yb, Vb);
+       if (rb.data.set(bb), Sb.putImageData(rb, 0, 0), Qb) {
+         const bb = document.createElement("canvas");
+         bb.width = Yb, bb.height = Vb;
+         const Lb = bb.getContext("2d");
+         return Lb ? (Lb.translate(0, Vb), Lb.scale(1, -1), Lb.drawImage(Hb, 0, 0), bb.toDataURL("image/png")) : null
```

#### 54. `bundles/bloxd.io/chunks/js/324.js` (Changed code · before: `L204-L205` → after: `L737-L1240`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-1339c2ba5696d55bfc330bb693f43fe327bb9cb7a71b7e0479a9b35f967966f2R737) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-1339c2ba5696d55bfc330bb693f43fe327bb9cb7a71b7e0479a9b35f967966f2) · [After (L737-L1240)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/324.js#L737-L1240) · [Before (L204-L205)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/324.js#L204-L205)

```diff
-       static CreateLuminanceAlphaTexture(ss, Cs, ts, ks) {
-         return new os(ss, Cs, ts, 2, ks, !(arguments.length > 4 && void 0 !== arguments[4]) || arguments[4], arguments.length > 5 && void 0 !== arguments[5] && arguments[5], arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : 3)
+       return Hb.toDataURL("image/png")
+     }
+ 
+     function Tb(bb) {
+       let Lb = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
+         Qb = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
+       const Yb = bb.getInternalTexture();
+       if (!Yb) return null;
+       const Vb = bb._readPixelsSync(Lb, Qb);
+       return Vb ? Gb(Vb, bb.getSize(), Yb.invertY) : null
+     }
+     async function kb(bb) {
+       let Lb = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
+         Qb = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
+       const Yb = bb.getInternalTexture();
+       if (!Yb) return null;
+ ... (488 more added lines; see GitHub link above)
```

#### 55. `bundles/bloxd.io/chunks/js/324.js` (Changed code · before: `L207-L208` → after: `L1242-L1243`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-1339c2ba5696d55bfc330bb693f43fe327bb9cb7a71b7e0479a9b35f967966f2R1242) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-1339c2ba5696d55bfc330bb693f43fe327bb9cb7a71b7e0479a9b35f967966f2) · [After (L1242-L1243)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/324.js#L1242-L1243) · [Before (L207-L208)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/324.js#L207-L208)

```diff
-       static CreateAlphaTexture(ss, Cs, ts, ks) {
-         return new os(ss, Cs, ts, 0, ks, !(arguments.length > 4 && void 0 !== arguments[4]) || arguments[4], arguments.length > 5 && void 0 !== arguments[5] && arguments[5], arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : 3)
+       toString() {
+         return `{W: ${this.width}, H: ${this.height}}`
```

#### 56. `bundles/bloxd.io/chunks/js/324.js` (Changed code · before: `L210-L211` → after: `L1245-L1246`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-1339c2ba5696d55bfc330bb693f43fe327bb9cb7a71b7e0479a9b35f967966f2R1245) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-1339c2ba5696d55bfc330bb693f43fe327bb9cb7a71b7e0479a9b35f967966f2) · [After (L1245-L1246)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/324.js#L1245-L1246) · [Before (L210-L211)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/324.js#L210-L211)

```diff
-       static CreateRGBTexture(ss, Cs, ts, ks) {
-         return new os(ss, Cs, ts, 4, ks, !(arguments.length > 4 && void 0 !== arguments[4]) || arguments[4], arguments.length > 5 && void 0 !== arguments[5] && arguments[5], arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : 3, arguments.length > 7 && void 0 !== arg … [truncated]
+       getClassName() {
+         return "Size"
```

#### 57. `bundles/bloxd.io/chunks/js/324.js` (Changed code · before: `L213-L214` → after: `L1248-L1250`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-1339c2ba5696d55bfc330bb693f43fe327bb9cb7a71b7e0479a9b35f967966f2R1248) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-1339c2ba5696d55bfc330bb693f43fe327bb9cb7a71b7e0479a9b35f967966f2) · [After (L1248-L1250)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/324.js#L1248-L1250) · [Before (L213-L214)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/324.js#L213-L214)

```diff
-       static CreateRGBATexture(ss, Cs, ts, ks) {
-         return new os(ss, Cs, ts, 5, ks, !(arguments.length > 4 && void 0 !== arguments[4]) || arguments[4], arguments.length > 5 && void 0 !== arguments[5] && arguments[5], arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : 3, arguments.length > 7 && void 0 !== arg … [truncated]
+       getHashCode() {
+         let bb = 0 | this.width;
+         return bb = 397 * bb ^ this.height, bb
```

#### 58. `bundles/bloxd.io/chunks/js/324.js` (Changed code · before: `L216-L217` → after: `L1252-L1253`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-1339c2ba5696d55bfc330bb693f43fe327bb9cb7a71b7e0479a9b35f967966f2R1252) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-1339c2ba5696d55bfc330bb693f43fe327bb9cb7a71b7e0479a9b35f967966f2) · [After (L1252-L1253)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/324.js#L1252-L1253) · [Before (L216-L217)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/324.js#L216-L217)

```diff
-       static CreateRGBAStorageTexture(ss, Cs, ts, ks) {
-         return new os(ss, Cs, ts, 5, ks, !(arguments.length > 4 && void 0 !== arguments[4]) || arguments[4], arguments.length > 5 && void 0 !== arguments[5] && arguments[5], arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : 3, arguments.length > 7 && void 0 !== arg … [truncated]
+       qD(bb) {
+         this.width = bb.width, this.height = bb.height
```

#### 59. `bundles/bloxd.io/chunks/js/324.js` (Changed code · before: `L219-L223` → after: `L1255-L1256`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-1339c2ba5696d55bfc330bb693f43fe327bb9cb7a71b7e0479a9b35f967966f2R1255) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-1339c2ba5696d55bfc330bb693f43fe327bb9cb7a71b7e0479a9b35f967966f2) · [After (L1255-L1256)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/324.js#L1255-L1256) · [Before (L219-L223)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/324.js#L219-L223)

```diff
-       static CreateRTexture(ss, Cs, ts, Es) {
-         let Ps = !(arguments.length > 4 && void 0 !== arguments[4]) || arguments[4],
-           Os = arguments.length > 5 && void 0 !== arguments[5] && arguments[5],
-           zs = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : ks.f.TRILINEAR_SAMPLINGMODE;
-         return new os(ss, Cs, ts, 6, Es, Ps, Os, zs, arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : 1)
+       vYb(bb, Lb) {
+         return this.width = bb, this.height = Lb, this
```

#### 60. `bundles/bloxd.io/chunks/js/324.js` (Changed code · before: `L225-L229` → after: `L1258-L1259`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-1339c2ba5696d55bfc330bb693f43fe327bb9cb7a71b7e0479a9b35f967966f2R1258) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-1339c2ba5696d55bfc330bb693f43fe327bb9cb7a71b7e0479a9b35f967966f2) · [After (L1258-L1259)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/324.js#L1258-L1259) · [Before (L225-L229)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/324.js#L225-L229)

```diff
-       static CreateRStorageTexture(ss, Cs, ts, Es) {
-         let Ps = !(arguments.length > 4 && void 0 !== arguments[4]) || arguments[4],
-           Os = arguments.length > 5 && void 0 !== arguments[5] && arguments[5],
-           zs = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : ks.f.TRILINEAR_SAMPLINGMODE;
-         return new os(ss, Cs, ts, 6, Es, Ps, Os, zs, arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : 1, 1)
+       set(bb, Lb) {
+         return this.vYb(bb, Lb)
```

#### 61. `bundles/bloxd.io/chunks/js/324.js` (Changed code · before: `L231-L261` → after: `L1261-L1262`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-1339c2ba5696d55bfc330bb693f43fe327bb9cb7a71b7e0479a9b35f967966f2R1261) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-1339c2ba5696d55bfc330bb693f43fe327bb9cb7a71b7e0479a9b35f967966f2) · [After (L1261-L1262)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/324.js#L1261-L1262) · [Before (L231-L261)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/324.js#L231-L261)

```diff
-     }
-   },
-   56526: (ss, Cs, ts) => {
-     ts.d(Cs, {
-       e: () => ks.d
-     });
-     var ks = ts(43995);
-     (0, ks.e)()
-   },
-   56476: (ss, Cs, ts) => {
-     ts.d(Cs, {
-       d: () => ks.c
-     });
-     var ks = ts(44016);
-     (0, ks.e)()
-   },
- ... (15 more removed lines; see GitHub link above)
+       multiplyByFloats(bb, Lb) {
+         return new Yb(this.width * bb, this.height * Lb)
```

#### 62. `bundles/bloxd.io/chunks/js/324.js` (Changed code · before: `L263-L284` → after: `L1264-L1265`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-1339c2ba5696d55bfc330bb693f43fe327bb9cb7a71b7e0479a9b35f967966f2R1264) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-1339c2ba5696d55bfc330bb693f43fe327bb9cb7a71b7e0479a9b35f967966f2) · [After (L1264-L1265)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/324.js#L1264-L1265) · [Before (L263-L284)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/324.js#L263-L284)

```diff
-       constructor(ss) {
-         let Cs = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null,
-           ks = arguments.length > 5 ? arguments[5] : void 0,
-           os = arguments.length > 6 ? arguments[6] : void 0,
-           Os = arguments.length > 7 ? arguments[7] : void 0;
-         super(ss, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null, Cs, arguments.length > 4 ? arguments[4] : void 0), this.useVertexColor = ks, this.useVertexAlpha = os, this.color = new  … [truncated]
-         const zs = {
-           attributes: [Ps.m.PositionKind],
-           uniforms: ["world", "viewProjection"],
-           needAlphaBlending: !0,
-           defines: [],
-           useClipPlane: null,
-           shaderLanguage: 0
-         };
-         if (this.useVertexAlpha ? zs.defines.push("#define VERTEXALPHA") : zs.needAlphaBlending = !1, this.useVertexColor ? (zs.defines.push("#define VERTEXCOLOR"), zs.attributes.push(Ps.m.ColorKind)) : (zs.uniforms.push("color"), this._color4 = new Es.f), Os) this.material = Os;
-         else {
- ... (6 more removed lines; see GitHub link above)
+       clone() {
+         return new Yb(this.width, this.height)
```

#### 63. `bundles/bloxd.io/chunks/js/324.js` (Changed code · before: `L286-L325` → after: `L1267-L1268`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-1339c2ba5696d55bfc330bb693f43fe327bb9cb7a71b7e0479a9b35f967966f2R1267) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-1339c2ba5696d55bfc330bb693f43fe327bb9cb7a71b7e0479a9b35f967966f2) · [After (L1267-L1268)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/324.js#L1267-L1268) · [Before (L286-L325)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/324.js#L286-L325)

```diff
-       getClassName() {
-         return "LinesMesh"
-       }
-       get material() {
-         return this._internalAbstractMeshDataInfo._material
-       }
-       set material(ss) {
-         const Cs = this.material;
-         if (Cs === ss) return;
-         const ts = Cs && this._ownsMaterial;
-         this._ownsMaterial = !1, this._setInternalMaterial(ss), ts && Cs?.dispose()
-       }
-       _setInternalMaterial(ss) {
-         this._setMaterial(ss), this.material && (this.material.fillMode = hs.e.LineListDrawMode, this.material.disableLighting = !0)
-       }
-       get checkCollisions() {
- ... (24 more removed lines; see GitHub link above)
+       equals(bb) {
+         return !!bb && (this.width === bb.width && this.height === bb.height)
```

#### 64. `bundles/bloxd.io/chunks/js/324.js` (Changed code · before: `L327-L334` → after: `L1270-L1271`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-1339c2ba5696d55bfc330bb693f43fe327bb9cb7a71b7e0479a9b35f967966f2R1270) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-1339c2ba5696d55bfc330bb693f43fe327bb9cb7a71b7e0479a9b35f967966f2) · [After (L1270-L1271)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/324.js#L1270-L1271) · [Before (L327-L334)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/324.js#L327-L334)

```diff
-       clone(ss) {
-         let Cs = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
-           ts = arguments.length > 2 ? arguments[2] : void 0;
-         if (Cs && void 0 === Cs._addToSceneRootNodes) {
-           const ts = Cs;
-           return ts.source = this, new Ds(ss, this.JY(), ts.parent, ts.source, ts.doNotCloneChildren)
-         }
-         return new Ds(ss, this.JY(), Cs, this, ts)
+       get surface() {
+         return this.width * this.height
```

#### 65. `bundles/bloxd.io/chunks/js/324.js` (Changed code · before: `L336-L342` → after: `L1273-L1274`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-1339c2ba5696d55bfc330bb693f43fe327bb9cb7a71b7e0479a9b35f967966f2R1273) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-1339c2ba5696d55bfc330bb693f43fe327bb9cb7a71b7e0479a9b35f967966f2) · [After (L1273-L1274)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/324.js#L1273-L1274) · [Before (L336-L342)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/324.js#L336-L342)

```diff
-       createInstance(ss) {
-         const Cs = new qs(ss, this);
-         if (this.E_) {
-           Cs.E_ = {};
-           for (const ss in this.E_) Cs.E_[ss] = this.E_[ss]
-         }
-         return Cs
+       static Zero() {
+         return new Yb(0, 0)
```

#### 66. `bundles/bloxd.io/chunks/js/324.js` (Changed code · before: `L344-L345` → after: `L1276-L1277`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-1339c2ba5696d55bfc330bb693f43fe327bb9cb7a71b7e0479a9b35f967966f2R1276) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-1339c2ba5696d55bfc330bb693f43fe327bb9cb7a71b7e0479a9b35f967966f2) · [After (L1276-L1277)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/324.js#L1276-L1277) · [Before (L344-L345)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/324.js#L344-L345)

```diff
-       serialize(ss) {
-         super.serialize(ss), ss.color = this.color.xOs(), ss.alpha = this.alpha
+       add(bb) {
+         return new Yb(this.width + bb.width, this.height + bb.height)
```

#### 67. `bundles/bloxd.io/chunks/js/324.js` (Changed code · before: `L347-L349` → after: `L1279-L1280`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-1339c2ba5696d55bfc330bb693f43fe327bb9cb7a71b7e0479a9b35f967966f2R1279) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-1339c2ba5696d55bfc330bb693f43fe327bb9cb7a71b7e0479a9b35f967966f2) · [After (L1279-L1280)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/324.js#L1279-L1280) · [Before (L347-L349)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/324.js#L347-L349)

```diff
-       static Parse(ss, Cs) {
-         const ts = new Ds(ss.name, Cs);
-         return ts.color = Es.c.FromArray(ss.color), ts.alpha = ss.alpha, ts
+       subtract(bb) {
+         return new Yb(this.width - bb.width, this.height - bb.height)
```

#### 68. `bundles/bloxd.io/chunks/js/324.js` (Changed code · before: `L351-L355` → after: `L1282-L1283`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-1339c2ba5696d55bfc330bb693f43fe327bb9cb7a71b7e0479a9b35f967966f2R1282) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-1339c2ba5696d55bfc330bb693f43fe327bb9cb7a71b7e0479a9b35f967966f2) · [After (L1282-L1283)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/324.js#L1282-L1283) · [Before (L351-L355)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/324.js#L351-L355)

```diff
-     }
-     Ds.ForceGLSL = !1;
-     class qs extends zs.b {
-       constructor(ss, Cs) {
-         super(ss, Cs), this.intersectionThreshold = Cs.intersectionThreshold
+       scale(bb) {
+         return new Yb(this.width * bb, this.height * bb)
```

#### 69. `bundles/bloxd.io/chunks/js/324.js` (Changed code · before: `L357-L358` → after: `L1285-L1288`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-1339c2ba5696d55bfc330bb693f43fe327bb9cb7a71b7e0479a9b35f967966f2R1285) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-1339c2ba5696d55bfc330bb693f43fe327bb9cb7a71b7e0479a9b35f967966f2) · [After (L1285-L1288)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/324.js#L1285-L1288) · [Before (L357-L358)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/324.js#L357-L358)

```diff
-       getClassName() {
-         return "InstancedLinesMesh"
+       static Lerp(bb, Lb, Qb) {
+         const Vb = bb.width + (Lb.width - bb.width) * Qb,
+           Hb = bb.height + (Lb.height - bb.height) * Qb;
+         return new Yb(Vb, Hb)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/325.js` (g2svyd.62c6887b → c6caxy.bad429cd)

- **File**: `bundles/bloxd.io/chunks/js/325.js` (34 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-3ad1b719eed290ebaa08d7dde9ff55dcc8b03c0a8709fc0532aad1b3b172feb5)

#### 1. `bundles/bloxd.io/chunks/js/325.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-3ad1b719eed290ebaa08d7dde9ff55dcc8b03c0a8709fc0532aad1b3b172feb5R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-3ad1b719eed290ebaa08d7dde9ff55dcc8b03c0a8709fc0532aad1b3b172feb5) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/325.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/325.js#L4)

```diff
-   44028: (ss, Cs, ts) => {
+   44437: (bb, Lb, Qb) => {
```

#### 2. `bundles/bloxd.io/chunks/js/325.js` (Changed code · before: `L6-L11` → after: `L6-L7`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-3ad1b719eed290ebaa08d7dde9ff55dcc8b03c0a8709fc0532aad1b3b172feb5R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-3ad1b719eed290ebaa08d7dde9ff55dcc8b03c0a8709fc0532aad1b3b172feb5) · [After (L6-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/325.js#L6-L7) · [Before (L6-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/325.js#L6-L11)

```diff
-       d: () => ns,
-       g: () => Ss,
-       k: () => Xs,
-       m: () => As,
-       p: () => ws,
-       q: () => Ms
+       b: () => Sb,
+       e: () => rb
```

#### 3. `bundles/bloxd.io/chunks/js/325.js` (Changed code · before: `L13-L45` → after: `L9-L24`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-3ad1b719eed290ebaa08d7dde9ff55dcc8b03c0a8709fc0532aad1b3b172feb5R9) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-3ad1b719eed290ebaa08d7dde9ff55dcc8b03c0a8709fc0532aad1b3b172feb5) · [After (L9-L24)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/325.js#L9-L24) · [Before (L13-L45)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/325.js#L13-L45)

```diff
-     var ks = ts(43608),
-       os = ts(43680),
-       Es = ts(40170),
-       Ps = ts(43716),
-       Os = ts(44036),
-       zs = ts(43900),
-       hs = ts(43640),
-       ps = ts(43895),
-       xs = ts(40194),
-       Ds = ts(43883),
-       qs = ts(43881),
-       fs = ts(43913),
-       Hs = ts(40220);
-     const Ts = {
-       effect: null,
-       subMesh: null
- ... (17 more removed lines; see GitHub link above)
+     var Yb = Qb(42366),
+       Vb = Qb(44202),
+       Hb = Qb(44413),
+       Sb = {};
+     class rb {
+       constructor(bb) {
+         this.attachedToElement = !1, this.attached = {}, this.camera = bb, this.checkInputs = () => {}
+       }
+       add(bb) {
+         const Lb = bb.getSimpleName();
+         this.attached[Lb] ? Yb.d.Warn("camera input of type " + Lb + " already exists on camera") : (this.attached[Lb] = bb, bb.camera = this.camera, bb.checkInputs && (this.checkInputs = this._addCheckInputs(bb.checkInputs.bind(bb))), this.attachedToElement && bb.attachControl(t … [truncated]
+       }
+       remove(bb) {
+         for (const Lb in this.attached) {
+           const Qb = this.attached[Lb];
+           if (Qb === bb) return Qb.detachControl(), Qb.camera = null, delete this.attached[Lb], void this.rebuildInputCheck()
```

#### 4. `bundles/bloxd.io/chunks/js/325.js` (Changed code · before: `L48-L76` → after: `L27-L31`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-3ad1b719eed290ebaa08d7dde9ff55dcc8b03c0a8709fc0532aad1b3b172feb5R27) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-3ad1b719eed290ebaa08d7dde9ff55dcc8b03c0a8709fc0532aad1b3b172feb5) · [After (L27-L31)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/325.js#L27-L31) · [Before (L48-L76)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/325.js#L48-L76)

```diff
-       get shaderPath() {
-         return this._shaderPath
-       }
-       set shaderPath(ss) {
-         this._shaderPath = ss
-       }
-       get options() {
-         return this._options
-       }
-       get isMultiview() {
-         return this._multiview
-       }
-       getClassName() {
-         return "ShaderMaterial"
-       }
-       needAlphaBlending() {
- ... (13 more removed lines; see GitHub link above)
+       removeByType(bb) {
+         for (const Lb in this.attached) {
+           const Qb = this.attached[Lb];
+           Qb.getClassName() === bb && (Qb.detachControl(), Qb.camera = null, delete this.attached[Lb], this.rebuildInputCheck())
+         }
```

#### 5. `bundles/bloxd.io/chunks/js/325.js` (Changed code · before: `L78-L79` → after: `L33-L37`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-3ad1b719eed290ebaa08d7dde9ff55dcc8b03c0a8709fc0532aad1b3b172feb5R33) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-3ad1b719eed290ebaa08d7dde9ff55dcc8b03c0a8709fc0532aad1b3b172feb5) · [After (L33-L37)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/325.js#L33-L37) · [Before (L78-L79)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/325.js#L78-L79)

```diff
-       removeTexture(ss) {
-         delete this._textures[ss]
+       _addCheckInputs(bb) {
+         const Lb = this.checkInputs;
+         return () => {
+           Lb(), bb()
+         }
```

#### 6. `bundles/bloxd.io/chunks/js/325.js` (Changed code · before: `L81-L82` → after: `L39-L40`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-3ad1b719eed290ebaa08d7dde9ff55dcc8b03c0a8709fc0532aad1b3b172feb5R39) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-3ad1b719eed290ebaa08d7dde9ff55dcc8b03c0a8709fc0532aad1b3b172feb5) · [After (L39-L40)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/325.js#L39-L40) · [Before (L81-L82)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/325.js#L81-L82)

```diff
-       setTextureArray(ss, Cs) {
-         return -1 === this._options.samplers.indexOf(ss) && this._options.samplers.push(ss), this._checkUniform(ss), this._textureArrays[ss] = Cs, this
+       attachInput(bb) {
+         this.attachedToElement && bb.attachControl(this.noPreventDefault)
```

#### 7. `bundles/bloxd.io/chunks/js/325.js` (Changed code · before: `L84-L85` → after: `L42-L47`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-3ad1b719eed290ebaa08d7dde9ff55dcc8b03c0a8709fc0532aad1b3b172feb5R42) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-3ad1b719eed290ebaa08d7dde9ff55dcc8b03c0a8709fc0532aad1b3b172feb5) · [After (L42-L47)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/325.js#L42-L47) · [Before (L84-L85)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/325.js#L84-L85)

```diff
-       setExternalTexture(ss, Cs) {
-         return -1 === this._options.externalTextures.indexOf(ss) && this._options.externalTextures.push(ss), this._externalTextures[ss] = Cs, this
+       attachElement() {
+         let bb = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
+         if (!this.attachedToElement) {
+           bb = !Hb.d.ForceAttachControlToAlwaysPreventDefault && bb, this.attachedToElement = !0, this.noPreventDefault = bb;
+           for (const Lb in this.attached) this.attached[Lb].attachControl(bb)
+         }
```

#### 8. `bundles/bloxd.io/chunks/js/325.js` (Changed code · before: `L87-L88` → after: `L49-L52`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-3ad1b719eed290ebaa08d7dde9ff55dcc8b03c0a8709fc0532aad1b3b172feb5R49) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-3ad1b719eed290ebaa08d7dde9ff55dcc8b03c0a8709fc0532aad1b3b172feb5) · [After (L49-L52)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/325.js#L49-L52) · [Before (L87-L88)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/325.js#L87-L88)

```diff
-       setFloat(ss, Cs) {
-         return this._checkUniform(ss), this._floats[ss] = Cs, this
+       detachElement() {
+         let bb = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
+         for (const Lb in this.attached) this.attached[Lb].detachControl(), bb && (this.attached[Lb].camera = null);
+         this.attachedToElement = !1
```

#### 9. `bundles/bloxd.io/chunks/js/325.js` (Changed code · before: `L90-L91` → after: `L54-L59`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-3ad1b719eed290ebaa08d7dde9ff55dcc8b03c0a8709fc0532aad1b3b172feb5R54) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-3ad1b719eed290ebaa08d7dde9ff55dcc8b03c0a8709fc0532aad1b3b172feb5) · [After (L54-L59)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/325.js#L54-L59) · [Before (L90-L91)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/325.js#L90-L91)

```diff
-       setInt(ss, Cs) {
-         return this._checkUniform(ss), this._ints[ss] = Cs, this
+       rebuildInputCheck() {
+         this.checkInputs = () => {};
+         for (const bb in this.attached) {
+           const Lb = this.attached[bb];
+           Lb.checkInputs && (this.checkInputs = this._addCheckInputs(Lb.checkInputs.bind(Lb)))
+         }
```

#### 10. `bundles/bloxd.io/chunks/js/325.js` (Changed code · before: `L93-L94` → after: `L61-L62`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-3ad1b719eed290ebaa08d7dde9ff55dcc8b03c0a8709fc0532aad1b3b172feb5R61) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-3ad1b719eed290ebaa08d7dde9ff55dcc8b03c0a8709fc0532aad1b3b172feb5) · [After (L61-L62)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/325.js#L61-L62) · [Before (L93-L94)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/325.js#L93-L94)

```diff
-       setUInt(ss, Cs) {
-         return this._checkUniform(ss), this._uints[ss] = Cs, this
+       clear() {
+         this.attachedToElement && this.detachElement(!0), this.attached = {}, this.attachedToElement = !1, this.checkInputs = () => {}
```

#### 11. `bundles/bloxd.io/chunks/js/325.js` (Changed code · before: `L96-L97` → after: `L64-L71`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-3ad1b719eed290ebaa08d7dde9ff55dcc8b03c0a8709fc0532aad1b3b172feb5R64) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-3ad1b719eed290ebaa08d7dde9ff55dcc8b03c0a8709fc0532aad1b3b172feb5) · [After (L64-L71)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/325.js#L64-L71) · [Before (L96-L97)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/325.js#L96-L97)

```diff
-       setFloats(ss, Cs) {
-         return this._checkUniform(ss), this._floatsArrays[ss] = Cs, this
+       serialize(bb) {
+         const Lb = {};
+         for (const Qb in this.attached) {
+           const bb = this.attached[Qb],
+             Yb = Vb.b.Serialize(bb);
+           Lb[bb.getClassName()] = Yb
+         }
+         bb.inputsmgr = Lb
```

#### 12. `bundles/bloxd.io/chunks/js/325.js` (Changed code · before: `L99-L100` → after: `L73-L92`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-3ad1b719eed290ebaa08d7dde9ff55dcc8b03c0a8709fc0532aad1b3b172feb5R73) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-3ad1b719eed290ebaa08d7dde9ff55dcc8b03c0a8709fc0532aad1b3b172feb5) · [After (L73-L92)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/325.js#L73-L92) · [Before (L99-L100)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/325.js#L99-L100)

```diff
-       setColor3(ss, Cs) {
-         return this._checkUniform(ss), this._colors3[ss] = Cs, this
+       parse(bb) {
+         const Lb = bb.inputsmgr;
+         if (Lb) {
+           this.clear();
+           for (const bb in Lb) {
+             const Qb = Sb[bb];
+             if (Qb) {
+               const Yb = Lb[bb],
+                 Hb = Vb.b.Parse((() => new Qb), Yb, null);
+               this.add(Hb)
+             }
+           }
+         } else
+           for (const Qb in this.attached) {
+             const Lb = Sb[this.attached[Qb].getClassName()];
+             if (Lb) {
+ ... (4 more added lines; see GitHub link above)
```

#### 13. `bundles/bloxd.io/chunks/js/325.js` (Changed code · before: `L102-L103` → after: `L94-L511`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-3ad1b719eed290ebaa08d7dde9ff55dcc8b03c0a8709fc0532aad1b3b172feb5R94) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-3ad1b719eed290ebaa08d7dde9ff55dcc8b03c0a8709fc0532aad1b3b172feb5) · [After (L94-L511)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/325.js#L94-L511) · [Before (L102-L103)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/325.js#L102-L103)

```diff
-       setColor3Array(ss, Cs) {
-         return this._checkUniform(ss), this._colors3Arrays[ss] = Cs.reduce(((ss, Cs) => (ss.push(Cs.r, Cs.g, Cs.b), ss)), []), this
+     }
+   },
+   45239: (bb, Lb, Qb) => {
+     Qb.d(Lb, {
+       c: () => lb
+     });
+     var Yb = Qb(44185),
+       Vb = Qb(44189),
+       Hb = Qb(44076),
+       Sb = Qb(40628),
+       rb = Qb(44180),
+       fb = Qb(44671),
+       mb = Qb(40674),
+       Ab = Qb(40655),
+       Fb = Qb(44202),
+       wb = Qb(44007),
+ ... (402 more added lines; see GitHub link above)
```

#### 14. `bundles/bloxd.io/chunks/js/325.js` (Changed code · before: `L105-L106` → after: `L513-L514`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-3ad1b719eed290ebaa08d7dde9ff55dcc8b03c0a8709fc0532aad1b3b172feb5R513) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-3ad1b719eed290ebaa08d7dde9ff55dcc8b03c0a8709fc0532aad1b3b172feb5) · [After (L513-L514)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/325.js#L513-L514) · [Before (L105-L106)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/325.js#L105-L106)

```diff
-       setColor4(ss, Cs) {
-         return this._checkUniform(ss), this._colors4[ss] = Cs, this
+       getClassName() {
+         return "DynamicTexture"
```

#### 15. `bundles/bloxd.io/chunks/js/325.js` (Changed code · before: `L108-L109` → after: `L516-L517`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-3ad1b719eed290ebaa08d7dde9ff55dcc8b03c0a8709fc0532aad1b3b172feb5R516) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-3ad1b719eed290ebaa08d7dde9ff55dcc8b03c0a8709fc0532aad1b3b172feb5) · [After (L516-L517)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/325.js#L516-L517) · [Before (L108-L109)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/325.js#L108-L109)

```diff
-       setColor4Array(ss, Cs) {
-         return this._checkUniform(ss), this._colors4Arrays[ss] = Cs.reduce(((ss, Cs) => (ss.push(Cs.r, Cs.g, Cs.b, Cs.a), ss)), []), this
+       get canRescale() {
+         return !0
```

#### 16. `bundles/bloxd.io/chunks/js/325.js` (Changed code · before: `L111-L112` → after: `L519-L520`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-3ad1b719eed290ebaa08d7dde9ff55dcc8b03c0a8709fc0532aad1b3b172feb5R519) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-3ad1b719eed290ebaa08d7dde9ff55dcc8b03c0a8709fc0532aad1b3b172feb5) · [After (L519-L520)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/325.js#L519-L520) · [Before (L111-L112)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/325.js#L111-L112)

```diff
-       setVector2(ss, Cs) {
-         return this._checkUniform(ss), this._vectors2[ss] = Cs, this
+       _recreate(bb) {
+         this._canvas.width = bb.width, this._canvas.height = bb.height, this.releaseInternalTexture(), this._texture = this._getEngine().createDynamicTexture(bb.width, bb.height, this._generateMipMaps, this.samplingMode)
```

#### 17. `bundles/bloxd.io/chunks/js/325.js` (Changed code · before: `L114-L115` → after: `L522-L524`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-3ad1b719eed290ebaa08d7dde9ff55dcc8b03c0a8709fc0532aad1b3b172feb5R522) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-3ad1b719eed290ebaa08d7dde9ff55dcc8b03c0a8709fc0532aad1b3b172feb5) · [After (L522-L524)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/325.js#L522-L524) · [Before (L114-L115)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/325.js#L114-L115)

```diff
-       setVector3(ss, Cs) {
-         return this._checkUniform(ss), this._vectors3[ss] = Cs, this
+       scale(bb) {
+         const Lb = this.getSize();
+         Lb.width *= bb, Lb.height *= bb, this._recreate(Lb)
```

#### 18. `bundles/bloxd.io/chunks/js/325.js` (Changed code · before: `L117-L118` → after: `L526-L528`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-3ad1b719eed290ebaa08d7dde9ff55dcc8b03c0a8709fc0532aad1b3b172feb5R526) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-3ad1b719eed290ebaa08d7dde9ff55dcc8b03c0a8709fc0532aad1b3b172feb5) · [After (L526-L528)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/325.js#L526-L528) · [Before (L117-L118)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/325.js#L117-L118)

```diff
-       setVector4(ss, Cs) {
-         return this._checkUniform(ss), this._vectors4[ss] = Cs, this
+       scaleTo(bb, Lb) {
+         const Qb = this.getSize();
+         Qb.width = bb, Qb.height = Lb, this._recreate(Qb)
```

#### 19. `bundles/bloxd.io/chunks/js/325.js` (Changed code · before: `L120-L121` → after: `L530-L531`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-3ad1b719eed290ebaa08d7dde9ff55dcc8b03c0a8709fc0532aad1b3b172feb5R530) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-3ad1b719eed290ebaa08d7dde9ff55dcc8b03c0a8709fc0532aad1b3b172feb5) · [After (L530-L531)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/325.js#L530-L531) · [Before (L120-L121)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/325.js#L120-L121)

```diff
-       setQuaternion(ss, Cs) {
-         return this._checkUniform(ss), this._quaternions[ss] = Cs, this
+       getContext() {
+         return this._context
```

#### 20. `bundles/bloxd.io/chunks/js/325.js` (Changed code · before: `L123-L124` → after: `L533-L535`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-3ad1b719eed290ebaa08d7dde9ff55dcc8b03c0a8709fc0532aad1b3b172feb5R533) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-3ad1b719eed290ebaa08d7dde9ff55dcc8b03c0a8709fc0532aad1b3b172feb5) · [After (L533-L535)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/325.js#L533-L535) · [Before (L123-L124)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/325.js#L123-L124)

```diff
-       setQuaternionArray(ss, Cs) {
-         return this._checkUniform(ss), this._quaternionsArrays[ss] = Cs.reduce(((ss, Cs) => (Cs.toArray(ss, ss.length), ss)), []), this
+       clear(bb) {
+         const Lb = this.getSize();
+         bb && (this._context.fillStyle = bb), this._context.clearRect(0, 0, Lb.width, Lb.height)
```

#### 21. `bundles/bloxd.io/chunks/js/325.js` (Changed code · before: `L126-L127` → after: `L537-L540`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-3ad1b719eed290ebaa08d7dde9ff55dcc8b03c0a8709fc0532aad1b3b172feb5R537) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-3ad1b719eed290ebaa08d7dde9ff55dcc8b03c0a8709fc0532aad1b3b172feb5) · [After (L537-L540)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/325.js#L537-L540) · [Before (L126-L127)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/325.js#L126-L127)

```diff
-       setMatrix(ss, Cs) {
-         return this._checkUniform(ss), this._matrices[ss] = Cs, this
+       update(bb) {
+         let Lb = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
+           Qb = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
+         this._texture && this._getEngine().updateDynamicTexture(this._texture, this._canvas, void 0 === bb || bb, Lb, this._format || void 0, void 0, Qb)
```

#### 22. `bundles/bloxd.io/chunks/js/325.js` (Changed code · before: `L129-L133` → after: `L542-L547`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-3ad1b719eed290ebaa08d7dde9ff55dcc8b03c0a8709fc0532aad1b3b172feb5R542) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-3ad1b719eed290ebaa08d7dde9ff55dcc8b03c0a8709fc0532aad1b3b172feb5) · [After (L542-L547)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/325.js#L542-L547) · [Before (L129-L133)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/325.js#L129-L133)

```diff
-       setMatrices(ss, Cs) {
-         this._checkUniform(ss);
-         const ts = new Float32Array(16 * Cs.length);
-         for (let ks = 0; ks < Cs.length; ks++) {
-           Cs[ks].copyToArray(ts, 16 * ks)
+       drawText(bb, Lb, Qb, Yb, Vb, Hb, Sb) {
+         let rb = !(arguments.length > 7 && void 0 !== arguments[7]) || arguments[7];
+         const fb = this.getSize();
+         if (Hb && (this._context.fillStyle = Hb, this._context.fillRect(0, 0, fb.width, fb.height)), this._context.font = Yb, null === Lb || void 0 === Lb) {
+           const Qb = this._context.measureText(bb);
+           Lb = (fb.width - Qb.width) / 2
```

#### 23. `bundles/bloxd.io/chunks/js/325.js` (Changed code · before: `L135-L147` → after: `L549-L553`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-3ad1b719eed290ebaa08d7dde9ff55dcc8b03c0a8709fc0532aad1b3b172feb5R549) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-3ad1b719eed290ebaa08d7dde9ff55dcc8b03c0a8709fc0532aad1b3b172feb5) · [After (L549-L553)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/325.js#L549-L553) · [Before (L135-L147)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/325.js#L135-L147)

```diff
-         return this._matrixArrays[ss] = ts, this
-       }
-       setMatrix3x3(ss, Cs) {
-         return this._checkUniform(ss), this._matrices3x3[ss] = Cs, this
-       }
-       setMatrix2x2(ss, Cs) {
-         return this._checkUniform(ss), this._matrices2x2[ss] = Cs, this
-       }
-       setArray2(ss, Cs) {
-         return this._checkUniform(ss), this._vectors2Arrays[ss] = Cs, this
-       }
-       setArray3(ss, Cs) {
-         return this._checkUniform(ss), this._vectors3Arrays[ss] = Cs, this
+         if (null === Qb || void 0 === Qb) {
+           const bb = parseInt(Yb.replace(/\D/g, ""));
+           Qb = fb.height / 2 + bb / 3.65
+         }
+         this._context.fillStyle = Vb || "", this._context.fillText(bb, Lb, Qb), rb && this.update(Sb)
```

#### 24. `bundles/bloxd.io/chunks/js/325.js` (Changed code · before: `L149-L150` → after: `L555-L556`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-3ad1b719eed290ebaa08d7dde9ff55dcc8b03c0a8709fc0532aad1b3b172feb5R555) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-3ad1b719eed290ebaa08d7dde9ff55dcc8b03c0a8709fc0532aad1b3b172feb5) · [After (L555-L556)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/325.js#L555-L556) · [Before (L149-L150)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/325.js#L149-L150)

```diff
-       setArray4(ss, Cs) {
-         return this._checkUniform(ss), this._vectors4Arrays[ss] = Cs, this
+       dispose() {
+         super.dispose(), this._ownCanvas && this._canvas?.remove?.(), this._canvas = null, this._context = null
```

#### 25. `bundles/bloxd.io/chunks/js/325.js` (Changed code · before: `L152-L153` → after: `L558-L563`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-3ad1b719eed290ebaa08d7dde9ff55dcc8b03c0a8709fc0532aad1b3b172feb5R558) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-3ad1b719eed290ebaa08d7dde9ff55dcc8b03c0a8709fc0532aad1b3b172feb5) · [After (L558-L563)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/325.js#L558-L563) · [Before (L152-L153)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/325.js#L152-L153)

```diff
-       setUniformBuffer(ss, Cs) {
-         return -1 === this._options.uniformBuffers.indexOf(ss) && this._options.uniformBuffers.push(ss), this._uniformBuffers[ss] = Cs, this
+       clone() {
+         const bb = this.N_();
+         if (!bb) return this;
+         const Lb = this.getSize(),
+           Qb = new mb(this.name, Lb, bb, this._generateMipMaps);
+         return Qb.hasAlpha = this.hasAlpha, Qb.level = this.level, Qb.wrapU = this.wrapU, Qb.wrapV = this.wrapV, Qb
```

#### 26. `bundles/bloxd.io/chunks/js/325.js` (Changed code · before: `L155-L156` → after: `L565-L569`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-3ad1b719eed290ebaa08d7dde9ff55dcc8b03c0a8709fc0532aad1b3b172feb5R565) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-3ad1b719eed290ebaa08d7dde9ff55dcc8b03c0a8709fc0532aad1b3b172feb5) · [After (L565-L569)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/325.js#L565-L569) · [Before (L155-L156)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/325.js#L155-L156)

```diff
-       setTextureSampler(ss, Cs) {
-         return -1 === this._options.samplerObjects.indexOf(ss) && this._options.samplerObjects.push(ss), this._textureSamplers[ss] = Cs, this
+       serialize() {
+         const bb = this.N_();
+         bb && !bb.isReady() && Yb.d.Warn("The scene must be ready before serializing the dynamic texture");
+         const Lb = super.serialize();
+         return mb._IsCanvasElement(this._canvas) && (Lb.base64String = this._canvas.toDataURL()), Lb.invertY = this._invertY, Lb.samplingMode = this.samplingMode, Lb
```

#### 27. `bundles/bloxd.io/chunks/js/325.js` (Changed code · before: `L158-L159` → after: `L571-L572`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-3ad1b719eed290ebaa08d7dde9ff55dcc8b03c0a8709fc0532aad1b3b172feb5R571) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-3ad1b719eed290ebaa08d7dde9ff55dcc8b03c0a8709fc0532aad1b3b172feb5) · [After (L571-L572)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/325.js#L571-L572) · [Before (L158-L159)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/325.js#L158-L159)

```diff
-       setStorageBuffer(ss, Cs) {
-         return -1 === this._options.storageBuffers.indexOf(ss) && this._options.storageBuffers.push(ss), this._storageBuffers[ss] = Cs, this
+       static _IsCanvasElement(bb) {
+         return void 0 !== bb.toDataURL
```

#### 28. `bundles/bloxd.io/chunks/js/325.js` (Changed code · before: `L161-L164` → after: `L574-L575`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-3ad1b719eed290ebaa08d7dde9ff55dcc8b03c0a8709fc0532aad1b3b172feb5R574) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-3ad1b719eed290ebaa08d7dde9ff55dcc8b03c0a8709fc0532aad1b3b172feb5) · [After (L574-L575)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/325.js#L574-L575) · [Before (L161-L164)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/325.js#L161-L164)

```diff
-       setDefine(ss, Cs) {
-         const ts = ss.trimEnd() + " ",
-           ks = this.options.defines.findIndex((Cs => Cs === ss || Cs.startsWith(ts)));
-         return ks >= 0 && this.options.defines.splice(ks, 1), ("boolean" !== typeof Cs || Cs) && this.options.defines.push(ts + Cs), this
+       _rebuild() {
+         this.update()
```

#### 29. `bundles/bloxd.io/chunks/js/325.js` (Changed code · before: `L166-L167` → after: `L577-L586`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-3ad1b719eed290ebaa08d7dde9ff55dcc8b03c0a8709fc0532aad1b3b172feb5R577) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-3ad1b719eed290ebaa08d7dde9ff55dcc8b03c0a8709fc0532aad1b3b172feb5) · [After (L577-L586)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/325.js#L577-L586) · [Before (L166-L167)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/325.js#L166-L167)

```diff
-       isReadyForSubMesh(ss, Cs, ts) {
-         return this.isReady(ss, ts, Cs)
+     }
+   },
+   45254: (bb, Lb, Qb) => {
+     Qb.d(Lb, {
+       d: () => Vb
+     });
+     var Yb = Qb(44671);
+     class Vb extends Yb.f {
+       get depth() {
+         return this._depth
```

#### 30. `bundles/bloxd.io/chunks/js/325.js` (Changed code · before: `L169-L249` → after: `L588-L595`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-3ad1b719eed290ebaa08d7dde9ff55dcc8b03c0a8709fc0532aad1b3b172feb5R588) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-3ad1b719eed290ebaa08d7dde9ff55dcc8b03c0a8709fc0532aad1b3b172feb5) · [After (L588-L595)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/325.js#L588-L595) · [Before (L169-L249)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/325.js#L169-L249)

```diff
-       isReady(ss, Cs, ts) {
-         const ks = ts && this._storeEffectOnSubMeshes;
-         if (this.isFrozen) {
-           const ss = ks ? ts._drawWrapper : this._drawWrapper;
-           if (ss.effect && ss._wasPreviouslyReady && ss._wasPreviouslyUsingInstances === Cs) return !0
-         }
-         const Es = this.JY(),
-           Os = Es.zH(),
-           hs = [],
-           ps = [];
-         let xs = null,
-           Hs = this._shaderPath,
-           Ms = this._options.uniforms,
-           ws = this._options.uniformBuffers,
-           Xs = this._options.samplers;
-         Os.getCaps().multiview && Es.activeCamera && Es.activeCamera.outputRenderTarget && Es.activeCamera.outputRenderTarget.getViewCount() > 1 && (this._multiview = !0, hs.push("#define MULTIVIEW"), -1 !== Ms.indexOf("viewProjection") && -1 === Ms.indexOf("viewProjectionR") &&  … [truncated]
- ... (65 more removed lines; see GitHub link above)
+       constructor(bb, Lb, Qb, Vb, Hb, Sb) {
+         let rb = !(arguments.length > 6 && void 0 !== arguments[6]) || arguments[6],
+           fb = arguments.length > 7 && void 0 !== arguments[7] && arguments[7],
+           mb = arguments.length > 8 && void 0 !== arguments[8] ? arguments[8] : Yb.f.TRILINEAR_SAMPLINGMODE,
+           Ab = arguments.length > 9 && void 0 !== arguments[9] ? arguments[9] : 0,
+           Fb = arguments.length > 10 ? arguments[10] : void 0,
+           wb = arguments.length > 11 ? arguments[11] : void 0;
+         super(null, Sb, !rb, fb), this.format = Hb, this._texture = Sb.MG().createRawTexture2DArray(bb, Lb, Qb, Vb, Hb, rb, fb, mb, null, Ab, Fb ?? 0, wb), this._depth = Vb, this.is2DArray = !0
```

#### 31. `bundles/bloxd.io/chunks/js/325.js` (Changed code · before: `L251-L252` → after: `L597-L598`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-3ad1b719eed290ebaa08d7dde9ff55dcc8b03c0a8709fc0532aad1b3b172feb5R597) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-3ad1b719eed290ebaa08d7dde9ff55dcc8b03c0a8709fc0532aad1b3b172feb5) · [After (L597-L598)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/325.js#L597-L598) · [Before (L251-L252)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/325.js#L251-L252)

```diff
-       bindForSubMesh(ss, Cs, ts) {
-         this.bind(ss, Cs, ts._drawWrapperOverride?.effect, ts)
+       update(bb) {
+         this.updateMipLevel(bb, 0)
```

#### 32. `bundles/bloxd.io/chunks/js/325.js` (Changed code · before: `L254-L401` → after: `L600-L601`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-3ad1b719eed290ebaa08d7dde9ff55dcc8b03c0a8709fc0532aad1b3b172feb5R600) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-3ad1b719eed290ebaa08d7dde9ff55dcc8b03c0a8709fc0532aad1b3b172feb5) · [After (L600-L601)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/325.js#L600-L601) · [Before (L254-L401)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/325.js#L254-L401)

```diff
-       bind(ss, Cs, ts, ks) {
-         const os = ks && this._storeEffectOnSubMeshes,
-           Es = ts ?? (os ? ks.effect : this.getEffect());
-         if (!Es) return;
-         const Ps = this.JY();
-         this._activeEffect = Es, this.bindOnlyWorldMatrix(ss, ts);
-         const Os = this._options.uniformBuffers;
-         let zs = !1;
-         if (Es && Os && Os.length > 0 && Ps.zH().supportsUniformBuffers)
-           for (let ps = 0; ps < Os.length; ++ps) {
-             switch (Os[ps]) {
-               case "Mesh":
-                 Cs && (Cs.getMeshUniformBuffer().bindToEffect(Es, "Mesh"), Cs.transferToEffect(ss));
-                 break;
-               case "Scene":
-                 (0, qs.q)(Es, Ps.getSceneUniformBuffer()), Ps.finalizeSceneUbo(), zs = !0
- ... (132 more removed lines; see GitHub link above)
+       updateMipLevel(bb, Lb) {
+         this._texture && this._getEngine().updateRawTexture2DArray(this._texture, bb, this._texture.format, this._texture.invertY, null, this._texture.type, Lb)
```

#### 33. `bundles/bloxd.io/chunks/js/325.js` (Changed code · before: `L403-L447` → after: `L603-L604`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-3ad1b719eed290ebaa08d7dde9ff55dcc8b03c0a8709fc0532aad1b3b172feb5R603) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-3ad1b719eed290ebaa08d7dde9ff55dcc8b03c0a8709fc0532aad1b3b172feb5) · [After (L603-L604)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/325.js#L603-L604) · [Before (L403-L447)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/325.js#L403-L447)

```diff
-       serialize() {
-         const ss = ks.c.Serialize(this);
-         let Cs;
-         for (Cs in ss.customType = "BABYLON.ShaderMaterial", ss.uniqueId = this.uniqueId, ss.options = this._options, ss.shaderPath = this._shaderPath, ss.storeEffectOnSubMeshes = this._storeEffectOnSubMeshes, ss.stencil = this.stencil.serialize(), ss.textures = {}, this._texture … [truncated]
-         for (Cs in ss.textureArrays = {}, this._textureArrays) {
-           ss.textureArrays[Cs] = [];
-           const ts = this._textureArrays[Cs];
-           for (let ks = 0; ks < ts.length; ks++) ss.textureArrays[Cs].push(ts[ks].serialize())
-         }
-         for (Cs in ss.ints = {}, this._ints) ss.ints[Cs] = this._ints[Cs];
-         for (Cs in ss.uints = {}, this._uints) ss.uints[Cs] = this._uints[Cs];
-         for (Cs in ss.floats = {}, this._floats) ss.floats[Cs] = this._floats[Cs];
-         for (Cs in ss.floatsArrays = {}, this._floatsArrays) ss.floatsArrays[Cs] = this._floatsArrays[Cs];
-         for (Cs in ss.colors3 = {}, this._colors3) {
-           const ts = this._colors3[Cs];
-           ss.colors3[Cs] = [ts.r, ts.g, ts.b]
- ... (29 more removed lines; see GitHub link above)
+       static CreateRGBATexture(bb, Lb, Qb, Yb, Hb) {
+         return new Vb(bb, Lb, Qb, Yb, 5, Hb, !(arguments.length > 5 && void 0 !== arguments[5]) || arguments[5], arguments.length > 6 && void 0 !== arguments[6] && arguments[6], arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : 3, arguments.length > 8 && void 0 !== … [truncated]
```

#### 34. `bundles/bloxd.io/chunks/js/325.js` (Changed code · before: `L450-L569` → after: `L607-L620`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-3ad1b719eed290ebaa08d7dde9ff55dcc8b03c0a8709fc0532aad1b3b172feb5R607) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-3ad1b719eed290ebaa08d7dde9ff55dcc8b03c0a8709fc0532aad1b3b172feb5) · [After (L607-L620)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/325.js#L607-L620) · [Before (L450-L569)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/325.js#L450-L569)

```diff
- 
-     function ws(ss, Cs, ts) {
-       const os = ks.c.Parse((() => new Ms(ss.name, Cs, ss.shaderPath, ss.options, ss.storeEffectOnSubMeshes)), ss, Cs, ts);
-       let Ps;
-       for (Ps in ss.stencil && os.stencil.parse(ss.stencil, Cs, ts), ss.textures) os.setTexture(Ps, Os.f.Parse(ss.textures[Ps], Cs, ts));
-       for (Ps in ss.textureArrays) {
-         const ks = ss.textureArrays[Ps],
-           Es = [];
-         for (let ss = 0; ss < ks.length; ss++) Es.push(Os.f.Parse(ks[ss], Cs, ts));
-         os.setTextureArray(Ps, Es)
-       }
-       for (Ps in ss.ints) os.setInt(Ps, ss.ints[Ps]);
-       for (Ps in ss.uints) os.setUInt(Ps, ss.uints[Ps]);
-       for (Ps in ss.floats) os.setFloat(Ps, ss.floats[Ps]);
-       for (Ps in ss.floatsArrays) os.setFloats(Ps, ss.floatsArrays[Ps]);
-       for (Ps in ss.colors3) {
- ... (104 more removed lines; see GitHub link above)
+   },
+   45250: (bb, Lb, Qb) => {
+     Qb.d(Lb, {
+       c: () => Yb.c
+     });
+     var Yb = Qb(44556);
+     (0, Yb.g)()
+   },
+   44275: (bb, Lb, Qb) => {
+     Qb.d(Lb, {
+       c: () => Yb.g
+     });
+     var Yb = Qb(44283);
+     (0, Yb.c)()
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/326.js` (g2svyd.62c6887b → c6caxy.bad429cd)

- **File**: `bundles/bloxd.io/chunks/js/326.js` (56 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-f0abd810d6f9a6f3023e02288c497c1e1609fac18387e44c67847ee3a26b075a)

#### 1. `bundles/bloxd.io/chunks/js/326.js` (Changed code · before: `L4-L6` → after: `L4-L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-f0abd810d6f9a6f3023e02288c497c1e1609fac18387e44c67847ee3a26b075aR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-f0abd810d6f9a6f3023e02288c497c1e1609fac18387e44c67847ee3a26b075a) · [After (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/326.js#L4-L6) · [Before (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/326.js#L4-L6)

```diff
-   44049: (ss, Cs, ts) => {
-     ts.r(Cs), ts.d(Cs, {
-       default: () => Wt
+   44397: (bb, Lb, Qb) => {
+     Qb.d(Lb, {
+       e: () => Jb
```

#### 2. `bundles/bloxd.io/chunks/js/326.js` (Changed code · before: `L8-L74` → after: `L8-L15`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-f0abd810d6f9a6f3023e02288c497c1e1609fac18387e44c67847ee3a26b075aR8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-f0abd810d6f9a6f3023e02288c497c1e1609fac18387e44c67847ee3a26b075a) · [After (L8-L15)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/326.js#L8-L15) · [Before (L8-L74)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/326.js#L8-L74)

```diff
-     var ks = ts(49),
-       os = ts(1325),
-       Es = ts.n(os);
-     const Ps = ["forward", "backward", "left", "right", "jump", "sprint", "crouch", "primary", "secondary", "middle"],
-       Os = 3e3;
- 
-     function zs(ss) {
-       return ss.down && ss.inPlay && !ss.bound
-     }
- 
-     function hs(ss, Cs) {
-       let ts = 0,
-         ks = ss.length;
-       for (; ts < ks;) {
-         const os = ts + ks >> 1;
-         ss[os].atMs <= Cs ? ts = os + 1 : ks = os
- ... (51 more removed lines; see GitHub link above)
+     var Yb = Qb(44185),
+       Vb = Qb(44189),
+       Hb = Qb(40628),
+       Sb = Qb(44404),
+       rb = Qb(44437),
+       fb = Qb(44384),
+       mb = Qb(44290);
+     let Ab = (() => {
```

#### 3. `bundles/bloxd.io/chunks/js/326.js` (Changed code · before: `L76-L163` → after: `L17-L41`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-f0abd810d6f9a6f3023e02288c497c1e1609fac18387e44c67847ee3a26b075aR17) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-f0abd810d6f9a6f3023e02288c497c1e1609fac18387e44c67847ee3a26b075a) · [After (L17-L41)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/326.js#L17-L41) · [Before (L76-L163)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/326.js#L76-L163)

```diff
-       const ts = Ds[ss];
-       if (void 0 !== ts) return ts;
-       const ks = null !== (Cs = /^(?:Key|Digit)(.)$/.exec(ss)) && void 0 !== Cs ? Cs : /^Numpad(.+)$/.exec(ss);
-       return null !== ks ? ss.startsWith("Numpad") ? `Num ${ks[1]}` : ks[1] : ss
-     }
-     const fs = 250,
-       Hs = 60;
-     var Ts = ts(1516);
-     const Ms = 6;
- 
-     function ws(ss) {
-       const Cs = Math.max(0, Math.floor(ss / 1e3)),
-         ts = Math.floor(Cs / 3600),
-         ks = Math.floor(Cs % 3600 / 60),
-         os = String(Cs % 60).padStart(2, "0");
-       return ts > 0 ? `${ts}:${String(ks).padStart(2,"0")}:${os}` : `${ks}:${os}`
- ... (72 more removed lines; see GitHub link above)
+       let Lb, Qb, Sb, rb, Ab, Fb, wb, Xb, Gb, Tb, kb, ib = [],
+         ab = [],
+         lb = [],
+         Nb = [],
+         sb = [],
+         xb = [],
+         zb = [],
+         Pb = [],
+         gb = [],
+         Jb = [],
+         eb = [],
+         Kb = [],
+         pb = [],
+         Mb = [],
+         ob = [],
+         jb = [],
+ ... (9 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/326.js` (Changed code · before: `L165-L200` → after: `L43-L55`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-f0abd810d6f9a6f3023e02288c497c1e1609fac18387e44c67847ee3a26b075aR43) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-f0abd810d6f9a6f3023e02288c497c1e1609fac18387e44c67847ee3a26b075a) · [After (L43-L55)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/326.js#L43-L55) · [Before (L165-L200)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/326.js#L165-L200)

```diff
-       }), []);
-       const Fs = (0, ks.useMemo)((() => 0 === ns ? null : function(ss, Cs, ts) {
-           const ks = Math.max(1, Math.min(ts, Math.floor(Cs.durationMs / fs))),
-             os = Cs.durationMs / ks,
-             Es = new Array(ks).fill(0);
-           for (const Ps of ss) Cs.contains(Ps.atMs) && Es[Math.min(ks - 1, Math.floor(Cs.toPosition(Ps.atMs) / os))]++;
-           return {
-             bucketMs: os,
-             fps: Es.map((ss => 0 === ss ? null : 1e3 * ss / os))
-           }
-         }(ts, Ds, Math.round(ns))), [ts, Ds, ns]),
-         Bs = Cs.lowFps,
-         bs = (0, ks.useMemo)((() => null === Fs ? null : (ss, Cs, ts, ks) => {
-           ! function(ss, Cs, ts, ks, os, Es) {
-             ss.clearRect(0, 0, ts, ks);
-             const Ps = ts / Cs.fps.length;
- ... (20 more removed lines; see GitHub link above)
+         attachControl(bb) {
+           bb = mb.g.BackCompatCameraNoPreventDefault(arguments), this._onCanvasBlurObserver || (this._scene = this.camera.N_(), this._engine = this._scene.MG(), this._onCanvasBlurObserver = this._engine.onCanvasBlurObservable.add((() => {
+             this._keys.length = 0
+           })), this._onKeyboardObserver = this._scene.onKeyboardObservable.add((Lb => {
+             const Qb = Lb.event;
+             if (!Qb.metaKey)
+               if (Lb.type === fb.b.KEYDOWN) {
+                 if (-1 !== this.keysUp.indexOf(Qb.keyCode) || -1 !== this.keysDown.indexOf(Qb.keyCode) || -1 !== this.keysLeft.indexOf(Qb.keyCode) || -1 !== this.keysRight.indexOf(Qb.keyCode) || -1 !== this.keysUpward.indexOf(Qb.keyCode) || -1 !== this.keysDownward.indexOf(Qb.key … [truncated]
+                   -1 === this._keys.indexOf(Qb.keyCode) && this._keys.push(Qb.keyCode), bb || Qb.preventDefault()
+                 }
+               } else if (-1 !== this.keysUp.indexOf(Qb.keyCode) || -1 !== this.keysDown.indexOf(Qb.keyCode) || -1 !== this.keysLeft.indexOf(Qb.keyCode) || -1 !== this.keysRight.indexOf(Qb.keyCode) || -1 !== this.keysUpward.indexOf(Qb.keyCode) || -1 !== this.keysDownward.indexOf(Q … [truncated]
+               const Lb = this._keys.indexOf(Qb.keyCode);
+               Lb >= 0 && this._keys.splice(Lb, 1), bb || Qb.preventDefault()
```

#### 5. `bundles/bloxd.io/chunks/js/326.js` (Changed code · before: `L202-L204` → after: `L57-L71`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-f0abd810d6f9a6f3023e02288c497c1e1609fac18387e44c67847ee3a26b075aR57) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-f0abd810d6f9a6f3023e02288c497c1e1609fac18387e44c67847ee3a26b075a) · [After (L57-L71)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/326.js#L57-L71) · [Before (L202-L204)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/326.js#L202-L204)

```diff
-             return {
-               presses: os,
-               unbound: Es
+           })))
+         }
+         detachControl() {
+           this._scene && (this._onKeyboardObserver && this._scene.onKeyboardObservable.remove(this._onKeyboardObserver), this._onCanvasBlurObserver && this._engine.onCanvasBlurObservable.remove(this._onCanvasBlurObserver), this._onKeyboardObserver = null, this._onCanvasBlurObserv … [truncated]
+         }
+         checkInputs() {
+           if (this._onKeyboardObserver) {
+             const bb = this.camera,
+               Lb = bb.movement.input,
+               Qb = Lb.getEntry("keyboard", "translate"),
+               Yb = Lb.getEntry("keyboard", "rotate"),
+               Vb = Yb?.sensitivity ?? 1,
+               Sb = bb._localDirection.vYb(0, 0, 0);
+             for (let Hb = 0; Hb < this._keys.length; Hb++) {
+               const Lb = this._keys[Hb]; - 1 !== this.keysLeft.indexOf(Lb) ? Sb.x -= 1 : -1 !== this.keysUp.indexOf(Lb) ? Sb.z += 1 : -1 !== this.keysRight.indexOf(Lb) ? Sb.x += 1 : -1 !== this.keysDown.indexOf(Lb) ? Sb.z -= 1 : -1 !== this.keysUpward.indexOf(Lb) ? Sb.y += 1 : -1 … [truncated]
```

#### 6. `bundles/bloxd.io/chunks/js/326.js` (Changed code · before: `L206-L243` → after: `L73-L75`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-f0abd810d6f9a6f3023e02288c497c1e1609fac18387e44c67847ee3a26b075aR73) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-f0abd810d6f9a6f3023e02288c497c1e1609fac18387e44c67847ee3a26b075a) · [After (L73-L75)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/326.js#L73-L75) · [Before (L206-L243)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/326.js#L206-L243)

```diff
-           }(os.keys, Ds, Math.max(1, Math.round(ns)));
-           return (Cs, ts, ks, os) => {
-             ! function(ss, Cs, ts, ks, os) {
-               ss.clearRect(0, 0, ts, ks);
-               const Es = ts / Cs.presses.length;
-               Cs.presses.forEach(((ts, Ps) => {
-                 if (0 === ts) return;
-                 const Os = Cs.unbound[Ps] > 0;
-                 ss.globalAlpha = Os ? 1 : Math.min(1, .35 + .15 * ts), ss.fillStyle = Os ? os.unbound : os.presses, ss.fillRect(Ps * Es, 0, Math.max(Os ? 2 : 1, Es), ks)
-               })), ss.globalAlpha = 1
-             }(Cs, ss, ts, ks, {
-               presses: Xs(os, "--brv-key-press"),
-               unbound: Xs(os, "--brv-key-unbound")
-             })
-           }
-         }), [os, Ds, ns]),
- ... (22 more removed lines; see GitHub link above)
+             if (Qb && (0 !== Sb.x || 0 !== Sb.y || 0 !== Sb.z)) {
+               const Lb = bb._computeLocalCameraSpeed() * (Qb.sensitivity ?? 1);
+               Sb.normalize().scaleInPlace(Lb), bb.N_().useRightHandedSystem && (Sb.z *= -1), bb.getViewMatrix().invertToRef(bb._cameraTransformMatrix), Hb.l.TransformNormalToRef(Sb, bb._cameraTransformMatrix, bb._transformedDirection), bb.cameraDirection.addInPlace(bb._transforme … [truncated]
```

#### 7. `bundles/bloxd.io/chunks/js/326.js` (Changed code · before: `L255-L320` → after: `L78-L103`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-f0abd810d6f9a6f3023e02288c497c1e1609fac18387e44c67847ee3a26b075aR78) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-f0abd810d6f9a6f3023e02288c497c1e1609fac18387e44c67847ee3a26b075a) · [After (L78-L103)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/326.js#L78-L103) · [Before (L255-L320)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/326.js#L255-L320)

```diff
-         },
-         Us = null === ls || 0 === ns ? null : {
-           px: ls,
-           positionMs: Math.max(0, Math.min(ns, ls)) / ns * as
-         },
-         ys = null === Us || null === Fs ? null : function(ss, Cs) {
-           const ts = Math.max(0, Math.min(ss.fps.length - 1, Math.floor(Cs / ss.bucketMs))),
-             ks = ss.fps[ts];
-           return null === ks ? null : Math.round(ks)
-         }(Fs, Us.positionMs),
-         Ws = null !== Us && hs.some((ss => Us.px >= Ls(ss.startMs) && Us.px < Ls(ss.endMs))),
-         is = null === Us ? void 0 : Es.find((ss => {
-           var Cs;
-           return Us.px >= Ls(ss.atMs) - Ms && Us.px <= Ls(null !== (Cs = ss.endMs) && void 0 !== Cs ? Cs : ss.atMs) + Ms
-         })),
-         rs = null === Us ? void 0 : Ks.find((ss => Us.px >= Ls(ss.startMs) - Ms && Us.px <= Ls(ss.endMs) + Ms));
- ... (50 more removed lines; see GitHub link above)
+         }
+         getClassName() {
+           return "FreeCameraKeyboardMoveInput"
+         }
+         _onLostFocus() {
+           this._keys.length = 0
+         }
+         getSimpleName() {
+           return "keyboard"
+         }
+         _getLocalRotation() {
+           const bb = this.camera._calculateHandednessMultiplier();
+           return this.rotationSpeed * this._engine.getDeltaTime() / 1e3 * bb
+         }
+       }, (() => {
+         const Hb = "function" === typeof Symbol && Symbol.metadata ? Object.create(null) : void 0;
+ ... (10 more added lines; see GitHub link above)
```

#### 8. `bundles/bloxd.io/chunks/js/326.js` (Changed code · before: `L347-L370` → after: `L106-L241`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-f0abd810d6f9a6f3023e02288c497c1e1609fac18387e44c67847ee3a26b075aR106) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-f0abd810d6f9a6f3023e02288c497c1e1609fac18387e44c67847ee3a26b075a) · [After (L106-L241)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/326.js#L106-L241) · [Before (L347-L370)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/326.js#L347-L370)

```diff
-           children: [ws(Us.positionMs), null !== ys && ` \xb7 ${ps.fps(ys)}`, void 0 !== is && ` \xb7 ${As(is,ps)}`, Ws && ` \xb7 ${ps.videoGap}`, void 0 !== rs && ` \xb7 ${ps.unboundKeys((Zs=rs.keys,Zs.map((ss=>{let[Cs,ts]=ss;return ts>1?`${qs(Cs)} \xd7${ts}`:qs(Cs)})).join(", " … [truncated]
-         })]
-       });
-       var Zs
-     }
-     var ns = ts(6168),
-       vs = ts(1428),
-       ls = ts(6004),
-       Vs = ts(1778),
-       Gs = ts(1766),
-       as = ts(1679),
-       Fs = ts(8420),
-       Bs = ts(6950),
-       bs = ts(6944);
-     const cs = [.5, 1, 2, 4, 8, 16];
-     var Ks = ts(44054);
- ... (8 more removed lines; see GitHub link above)
+           metadata: Hb
+         }, ib, ab), (0, Yb.i)(null, null, Qb, {
+           kind: "field",
+           name: "keysUpward",
+           static: !1,
+           private: !1,
+           access: {
+             has: bb => "keysUpward" in bb,
+             get: bb => bb.keysUpward,
+             set: (bb, Lb) => {
+               bb.keysUpward = Lb
+             }
+           },
+           metadata: Hb
+         }, lb, Nb), (0, Yb.i)(null, null, Sb, {
+           kind: "field",
+ ... (120 more added lines; see GitHub link above)
```

#### 9. `bundles/bloxd.io/chunks/js/326.js` (Changed code · before: `L372-L393` → after: `L243-L261`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-f0abd810d6f9a6f3023e02288c497c1e1609fac18387e44c67847ee3a26b075aR243) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-f0abd810d6f9a6f3023e02288c497c1e1609fac18387e44c67847ee3a26b075a) · [After (L243-L261)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/326.js#L243-L261) · [Before (L372-L393)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/326.js#L372-L393)

```diff
-       }
-       return ts
-     }
-     class Ls {
-       constructor(ss) {
-         this.LT = void 0, this.durationMs = void 0, this.positionStarts = void 0, this.LT = Rs(ss), this.positionStarts = [];
-         let Cs = 0;
-         for (const ts of this.LT) this.positionStarts.push(Cs), Cs += ts.endMs - ts.startMs;
-         this.durationMs = Cs
-       }
-       get startMs() {
-         var ss, Cs;
-         return null !== (ss = null === (Cs = this.LT[0]) || void 0 === Cs ? void 0 : Cs.startMs) && void 0 !== ss ? ss : 0
-       }
-       get endMs() {
-         var ss, Cs;
- ... (6 more removed lines; see GitHub link above)
+       })(), bb
+     })();
+     rb.b.FreeCameraKeyboardMoveInput = Ab;
+     var Fb = Qb(40655),
+       wb = Qb(44382);
+     let Xb = (() => {
+       var bb;
+       let Lb, Qb, Hb = [],
+         Sb = [],
+         rb = [],
+         fb = [];
+       return bb = class {
+         _applyPointerRotation(bb, Lb) {
+           this._pointerConditions.button = this._currentActiveButton;
+           const Qb = this.camera.movement.input.resolveInteraction("pointer", this._pointerConditions);
+           if (!Qb || "rotate" !== Qb.interaction) return;
+ ... (3 more added lines; see GitHub link above)
```

#### 10. `bundles/bloxd.io/chunks/js/326.js` (Changed code · before: `L395-L409` → after: `L263-L265`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-f0abd810d6f9a6f3023e02288c497c1e1609fac18387e44c67847ee3a26b075aR263) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-f0abd810d6f9a6f3023e02288c497c1e1609fac18387e44c67847ee3a26b075a) · [After (L263-L265)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/326.js#L263-L265) · [Before (L395-L409)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/326.js#L395-L409)

```diff
-         return this.durationMs
-       }
-       toTime(ss) {
-         const Cs = Math.max(0, Math.min(this.durationMs, ss));
-         for (let ts = this.LT.length - 1; ts >= 0; ts--)
-           if (Cs >= this.positionStarts[ts]) return this.LT[ts].startMs + (Cs - this.positionStarts[ts]);
-         return this.startMs
-       }
-       contains(ss) {
-         return this.LT.some((Cs => ss >= Cs.startMs && ss < Cs.endMs))
-       }
-       nextPlayableTime(ss) {
-         for (const Cs of this.LT) {
-           if (ss < Cs.startMs) return Cs.startMs;
-           if (ss < Cs.endMs) return ss
+         constructor() {
+           let bb = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
+           this.touchEnabled = bb, this.buttons = (0, Yb.l)(this, Hb, [0, 1, 2]), this.angularSensibility = ((0, Yb.l)(this, Sb), (0, Yb.l)(this, rb, 2e3)), this._pointerInput = (0, Yb.l)(this, fb), this._previousPosition = null, this.onPointerMovedObservable = new Fb.c, this._all … [truncated]
```

#### 11. `bundles/bloxd.io/chunks/js/326.js` (Changed code · before: `L411-L478` → after: `L267-L310`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-f0abd810d6f9a6f3023e02288c497c1e1609fac18387e44c67847ee3a26b075aR267) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-f0abd810d6f9a6f3023e02288c497c1e1609fac18387e44c67847ee3a26b075a) · [After (L267-L310)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/326.js#L267-L310) · [Before (L411-L478)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/326.js#L411-L478)

```diff
-         return null
-       }
-     }
- 
-     function gs(ss) {
-       return [...ss].sort(((ss, Cs) => ss.startMs - Cs.startMs))
-     }
- 
-     function Us(ss, Cs) {
-       let ts = 1 / 0,
-         ks = -1 / 0;
-       const os = ss => {
-         ts = Math.min(ts, ss), ks = Math.max(ks, ss)
-       };
-       for (const Es of [...ss.videoSegments, ...ss.telemetryChunks]) os(Es.startMs), os(Es.endMs);
-       for (const Es of ss.domEvents) os(Cs.toEpoch(Es.timestamp));
- ... (52 more removed lines; see GitHub link above)
+         attachControl(bb) {
+           bb = mb.g.BackCompatCameraNoPreventDefault(arguments);
+           const Lb = this.camera.MG(),
+             Qb = Lb.getInputElement();
+           this._pointerInput || (this._pointerInput = Yb => {
+             const Vb = Yb.event,
+               Hb = "touch" === Vb.pointerType;
+             if (!this.touchEnabled && Hb) return;
+             if (Yb.type !== wb.c.POINTERMOVE && -1 === this.buttons.indexOf(Vb.button)) return;
+             const Sb = Vb.target;
+             if (Yb.type === wb.c.POINTERDOWN) {
+               if (Hb && -1 !== this._activePointerId || !Hb && -1 !== this._currentActiveButton) return;
+               this._activePointerId = Vb.pointerId;
+               try {
+                 Sb?.setPointerCapture(Vb.pointerId)
+               } catch (rb) {} - 1 === this._currentActiveButton && (this._currentActiveButton = Vb.button), this._previousPosition = {
+ ... (28 more added lines; see GitHub link above)
```

#### 12. `bundles/bloxd.io/chunks/js/326.js` (Changed code · before: `L480-L494` → after: `L312-L313`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-f0abd810d6f9a6f3023e02288c497c1e1609fac18387e44c67847ee3a26b075aR312) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-f0abd810d6f9a6f3023e02288c497c1e1609fac18387e44c67847ee3a26b075a) · [After (L312-L313)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/326.js#L312-L313) · [Before (L480-L494)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/326.js#L480-L494)

```diff
-         this.samples.sort(((ss, Cs) => ss.domMs - Cs.domMs))
-       }
-       toEpoch(ss) {
-         return ss + this.offsetAtDom(ss)
-       }
-       toDom(ss) {
-         return ss - this.offsetAtDom(ss)
-       }
-       offsetAtDom(ss) {
-         var Cs, ts;
-         let ks = 0,
-           os = this.samples.length - 1;
-         for (; ks < os;) {
-           const Cs = Math.ceil((ks + os) / 2);
-           this.samples[Cs].domMs <= ss ? ks = Cs : os = Cs - 1
+         onContextMenu(bb) {
+           bb.preventDefault()
```

#### 13. `bundles/bloxd.io/chunks/js/326.js` (Changed code · before: `L496-L522` → after: `L315-L323`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-f0abd810d6f9a6f3023e02288c497c1e1609fac18387e44c67847ee3a26b075aR315) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-f0abd810d6f9a6f3023e02288c497c1e1609fac18387e44c67847ee3a26b075a) · [After (L315-L323)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/326.js#L315-L323) · [Before (L496-L522)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/326.js#L496-L522)

```diff
-         return null !== (Cs = null === (ts = this.samples[ks]) || void 0 === ts ? void 0 : ts.offsetMs) && void 0 !== Cs ? Cs : 0
-       }
-     }
-     const rs = new Set([Ks.g.MouseMove, Ks.g.MouseInteraction, Ks.g.Scroll, Ks.g.Input, Ks.g.TouchMove, Ks.g.Drag]),
-       Zs = "bloxd-active",
-       Qs = "player_death",
-       Is = "error",
-       Ys = {
-         $exception: "error",
-         [Is]: "error",
-         death: "death",
-         [Qs]: "death"
-       };
- 
-     function ds(ss, Cs, ts) {
-       return function(ss, Cs) {
- ... (11 more removed lines; see GitHub link above)
+         detachControl() {
+           if (this._observer) {
+             if (this.camera.N_()._inputManager._removeCameraPointerObserver(this._observer), this._contextMenuBind) {
+               const bb = this.camera.MG().getInputElement();
+               bb && bb.removeEventListener("contextmenu", this._contextMenuBind)
+             }
+             this.onPointerMovedObservable && this.onPointerMovedObservable.clear(), this._observer = null, this._onMouseMove = null, this._previousPosition = null
+           }
+           this._activePointerId = -1, this._currentActiveButton = -1
```

#### 14. `bundles/bloxd.io/chunks/js/326.js` (Changed code · before: `L524-L532` → after: `L325-L326`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-f0abd810d6f9a6f3023e02288c497c1e1609fac18387e44c67847ee3a26b075aR325) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-f0abd810d6f9a6f3023e02288c497c1e1609fac18387e44c67847ee3a26b075a) · [After (L325-L326)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/326.js#L325-L326) · [Before (L524-L532)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/326.js#L524-L532)

```diff
-         return ts
-       }(function(ss) {
-         const Cs = [];
-         for (const ts of ss) {
-           const ss = Cs.at(-1);
-           void 0 !== ss && ts.atMs - ss.endMs <= 5e3 ? ss.endMs = ts.atMs : Cs.push({
-             startMs: ts.atMs,
-             endMs: ts.atMs
-           })
+         getClassName() {
+           return "FreeCameraMouseInput"
```

#### 15. `bundles/bloxd.io/chunks/js/326.js` (Changed code · before: `L534-L594` → after: `L328-L329`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-f0abd810d6f9a6f3023e02288c497c1e1609fac18387e44c67847ee3a26b075aR328) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-f0abd810d6f9a6f3023e02288c497c1e1609fac18387e44c67847ee3a26b075a) · [After (L328-L329)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/326.js#L328-L329) · [Before (L534-L594)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/326.js#L534-L594)

```diff
-         return Cs
-       }(ss), Rs([...Cs, ...ts])).filter((ss => ss.endMs - ss.startMs >= 1e3))
-     }
- 
-     function es(ss) {
-       var Cs, ts, ks;
-       return ss.type === Ks.e.IncrementalSnapshot ? rs.has(null !== (ts = null === (ks = ss.data) || void 0 === ks ? void 0 : ks.source) && void 0 !== ts ? ts : -1) : ss.type === Ks.e.Custom && (null === (Cs = ss.data) || void 0 === Cs ? void 0 : Cs.tag) === Zs
-     }
-     const Ns = {
-         [Ks.j.MouseDown]: "mouse",
-         [Ks.j.TouchStart]: "touch"
-       },
-       ms = {
-         [Ks.j.MouseUp]: "mouse",
-         [Ks.j.TouchEnd]: "touch",
-         [Ks.j.TouchCancel]: "touch"
- ... (45 more removed lines; see GitHub link above)
+         getSimpleName() {
+           return "mouse"
```

#### 16. `bundles/bloxd.io/chunks/js/326.js` (Changed code · before: `L596-L671` → after: `L331-L363`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-f0abd810d6f9a6f3023e02288c497c1e1609fac18387e44c67847ee3a26b075aR331) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-f0abd810d6f9a6f3023e02288c497c1e1609fac18387e44c67847ee3a26b075a) · [After (L331-L363)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/326.js#L331-L363) · [Before (L596-L671)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/326.js#L596-L671)

```diff
-         es(zs) && ks.push({
-           startMs: ss,
-           endMs: ss
-         })
-       }
-       return Os(1 / 0), Es("mouse", 1 / 0), Es("touch", 1 / 0), ks.sort(((ss, Cs) => ss.startMs - Cs.startMs))
-     }
- 
-     function kC(ss, Cs) {
-       const ts = [];
-       for (const Ps of ss)
-         if (Ps.type === Ks.e.Custom) {
-           var ks;
-           const ss = null === (ks = Ps.data) || void 0 === ks ? void 0 : ks.tag,
-             os = void 0 === ss ? void 0 : Ys[ss];
-           void 0 !== os && ts.push({
- ... (60 more removed lines; see GitHub link above)
+       }, (() => {
+         const mb = "function" === typeof Symbol && Symbol.metadata ? Object.create(null) : void 0;
+         Lb = [(0, Vb.E)()], Qb = [(0, Vb.E)()], (0, Yb.i)(null, null, Lb, {
+           kind: "field",
+           name: "buttons",
+           static: !1,
+           private: !1,
+           access: {
+             has: bb => "buttons" in bb,
+             get: bb => bb.buttons,
+             set: (bb, Lb) => {
+               bb.buttons = Lb
+             }
+           },
+           metadata: mb
+         }, Hb, Sb), (0, Yb.i)(null, null, Qb, {
+ ... (17 more added lines; see GitHub link above)
```

#### 17. `bundles/bloxd.io/chunks/js/326.js` (Changed code · before: `L673-L750` → after: `L365-L379`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-f0abd810d6f9a6f3023e02288c497c1e1609fac18387e44c67847ee3a26b075aR365) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-f0abd810d6f9a6f3023e02288c497c1e1609fac18387e44c67847ee3a26b075a) · [After (L365-L379)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/326.js#L365-L379) · [Before (L673-L750)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/326.js#L673-L750)

```diff
-       }
-       get(ss) {
-         const Cs = this.getFresh(ss);
-         return null !== Cs ? Cs : null === this.source || this.unavailable.has(ss) || this.failedFetches > 0 ? "failed" : "pending"
-       }
-       needs(ss) {
-         return null === this.getFresh(ss) && !this.unavailable.has(ss)
-       }
-       request(ss) {
-         if (null === this.source || this.inFlight || this.failedFetches >= 3 || this.wallNowMs() < this.retryAtWallMs) return;
-         const Cs = ss.filter((ss => this.needs(ss)));
-         Cs.length > 0 && this.fetch(this.source, Cs.slice(0, this.source.maxSequences))
-       }
-       destroy() {
-         this.destroyed = !0
-       }
- ... (62 more removed lines; see GitHub link above)
+       })(), bb
+     })();
+     rb.b.FreeCameraMouseInput = Xb;
+     var Gb = Qb(44391);
+     let Tb = (() => {
+       var bb;
+       let Lb, Qb, Hb, Sb = [],
+         rb = [],
+         fb = [],
+         Ab = [],
+         Xb = [],
+         Tb = [];
+       return bb = class {
+         constructor() {
+           this.wheelPrecisionX = (0, Yb.l)(this, Sb, 3), this.wheelPrecisionY = ((0, Yb.l)(this, rb), (0, Yb.l)(this, fb, 3)), this.wheelPrecisionZ = ((0, Yb.l)(this, Ab), (0, Yb.l)(this, Xb, 3)), this.onChangedObservable = ((0, Yb.l)(this, Tb), new Fb.c), this._wheelDeltaX = 0,  … [truncated]
```

#### 18. `bundles/bloxd.io/chunks/js/326.js` (Changed code · before: `L752-L757` → after: `L381-L387`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-f0abd810d6f9a6f3023e02288c497c1e1609fac18387e44c67847ee3a26b075aR381) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-f0abd810d6f9a6f3023e02288c497c1e1609fac18387e44c67847ee3a26b075a) · [After (L381-L387)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/326.js#L381-L387) · [Before (L752-L757)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/326.js#L752-L757)

```diff
-       }
-       replaceUrls(ss) {
-         this.urls.reset(xC(ss));
-         for (const Cs of this.chunks) {
-           const ts = ss.find((ss => ss.startMs === Cs.chunk.startMs && ss.endMs === Cs.chunk.endMs));
-           void 0 !== ts && (Cs.chunk = ts, "failed" === Cs.status && (Cs.status = "idle"))
+         attachControl(bb) {
+           bb = mb.g.BackCompatCameraNoPreventDefault(arguments), this._wheel = Lb => {
+             if (Lb.type !== wb.c.POINTERWHEEL) return;
+             const Qb = Lb.event,
+               Yb = Qb.deltaMode === Gb.b.DOM_DELTA_LINE ? this._ffMultiplier : 1;
+             this._wheelDeltaX += this.wheelPrecisionX * Yb * Qb.deltaX / this._normalize, this._wheelDeltaY -= this.wheelPrecisionY * Yb * Qb.deltaY / this._normalize, this._wheelDeltaZ += this.wheelPrecisionZ * Yb * Qb.deltaZ / this._normalize, Qb.preventDefault && (bb || Qb.pre … [truncated]
+           }, this._observer = this.camera.N_()._inputManager._addCameraPointerObserver(this._wheel, wb.c.POINTERWHEEL)
```

#### 19. `bundles/bloxd.io/chunks/js/326.js` (Changed code · before: `L759-L804` → after: `L389-L416`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-f0abd810d6f9a6f3023e02288c497c1e1609fac18387e44c67847ee3a26b075aR389) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-f0abd810d6f9a6f3023e02288c497c1e1609fac18387e44c67847ee3a26b075a) · [After (L389-L416)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/326.js#L389-L416) · [Before (L759-L804)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/326.js#L759-L804)

```diff
-       }
-       destroy() {
-         this.destroyed = !0, this.urls.destroy()
-       }
-       getUrl(ss) {
-         var Cs;
-         if (void 0 === ss.sequence) return null !== (Cs = ss.url) && void 0 !== Cs ? Cs : null;
-         const ts = this.urls.get(ss.sequence);
-         return "string" === typeof ts ? null : ts.url
-       }
-       startLoad(ss, Cs, ts) {
-         ss.status = "loading", ss.attempts++, this.loading++, ts(Cs).then((Cs => {
-           this.destroyed || (ss.status = "loaded", ss.telemetry = Cs, this.merge(), this.onLoaded())
-         })).catch((Cs => {
-           this.destroyed || (console.error(`Failed to load replay telemetry for ${ss.chunk.startMs}-${ss.chunk.endMs}.`, Cs), ss.status = ss.attempts < 2 ? "idle" : "failed", this.onFailed())
-         })).finally((() => {
- ... (30 more removed lines; see GitHub link above)
+         detachControl() {
+           this._observer && (this.camera.N_()._inputManager._removeCameraPointerObserver(this._observer), this._observer = null, this._wheel = null), this.onChangedObservable && this.onChangedObservable.clear()
+         }
+         checkInputs() {
+           this.onChangedObservable.notifyObservers({
+             wheelDeltaX: this._wheelDeltaX,
+             wheelDeltaY: this._wheelDeltaY,
+             wheelDeltaZ: this._wheelDeltaZ
+           }), this._wheelDeltaX = 0, this._wheelDeltaY = 0, this._wheelDeltaZ = 0
+         }
+         getClassName() {
+           return "BaseCameraMouseWheelInput"
+         }
+         getSimpleName() {
+           return "mousewheel"
+         }
+ ... (12 more added lines; see GitHub link above)
```

#### 20. `bundles/bloxd.io/chunks/js/326.js` (Changed code · before: `L806-L927` → after: `L418-L429`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-f0abd810d6f9a6f3023e02288c497c1e1609fac18387e44c67847ee3a26b075aR418) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-f0abd810d6f9a6f3023e02288c497c1e1609fac18387e44c67847ee3a26b075a) · [After (L418-L429)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/326.js#L418-L429) · [Before (L806-L927)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/326.js#L806-L927)

```diff
-             of ss.events) "hidden" === Es && null === ks ? ks = os : "visible" === Es && null !== ks && (ts.push({
-             startMs: ks,
-             endMs: os
-           }), ks = null);
-           return null !== ks && ts.push({
-             startMs: ks,
-             endMs: Cs
-           }), Rs(ts)
-         }(ss.telemetry, ss.endMs)))
-       }
-     }
- 
-     function zC(ss) {
-       return {
-         inputRecorded: ss.some((ss => ss.keys.length > 0)),
-         frames: ss.flatMap((ss => ss.frames)),
- ... (106 more removed lines; see GitHub link above)
+           },
+           metadata: mb
+         }, Sb, rb), (0, Yb.i)(null, null, Qb, {
+           kind: "field",
+           name: "wheelPrecisionY",
+           static: !1,
+           private: !1,
+           access: {
+             has: bb => "wheelPrecisionY" in bb,
+             get: bb => bb.wheelPrecisionY,
+             set: (bb, Lb) => {
+               bb.wheelPrecisionY = Lb
```

#### 21. `bundles/bloxd.io/chunks/js/326.js` (Changed code · before: `L929-L946` → after: `L431-L442`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-f0abd810d6f9a6f3023e02288c497c1e1609fac18387e44c67847ee3a26b075aR431) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-f0abd810d6f9a6f3023e02288c497c1e1609fac18387e44c67847ee3a26b075a) · [After (L431-L442)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/326.js#L431-L442) · [Before (L929-L946)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/326.js#L929-L946)

```diff
-           }
-           return Rs(os).filter((ss => ss.endMs - ss.startMs >= ks))
-         }(this.activity.LT, Cs, this.timeline, this.options.inactivityThresholdMs), this.markerList = function(ss) {
-           const {
-             timeline: Cs
-           } = ss;
-           return [...kC(ss.domEvents, ss.domClock), ...ss.telemetry.events.filter((ss => {
-             let {
-               event: Cs
-             } = ss;
-             return "contextLost" === Cs
-           })).map((ss => {
-             let {
-               atMs: Cs
-             } = ss;
-             return {
- ... (2 more removed lines; see GitHub link above)
+           },
+           metadata: mb
+         }, fb, Ab), (0, Yb.i)(null, null, Hb, {
+           kind: "field",
+           name: "wheelPrecisionZ",
+           static: !1,
+           private: !1,
+           access: {
+             has: bb => "wheelPrecisionZ" in bb,
+             get: bb => bb.wheelPrecisionZ,
+             set: (bb, Lb) => {
+               bb.wheelPrecisionZ = Lb
```

#### 22. `bundles/bloxd.io/chunks/js/326.js` (Changed code · before: `L948-L959` → after: `L444-L450`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-f0abd810d6f9a6f3023e02288c497c1e1609fac18387e44c67847ee3a26b075aR444) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-f0abd810d6f9a6f3023e02288c497c1e1609fac18387e44c67847ee3a26b075a) · [After (L444-L450)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/326.js#L444-L450) · [Before (L948-L959)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/326.js#L948-L959)

```diff
-           })), ...ss.hidden.map((ss => ({
-             kind: "hidden",
-             atMs: ss.startMs,
-             endMs: ss.endMs
-           }))), ...ss.extraMarkers].filter((ss => ss.atMs >= Cs.startMs && ss.atMs <= Cs.endMs && (Cs.contains(ss.atMs) || Cs.contains(ss.atMs - 1)))).sort(((ss, Cs) => ss.atMs - Cs.atMs))
-         }({
-           domEvents: this.data.domEvents,
-           domClock: this.domClock,
-           telemetry: ss,
-           extraMarkers: this.data.markers,
-           hidden: Cs,
-           timeline: this.timeline
+           },
+           metadata: mb
+         }, Xb, Tb), mb && Object.defineProperty(bb, Symbol.metadata, {
+           enumerable: !0,
+           configurable: !0,
+           writable: !0,
+           value: mb
```

#### 23. `bundles/bloxd.io/chunks/js/326.js` (Changed code · before: `L961-L977` → after: `L452-L464`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-f0abd810d6f9a6f3023e02288c497c1e1609fac18387e44c67847ee3a26b075aR452) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-f0abd810d6f9a6f3023e02288c497c1e1609fac18387e44c67847ee3a26b075a) · [After (L452-L464)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/326.js#L452-L464) · [Before (L961-L977)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/326.js#L961-L977)

```diff
-       }
-     }
- 
-     function fC(ss) {
-       return Cs => ss >= Cs.startMs && ss < Cs.endMs
-     }
-     class HC {
-       constructor() {
-         this.addedAt = new Map, this.settleQueued = !1, this.plugin = {
-           handler: (ss, Cs, ts) => {
-             let {
-               replayer: ks
-             } = ts;
-             this.record(ss), Cs && !this.settleQueued && (this.settleQueued = !0, queueMicrotask((() => {
-               this.settleQueued = !1, this.settle(ks)
-             })))
- ... (1 more removed lines; see GitHub link above)
+       })(), bb
+     })();
+     var kb;
+     ! function(bb) {
+       bb[bb.MoveRelative = 0] = "MoveRelative", bb[bb.RotateRelative = 1] = "RotateRelative", bb[bb.MoveScene = 2] = "MoveScene"
+     }(kb || (kb = {}));
+     let ib = (() => {
+       var bb;
+       let Lb, Qb, Sb, rb, fb, mb, Ab, Fb, wb, Xb = Tb,
+         Gb = [];
+       return bb = class extends Xb {
+         constructor() {
+           super(...arguments), this.camera = (0, Yb.l)(this, Gb), this._moveRelative = Hb.l.Zero(), this._rotateRelative = Hb.l.Zero(), this._moveScene = Hb.l.Zero(), this._wheelXAction = kb.MoveRelative, this._wheelXActionCoordinate = 0, this._wheelYAction = kb.MoveRelative, thi … [truncated]
```

#### 24. `bundles/bloxd.io/chunks/js/326.js` (Changed code · before: `L979-L1004` → after: `L466-L467`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-f0abd810d6f9a6f3023e02288c497c1e1609fac18387e44c67847ee3a26b075aR466) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-f0abd810d6f9a6f3023e02288c497c1e1609fac18387e44c67847ee3a26b075a) · [After (L466-L467)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/326.js#L466-L467) · [Before (L979-L1004)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/326.js#L979-L1004)

```diff
-       }
-       settle(ss) {
-         const Cs = ss.iframe.contentDocument;
-         if (null === Cs || void 0 === Cs || !Cs.documentElement.classList.contains("rrweb-paused")) return;
-         const ts = ss.getMetaData().startTime + ss.getCurrentTime();
-         ! function(ss, Cs, ts, ks) {
-           for (const os of ss) {
-             const ss = os.effect,
-               Es = ts.get(Cs.getId(ss.target)),
-               Ps = void 0 === Es ? 1 / 0 : ks - Es,
-               Os = Math.min(Math.max(Ps, Number(os.currentTime)), Number(ss.getComputedTiming().endTime));
-             Number.isFinite(Os) && (os.currentTime = Os)
-           }
-         }(Cs.getAnimations(), ss.getMirror(), this.addedAt, ts)
-       }
-       record(ss) {
- ... (10 more removed lines; see GitHub link above)
+         getClassName() {
+           return "FreeCameraMouseWheelInput"
```

#### 25. `bundles/bloxd.io/chunks/js/326.js` (Changed code · before: `L1006-L1091` → after: `L469-L470`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-f0abd810d6f9a6f3023e02288c497c1e1609fac18387e44c67847ee3a26b075aR469) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-f0abd810d6f9a6f3023e02288c497c1e1609fac18387e44c67847ee3a26b075a) · [After (L469-L470)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/326.js#L469-L470) · [Before (L1006-L1091)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/326.js#L1006-L1091)

```diff
-       }
-     }
-     const TC = new Set(["src", "href", "xlink:href", "poster", "data", "background", "lowsrc", "dynsrc", "manifest", "icon", "action", "formaction", "ping", "codebase", "archive", "longdesc", "rr_src", "rr_dataurl"]),
-       MC = new Set(["srcset", "imagesrcset"]),
-       wC = new Set(["to", "from", "by", "values"]),
-       XC = new Set(["srcdoc", "http-equiv", "attributionsrc"]),
-       AC = /url\(\s*(?:"([^"]*)"|'([^']*)'|([^"')\s]*))\s*\)|@import\s*(?:"([^"]*)"|'([^']*)')|"\s*((?:[a-z][a-z\d+.-]*:|\/\/)[^"]*)"|'\s*((?:[a-z][a-z\d+.-]*:|\/\/)[^']*)'/gi,
-       SC = /url\(|@import|image-set|\\|["']\s*(?:[a-z][a-z\d+.-]*:|\/\/)/i,
-       uC = /\\(?:([\da-f]{1,6})\s?|(.))/gis,
-       nC = /url\(|@import(?!\s*"")|\/\\|\\[/\\]/i,
-       vC = /^(?:[a-z][a-z\d+.-]*:|\/\/|\\\\)/i,
-       lC = /^data:image\/(?!svg)/i,
-       VC = "about:invalid";
- 
-     function GC(ss, Cs) {
-       let {
- ... (70 more removed lines; see GitHub link above)
+         set wheelXMoveRelative(bb) {
+           null === bb && this._wheelXAction !== kb.MoveRelative || (this._wheelXAction = kb.MoveRelative, this._wheelXActionCoordinate = bb)
```

#### 26. `bundles/bloxd.io/chunks/js/326.js` (Changed code · before: `L1093-L1144` → after: `L472-L473`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-f0abd810d6f9a6f3023e02288c497c1e1609fac18387e44c67847ee3a26b075aR472) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-f0abd810d6f9a6f3023e02288c497c1e1609fac18387e44c67847ee3a26b075a) · [After (L472-L473)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/326.js#L472-L473) · [Before (L1093-L1144)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/326.js#L1093-L1144)

```diff
-         return TC.has(ks) ? GC(Cs, ts) ? Cs : null : "_csstext" === ks ? cC(Cs, ts) : SC.test(Cs) ? bC(Cs, ts) : Cs
-       }
-       if (Array.isArray(Cs)) return Cs.map((ss => KC("", ss, ts)));
-       if (null !== Cs && "object" === typeof Cs) {
-         const ks = "style" === ss.toLowerCase(),
-           os = {};
-         for (const [ss, Ps] of Object.entries(Cs)) os[ss] = KC(ks ? "" : ss, Ps, ts);
-         const {
-           id: Es
-         } = os;
-         if ("number" === typeof Es && ts.styleTextIds.has(Es))
-           for (const ss of ["textContent", "value"]) {
-             const Cs = os[ss];
-             "string" === typeof Cs && (os[ss] = cC(Cs, ts))
-           }
-         return os
- ... (36 more removed lines; see GitHub link above)
+         get wheelXMoveRelative() {
+           return this._wheelXAction !== kb.MoveRelative ? null : this._wheelXActionCoordinate
```

#### 27. `bundles/bloxd.io/chunks/js/326.js` (Changed code · before: `L1146-L1160` → after: `L475-L476`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-f0abd810d6f9a6f3023e02288c497c1e1609fac18387e44c67847ee3a26b075aR475) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-f0abd810d6f9a6f3023e02288c497c1e1609fac18387e44c67847ee3a26b075a) · [After (L475-L476)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/326.js#L475-L476) · [Before (L1146-L1160)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/326.js#L1146-L1160)

```diff
-         of ts) "number" === typeof Es && Cs.has(Es) && ks.add(os);
-       return ks
-     }
-     const gC = {
-         coarse: {
-           pointer: "coarse",
-           "any-pointer": "coarse",
-           hover: "none",
-           "any-hover": "none"
-         },
-         fine: {
-           pointer: "fine",
-           "any-pointer": "fine",
-           hover: "hover",
-           "any-hover": "hover"
+         set wheelYMoveRelative(bb) {
+           null === bb && this._wheelYAction !== kb.MoveRelative || (this._wheelYAction = kb.MoveRelative, this._wheelYActionCoordinate = bb)
```

#### 28. `bundles/bloxd.io/chunks/js/326.js` (Changed code · before: `L1162-L1197` → after: `L478-L546`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-f0abd810d6f9a6f3023e02288c497c1e1609fac18387e44c67847ee3a26b075aR478) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-f0abd810d6f9a6f3023e02288c497c1e1609fac18387e44c67847ee3a26b075a) · [After (L478-L546)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/326.js#L478-L546) · [Before (L1162-L1197)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/326.js#L1162-L1197)

```diff
-       },
-       UC = {
-         pointer: ["none", "coarse", "fine"],
-         "any-pointer": ["none", "coarse", "fine"],
-         hover: ["none", "hover"],
-         "any-hover": ["none", "hover"]
-       },
-       yC = "(min-width: 0px)",
-       WC = "(not (min-width: 0px))",
-       iC = /@media\b[^{;]*/gi,
-       rC = /\(\s*((?:any-)?(?:pointer|hover))\s*(?::\s*([a-z]+)\s*)?\)/gi,
-       ZC = /([{;]\s*)(mask-clip\s*:\s*([^;}]*\btext\b[^;}]*))/gi,
-       QC = new Set(["_cssText", "rule", "replace", "replaceSync"]);
- 
-     function JC(ss) {
-       const Cs = ss.attributes,
- ... (20 more removed lines; see GitHub link above)
+         get wheelYMoveRelative() {
+           return this._wheelYAction !== kb.MoveRelative ? null : this._wheelYActionCoordinate
+         }
+         set wheelZMoveRelative(bb) {
+           null === bb && this._wheelZAction !== kb.MoveRelative || (this._wheelZAction = kb.MoveRelative, this._wheelZActionCoordinate = bb)
+         }
+         get wheelZMoveRelative() {
+           return this._wheelZAction !== kb.MoveRelative ? null : this._wheelZActionCoordinate
+         }
+         set wheelXRotateRelative(bb) {
+           null === bb && this._wheelXAction !== kb.RotateRelative || (this._wheelXAction = kb.RotateRelative, this._wheelXActionCoordinate = bb)
+         }
+         get wheelXRotateRelative() {
+           return this._wheelXAction !== kb.RotateRelative ? null : this._wheelXActionCoordinate
+         }
+         set wheelYRotateRelative(bb) {
+ ... (53 more added lines; see GitHub link above)
```

#### 29. `bundles/bloxd.io/chunks/js/326.js` (Changed code · before: `L1199-L1238` → after: `L548-L556`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-f0abd810d6f9a6f3023e02288c497c1e1609fac18387e44c67847ee3a26b075aR548) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-f0abd810d6f9a6f3023e02288c497c1e1609fac18387e44c67847ee3a26b075a) · [After (L548-L556)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/326.js#L548-L556) · [Before (L1199-L1238)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/326.js#L1199-L1238)

```diff
-       }
-       return ts
-     }
- 
-     function YC(ss, Cs, ts) {
-       var ks;
-       if ("string" === typeof ss) {
-         if (!Cs) return ss;
-         const ks = function(ss) {
-           return ss.replace(ZC, "$1-webkit-mask-clip: $3; $2")
-         }(ss);
-         return null === ts.pointer ? ks : function(ss, Cs) {
-           return ss.replace(iC, (ss => ss.replace(rC, ((ss, ts, ks) => {
-             const os = ts.toLowerCase(),
-               Es = gC[Cs][os];
-             if (void 0 === ks) return "none" === Es ? WC : yC;
- ... (24 more removed lines; see GitHub link above)
+           switch (Qb) {
+             case 0:
+               Yb.set(bb, 0, 0);
+               break;
+             case 1:
+               Yb.set(0, bb, 0);
+               break;
+             case 2:
+               Yb.set(0, 0, bb)
```

#### 30. `bundles/bloxd.io/chunks/js/326.js` (Changed code · before: `L1240-L1271` → after: `L558-L569`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-f0abd810d6f9a6f3023e02288c497c1e1609fac18387e44c67847ee3a26b075aR558) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-f0abd810d6f9a6f3023e02288c497c1e1609fac18387e44c67847ee3a26b075a) · [After (L558-L569)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/326.js#L558-L569) · [Before (L1240-L1271)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/326.js#L1240-L1271)

```diff
-         }(ss, ts),
-         {
-           id: Es
-         } = os,
-         Ps = "number" === typeof Es && ts.styleTextIds.has(Es);
-       let Os = null;
-       for (const [zs, hs] of Object.entries(os)) {
-         const ss = YC(hs, QC.has(zs) || Ps && ("textContent" === zs || "value" === zs), ts);
-         ss !== hs && (Os ??= {
-           ...os
-         }, Os[zs] = ss)
-       }
-       return null !== (ks = Os) && void 0 !== ks ? ks : os
-     }
-     const dC = "brv-styles",
-       eC = [".brv-video-layer { position: absolute !important; margin: 0 !important; padding: 0 !important; border: 0 !important; }", ".brv-video-layer { overflow: hidden !important; pointer-events: none !important; background: none !important; transform: none !important; }", ".b … [truncated]
- ... (16 more removed lines; see GitHub link above)
+         }
+       }, (() => {
+         const Hb = "function" === typeof Symbol && Symbol.metadata ? Object.create(Xb[Symbol.metadata] ?? null) : void 0;
+         Lb = [(0, Vb.E)()], Qb = [(0, Vb.E)()], Sb = [(0, Vb.E)()], rb = [(0, Vb.E)()], fb = [(0, Vb.E)()], mb = [(0, Vb.E)()], Ab = [(0, Vb.E)()], Fb = [(0, Vb.E)()], wb = [(0, Vb.E)()], (0, Yb.i)(bb, null, Lb, {
+           kind: "setter",
+           name: "wheelXMoveRelative",
+           static: !1,
+           private: !1,
+           access: {
+             has: bb => "wheelXMoveRelative" in bb,
+             set: (bb, Lb) => {
+               bb.wheelXMoveRelative = Lb
```

#### 31. `bundles/bloxd.io/chunks/js/326.js` (Changed code · before: `L1273-L1341` → after: `L571-L581`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-f0abd810d6f9a6f3023e02288c497c1e1609fac18387e44c67847ee3a26b075aR571) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-f0abd810d6f9a6f3023e02288c497c1e1609fac18387e44c67847ee3a26b075a) · [After (L571-L581)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/326.js#L571-L581) · [Before (L1273-L1341)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/326.js#L1273-L1341)

```diff
-           }))
-         }(function(ss, Cs) {
-           const ts = {
-             hosts: Cs,
-             styleTextIds: LC(ss)
-           };
-           return ss.map((ss => ss.type === Ks.e.Meta ? ss : {
-             ...ss,
-             data: KC("data", ss.data, ts)
-           }))
-         }(Cs, Es), ts);
-         return new mC(ss, zs, ks, os, Ps, Os)
-       }
-       constructor(ss, Cs, ts, ks, os, Es) {
-         var Ps, Os, zs, hs;
-         this.domClock = ts, this.canvasSelectors = ks, this.videoLayer = os, this.replayer = void 0, this.pausedAnimations = new HC, this.firstDomMs = void 0, this.lastDomMs = void 0, this.lastCanvasRectMs = -1 / 0, this.lastDomCheckMs = -1 / 0, this.firstDomMs = null !== (Ps = n … [truncated]
- ... (53 more removed lines; see GitHub link above)
+           },
+           metadata: Hb
+         }, null, Gb), (0, Yb.i)(bb, null, Qb, {
+           kind: "setter",
+           name: "wheelYMoveRelative",
+           static: !1,
+           private: !1,
+           access: {
+             has: bb => "wheelYMoveRelative" in bb,
+             set: (bb, Lb) => {
+               bb.wheelYMoveRelative = Lb
```

#### 32. `bundles/bloxd.io/chunks/js/326.js` (Changed code · before: `L1343-L1391` → after: `L583-L593`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-f0abd810d6f9a6f3023e02288c497c1e1609fac18387e44c67847ee3a26b075aR583) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-f0abd810d6f9a6f3023e02288c497c1e1609fac18387e44c67847ee3a26b075a) · [After (L583-L593)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/326.js#L583-L593) · [Before (L1343-L1391)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/326.js#L1343-L1391)

```diff
-             return null
-           }(ss, this.canvasSelectors),
-           ts = this.videoLayer.element;
-         null !== Cs ? (ts.previousSibling !== Cs && Cs.after(ts), ts.style.display = "", ts.style.left = `${Cs.offsetLeft}px`, ts.style.top = `${Cs.offsetTop}px`, ts.style.width = `${Cs.offsetWidth}px`, ts.style.height = `${Cs.offsetHeight}px`) : ts.style.display = "none"
-       }
-     }
-     const jC = {
-       width: 1280,
-       height: 720
-     };
-     class st {
-       constructor(ss, Cs) {
-         this.root = ss, this.onViewportChanged = Cs, this.element = void 0, this.viewport = null, this.resizeObserver = void 0, this.element = document.createElement("div"), this.element.className = "brv-stage", ss.appendChild(this.element), this.resizeObserver = new ResizeObserv … [truncated]
-           this.fit()
-         })), this.resizeObserver.observe(ss)
-       }
- ... (33 more removed lines; see GitHub link above)
+           },
+           metadata: Hb
+         }, null, Gb), (0, Yb.i)(bb, null, Sb, {
+           kind: "setter",
+           name: "wheelZMoveRelative",
+           static: !1,
+           private: !1,
+           access: {
+             has: bb => "wheelZMoveRelative" in bb,
+             set: (bb, Lb) => {
+               bb.wheelZMoveRelative = Lb
```

#### 33. `bundles/bloxd.io/chunks/js/326.js` (Changed code · before: `L1393-L1422` → after: `L595-L687`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-f0abd810d6f9a6f3023e02288c497c1e1609fac18387e44c67847ee3a26b075aR595) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-f0abd810d6f9a6f3023e02288c497c1e1609fac18387e44c67847ee3a26b075a) · [After (L595-L687)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/326.js#L595-L687) · [Before (L1393-L1422)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/326.js#L1393-L1422)

```diff
-           }(ss)) && void 0 !== Cs ? Cs : []
-         })))
-       }
-       get(ss) {
-         return this.urls.get(ss)
-       }
-       update(ss, Cs, ts) {
-         this.urls.request(function(ss, Cs, ts, ks) {
-           return ss.filter((ss => ss.endMs > Cs && ss.startMs < Cs + ts && ks(ss.sequence))).map((ss => ss.sequence))
-         }(ss, Cs, 12e4 * Math.max(1, ts), (ss => this.urls.needs(ss))))
-       }
-       destroy() {
-         this.urls.destroy()
-       }
-     }
-     async function tt(ss, Cs, ts) {
- ... (14 more removed lines; see GitHub link above)
+           },
+           metadata: Hb
+         }, null, Gb), (0, Yb.i)(bb, null, rb, {
+           kind: "setter",
+           name: "wheelXRotateRelative",
+           static: !1,
+           private: !1,
+           access: {
+             has: bb => "wheelXRotateRelative" in bb,
+             set: (bb, Lb) => {
+               bb.wheelXRotateRelative = Lb
+             }
+           },
+           metadata: Hb
+         }, null, Gb), (0, Yb.i)(bb, null, fb, {
+           kind: "setter",
+ ... (77 more added lines; see GitHub link above)
```

#### 34. `bundles/bloxd.io/chunks/js/326.js` (Changed code · before: `L1424-L1482` → after: `L689-L713`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-f0abd810d6f9a6f3023e02288c497c1e1609fac18387e44c67847ee3a26b075aR689) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-f0abd810d6f9a6f3023e02288c497c1e1609fac18387e44c67847ee3a26b075a) · [After (L689-L713)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/326.js#L689-L713) · [Before (L1424-L1482)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/326.js#L1424-L1482)

```diff
-       })()))), ks.slice(0, os)
-     }
- 
-     function kt(ss) {
-       const Cs = [];
-       let ts = 0;
-       for (const ps of ss) Cs.push(ts), ts += ps.byteLength;
-       let ks = 0;
-       const os = ts => {
-           for (; Cs[ks] > ts;) ks--;
-           for (; ks + 1 < Cs.length && Cs[ks + 1] <= ts;) ks++;
-           return ss[ks][ts - Cs[ks]]
-         },
-         Es = ss => os(ss) * 2 ** 24 + 65536 * os(ss + 1) + 256 * os(ss + 2) + os(ss + 3);
-       let Ps = 0,
-         Os = !1,
- ... (43 more removed lines; see GitHub link above)
+         attachControl(bb) {
+           bb = mb.g.BackCompatCameraNoPreventDefault(arguments);
+           let Lb = null;
+           if (void 0 === this._pointerInput && (this._onLostFocus = () => {
+               this._offsetX = null, this._offsetY = null
+             }, this._pointerInput = Qb => {
+               const Yb = Qb.event,
+                 Vb = "mouse" === Yb.pointerType || this._isSafari && "undefined" === typeof Yb.pointerType;
+               if (this.allowMouse || !Vb)
+                 if (Qb.type === wb.c.POINTERDOWN) {
+                   if (bb || Yb.preventDefault(), this._pointerPressed.push(Yb.pointerId), 1 !== this._pointerPressed.length) return;
+                   Lb = {
+                     x: Yb.clientX,
+                     y: Yb.clientY
+                   }
+                 } else if (Qb.type === wb.c.POINTERUP) {
+ ... (9 more added lines; see GitHub link above)
```

#### 35. `bundles/bloxd.io/chunks/js/326.js` (Changed code · before: `L1484-L1522` → after: `L715-L718`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-f0abd810d6f9a6f3023e02288c497c1e1609fac18387e44c67847ee3a26b075aR715) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-f0abd810d6f9a6f3023e02288c497c1e1609fac18387e44c67847ee3a26b075a) · [After (L715-L718)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/326.js#L715-L718) · [Before (L1484-L1522)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/326.js#L1484-L1522)

```diff
-               return ts
-             }(Cs, ts), {
-               type: "video/mp4"
-             })
-           }(ks);
-         return null !== os && ks.length === Cs.length && this.remember(Pt(ss, Cs.length), os), os
-       }
-       remember(ss, Cs) {
-         this.blobs.delete(ss), this.blobs.set(ss, Cs), this.blobs.size > this.capacity && this.blobs.delete(this.blobs.keys().next().value)
-       }
-     }
- 
-     function Pt(ss, Cs) {
-       return `${ss}/${Cs}`
-     }
- 
- ... (23 more removed lines; see GitHub link above)
+             }), this._observer = this.camera.N_()._inputManager._addCameraPointerObserver(this._pointerInput, wb.c.POINTERDOWN | wb.c.POINTERUP | wb.c.POINTERMOVE), this._onLostFocus) {
+             const bb = this.camera.MG().getInputElement();
+             bb && bb.addEventListener("blur", this._onLostFocus)
+           }
```

#### 36. `bundles/bloxd.io/chunks/js/326.js` (Changed code · before: `L1524-L1559` → after: `L720-L727`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-f0abd810d6f9a6f3023e02288c497c1e1609fac18387e44c67847ee3a26b075aR720) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-f0abd810d6f9a6f3023e02288c497c1e1609fac18387e44c67847ee3a26b075a) · [After (L720-L727)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/326.js#L720-L727) · [Before (L1524-L1559)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/326.js#L1524-L1559)

```diff
-       }
-       return null
-     }
- 
-     function ht(ss, Cs) {
-       return (Cs - ss.startMs) / 1e3
-     }
- 
-     function pt(ss) {
-       return Math.max(.4, .1 * ss)
-     }
- 
-     function xt(ss) {
-       return Math.max(.0625, Math.min(16, ss))
-     }
-     class Dt {
- ... (20 more removed lines; see GitHub link above)
+         detachControl() {
+           if (this._pointerInput) {
+             if (this._observer && (this.camera.N_()._inputManager._removeCameraPointerObserver(this._observer), this._observer = null), this._onLostFocus) {
+               const bb = this.camera.MG().getInputElement();
+               bb && bb.removeEventListener("blur", this._onLostFocus), this._onLostFocus = null
+             }
+             this._pointerPressed.length = 0, this._offsetX = null, this._offsetY = null
+           }
```

#### 37. `bundles/bloxd.io/chunks/js/326.js` (Changed code · before: `L1561-L1589` → after: `L729-L747`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-f0abd810d6f9a6f3023e02288c497c1e1609fac18387e44c67847ee3a26b075aR729) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-f0abd810d6f9a6f3023e02288c497c1e1609fac18387e44c67847ee3a26b075a) · [After (L729-L747)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/326.js#L729-L747) · [Before (L1561-L1589)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/326.js#L1561-L1589)

```diff
-       }
-       failedAt(ss) {
-         const Cs = zt(this.segments, ss);
-         return null !== Cs && this.failed.has(Cs.sequence)
-       }
-       replaceSegments(ss, Cs) {
-         for (const ts of this.slots.values()) this.release(ts);
-         this.slots.clear(), this.failed.clear(), this.segments = Ot(ss), this.segmentUrls.reset(this.segments), this.still = Cs
-       }
-       update(ss) {
-         var Cs, ts;
-         this.segmentUrls.update(this.segments, ss, this.clock.speed);
-         const ks = zt(this.segments, ss),
-           os = function(ss, Cs) {
-             const ts = ss.find((ss => ss.startMs > Cs));
-             return void 0 === ts ? null : ts.startMs - Cs <= ("parts" in ts ? 15e3 : 8e3) ? ts : null
- ... (13 more removed lines; see GitHub link above)
+         checkInputs() {
+           if (null === this._offsetX || null === this._offsetY) return;
+           if (0 === this._offsetX && 0 === this._offsetY) return;
+           const bb = this.camera,
+             Lb = bb.movement.input,
+             Qb = Lb.getEntry("touch", "rotate"),
+             Yb = Lb.getEntry("touch", "translate"),
+             Vb = bb._calculateHandednessMultiplier(),
+             Sb = this.singleFingerRotate && 1 === this._pointerPressed.length || !this.singleFingerRotate && this._pointerPressed.length > 1;
+           if (Qb) {
+             const Lb = Qb.sensitivity ?? 1 / this.touchAngularSensibility;
+             bb.cameraRotation.y = this._offsetX * Vb * Lb, Sb && (bb.cameraRotation.x = -this._offsetY * Vb * Lb)
+           }
+           if (!Sb && Yb) {
+             const Lb = bb._computeLocalCameraSpeed(),
+               Qb = Yb.sensitivity ?? (0 !== this.touchMoveSensibility ? 1 / this.touchMoveSensibility : 0),
+ ... (3 more added lines; see GitHub link above)
```

#### 38. `bundles/bloxd.io/chunks/js/326.js` (Changed code · before: `L1591-L1605` → after: `L749-L750`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-f0abd810d6f9a6f3023e02288c497c1e1609fac18387e44c67847ee3a26b075aR749) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-f0abd810d6f9a6f3023e02288c497c1e1609fac18387e44c67847ee3a26b075a) · [After (L749-L750)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/326.js#L749-L750) · [Before (L1591-L1605)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/326.js#L1591-L1605)

```diff
-       }
-       getSyncStats() {
-         const {
-           frames: ss,
-           sumAbsDriftMs: Cs,
-           maxAbsDriftMs: ts,
-           withinOneFrame: ks,
-           seeks: os
-         } = this.stats;
-         return {
-           frames: ss,
-           meanAbsDriftMs: 0 === ss ? 0 : Cs / ss,
-           maxAbsDriftMs: ts,
-           withinOneFrame: 0 === ss ? 1 : ks / ss,
-           seeks: os
+         getClassName() {
+           return "FreeCameraTouchInput"
```

#### 39. `bundles/bloxd.io/chunks/js/326.js` (Changed code · before: `L1607-L1614` → after: `L752-L753`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-f0abd810d6f9a6f3023e02288c497c1e1609fac18387e44c67847ee3a26b075aR752) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-f0abd810d6f9a6f3023e02288c497c1e1609fac18387e44c67847ee3a26b075a) · [After (L752-L753)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/326.js#L752-L753) · [Before (L1607-L1614)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/326.js#L1607-L1614)

```diff
-       }
-       resetSyncStats() {
-         this.stats = {
-           frames: 0,
-           sumAbsDriftMs: 0,
-           maxAbsDriftMs: 0,
-           withinOneFrame: 0,
-           seeks: 0
+         getSimpleName() {
+           return "touch"
```

#### 40. `bundles/bloxd.io/chunks/js/326.js` (Changed code · before: `L1617-L1622` → after: `L797-L798`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-f0abd810d6f9a6f3023e02288c497c1e1609fac18387e44c67847ee3a26b075aR797) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-f0abd810d6f9a6f3023e02288c497c1e1609fac18387e44c67847ee3a26b075a) · [After (L797-L798)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/326.js#L797-L798) · [Before (L1617-L1622)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/326.js#L1617-L1622)

```diff
-       noteClockJump() {
-         this.lastSeekWallMs = this.wallNowMs(), this.lastPresented = null
-       }
-       destroy() {
-         for (const ss of this.slots.values()) this.release(ss);
-         this.slots.clear(), this.segmentUrls.destroy(), this.element.remove()
+       addKeyboard() {
+         return this.add(new Ab), this
```

#### 41. `bundles/bloxd.io/chunks/js/326.js` (Changed code · before: `L1624-L1674` → after: `L800-L802`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-f0abd810d6f9a6f3023e02288c497c1e1609fac18387e44c67847ee3a26b075aR800) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-f0abd810d6f9a6f3023e02288c497c1e1609fac18387e44c67847ee3a26b075a) · [After (L800-L802)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/326.js#L800-L802) · [Before (L1624-L1674)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/326.js#L1624-L1674)

```diff
-       sync(ss, Cs) {
-         const {
-           video: ts
-         } = ss;
-         if (ts.seeking) return;
-         const {
-           playing: ks,
-           speed: os
-         } = this.clock, Es = ks && os < 16, Ps = function(ss) {
-           let {
-             targetS: Cs,
-             currentS: ts,
-             playing: ks,
-             speed: os,
-             frameDurationS: Es
-           } = ss;
- ... (35 more removed lines; see GitHub link above)
+       addMouse() {
+         let bb = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
+         return this._mouseInput || (this._mouseInput = new Xb(bb), this.add(this._mouseInput)), this
```

#### 42. `bundles/bloxd.io/chunks/js/326.js` (Changed code · before: `L1676-L1701` → after: `L804-L805`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-f0abd810d6f9a6f3023e02288c497c1e1609fac18387e44c67847ee3a26b075aR804) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-f0abd810d6f9a6f3023e02288c497c1e1609fac18387e44c67847ee3a26b075a) · [After (L804-L805)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/326.js#L804-L805) · [Before (L1676-L1701)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/326.js#L1676-L1701)

```diff
-       getSlot(ss) {
-         const Cs = this.slots.get(ss.sequence);
-         if (void 0 !== Cs) return Cs;
-         const ts = "parts" in ss ? this.blobs.get(ss.sequence, ss.parts) : null,
-           ks = null === ts ? this.segmentUrls.get(ss.sequence) : null;
-         if ("pending" === ks) return null;
-         if ("failed" === ks) return this.failed.has(ss.sequence) || (console.error(`Replay video segment ${ss.sequence} has no URLs to load.`), this.markFailed(ss)), null;
-         const os = document.createElement("video");
-         os.className = "brv-video", os.muted = !0, os.playsInline = !0, os.preload = "auto", os.disablePictureInPicture = !0;
-         const Es = {
-           segment: ss,
-           video: os,
-           seekStartedWallMs: null,
-           objectUrl: null,
-           abort: new AbortController
-         };
- ... (10 more removed lines; see GitHub link above)
+       removeMouse() {
+         return this._mouseInput && this.remove(this._mouseInput), this
```

#### 43. `bundles/bloxd.io/chunks/js/326.js` (Changed code · before: `L1703-L1708` → after: `L807-L808`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-f0abd810d6f9a6f3023e02288c497c1e1609fac18387e44c67847ee3a26b075aR807) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-f0abd810d6f9a6f3023e02288c497c1e1609fac18387e44c67847ee3a26b075a) · [After (L807-L808)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/326.js#L807-L808) · [Before (L1703-L1708)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/326.js#L1703-L1708)

```diff
-       loadParts(ss, Cs) {
-         this.blobs.load(ss.segment.sequence, Cs, ss.abort.signal).then((Cs => {
-           if (this.slots.get(ss.segment.sequence) === ss) return null === Cs ? (console.error(`Replay video segment ${ss.segment.sequence} has no playable parts.`), void this.markFailed(ss.segment)) : void this.playBlob(ss, Cs)
-         }), (Cs => {
-           this.slots.get(ss.segment.sequence) === ss && (console.error(`Replay video segment ${ss.segment.sequence} failed to load.`, Cs), this.markFailed(ss.segment))
-         }))
+       addMouseWheel() {
+         return this._mouseWheelInput || (this._mouseWheelInput = new ib, this.add(this._mouseWheelInput)), this
```

#### 44. `bundles/bloxd.io/chunks/js/326.js` (Changed code · before: `L1710-L1711` → after: `L810-L811`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-f0abd810d6f9a6f3023e02288c497c1e1609fac18387e44c67847ee3a26b075aR810) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-f0abd810d6f9a6f3023e02288c497c1e1609fac18387e44c67847ee3a26b075a) · [After (L810-L811)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/326.js#L810-L811) · [Before (L1710-L1711)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/326.js#L1710-L1711)

```diff
-       playBlob(ss, Cs) {
-         ss.objectUrl = URL.createObjectURL(Cs), ss.video.src = ss.objectUrl
+       removeMouseWheel() {
+         return this._mouseWheelInput && this.remove(this._mouseWheelInput), this
```

#### 45. `bundles/bloxd.io/chunks/js/326.js` (Changed code · before: `L1713-L1714` → after: `L813-L814`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-f0abd810d6f9a6f3023e02288c497c1e1609fac18387e44c67847ee3a26b075aR813) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-f0abd810d6f9a6f3023e02288c497c1e1609fac18387e44c67847ee3a26b075a) · [After (L813-L814)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/326.js#L813-L814) · [Before (L1713-L1714)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/326.js#L1713-L1714)

```diff
-       markFailed(ss) {
-         this.failed.add(ss.sequence), this.onLoadFailed()
+       addTouch() {
+         return this.add(new ab), this
```

#### 46. `bundles/bloxd.io/chunks/js/326.js` (Changed code · before: `L1716-L1720` → after: `L816-L817`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-f0abd810d6f9a6f3023e02288c497c1e1609fac18387e44c67847ee3a26b075aR816) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-f0abd810d6f9a6f3023e02288c497c1e1609fac18387e44c67847ee3a26b075a) · [After (L816-L817)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/326.js#L816-L817) · [Before (L1716-L1720)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/326.js#L1716-L1720)

```diff
-       showStill(ss) {
-         const Cs = null !== ss && ss.url !== this.failedStillUrl ? ss : null;
-         null !== Cs && this.stillImage.getAttribute("src") !== Cs.url && (this.stillImage.src = Cs.url);
-         const ts = null !== Cs && this.stillImage.complete && this.stillImage.naturalWidth > 0;
-         ts !== this.stillShown && (this.stillImage.classList.toggle("brv-still-shown", ts), this.stillShown = ts)
+       clear() {
+         super.clear(), this._mouseInput = null
```

#### 47. `bundles/bloxd.io/chunks/js/326.js` (Changed code · before: `L1722` → after: `L819-L822`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-f0abd810d6f9a6f3023e02288c497c1e1609fac18387e44c67847ee3a26b075aR819) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-f0abd810d6f9a6f3023e02288c497c1e1609fac18387e44c67847ee3a26b075a) · [After (L819-L822)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/326.js#L819-L822) · [Before (L1722)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/326.js#L1722)

```diff
-       show(ss) {
+     }(lb = zb.prototype).addDeviceOrientation ?? (lb.addDeviceOrientation = (0, xb.e)("FreeCameraInputsManager", "addDeviceOrientation")), (Nb = zb.prototype).addVirtualJoystick ?? (Nb.addVirtualJoystick = (0, xb.e)("FreeCameraInputsManager", "addVirtualJoystick")), (sb = zb.prot … [truncated]
+     var Pb = Qb(44085),
+       gb = Qb(40674);
+     let Jb = (() => {
```

#### 48. `bundles/bloxd.io/chunks/js/326.js` (Changed code · before: `L1724-L1748` → after: `L824-L836`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-f0abd810d6f9a6f3023e02288c497c1e1609fac18387e44c67847ee3a26b075aR824) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-f0abd810d6f9a6f3023e02288c497c1e1609fac18387e44c67847ee3a26b075a) · [After (L824-L836)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/326.js#L824-L836) · [Before (L1724-L1748)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/326.js#L1724-L1748)

```diff
-         this.shown !== ss && (null === (Cs = this.shown) || void 0 === Cs || Cs.video.classList.remove("brv-video-shown"), null === ss || void 0 === ss || ss.video.classList.add("brv-video-shown"), this.shown = ss)
-       }
-       evictExcept(ss) {
-         for (const [Cs, ts] of this.slots) ss.includes(ts.segment) || (this.release(ts), this.slots.delete(Cs))
-       }
-       release(ss) {
-         this.shown === ss && (this.shown = null), ss.abort.abort(), ss.video.pause(), ss.video.removeAttribute("src"), ss.video.load(), ss.video.remove(), null !== ss.objectUrl && URL.revokeObjectURL(ss.objectUrl)
-       }
-       watchFrames(ss) {
-         const {
-           video: Cs
-         } = ss;
-         if ("function" !== typeof Cs.requestVideoFrameCallback) return;
-         const ts = (ks, os) => {
-           if (!this.slots.has(ss.segment.sequence)) return;
-           const Es = Cs.ownerDocument.defaultView,
- ... (9 more removed lines; see GitHub link above)
+         let Lb, Qb, rb, fb, Ab = Sb.d,
+           Fb = [],
+           wb = [],
+           Xb = [],
+           Gb = [],
+           Tb = [],
+           kb = [],
+           ib = [],
+           ab = [];
+         return bb = class extends Ab {
+           get angularSensibility() {
+             const bb = this.inputs.attached.mouse;
+             return bb ? bb.angularSensibility : 0
```

#### 49. `bundles/bloxd.io/chunks/js/326.js` (Changed code · before: `L1750-L1784` → after: `L838-L840`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-f0abd810d6f9a6f3023e02288c497c1e1609fac18387e44c67847ee3a26b075aR838) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-f0abd810d6f9a6f3023e02288c497c1e1609fac18387e44c67847ee3a26b075a) · [After (L838-L840)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/326.js#L838-L840) · [Before (L1750-L1784)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/326.js#L1750-L1784)

```diff
-           this.lastPresented = {
-             slot: ss,
-             mediaTimeS: os.mediaTime,
-             clockMediaTimeS: Os
-           }, Cs.requestVideoFrameCallback(ts)
-         };
-         Cs.requestVideoFrameCallback(ts)
-       }
-     }
-     const qt = 1 / 30,
-       ft = ["#noa-canvas", "#noa-container"];
-     class Ht {
-       constructor(ss, Cs) {
-         var ts, ks, os, Es, Ps, Os, zs, hs;
-         let ps = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
-         this.timeline = void 0, this.chapters = void 0, this.lowFps = void 0, this.stage = void 0, this.clock = void 0, this.annotations = void 0, this.videoLayer = void 0, this.domLayer = void 0, this.listeners = new Set, this.skipInactive = !0, this.ended = !1, this.frame = 0,  … [truncated]
- ... (19 more removed lines; see GitHub link above)
+           set angularSensibility(bb) {
+             const Lb = this.inputs.attached.mouse;
+             Lb && (Lb.angularSensibility = bb)
```

#### 50. `bundles/bloxd.io/chunks/js/326.js` (Changed code · before: `L1786-L2425` → after: `L842-L844`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-f0abd810d6f9a6f3023e02288c497c1e1609fac18387e44c67847ee3a26b075aR842) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-f0abd810d6f9a6f3023e02288c497c1e1609fac18387e44c67847ee3a26b075a) · [After (L842-L844)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/326.js#L842-L844) · [Before (L1786-L2425)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/326.js#L1786-L2425)

```diff
-         }), this.urlRefresher = new EC(null !== (Ps = ps.refreshUrls) && void 0 !== Ps ? Ps : null, (ss => {
-           this.videoLayer.replaceSegments(gs(ss.videoSegments), ss.still), this.videoLayer.noteClockJump(), this.annotations.replaceTelemetryUrls(ss.telemetryChunks)
-         })), this.clock = new ys(this.timeline.startMs, xs), this.stage = new st(ss, (() => {
-           var ss;
-           null === (ss = this.domLayer) || void 0 === ss || ss.invalidateCanvasRect()
-         })), this.videoLayer = new Dt(gs(Cs.videoSegments), Cs.still, this.clock, qt, xs, null !== (Os = ps.segmentUrls) && void 0 !== Os ? Os : null, (() => {
-           this.urlRefresher.request()
-         })), this.domLayer = mC.create(this.stage.element, Cs.domEvents, Cs.recordedPointer, Ds, null !== (zs = ps.canvasSelectors) && void 0 !== zs ? zs : ft, null !== (hs = ps.resourceHosts) && void 0 !== hs ? hs : [], this.videoLayer, (ss => {
-           this.stage.setViewport(ss)
-         })), null === this.domLayer && (this.stage.element.classList.add("brv-stage-video-only"), this.stage.element.appendChild(this.videoLayer.element)), this.syncDom(), this.kD()
-       }
-       get markers() {
-         return this.annotations.markers
-       }
-       get inactiveRanges() {
-         return this.annotations.inactiveRanges
- ... (624 more removed lines; see GitHub link above)
+           get keysUp() {
+             const bb = this.inputs.attached.keyboard;
+             return bb ? bb.keysUp : []
```

#### 51. `bundles/bloxd.io/chunks/js/326.js` (Changed code · before: `L2427-L2595` → after: `L846-L848`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-f0abd810d6f9a6f3023e02288c497c1e1609fac18387e44c67847ee3a26b075aR846) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-f0abd810d6f9a6f3023e02288c497c1e1609fac18387e44c67847ee3a26b075a) · [After (L846-L848)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/326.js#L846-L848) · [Before (L2427-L2595)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/326.js#L2427-L2595)

```diff
-         })).catch((Cs => {
-           console.error("Failed to load studio replay", Cs), ss || zs({
-             status: "error",
-             message: (0, Fs.l)(Cs, Ps("studio:replayLoadFailed"))
-           })
-         })), () => {
-           ss = !0
-         }
-       }), [Cs, ts, hs]), "loading" === Os.status ? (0, Ts.jsx)("div", {
-         className: "StudioReplaysMessage",
-         children: (0, Ts.jsx)(Vs.b, {})
-       }) : "preparing" === Os.status ? (0, Ts.jsxs)("div", {
-         className: "StudioReplaysMessage",
-         children: [(0, Ts.jsx)(Vs.b, {}), Ps("studio:replayPreparing")]
-       }) : "error" === Os.status ? (0, Ts.jsxs)("div", {
-         className: "StudioReplaysMessage",
- ... (153 more removed lines; see GitHub link above)
+           set keysUp(bb) {
+             const Lb = this.inputs.attached.keyboard;
+             Lb && (Lb.keysUp = bb)
```

#### 52. `bundles/bloxd.io/chunks/js/326.js` (Changed code · before: `L2597-L2650` → after: `L850-L982`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-f0abd810d6f9a6f3023e02288c497c1e1609fac18387e44c67847ee3a26b075aR850) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-f0abd810d6f9a6f3023e02288c497c1e1609fac18387e44c67847ee3a26b075a) · [After (L850-L982)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/326.js#L850-L982) · [Before (L2597-L2650)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/326.js#L2597-L2650)

```diff
-         }), [ss]), os
-       }(os, Ps), [hs, ps] = (0, ls.m)(), xs = (0, Fs.G)(hs.get(Rt)), Ds = (0, Fs.D)(hs.get(Lt)), qs = hs.get(Kt), fs = "loaded" === zs.status ? (0, Fs.c)(zs.value.recordings, xs, Ds) : [], Hs = "loaded" === zs.status ? (0, Fs.L)(zs.value.recordings, fs, qs) : [], Ms = null !== (C … [truncated]
- 
-       function cs(ss) {
-         ss === ws && ss === Ms || (bs.current = null, ns.current = !0, Ss(!0), Xs(ss), ps((Cs => {
-           (0, ls.g)(Cs, Kt, ss)
-         }), {
-           push: !0
-         }))
-       }
- 
-       function Ks(ss) {
-         let Cs = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
-         Ms !== ws && (bs.current = Ms), ps((ts => {
-           (0, ls.g)(ts, Kt, Ms), (0, ls.g)(ts, Rt, (0, Fs.g)(ss)), Cs && (0, ls.g)(ts, Lt, null)
-         }))
- ... (38 more removed lines; see GitHub link above)
+           get keysUpward() {
+             const bb = this.inputs.attached.keyboard;
+             return bb ? bb.keysUpward : []
+           }
+           set keysUpward(bb) {
+             const Lb = this.inputs.attached.keyboard;
+             Lb && (Lb.keysUpward = bb)
+           }
+           get keysDown() {
+             const bb = this.inputs.attached.keyboard;
+             return bb ? bb.keysDown : []
+           }
+           set keysDown(bb) {
+             const Lb = this.inputs.attached.keyboard;
+             Lb && (Lb.keysDown = bb)
+           }
+ ... (117 more added lines; see GitHub link above)
```

#### 53. `bundles/bloxd.io/chunks/js/326.js` (Changed code · before: `L2652-L2662` → after: `L984-L995`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-f0abd810d6f9a6f3023e02288c497c1e1609fac18387e44c67847ee3a26b075aR984) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-f0abd810d6f9a6f3023e02288c497c1e1609fac18387e44c67847ee3a26b075a) · [After (L984-L995)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/326.js#L984-L995) · [Before (L2652-L2662)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/326.js#L2652-L2662)

```diff
-             children: [Os("studio:replaysFilterEndedAt", {
-               minutes: (0, Bs.q)(Ds.minute, Ds.orLonger ? Ds.minute : 1 / 0)
-             }), (0, Ts.jsx)(as.c, {
-               name: "xmark"
-             })]
-           }), gs.map((ss => (0, Ts.jsx)(Gs.P, {
-             active: xs.includes(ss),
-             onClick: () => {
-               ! function(ss) {
-                 Ks(xs.includes(ss) ? xs.filter((Cs => Cs !== ss)) : [...xs, ss])
-               }(ss)
+             metadata: Hb
+           }, Fb, wb), (0, Yb.i)(null, null, Qb, {
+             kind: "field",
+             name: "ellipsoidOffset",
+             static: !1,
+             private: !1,
+             access: {
+               has: bb => "ellipsoidOffset" in bb,
+               get: bb => bb.ellipsoidOffset,
+               set: (bb, Lb) => {
+                 bb.ellipsoidOffset = Lb
+               }
```

#### 54. `bundles/bloxd.io/chunks/js/326.js` (Changed code · before: `L2664-L2687` → after: `L997-L1007`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-f0abd810d6f9a6f3023e02288c497c1e1609fac18387e44c67847ee3a26b075aR997) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-f0abd810d6f9a6f3023e02288c497c1e1609fac18387e44c67847ee3a26b075a) · [After (L997-L1007)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/326.js#L997-L1007) · [Before (L2664-L2687)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/326.js#L2664-L2687)

```diff
-             children: Os(gt[ss])
-           }, ss))), Ls > 0 && (0, Ts.jsx)("span", {
-             className: "StudioReplaysQuota",
-             children: Os("studio:replaysQuota", {
-               count: Ls
-             })
-           })]
-         }), (0, Ts.jsxs)("div", {
-           className: "StudioReplaysBody",
-           children: [(0, Ts.jsxs)("div", {
-             className: "StudioReplaysList",
-             children: [0 === fs.length && (0, Ts.jsxs)("div", {
-               className: "StudioReplaysListEmpty",
-               children: [Os("studio:replaysNoMatch"), (0, Ts.jsx)(Gs.P, {
-                 onClick: () => {
-                   Ks([], !0)
- ... (8 more removed lines; see GitHub link above)
+             metadata: Hb
+           }, Xb, Gb), (0, Yb.i)(null, null, rb, {
+             kind: "field",
+             name: "checkCollisions",
+             static: !1,
+             private: !1,
+             access: {
+               has: bb => "checkCollisions" in bb,
+               get: bb => bb.checkCollisions,
+               set: (bb, Lb) => {
+                 bb.checkCollisions = Lb
```

#### 55. `bundles/bloxd.io/chunks/js/326.js` (Changed code · before: `L2689-L2702` → after: `L1009-L1020`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-f0abd810d6f9a6f3023e02288c497c1e1609fac18387e44c67847ee3a26b075aR1009) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-f0abd810d6f9a6f3023e02288c497c1e1609fac18387e44c67847ee3a26b075a) · [After (L1009-L1020)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/326.js#L1009-L1020) · [Before (L2689-L2702)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/326.js#L2689-L2702)

```diff
-             }, ss.recordingId)))]
-           }), null !== Ms && (0, Ts.jsxs)("div", {
-             ref: us,
-             className: Es()("StudioReplayViewer", {
-               StudioReplayViewerWaiting: Us
-             }),
-             children: [!Us && (0, Ts.jsx)(bt, {
-               gameAnalyticsId: os,
-               recordingId: Ms,
-               userContext: Ps,
-               autoPlay: As
-             }, Ms), Us && (0, Ts.jsx)(ct, {
-               onPlay: () => {
-                 cs(Ms)
+             },
+             metadata: Hb
+           }, Tb, kb), (0, Yb.i)(null, null, fb, {
+             kind: "field",
+             name: "applyGravity",
+             static: !1,
+             private: !1,
+             access: {
+               has: bb => "applyGravity" in bb,
+               get: bb => bb.applyGravity,
+               set: (bb, Lb) => {
+                 bb.applyGravity = Lb
```

#### 56. `bundles/bloxd.io/chunks/js/326.js` (Changed code · before: `L2704-L2708` → after: `L1022-L1033`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-f0abd810d6f9a6f3023e02288c497c1e1609fac18387e44c67847ee3a26b075aR1022) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-f0abd810d6f9a6f3023e02288c497c1e1609fac18387e44c67847ee3a26b075a) · [After (L1022-L1033)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/326.js#L1022-L1033) · [Before (L2704-L2708)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/326.js#L2704-L2708)

```diff
-             })]
-           })]
-         })]
-       })
-     }
+             },
+             metadata: Hb
+           }, ib, ab), Hb && Object.defineProperty(bb, Symbol.metadata, {
+             enumerable: !0,
+             configurable: !0,
+             writable: !0,
+             value: Hb
+           })
+         })(), bb
+       })(),
+       eb = !1;
+     eb || (eb = !0, (0, gb.e)("BABYLON.FreeCamera", Jb))
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/327.js` (g2svyd.62c6887b → c6caxy.bad429cd)

- **File**: `bundles/bloxd.io/chunks/js/327.js` (94 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042)

#### 1. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L5` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/327.js#L4) · [Before (L5)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/327.js#L5)

```diff
-   44054: (ss, Cs, ts) => {
+   44450: (bb, Lb, Qb) => {
```

#### 2. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L7-L10` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/327.js#L6) · [Before (L7-L10)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/327.js#L7-L10)

```diff
-       e: () => KP,
-       g: () => RP,
-       j: () => LP,
-       m: () => qz
+       e: () => wb
```

#### 3. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L12-L72` → after: `L8-L17`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L8-L17)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/327.js#L8-L17) · [Before (L12-L72)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/327.js#L12-L72)

```diff
-     var ks, os = Object.defineProperty,
-       Es = (ss, Cs, ts) => ((ss, Cs, ts) => Cs in ss ? os(ss, Cs, {
-         enumerable: !0,
-         configurable: !0,
-         writable: !0,
-         value: ts
-       }) : ss[Cs] = ts)(ss, "symbol" !== typeof Cs ? Cs + "" : Cs, ts),
-       Ps = Object.defineProperty,
-       Os = (ss, Cs, ts) => ((ss, Cs, ts) => Cs in ss ? Ps(ss, Cs, {
-         enumerable: !0,
-         configurable: !0,
-         writable: !0,
-         value: ts
-       }) : ss[Cs] = ts)(ss, "symbol" !== typeof Cs ? Cs + "" : Cs, ts),
-       zs = (ss => (ss[ss.Document = 0] = "Document", ss[ss.DocumentType = 1] = "DocumentType", ss[ss.Element = 2] = "Element", ss[ss.Text = 3] = "Text", ss[ss.CDATA = 4] = "CDATA", ss[ss.Comment = 5] = "Comment", ss))(zs || {});
-     const hs = {
- ... (45 more removed lines; see GitHub link above)
+     var Yb = Qb(44185),
+       Vb = Qb(44189),
+       Hb = Qb(40628),
+       Sb = Qb(40749),
+       rb = Qb(44415),
+       fb = Qb(44326),
+       mb = Qb(40674),
+       Ab = Qb(44395),
+       Fb = Qb(44202);
+     let wb = (() => {
```

#### 4. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L74-L154` → after: `L19-L125`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R19) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L19-L125)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/327.js#L19-L125) · [Before (L74-L154)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/327.js#L74-L154)

```diff
-       const Es = null == (ks = fs[ss]) ? void 0 : ks[ts];
-       if (Es) return Es.call(Cs);
-       const Ps = qs(ss),
-         Os = null == (os = Object.getOwnPropertyDescriptor(Ps, ts)) ? void 0 : os.get;
-       return Os ? ((fs[ss] || (fs[ss] = {}))[ts] = Os, Os.call(Cs)) : Cs[ts]
-     }
-     const Ts = {};
- 
-     function Ms(ss, Cs, ts) {
-       const ks = `${ss}.${String(ts)}`;
-       if (Ts[ks]) return Ts[ks].bind(Cs);
-       const os = qs(ss)[ts];
-       return "function" !== typeof os ? Cs[ts] : (Ts[ks] = os, os.bind(Cs))
-     }
-     let ws = Date.now;
-     /[1-9][0-9]{12}/.test(Date.now().toString()) || (ws = () => (new Date).getTime());
- ... (65 more removed lines; see GitHub link above)
+       let Qb, wb, Xb, Gb, Tb, kb, ib, ab, lb, Nb, sb, xb, zb, Pb = rb.d,
+         gb = [],
+         Jb = [],
+         eb = [],
+         Kb = [],
+         pb = [],
+         Mb = [],
+         ob = [],
+         jb = [],
+         Ib = [],
+         Eb = [],
+         Ob = [],
+         Bb = [],
+         hb = [],
+         tb = [],
+         Cb = [],
+ ... (91 more added lines; see GitHub link above)
```

#### 5. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L156-L157` → after: `L127`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R127) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L127)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/327.js#L127) · [Before (L156-L157)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/327.js#L156-L157)

```diff
-         } catch {
-           return () => {}
+           rb ? this._uniformBuffer.update() : this._uniformBuffer.bindUniformBuffer()
```

#### 6. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L159-L204` → after: `L129-L130`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R129) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L129-L130)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/327.js#L129-L130) · [Before (L159-L204)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/327.js#L159-L204)

```diff
-       }
-     };
- 
-     function As(ss) {
-       return ss.nodeType === ss.ELEMENT_NODE
-     }
- 
-     function Ss(ss) {
-       const Cs = ss && "host" in ss && "mode" in ss && Xs.host(ss) || null;
-       return Boolean(Cs && "shadowRoot" in Cs && Xs.shadowRoot(Cs) === ss)
-     }
- 
-     function us(ss) {
-       return "[object ShadowRoot]" === Object.prototype.toString.call(ss)
-     }
- 
- ... (30 more removed lines; see GitHub link above)
+         getClassName() {
+           return "Light"
```

#### 7. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L206-L253` → after: `L132-L136`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R132) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L132-L136)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/327.js#L132-L136) · [Before (L206-L253)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/327.js#L206-L253)

```diff
-         return ss.styleSheet.href ? gs(Cs, ss.styleSheet.href) : Cs
-       } {
-         let ts = ss.cssText;
-         return function(ss) {
-           return "selectorText" in ss
-         }(ss) && ss.selectorText.includes(":") && (ts = function(ss) {
-           const Cs = /(\[(?:[\w-]+)[^\\])(:(?:[\w-]+)\])/gm;
-           return ss.replace(Cs, "$1\\$2")
-         }(ts)), Cs ? gs(ts, Cs) : ts
-       }
-     }
-     class ls {
-       constructor() {
-         Os(this, "idNodeMap", new Map), Os(this, "nodeMetaMap", new WeakMap)
-       }
-       getId(ss) {
- ... (32 more removed lines; see GitHub link above)
+         toString(bb) {
+           let Lb = "Name: " + this.name;
+           if (Lb += ", type: " + ["Point", "Directional", "Spot", "Hemispheric", "Clustered"][this.getTypeID()], this.animations)
+             for (let Qb = 0; Qb < this.animations.length; Qb++) Lb += ", animation[0]: " + this.animations[Qb].toString(bb);
+           return Lb
```

#### 8. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L255-L375` → after: `L138-L139`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R138) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L138-L139)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/327.js#L138-L139) · [Before (L255-L375)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/327.js#L255-L375)

```diff
-         this.idNodeMap.set(ss, Cs)
-       }
-       reset() {
-         this.idNodeMap = new Map, this.nodeMetaMap = new WeakMap
-       }
-     }
- 
-     function Vs() {
-       return new ls
-     }
- 
-     function Gs(ss) {
-       let {
-         element: Cs,
-         maskInputOptions: ts,
-         tagName: ks,
- ... (105 more removed lines; see GitHub link above)
+         _syncParentEnabledState() {
+           super._syncParentEnabledState(), this.nC() || this._resyncMeshes()
```

#### 9. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L377-L415` → after: `L141-L255`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R141) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L141-L255)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/327.js#L141-L255) · [Before (L377-L415)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/327.js#L377-L415)

```diff
-         return os.push(ss), os
-       }(ss, Cs).join("/* rr_split */")
-     }
-     let Zs = 1;
-     const Qs = new RegExp("[^a-z0-9-_:]");
- 
-     function Is() {
-       return Zs++
-     }
-     let Ys, ds;
-     const es = /^[^ \t\n\r\u000c]+/,
-       Ns = /^[, \t\n\r\u000c]+/;
-     const ms = new WeakMap;
- 
-     function sC(ss, Cs) {
-       return Cs && "" !== Cs.trim() ? tC(ss, Cs) : Cs
- ... (23 more removed lines; see GitHub link above)
+         NK(bb) {
+           super.NK(bb), this._resyncMeshes()
+         }
+         getShadowGenerator() {
+           let bb = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null;
+           return null === this._shadowGenerators ? null : this._shadowGenerators.get(bb) ?? null
+         }
+         getShadowGenerators() {
+           return this._shadowGenerators
+         }
+         getAbsolutePosition() {
+           return Hb.l.Zero()
+         }
+         canAffectMesh(bb) {
+           return !bb || !(this.includedOnlyMeshes && this.includedOnlyMeshes.length > 0 && -1 === this.includedOnlyMeshes.indexOf(bb)) && (!(this.excludedMeshes && this.excludedMeshes.length > 0 && -1 !== this.excludedMeshes.indexOf(bb)) && ((0 === this.includeOnlyWithLayerMask | … [truncated]
+         }
+ ... (99 more added lines; see GitHub link above)
```

#### 10. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L417-L429` → after: `L257-L275`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R257) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L257-L275)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/327.js#L257-L275) · [Before (L417-L429)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/327.js#L417-L429)

```diff
-         const os = [];
-         for (; ks(Ns), !(ts >= Cs.length);) {
-           let Es = ks(es);
-           if ("," === Es.slice(-1)) Es = sC(ss, Es.substring(0, Es.length - 1)), os.push(Es);
-           else {
-             let ks = "";
-             Es = sC(ss, Es);
-             let Ps = !1;
-             for (;;) {
-               const ss = Cs.charAt(ts);
-               if ("" === ss) {
-                 os.push((Es + ks).trim());
-                 break
+         _computePhotometricScale() {
+           this._photometricScale = this._getPhotometricScale(), this.N_().resetCachedMaterial()
+         }
+         _getPhotometricScale() {
+           let Lb = 0;
+           const Qb = this.getTypeID();
+           let Yb = this.intensityMode;
+           switch (Yb === bb.INTENSITYMODE_AUTOMATIC && (Yb = Qb === bb.LIGHTTYPEID_DIRECTIONALLIGHT ? bb.INTENSITYMODE_ILLUMINANCE : bb.INTENSITYMODE_LUMINOUSINTENSITY), Qb) {
+             case bb.LIGHTTYPEID_POINTLIGHT:
+             case bb.LIGHTTYPEID_SPOTLIGHT:
+               switch (Yb) {
+                 case bb.INTENSITYMODE_LUMINOUSPOWER:
+                   Lb = 1 / (4 * Math.PI);
+                   break;
+                 case bb.INTENSITYMODE_LUMINOUSINTENSITY:
+                   Lb = 1;
+ ... (3 more added lines; see GitHub link above)
```

#### 11. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L431-L434` → after: `L277-L286`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R277) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L277-L286)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/327.js#L277-L286) · [Before (L431-L434)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/327.js#L431-L434)

```diff
-               if (Ps) ")" === ss && (Ps = !1);
-               else {
-                 if ("," === ss) {
-                   ts += 1, os.push((Es + ks).trim());
+               break;
+             case bb.LIGHTTYPEID_DIRECTIONALLIGHT:
+               switch (Yb) {
+                 case bb.INTENSITYMODE_ILLUMINANCE:
+                   Lb = 1;
+                   break;
+                 case bb.INTENSITYMODE_LUMINANCE: {
+                   let bb = this.radius;
+                   bb = Math.max(bb, .001);
+                   Lb = 2 * Math.PI * (1 - Math.cos(bb));
```

#### 12. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L439-L440` → after: `L290-L293`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R290) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L290-L293)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/327.js#L290-L293) · [Before (L439-L440)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/327.js#L439-L440)

```diff
-               ks += ss, ts += 1
-             }
+               break;
+             case bb.LIGHTTYPEID_HEMISPHERICLIGHT:
+             case bb.LIGHTTYPEID_RECT_AREALIGHT:
+               Lb = 1
```

#### 13. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L443-L555` → after: `L297-L348`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R297) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L297-L348)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/327.js#L297-L348) · [Before (L443-L555)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/327.js#L443-L555)

```diff
-         return os.join(", ")
-       }(ss, ks) : "style" === ts ? gs(ks, tC(ss)) : "object" === Cs && "data" === ts ? sC(ss, ks) : ks : ks
-     }
- 
-     function oC(ss, Cs, ts) {
-       return ["video", "audio"].includes(ss) && "autoplay" === as(Cs)
-     }
- 
-     function EC(ss, Cs, ts) {
-       if (!ss) return !1;
-       if (ss.nodeType !== ss.ELEMENT_NODE) return !!ts && EC(Xs.parentNode(ss), Cs, ts);
-       for (let ks = ss.classList.length; ks--;) {
-         const ts = ss.classList[ks];
-         if (Cs.test(ts)) return !0
-       }
-       return !!ts && EC(Xs.parentNode(ss), Cs, ts)
- ... (97 more removed lines; see GitHub link above)
+         _reorderLightsInScene() {
+           const bb = this.N_();
+           0 != this._renderPriority && (bb.requireLightSorting = !0), this.N_().sortLightsByPriority()
+         }
+         areLightTexturesReady() {
+           return !0
+         }
+         _isReady() {
+           return !0
+         }
+       }, Lb = new WeakMap, (() => {
+         const Lb = "function" === typeof Symbol && Symbol.metadata ? Object.create(Pb[Symbol.metadata] ?? null) : void 0;
+         Qb = [(0, Vb.k)()], wb = [(0, Vb.k)()], Xb = [(0, Vb.E)()], Gb = [(0, Vb.E)()], Tb = [(0, Vb.E)()], kb = [(0, Vb.E)()], ib = [(0, Vb.E)()], ab = [(0, Vb.E)()], lb = [(0, Vb.d)("_reorderLightsInScene")], Nb = [(0, Vb.E)("shadowEnabled")], sb = [(0, Vb.E)("excludeWithLayerM … [truncated]
+           kind: "getter",
+           name: "range",
+           static: !1,
+ ... (36 more added lines; see GitHub link above)
```

#### 14. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L557-L560` → after: `L350-L361`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R350) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L350-L361)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/327.js#L350-L361) · [Before (L557-L560)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/327.js#L557-L560)

```diff
-             if ("link" === Ts && Es) {
-               const Cs = Array.from(ts.styleSheets).find((Cs => Cs.href === ss.href));
-               let ks = null;
-               Cs && (ks = ns(Cs)), ks && (delete Ms.rel, delete Ms.href, Ms._cssText = ks)
+           },
+           metadata: Lb
+         }, Bb, hb), (0, Yb.i)(null, null, Qb, {
+           kind: "field",
+           name: "diffuse",
+           static: !1,
+           private: !1,
+           access: {
+             has: bb => "diffuse" in bb,
+             get: bb => bb.diffuse,
+             set: (bb, Lb) => {
+               bb.diffuse = Lb
```

#### 15. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L562-L564` → after: `L363-L374`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R363) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L363-L374)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/327.js#L363-L374) · [Before (L562-L564)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/327.js#L562-L564)

```diff
-             if ("style" === Ts && ss.sheet) {
-               let Cs = ns(ss.sheet);
-               Cs && (ss.childNodes.length > 1 && (Cs = rs(Cs, ss)), Ms._cssText = Cs)
+           },
+           metadata: Lb
+         }, Jb, eb), (0, Yb.i)(null, null, wb, {
+           kind: "field",
+           name: "specular",
+           static: !1,
+           private: !1,
+           access: {
+             has: bb => "specular" in bb,
+             get: bb => bb.specular,
+             set: (bb, Lb) => {
+               bb.specular = Lb
```

#### 16. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L566-L576` → after: `L376-L387`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R376) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L376-L387)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/327.js#L376-L387) · [Before (L566-L576)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/327.js#L566-L576)

```diff
-             if (["input", "textarea", "select"].includes(Ts)) {
-               const Cs = ss.value,
-                 ts = ss.checked;
-               "radio" !== Ms.type && "checkbox" !== Ms.type && "submit" !== Ms.type && "button" !== Ms.type && Cs ? Ms.value = Gs({
-                 element: ss,
-                 type: Bs(ss),
-                 tagName: Ts,
-                 value: Cs,
-                 maskInputOptions: Ps,
-                 maskInputFn: Os
-               }) : ts && (Ms.checked = ts)
+           },
+           metadata: Lb
+         }, Kb, pb), (0, Yb.i)(null, null, Xb, {
+           kind: "field",
+           name: "falloffType",
+           static: !1,
+           private: !1,
+           access: {
+             has: bb => "falloffType" in bb,
+             get: bb => bb.falloffType,
+             set: (bb, Lb) => {
+               bb.falloffType = Lb
```

#### 17. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L578-L596` → after: `L389-L400`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R389) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L389-L400)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/327.js#L389-L400) · [Before (L578-L596)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/327.js#L578-L596)

```diff
-             "option" === Ts && (ss.selected && !Ps.select ? Ms.selected = !0 : delete Ms.selected);
-             "dialog" === Ts && ss.open && (Ms.rr_open_mode = ss.matches("dialog:modal") ? "modal" : "non-modal");
-             if ("canvas" === Ts && xs)
-               if ("2d" === ss.__context)(function(ss) {
-                 const Cs = ss.getContext("2d");
-                 if (!Cs) return !0;
-                 for (let ts = 0; ts < ss.width; ts += 50)
-                   for (let ks = 0; ks < ss.height; ks += 50) {
-                     const os = Cs.getImageData,
-                       Es = Fs in os ? os[Fs] : os;
-                     if (new Uint32Array(Es.call(Cs, ts, ks, Math.min(50, ss.width - ts), Math.min(50, ss.height - ks)).data.buffer).some((ss => 0 !== ss))) return !1
-                   }
-                 return !0
-               })(ss) || (Ms.rr_dataURL = ss.toDataURL(hs.type, hs.quality));
-               else if (!("__context" in ss)) {
-               const Cs = ss.toDataURL(hs.type, hs.quality),
- ... (3 more removed lines; see GitHub link above)
+           },
+           metadata: Lb
+         }, Mb, ob), (0, Yb.i)(null, null, Gb, {
+           kind: "field",
+           name: "intensity",
+           static: !1,
+           private: !1,
+           access: {
+             has: bb => "intensity" in bb,
+             get: bb => bb.intensity,
+             set: (bb, Lb) => {
+               bb.intensity = Lb
```

#### 18. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L598-L613` → after: `L402-L413`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R402) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L402-L413)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/327.js#L402-L413) · [Before (L598-L613)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/327.js#L598-L613)

```diff
-             if ("img" === Ts && ps) {
-               Ys || (Ys = ts.createElement("canvas"), ds = Ys.getContext("2d"));
-               const Cs = ss,
-                 ks = Cs.currentSrc || Cs.getAttribute("src") || "<unknown-src>",
-                 os = Cs.crossOrigin,
-                 Es = () => {
-                   Cs.removeEventListener("load", Es);
-                   try {
-                     Ys.width = Cs.naturalWidth, Ys.height = Cs.naturalHeight, ds.drawImage(Cs, 0, 0), Ms.rr_dataURL = Ys.toDataURL(hs.type, hs.quality)
-                   } catch (ss) {
-                     if ("anonymous" !== Cs.crossOrigin) return Cs.crossOrigin = "anonymous", void(Cs.complete && 0 !== Cs.naturalWidth ? Es() : Cs.addEventListener("load", Es));
-                     console.warn(`Cannot inline img src=${ks}! Error: ${ss}`)
-                   }
-                   "anonymous" === Cs.crossOrigin && (os ? Ms.crossOrigin = os : Cs.removeAttribute("crossorigin"))
-                 };
-               Cs.complete && 0 !== Cs.naturalWidth ? Es() : Cs.addEventListener("load", Es)
+           },
+           metadata: Lb
+         }, jb, Ib), (0, Yb.i)(null, null, ab, {
+           kind: "field",
+           name: "_renderPriority",
+           static: !1,
+           private: !1,
+           access: {
+             has: bb => "_renderPriority" in bb,
+             get: bb => bb._renderPriority,
+             set: (bb, Lb) => {
+               bb._renderPriority = Lb
```

#### 19. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L615-L617` → after: `L415-L426`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R415) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L415-L426)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/327.js#L415-L426) · [Before (L615-L617)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/327.js#L615-L617)

```diff
-             if (["audio", "video"].includes(Ts)) {
-               const Cs = Ms;
-               Cs.rr_mediaState = ss.paused ? "paused" : "played", Cs.rr_mediaCurrentTime = ss.currentTime, Cs.rr_mediaPlaybackRate = ss.playbackRate, Cs.rr_mediaMuted = ss.muted, Cs.rr_mediaLoop = ss.loop, Cs.rr_mediaVolume = ss.volume
+           },
+           metadata: Lb
+         }, Eb, Ob), (0, Yb.i)(null, null, Nb, {
+           kind: "field",
+           name: "_shadowEnabled",
+           static: !1,
+           private: !1,
+           access: {
+             has: bb => "_shadowEnabled" in bb,
+             get: bb => bb._shadowEnabled,
+             set: (bb, Lb) => {
+               bb._shadowEnabled = Lb
```

#### 20. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L619-L629` → after: `L428-L439`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R428) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L428-L439)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/327.js#L428-L439) · [Before (L619-L629)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/327.js#L619-L629)

```diff
-             qs || (ss.scrollLeft && (Ms.rr_scrollLeft = ss.scrollLeft), ss.scrollTop && (Ms.rr_scrollTop = ss.scrollTop));
-             if (Hs) {
-               const {
-                 width: Cs,
-                 height: ts
-               } = ss.getBoundingClientRect();
-               Ms = {
-                 class: Ms.class,
-                 rr_width: `${Cs}px`,
-                 rr_height: `${ts}px`
-               }
+           },
+           metadata: Lb
+         }, tb, Cb), (0, Yb.i)(null, null, sb, {
+           kind: "field",
+           name: "_excludeWithLayerMask",
+           static: !1,
+           private: !1,
+           access: {
+             has: bb => "_excludeWithLayerMask" in bb,
+             get: bb => bb._excludeWithLayerMask,
+             set: (bb, Lb) => {
+               bb._excludeWithLayerMask = Lb
```

#### 21. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L631-L644` → after: `L441-L452`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R441) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L441-L452)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/327.js#L441-L452) · [Before (L631-L644)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/327.js#L631-L644)

```diff
-             "iframe" !== Ts || Ds(Ms.src) || (ss.contentDocument || (Ms.rr_src = Ms.src), delete Ms.src);
-             let Xs;
-             try {
-               customElements.get(Ts) && (Xs = !0)
-             } catch (As) {}
-             return {
-               type: zs.Element,
-               tagName: Ts,
-               attributes: Ms,
-               childNodes: [],
-               isSVG: CC(ss) || void 0,
-               needBlock: Hs,
-               rootId: fs,
-               isCustom: Xs
+           },
+           metadata: Lb
+         }, qb, ub), (0, Yb.i)(null, null, xb, {
+           kind: "field",
+           name: "_includeOnlyWithLayerMask",
+           static: !1,
+           private: !1,
+           access: {
+             has: bb => "_includeOnlyWithLayerMask" in bb,
+             get: bb => bb._includeOnlyWithLayerMask,
+             set: (bb, Lb) => {
+               bb._includeOnlyWithLayerMask = Lb
```

#### 22. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L646-L676` → after: `L454-L465`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R454) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L454-L465)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/327.js#L454-L465) · [Before (L646-L676)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/327.js#L646-L676)

```diff
-           }(ss, {
-             doc: ts,
-             blockClass: os,
-             blockSelector: Es,
-             inlineStylesheet: Os,
-             maskInputOptions: hs,
-             maskInputFn: xs,
-             dataURLOptions: Ds,
-             inlineImages: qs,
-             recordCanvas: fs,
-             keepIframeSrcFn: Hs,
-             newlyAddedElement: Ts,
-             rootId: ws
-           });
-         case ss.TEXT_NODE:
-           return function(ss, Cs) {
- ... (15 more removed lines; see GitHub link above)
+           },
+           metadata: Lb
+         }, cb, yb), (0, Yb.i)(null, null, zb, {
+           kind: "field",
+           name: "_lightmapMode",
+           static: !1,
+           private: !1,
+           access: {
+             has: bb => "_lightmapMode" in bb,
+             get: bb => bb._lightmapMode,
+             set: (bb, Lb) => {
+               bb._lightmapMode = Lb
```

#### 23. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L678-L694` → after: `L467-L491`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R467) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L467-L491)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/327.js#L467-L491) · [Before (L678-L694)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/327.js#L678-L694)

```diff
-           }(ss, {
-             doc: ts,
-             needsMask: Ps,
-             maskTextFn: ps,
-             rootId: ws,
-             cssCaptured: Ms
-           });
-         case ss.CDATA_SECTION_NODE:
-           return {
-             type: zs.CDATA, textContent: "", rootId: ws
-           };
-         case ss.COMMENT_NODE:
-           return {
-             type: zs.Comment, textContent: Xs.textContent(ss) || "", rootId: ws
-           };
-         default:
- ... (1 more removed lines; see GitHub link above)
+           },
+           metadata: Lb
+         }, Wb, Db), Lb && Object.defineProperty(bb, Symbol.metadata, {
+           enumerable: !0,
+           configurable: !0,
+           writable: !0,
+           value: Lb
+         })
+       })(), bb.FALLOFF_DEFAULT = Ab.c.FALLOFF_DEFAULT, bb.FALLOFF_PHYSICAL = Ab.c.FALLOFF_PHYSICAL, bb.FALLOFF_GLTF = Ab.c.FALLOFF_GLTF, bb.FALLOFF_STANDARD = Ab.c.FALLOFF_STANDARD, bb.LIGHTMAP_DEFAULT = Ab.c.LIGHTMAP_DEFAULT, bb.LIGHTMAP_SPECULAR = Ab.c.LIGHTMAP_SPECULAR, bb.LIG … [truncated]
+     })()
+   },
+   44415: (bb, Lb, Qb) => {
+     Qb.d(Lb, {
+       d: () => Fb
+     });
+     var Yb = Qb(44185),
+ ... (9 more added lines; see GitHub link above)
```

#### 24. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L697-L832` → after: `L494-L508`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R494) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L494-L508)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/327.js#L494-L508) · [Before (L697-L832)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/327.js#L697-L832)

```diff
- 
-     function zC(ss) {
-       return void 0 === ss || null === ss ? "" : ss.toLowerCase()
-     }
- 
-     function hC(ss) {
-       return !0 === ss || "all" === ss ? {
-         script: !0,
-         comment: !0,
-         headFavicon: !0,
-         headWhitespace: !0,
-         headMetaSocial: !0,
-         headMetaRobots: !0,
-         headMetaHttpEquiv: !0,
-         headMetaVerification: !0,
-         headMetaAuthorship: "all" === ss,
- ... (120 more removed lines; see GitHub link above)
+     let Fb = (() => {
+       var bb;
+       let Lb, Qb, Fb, wb, Xb, Gb = [],
+         Tb = [],
+         kb = [],
+         ib = [],
+         ab = [],
+         lb = [],
+         Nb = [],
+         sb = [],
+         xb = [],
+         zb = [];
+       return bb = class {
+         static AddNodeConstructor(bb, Lb) {
+           this._NodeConstructors[bb] = Lb
```

#### 25. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L834-L849` → after: `L510-L512`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R510) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L510-L512)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/327.js#L510-L512) · [Before (L834-L849)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/327.js#L834-L849)

```diff
-         let Ss = null;
-         if (As(ss) && (Ss = Xs.shadowRoot(ss)))
-           for (const ss of Array.from(Xs.childNodes(Ss))) {
-             const ts = pC(ss, Cs);
-             ts && (us(Ss) && (ts.isShadow = !0), Ls.childNodes.push(ts))
-           }
-       }
-       const Us = Xs.parentNode(ss);
-       return Us && Ss(Us) && us(Us) && (Ls.isShadow = !0), Ls.type === zs.Element && "iframe" === Ls.tagName && function(ss, Cs, ts) {
-         const ks = ss.contentWindow;
-         if (!ks) return;
-         let os, Es = !1;
-         try {
-           os = ks.document.readyState
-         } catch (Os) {
-           return
+         static Construct(bb, Lb, Qb, Yb) {
+           const Vb = this._NodeConstructors[bb];
+           return Vb ? Vb(Lb, Qb, Yb) : null
```

#### 26. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L851-L857` → after: `L514-L515`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R514) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L514-L515)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/327.js#L514-L515) · [Before (L851-L857)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/327.js#L851-L857)

```diff
-         if ("complete" !== os) {
-           const ks = setTimeout((() => {
-             Es || (Cs(), Es = !0)
-           }), ts);
-           return void ss.addEventListener("load", (() => {
-             clearTimeout(ks), Es = !0, Cs()
-           }))
+         set accessibilityTag(bb) {
+           this._accessibilityTag = bb, this.onAccessibilityTagChangedObservable.notifyObservers(bb)
```

#### 27. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L859-L890` → after: `L517-L518`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R517) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L517-L518)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/327.js#L517-L518) · [Before (L859-L890)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/327.js#L859-L890)

```diff
-         const Ps = "about:blank";
-         if (ks.location.href !== Ps || ss.src === Ps || "" === ss.src) return setTimeout(Cs, 0), ss.addEventListener("load", Cs);
-         ss.addEventListener("load", Cs)
-       }(ss, (() => {
-         const Cs = ss.contentDocument;
-         if (Cs && ns) {
-           const ts = pC(Cs, {
-             doc: Cs,
-             mirror: ks,
-             blockClass: os,
-             blockSelector: Es,
-             needsMask: Bs,
-             maskTextClass: Ps,
-             maskTextSelector: Os,
-             skipChild: !1,
-             inlineStylesheet: ps,
- ... (16 more removed lines; see GitHub link above)
+         get accessibilityTag() {
+           return this._accessibilityTag
```

#### 28. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L892-L897` → after: `L520-L521`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R520) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L520-L521)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/327.js#L520-L521) · [Before (L892-L897)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/327.js#L892-L897)

```diff
-       }), vs), Ls.type === zs.Element && "link" === Ls.tagName && "string" === typeof Ls.attributes.rel && ("stylesheet" === Ls.attributes.rel || "preload" === Ls.attributes.rel && "string" === typeof Ls.attributes.href && "css" === bs(Ls.attributes.href)) && function(ss, Cs, ts) … [truncated]
-         let ks, os = !1;
-         try {
-           ks = ss.sheet
-         } catch (Ps) {
-           return
+         get doNotSerialize() {
+           return !!this._nodeDataStorage._doNotSerialize || !!this._parentNode && this._parentNode.doNotSerialize
```

#### 29. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L899-L933` → after: `L523-L524`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R523) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L523-L524)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/327.js#L523-L524) · [Before (L899-L933)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/327.js#L899-L933)

```diff
-         if (ks) return;
-         const Es = setTimeout((() => {
-           os || (Cs(), os = !0)
-         }), ts);
-         ss.addEventListener("load", (() => {
-           clearTimeout(Es), os = !0, Cs()
-         }))
-       }(ss, (() => {
-         if (ls) {
-           const Cs = pC(ss, {
-             doc: ts,
-             mirror: ks,
-             blockClass: os,
-             blockSelector: Es,
-             needsMask: Bs,
-             maskTextClass: Ps,
- ... (19 more removed lines; see GitHub link above)
+         set doNotSerialize(bb) {
+           this._nodeDataStorage._doNotSerialize = bb
```

#### 30. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L935-L957` → after: `L526-L527`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R526) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L526-L527)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/327.js#L526-L527) · [Before (L935-L957)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/327.js#L935-L957)

```diff
-       }), Vs), Ls
-     }
-     const xC = new RegExp(/(max|min)-device-(width|height)/.source, "g"),
-       DC = {
-         postcssPlugin: "postcss-custom-selectors",
-         prepare: () => ({
-           postcssPlugin: "postcss-custom-selectors",
-           AtRule: function(ss) {
-             ss.params.match(xC) && (ss.params = ss.params.replace(xC, "$1-$2"))
-           }
-         })
-       },
-       qC = {
-         postcssPlugin: "postcss-hover-classes",
-         prepare: function() {
-           const ss = [];
- ... (7 more removed lines; see GitHub link above)
+         nC() {
+           return this._nodeDataStorage._isDisposed
```

#### 31. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L959-L1021` → after: `L529-L533`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R529) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L529-L533)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/327.js#L529-L533) · [Before (L959-L1021)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/327.js#L959-L1021)

```diff
-       };
- 
-     function fC(ss) {
-       return ss && ss.__esModule && Object.prototype.hasOwnProperty.call(ss, "default") ? ss.default : ss
-     }
- 
-     function HC(ss) {
-       if (ss.__esModule) return ss;
-       var Cs = ss.default;
-       if ("function" == typeof Cs) {
-         var ts = function ss() {
-           return this instanceof ss ? Reflect.construct(Cs, arguments, this.constructor) : Cs.apply(this, arguments)
-         };
-         ts.prototype = Cs.prototype
-       } else ts = {};
-       return Object.defineProperty(ts, "__esModule", {
- ... (47 more removed lines; see GitHub link above)
+         set parent(bb) {
+           if (this._parentNode === bb) return;
+           const Lb = this._parentNode;
+           if (this._parentNode && void 0 !== this._parentNode._children && null !== this._parentNode._children) {
+             const Lb = this._parentNode._children.indexOf(this); - 1 !== Lb && this._parentNode._children.splice(Lb, 1), bb || this._nodeDataStorage._isDisposed || this._addToSceneRootNodes()
```

#### 32. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L1023-L1041` → after: `L535`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R535) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L535)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/327.js#L535) · [Before (L1023-L1041)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/327.js#L1023-L1041)

```diff
-         };
-       return MC.exports = Cs(), MC.exports.createColors = Cs, MC.exports
-     }
-     const XC = HC(Object.freeze(Object.defineProperty({
-       __proto__: null,
-       default: {}
-     }, Symbol.toStringTag, {
-       value: "Module"
-     })));
-     var AC, SC;
- 
-     function uC() {
-       if (SC) return AC;
-       SC = 1;
-       let ss = wC(),
-         Cs = XC;
- ... (3 more removed lines; see GitHub link above)
+           this._parentNode = bb, this._isDirty = !0, this._parentNode && (void 0 !== this._parentNode._children && null !== this._parentNode._children || (this._parentNode._children = new Array), this._parentNode._children.push(this), Lb || this._removeFromSceneRootNodes()), this … [truncated]
```

#### 33. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L1043-L1044` → after: `L537-L538`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R537) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L537-L538)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/327.js#L537-L538) · [Before (L1043-L1044)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/327.js#L1043-L1044)

```diff
-         setMessage() {
-           this.message = this.plugin ? this.plugin + ": " : "", this.message += this.file ? this.file : "<css input>", "undefined" !== typeof this.line && (this.message += ":" + this.line + ":" + this.column), this.message += ": " + this.reason
+         get parent() {
+           return this._parentNode
```

#### 34. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L1046-L1070` → after: `L540-L541`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R540) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L540-L541)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/327.js#L540-L541) · [Before (L1046-L1070)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/327.js#L1046-L1070)

```diff
-         showSourceCode(ts) {
-           if (!this.source) return "";
-           let ks = this.source;
-           null == ts && (ts = ss.isColorSupported), Cs && ts && (ks = Cs(ks));
-           let os, Es, Ps = ks.split(/\r?\n/),
-             Os = Math.max(this.line - 3, 0),
-             zs = Math.min(this.line + 2, Ps.length),
-             hs = String(zs).length;
-           if (ts) {
-             let {
-               bold: Cs,
-               gray: ts,
-               red: ks
-             } = ss.createColors(!0);
-             os = ss => Cs(ks(ss)), Es = ss => ts(ss)
-           } else os = Es = ss => ss;
- ... (9 more removed lines; see GitHub link above)
+         get inheritVisibility() {
+           return this._nodeDataStorage._inheritVisibility
```

#### 35. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L1072-L1074` → after: `L543-L544`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R543) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L543-L544)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/327.js#L543-L544) · [Before (L1072-L1074)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/327.js#L1072-L1074)

```diff
-         toString() {
-           let ss = this.showSourceCode();
-           return ss && (ss = "\n\n" + ss + "\n"), this.name + ": " + this.message + ss
+         set inheritVisibility(bb) {
+           this._nodeDataStorage._inheritVisibility = bb
```

#### 36. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L1076-L1104` → after: `L546-L547`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R546) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L546-L547)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/327.js#L546-L547) · [Before (L1076-L1104)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/327.js#L1076-L1104)

```diff
-       }
-       return AC = ts, ts.default = ts, AC
-     }
-     var nC, vC, lC, VC, GC, aC, FC, BC, bC, cC, KC, RC, LC, gC, UC, yC, WC, iC, rC, ZC, QC, JC, IC, YC, dC, eC, NC, mC, jC, st, Ct, tt, kt, ot, Et, Pt, Ot, zt, ht, pt, xt, Dt, qt, ft, Ht, Tt, Mt, wt, Xt, At, St, ut, nt, vt = {};
- 
-     function lt() {
-       return nC || (nC = 1, vt.isClean = Symbol("isClean"), vt.my = Symbol("my")), vt
-     }
- 
-     function Vt() {
-       if (lC) return vC;
-       lC = 1;
-       const ss = {
-         after: "\n",
-         beforeClose: "\n",
-         beforeComment: "\n",
- ... (13 more removed lines; see GitHub link above)
+         get isVisible() {
+           return !(this.inheritVisibility && this._parentNode && !this._parentNode.isVisible) && this._nodeDataStorage._isVisible
```

#### 37. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L1106-L1113` → after: `L549-L550`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R549) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L549-L550)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/327.js#L549-L550) · [Before (L1106-L1113)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/327.js#L1106-L1113)

```diff
-         atrule(ss, Cs) {
-           let ts = "@" + ss.name,
-             ks = ss.params ? this.rawValue(ss, "params") : "";
-           if ("undefined" !== typeof ss.raws.afterName ? ts += ss.raws.afterName : ks && (ts += " "), ss.nodes) this.block(ss, ts + ks);
-           else {
-             let os = (ss.raws.between || "") + (Cs ? ";" : "");
-             this.builder(ts + ks + os, ss)
-           }
+         set isVisible(bb) {
+           this._nodeDataStorage._isVisible = bb
```

#### 38. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L1115-L1126` → after: `L552-L553`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R552) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L552-L553)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/327.js#L552-L553) · [Before (L1115-L1126)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/327.js#L1115-L1126)

```diff
-         beforeAfter(ss, Cs) {
-           let ts;
-           ts = "decl" === ss.type ? this.raw(ss, null, "beforeDecl") : "comment" === ss.type ? this.raw(ss, null, "beforeComment") : "before" === Cs ? this.raw(ss, null, "beforeRule") : this.raw(ss, null, "beforeClose");
-           let ks = ss.parent,
-             os = 0;
-           for (; ks && "root" !== ks.type;) os += 1, ks = ks.parent;
-           if (ts.includes("\n")) {
-             let Cs = this.raw(ss, null, "indent");
-             if (Cs.length)
-               for (let ss = 0; ss < os; ss++) ts += Cs
-           }
-           return ts
+         _serializeAsParent(bb) {
+           bb.parentId = this.uniqueId
```

#### 39. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L1128-L1130` → after: `L555-L556`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R555) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L555-L556)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/327.js#L555-L556) · [Before (L1128-L1130)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/327.js#L1128-L1130)

```diff
-         block(ss, Cs) {
-           let ts, ks = this.raw(ss, "between", "beforeOpen");
-           this.builder(Cs + ks + "{", ss, "start"), ss.nodes && ss.nodes.length ? (this.body(ss), ts = this.raw(ss, "after")) : ts = this.raw(ss, "after", "emptyBody"), ts && this.builder(ts), this.builder("}", ss, "end")
+         _addToSceneRootNodes() {
+           -1 === this._nodeDataStorage._sceneRootNodesIndex && (this._nodeDataStorage._sceneRootNodesIndex = this._scene.rootNodes.length, this._scene.rootNodes.push(this))
```

#### 40. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L1132-L1139` → after: `L558-L562`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R558) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L558-L562)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/327.js#L558-L562) · [Before (L1132-L1139)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/327.js#L1132-L1139)

```diff
-         body(ss) {
-           let Cs = ss.nodes.length - 1;
-           for (; Cs > 0 && "comment" === ss.nodes[Cs].type;) Cs -= 1;
-           let ts = this.raw(ss, "semicolon");
-           for (let ks = 0; ks < ss.nodes.length; ks++) {
-             let os = ss.nodes[ks],
-               Es = this.raw(os, "before");
-             Es && this.builder(Es), this.stringify(os, Cs !== ks || ts)
+         _removeFromSceneRootNodes() {
+           if (-1 !== this._nodeDataStorage._sceneRootNodesIndex) {
+             const bb = this._scene.rootNodes,
+               Lb = bb.length - 1;
+             bb[this._nodeDataStorage._sceneRootNodesIndex] = bb[Lb], bb[this._nodeDataStorage._sceneRootNodesIndex]._nodeDataStorage._sceneRootNodesIndex = this._nodeDataStorage._sceneRootNodesIndex, this._scene.rootNodes.pop(), this._nodeDataStorage._sceneRootNodesIndex = -1
```

#### 41. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L1142-L1145` → after: `L565-L566`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R565) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L565-L566)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/327.js#L565-L566) · [Before (L1142-L1145)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/327.js#L1142-L1145)

```diff
-         comment(ss) {
-           let Cs = this.raw(ss, "left", "commentLeft"),
-             ts = this.raw(ss, "right", "commentRight");
-           this.builder("/*" + Cs + ss.text + ts + "*/", ss)
+         get animationPropertiesOverride() {
+           return this._animationPropertiesOverride ? this._animationPropertiesOverride : this._scene.animationPropertiesOverride
```

#### 42. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L1147-L1150` → after: `L568-L569`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R568) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L568-L569)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/327.js#L568-L569) · [Before (L1147-L1150)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/327.js#L1147-L1150)

```diff
-         decl(ss, Cs) {
-           let ts = this.raw(ss, "between", "colon"),
-             ks = ss.prop + ts + this.rawValue(ss, "value");
-           ss.important && (ks += ss.raws.important || " !important"), Cs && (ks += ";"), this.builder(ks, ss)
+         set animationPropertiesOverride(bb) {
+           this._animationPropertiesOverride = bb
```

#### 43. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L1152-L1153` → after: `L571-L572`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R571) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L571-L572)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/327.js#L571-L572) · [Before (L1152-L1153)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/327.js#L1152-L1153)

```diff
-         document(ss) {
-           this.body(ss)
+         getClassName() {
+           return "Node"
```

#### 44. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L1155-L1174` → after: `L574-L575`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R574) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L574-L575)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/327.js#L574-L575) · [Before (L1155-L1174)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/327.js#L1155-L1174)

```diff
-         raw(Cs, ts, ks) {
-           let os;
-           if (ks || (ks = ts), ts && (os = Cs.raws[ts], "undefined" !== typeof os)) return os;
-           let Es = Cs.parent;
-           if ("before" === ks) {
-             if (!Es || "root" === Es.type && Es.first === Cs) return "";
-             if (Es && "document" === Es.type) return ""
-           }
-           if (!Es) return ss[ks];
-           let Ps = Cs.root();
-           if (Ps.rawCache || (Ps.rawCache = {}), "undefined" !== typeof Ps.rawCache[ks]) return Ps.rawCache[ks];
-           if ("before" === ks || "after" === ks) return this.beforeAfter(Cs, ks);
-           {
-             let ss = "raw" + ((Os = ks)[0].toUpperCase() + Os.slice(1));
-             this[ss] ? os = this[ss](Ps, Cs) : Ps.walk((ss => {
-               if (os = ss.raws[ts], "undefined" !== typeof os) return !1
- ... (4 more removed lines; see GitHub link above)
+         set onDispose(bb) {
+           this._onDisposeObserver && this.x_.remove(this._onDisposeObserver), this._onDisposeObserver = this.x_.add(bb)
```

#### 45. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L1176-L1180` → after: `L577-L578`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R577) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L577-L578)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/327.js#L577-L578) · [Before (L1176-L1180)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/327.js#L1176-L1180)

```diff
-         rawBeforeClose(ss) {
-           let Cs;
-           return ss.walk((ss => {
-             if (ss.nodes && ss.nodes.length > 0 && "undefined" !== typeof ss.raws.after) return Cs = ss.raws.after, Cs.includes("\n") && (Cs = Cs.replace(/[^\n]+$/, "")), !1
-           })), Cs && (Cs = Cs.replace(/\S/g, "")), Cs
+         get onEnabledStateChangedObservable() {
+           return this._nodeDataStorage._onEnabledStateChangedObservable
```

#### 46. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L1182-L1186` → after: `L580-L582`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R580) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L580-L582)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/327.js#L580-L582) · [Before (L1182-L1186)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/327.js#L1182-L1186)

```diff
-         rawBeforeComment(ss, Cs) {
-           let ts;
-           return ss.walkComments((ss => {
-             if ("undefined" !== typeof ss.raws.before) return ts = ss.raws.before, ts.includes("\n") && (ts = ts.replace(/[^\n]+$/, "")), !1
-           })), "undefined" === typeof ts ? ts = this.raw(Cs, null, "beforeDecl") : ts && (ts = ts.replace(/\S/g, "")), ts
+         get onEffectiveEnabledStateChangedObservable() {
+           var bb;
+           return (bb = this._nodeDataStorage)._onEffectiveEnabledStateChangedObservable ?? (bb._onEffectiveEnabledStateChangedObservable = new Sb.c)
```

#### 47. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L1188-L1192` → after: `L584-L585`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R584) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L584-L585)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/327.js#L584-L585) · [Before (L1188-L1192)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/327.js#L1188-L1192)

```diff
-         rawBeforeDecl(ss, Cs) {
-           let ts;
-           return ss.walkDecls((ss => {
-             if ("undefined" !== typeof ss.raws.before) return ts = ss.raws.before, ts.includes("\n") && (ts = ts.replace(/[^\n]+$/, "")), !1
-           })), "undefined" === typeof ts ? ts = this.raw(Cs, null, "beforeRule") : ts && (ts = ts.replace(/\S/g, "")), ts
+         get onClonedObservable() {
+           return this._nodeDataStorage._onClonedObservable
```

#### 48. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L1194-L1198` → after: `L587-L590`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R587) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L587-L590)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/327.js#L587-L590) · [Before (L1194-L1198)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/327.js#L1194-L1198)

```diff
-         rawBeforeOpen(ss) {
-           let Cs;
-           return ss.walk((ss => {
-             if ("decl" !== ss.type && (Cs = ss.raws.between, "undefined" !== typeof Cs)) return !1
-           })), Cs
+         constructor(bb) {
+           let Lb = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
+             Qb = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2];
+           this._isDirty = !1, this._nodeDataStorage = new Ab, this.name = (0, Yb.l)(this, Gb, void 0), this.id = ((0, Yb.l)(this, Tb), (0, Yb.l)(this, kb, void 0)), this.uniqueId = ((0, Yb.l)(this, ib), (0, Yb.l)(this, ab, void 0)), this.state = ((0, Yb.l)(this, lb), (0, Yb.l)(th … [truncated]
```

#### 49. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L1200-L1204` → after: `L592-L593`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R592) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L592-L593)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/327.js#L592-L593) · [Before (L1200-L1204)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/327.js#L1200-L1204)

```diff
-         rawBeforeRule(ss) {
-           let Cs;
-           return ss.walk((ts => {
-             if (ts.nodes && (ts.parent !== ss || ss.first !== ts) && "undefined" !== typeof ts.raws.before) return Cs = ts.raws.before, Cs.includes("\n") && (Cs = Cs.replace(/[^\n]+$/, "")), !1
-           })), Cs && (Cs = Cs.replace(/\S/g, "")), Cs
+         N_() {
+           return this._scene
```

#### 50. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L1206-L1210` → after: `L595-L596`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R595) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L595-L596)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/327.js#L595-L596) · [Before (L1206-L1210)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/327.js#L1206-L1210)

```diff
-         rawColon(ss) {
-           let Cs;
-           return ss.walkDecls((ss => {
-             if ("undefined" !== typeof ss.raws.between) return Cs = ss.raws.between.replace(/[^\s:]/g, ""), !1
-           })), Cs
+         MG() {
+           return this._scene.MG()
```

#### 51. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L1212-L1216` → after: `L598-L602`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R598) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L598-L602)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/327.js#L598-L602) · [Before (L1212-L1216)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/327.js#L1212-L1216)

```diff
-         rawEmptyBody(ss) {
-           let Cs;
-           return ss.walk((ss => {
-             if (ss.nodes && 0 === ss.nodes.length && (Cs = ss.raws.after, "undefined" !== typeof Cs)) return !1
-           })), Cs
+         addBehavior(bb) {
+           let Lb = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
+           return -1 !== this._behaviors.indexOf(bb) || (bb.init(), this._scene.isLoading && !Lb ? this._scene.onDataLoadedObservable.addOnce((() => {
+             this._behaviors.includes(bb) && bb.attach(this)
+           })) : bb.attach(this), this._behaviors.push(bb)), this
```

#### 52. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L1218-L1227` → after: `L604-L606`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R604) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L604-L606)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/327.js#L604-L606) · [Before (L1218-L1227)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/327.js#L1218-L1227)

```diff
-         rawIndent(ss) {
-           if (ss.raws.indent) return ss.raws.indent;
-           let Cs;
-           return ss.walk((ts => {
-             let ks = ts.parent;
-             if (ks && ks !== ss && ks.parent && ks.parent === ss && "undefined" !== typeof ts.raws.before) {
-               let ss = ts.raws.before.split("\n");
-               return Cs = ss[ss.length - 1], Cs = Cs.replace(/\S/g, ""), !1
-             }
-           })), Cs
+         removeBehavior(bb) {
+           const Lb = this._behaviors.indexOf(bb);
+           return -1 === Lb || (this._behaviors.splice(Lb, 1), bb.detach()), this
```

#### 53. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L1229-L1233` → after: `L608-L609`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R608) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L608-L609)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/327.js#L608-L609) · [Before (L1229-L1233)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/327.js#L1229-L1233)

```diff
-         rawSemicolon(ss) {
-           let Cs;
-           return ss.walk((ss => {
-             if (ss.nodes && ss.nodes.length && "decl" === ss.last.type && (Cs = ss.raws.semicolon, "undefined" !== typeof Cs)) return !1
-           })), Cs
+         get behaviors() {
+           return this._behaviors
```

#### 54. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L1235-L1238` → after: `L611-L614`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R611) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L611-L614)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/327.js#L611-L614) · [Before (L1235-L1238)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/327.js#L1235-L1238)

```diff
-         rawValue(ss, Cs) {
-           let ts = ss[Cs],
-             ks = ss.raws[Cs];
-           return ks && ks.value === ts ? ks.raw : ts
+         getBehaviorByName(bb) {
+           for (const Lb of this._behaviors)
+             if (Lb.name === bb) return Lb;
+           return null
```

#### 55. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L1240-L1241` → after: `L616-L617`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R616) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L616-L617)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/327.js#L616-L617) · [Before (L1240-L1241)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/327.js#L1240-L1241)

```diff
-         root(ss) {
-           this.body(ss), ss.raws.after && this.builder(ss.raws.after)
+         getWorldMatrix() {
+           return this._currentRenderId !== this._scene.getRenderId() && this.computeWorldMatrix(), this._worldMatrix
```

#### 56. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L1243-L1244` → after: `L619-L620`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R619) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L619-L620)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/327.js#L619-L620) · [Before (L1243-L1244)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/327.js#L1243-L1244)

```diff
-         rule(ss) {
-           this.block(ss, this.rawValue(ss, "selector")), ss.raws.ownSemicolon && this.builder(ss.raws.ownSemicolon, ss, "end")
+         _getWorldMatrixDeterminant() {
+           return this._worldMatrixDeterminantIsDirty && (this._worldMatrixDeterminantIsDirty = !1, this._worldMatrixDeterminant = this._worldMatrix.determinant()), this._worldMatrixDeterminant
```

#### 57. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L1246-L1248` → after: `L622-L623`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R622) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L622-L623)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/327.js#L622-L623) · [Before (L1246-L1248)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/327.js#L1246-L1248)

```diff
-         stringify(ss, Cs) {
-           if (!this[ss.type]) throw new Error("Unknown AST node type " + ss.type + ". Maybe you need to change PostCSS stringifier.");
-           this[ss.type](ss, Cs)
+         get worldMatrixFromCache() {
+           return this._worldMatrix
```

#### 58. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L1250-L1280` → after: `L625-L626`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R625) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L625-L626)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/327.js#L625-L626) · [Before (L1250-L1280)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/327.js#L1250-L1280)

```diff
-       }
-       return vC = Cs, Cs.default = Cs, vC
-     }
- 
-     function Gt() {
-       if (GC) return VC;
-       GC = 1;
-       let ss = Vt();
- 
-       function Cs(Cs, ts) {
-         new ss(ts).stringify(Cs)
-       }
-       return VC = Cs, Cs.default = Cs, VC
-     }
- 
-     function Ft() {
- ... (15 more removed lines; see GitHub link above)
+         _initCache() {
+           this._cache = {}
```

#### 59. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L1282-L1292` → after: `L628-L629`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R628) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L628-L629)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/327.js#L628-L629) · [Before (L1282-L1292)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/327.js#L1282-L1292)

```diff
-         return ts
-       }
-       class Ps {
-         constructor() {
-           let ts = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
-           this.raws = {}, this[ss] = !1, this[Cs] = !0;
-           for (let ss in ts)
-             if ("nodes" === ss) {
-               this.nodes = [];
-               for (let Cs of ts[ss]) "function" === typeof Cs.clone ? this.append(Cs.clone()) : this.append(Cs)
-             } else this[ss] = ts[ss]
+         updateCache(bb) {
+           !bb && this.isSynchronized() || this._updateCache()
```

#### 60. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L1294-L1299` → after: `L631-L632`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R631) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L631-L632)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/327.js#L631-L632) · [Before (L1294-L1299)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/327.js#L1294-L1299)

```diff
-         addToError(ss) {
-           if (ss.postcssNode = this, ss.stack && this.source && /\n\s{4}at /.test(ss.stack)) {
-             let Cs = this.source;
-             ss.stack = ss.stack.replace(/\n\s{4}at /, `$&${Cs.input.from}:${Cs.start.line}:${Cs.start.column}$&`)
-           }
-           return ss
+         _getActionManagerForTrigger(bb) {
+           return this.parent ? this.parent._getActionManagerForTrigger(bb, !1) : null
```

#### 61. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L1301-L1302` → after: `L634-L636`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R634) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L634-L636)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/327.js#L634-L636) · [Before (L1301-L1302)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/327.js#L1301-L1302)

```diff
-         after(ss) {
-           return this.parent.insertAfter(this, ss), this
+         _updateCache(bb) {}
+         _isSynchronized() {
+           return !0
```

#### 62. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L1304-L1307` → after: `L638-L639`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R638) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L638-L639)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/327.js#L638-L639) · [Before (L1304-L1307)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/327.js#L1304-L1307)

```diff
-         assign() {
-           let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
-           for (let Cs in ss) this[Cs] = ss[Cs];
-           return this
+         _markSyncedWithParent() {
+           this._parentNode && (this._parentUpdateId = this._parentNode._childUpdateId)
```

#### 63. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L1309-L1310` → after: `L641-L642`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R641) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L641-L642)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/327.js#L641-L642) · [Before (L1309-L1310)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/327.js#L1309-L1310)

```diff
-         before(ss) {
-           return this.parent.insertBefore(this, ss), this
+         isSynchronizedWithParent() {
+           return !this._parentNode || !this._parentNode._isDirty && this._parentUpdateId === this._parentNode._childUpdateId && this._parentNode.isSynchronized()
```

#### 64. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L1312-L1313` → after: `L644-L645`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R644) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L644-L645)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/327.js#L644-L645) · [Before (L1312-L1313)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/327.js#L1312-L1313)

```diff
-         cleanRaws(ss) {
-           delete this.raws.before, delete this.raws.after, ss || delete this.raws.between
+         isSynchronized() {
+           return !(this._parentNode && !this.isSynchronizedWithParent()) && this._isSynchronized()
```

#### 65. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L1315-L1319` → after: `L647-L648`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R647) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L647-L648)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/327.js#L647-L648) · [Before (L1315-L1319)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/327.js#L1315-L1319)

```diff
-         clone() {
-           let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
-             Cs = Es(this);
-           for (let ts in ss) Cs[ts] = ss[ts];
-           return Cs
+         isReady() {
+           return this._nodeDataStorage._isReady
```

#### 66. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L1321-L1324` → after: `L650-L651`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R650) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L650-L651)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/327.js#L650-L651) · [Before (L1321-L1324)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/327.js#L1321-L1324)

```diff
-         cloneAfter() {
-           let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
-             Cs = this.clone(ss);
-           return this.parent.insertAfter(this, Cs), Cs
+         qHb(bb) {
+           return this._currentRenderId = Number.MAX_VALUE, this._isDirty = !0, this
```

#### 67. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L1326-L1329` → after: `L653-L654`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R653) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L653-L654)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/327.js#L653-L654) · [Before (L1326-L1329)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/327.js#L1326-L1329)

```diff
-         cloneBefore() {
-           let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
-             Cs = this.clone(ss);
-           return this.parent.insertBefore(this, Cs), Cs
+         isEnabled() {
+           return !1 === (!(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0]) ? this._nodeDataStorage._isEnabled : !!this._nodeDataStorage._isEnabled && this._nodeDataStorage._isParentEnabled
```

#### 68. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L1331-L1346` → after: `L656-L658`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R656) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L656-L658)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/327.js#L656-L658) · [Before (L1331-L1346)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/327.js#L1331-L1346)

```diff
-         error(ss) {
-           let Cs = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
-           if (this.source) {
-             let {
-               end: ts,
-               start: ks
-             } = this.rangeBy(Cs);
-             return this.source.input.error(ss, {
-               column: ks.column,
-               line: ks.line
-             }, {
-               column: ts.column,
-               line: ts.line
-             }, Cs)
-           }
-           return new ts(ss)
+         _hasEffectiveEnabledStateObservers() {
+           const bb = this._nodeDataStorage._onEffectiveEnabledStateChangedObservable;
+           return !!bb && bb.hasObservers()
```

#### 69. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L1348-L1351` → after: `L660-L667`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R660) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L660-L667)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/327.js#L660-L667) · [Before (L1348-L1351)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/327.js#L1348-L1351)

```diff
-         getProxyProcessor() {
-           return {
-             get: (ss, Cs) => "proxyOf" === Cs ? ss : "root" === Cs ? () => ss.root().toProxy() : ss[Cs],
-             set: (ss, Cs, ts) => (ss[Cs] === ts || (ss[Cs] = ts, "prop" !== Cs && "value" !== Cs && "name" !== Cs && "params" !== Cs && "important" !== Cs && "text" !== Cs || ss.markDirty()), !0)
+         _syncParentEnabledState() {
+           const bb = this._hasEffectiveEnabledStateObservers(),
+             Lb = bb ? this.isEnabled() : null;
+           if (this._nodeDataStorage._isParentEnabled = !this._parentNode || this._parentNode.isEnabled(), this._children)
+             for (const Qb of this._children) Qb._syncParentEnabledState();
+           if (bb) {
+             const bb = this.isEnabled();
+             bb !== Lb && this._nodeDataStorage._onEffectiveEnabledStateChangedObservable.notifyObservers(bb)
```

#### 70. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L1354-L1358` → after: `L670-L676`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R670) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L670-L676)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/327.js#L670-L676) · [Before (L1354-L1358)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/327.js#L1354-L1358)

```diff
-         markDirty() {
-           if (this[ss]) {
-             this[ss] = !1;
-             let Cs = this;
-             for (; Cs = Cs.parent;) Cs[ss] = !1
+         NK(bb) {
+           if (this._nodeDataStorage._isEnabled === bb) return;
+           const Lb = this._hasEffectiveEnabledStateObservers(),
+             Qb = Lb ? this.isEnabled() : null;
+           if (this._nodeDataStorage._isEnabled = bb, this._syncParentEnabledState(), this._nodeDataStorage._onEnabledStateChangedObservable.notifyObservers(bb), Lb) {
+             const bb = this.isEnabled();
+             bb !== Qb && this._nodeDataStorage._onEffectiveEnabledStateChangedObservable.notifyObservers(bb)
```

#### 71. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L1361-L1364` → after: `L679-L680`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R679) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L679-L680)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/327.js#L679-L680) · [Before (L1361-L1364)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/327.js#L1361-L1364)

```diff
-         next() {
-           if (!this.parent) return;
-           let ss = this.parent.index(this);
-           return this.parent.nodes[ss + 1]
+         isDescendantOf(bb) {
+           return !!this.parent && (this.parent === bb || this.parent.isDescendantOf(bb))
```

#### 72. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L1366-L1382` → after: `L682-L689`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R682) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L682-L689)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/327.js#L682-L689) · [Before (L1366-L1382)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/327.js#L1366-L1382)

```diff
-         positionBy(ss, Cs) {
-           let ts = this.source.start;
-           if (ss.index) ts = this.positionInside(ss.index, Cs);
-           else if (ss.word) {
-             let ks = (Cs = this.toString()).indexOf(ss.word); - 1 !== ks && (ts = this.positionInside(ks, Cs))
-           }
-           return ts
-         }
-         positionInside(ss, Cs) {
-           let ts = Cs || this.toString(),
-             ks = this.source.start.column,
-             os = this.source.start.line;
-           for (let Es = 0; Es < ss; Es++) "\n" === ts[Es] ? (ks = 1, os += 1) : ks += 1;
-           return {
-             column: ks,
-             line: os
- ... (1 more removed lines; see GitHub link above)
+         _getDescendants(bb) {
+           let Lb = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
+             Qb = arguments.length > 2 ? arguments[2] : void 0;
+           if (this._children)
+             for (let Yb = 0; Yb < this._children.length; Yb++) {
+               const Vb = this._children[Yb];
+               Qb && !Qb(Vb) || bb.push(Vb), Lb || Vb._getDescendants(bb, !1, Qb)
+             }
```

#### 73. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L1384-L1387` → after: `L691-L693`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R691) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L691-L693)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/327.js#L691-L693) · [Before (L1384-L1387)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/327.js#L1384-L1387)

```diff
-         prev() {
-           if (!this.parent) return;
-           let ss = this.parent.index(this);
-           return this.parent.nodes[ss - 1]
+         getDescendants(bb, Lb) {
+           const Qb = [];
+           return this._getDescendants(Qb, bb, Lb), Qb
```

#### 74. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L1389-L1417` → after: `L695-L697`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R695) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L695-L697)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/327.js#L695-L697) · [Before (L1389-L1417)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/327.js#L1389-L1417)

```diff
-         rangeBy(ss) {
-           let Cs = {
-               column: this.source.start.column,
-               line: this.source.start.line
-             },
-             ts = this.source.end ? {
-               column: this.source.end.column + 1,
-               line: this.source.end.line
-             } : {
-               column: Cs.column + 1,
-               line: Cs.line
-             };
-           if (ss.word) {
-             let ks = this.toString(),
-               os = ks.indexOf(ss.word); - 1 !== os && (Cs = this.positionInside(os, ks), ts = this.positionInside(os + ss.word.length, ks))
-           } else ss.start ? Cs = {
- ... (13 more removed lines; see GitHub link above)
+         getChildMeshes(bb, Lb) {
+           const Qb = [];
+           return this._getDescendants(Qb, bb, (bb => (!Lb || Lb(bb)) && void 0 !== bb.cullingStrategy)), Qb
```

#### 75. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L1419-L1420` → after: `L699-L701`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R699) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L699-L701)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/327.js#L699-L701) · [Before (L1419-L1420)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/327.js#L1419-L1420)

```diff
-         raw(ss, Cs) {
-           return (new ks).raw(this, ss, Cs)
+         getChildren(bb) {
+           let Lb = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
+           return this.getDescendants(Lb, bb)
```

#### 76. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L1422-L1423` → after: `L703-L704`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R703) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L703-L704)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/327.js#L703-L704) · [Before (L1422-L1423)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/327.js#L1422-L1423)

```diff
-         remove() {
-           return this.parent && this.parent.removeChild(this), this.parent = void 0, this
+         _setReady(bb) {
+           bb !== this._nodeDataStorage._isReady && (bb ? (this.onReady && this.onReady(this), this._nodeDataStorage._isReady = !0) : this._nodeDataStorage._isReady = !1)
```

#### 77. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L1425-L1431` → after: `L706-L709`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R706) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L706-L709)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/327.js#L706-L709) · [Before (L1425-L1431)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/327.js#L1425-L1431)

```diff
-         replaceWith() {
-           if (this.parent) {
-             let ks = this,
-               os = !1;
-             for (var ss = arguments.length, Cs = new Array(ss), ts = 0; ts < ss; ts++) Cs[ts] = arguments[ts];
-             for (let ss of Cs) ss === this ? os = !0 : os ? (this.parent.insertAfter(ks, ss), ks = ss) : this.parent.insertBefore(ks, ss);
-             os || this.remove()
+         getAnimationByName(bb) {
+           for (let Lb = 0; Lb < this.animations.length; Lb++) {
+             const Qb = this.animations[Lb];
+             if (Qb.name === bb) return Qb
```

#### 78. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L1433-L1438` → after: `L711`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R711) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L711)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/327.js#L711) · [Before (L1433-L1438)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/327.js#L1433-L1438)

```diff
-           return this
-         }
-         root() {
-           let ss = this;
-           for (; ss.parent && "document" !== ss.parent.type;) ss = ss.parent;
-           return ss
+           return null
```

#### 79. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L1440-L1458` → after: `L713-L716`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R713) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L713-L716)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/327.js#L713-L716) · [Before (L1440-L1458)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/327.js#L1440-L1458)

```diff
-         toJSON(ss, Cs) {
-           let ts = {},
-             ks = null == Cs;
-           Cs = Cs || new Map;
-           let os = 0;
-           for (let Es in this) {
-             if (!Object.prototype.hasOwnProperty.call(this, Es)) continue;
-             if ("parent" === Es || "proxyCache" === Es) continue;
-             let ss = this[Es];
-             if (Array.isArray(ss)) ts[Es] = ss.map((ss => "object" === typeof ss && ss.toJSON ? ss.toJSON(null, Cs) : ss));
-             else if ("object" === typeof ss && ss.toJSON) ts[Es] = ss.toJSON(null, Cs);
-             else if ("source" === Es) {
-               let ks = Cs.get(ss.input);
-               null == ks && (ks = os, Cs.set(ss.input, os), os++), ts[Es] = {
-                 end: ss.end,
-                 inputId: ks,
- ... (3 more removed lines; see GitHub link above)
+         createAnimationRange(Lb, Qb, Yb) {
+           if (!this._ranges[Lb]) {
+             this._ranges[Lb] = bb._AnimationRangeFactory(Lb, Qb, Yb);
+             for (let bb = 0, Vb = this.animations.length; bb < Vb; bb++) this.animations[bb] && this.animations[bb].createRange(Lb, Qb, Yb)
```

#### 80. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L1480-L1496` → after: `L719-L722`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R719) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L719-L722)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/327.js#L719-L722) · [Before (L1480-L1496)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/327.js#L1480-L1496)

```diff
-         get proxyOf() {
-           return this
-         }
-       }
-       return aC = Ps, Ps.default = Ps, aC
-     }
- 
-     function Bt() {
-       if (bC) return BC;
-       bC = 1;
-       let ss = Ft();
-       class Cs extends ss {
-         constructor(ss) {
-           ss && "undefined" !== typeof ss.value && "string" !== typeof ss.value && (ss = {
-             ...ss,
-             value: String(ss.value)
- ... (1 more removed lines; see GitHub link above)
+         deleteAnimationRange(bb) {
+           let Lb = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
+           for (let Qb = 0, Yb = this.animations.length; Qb < Yb; Qb++) this.animations[Qb] && this.animations[Qb].deleteRange(bb, Lb);
+           this._ranges[bb] = null
```

#### 81. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L1498-L1499` → after: `L724-L725`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R724) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L724-L725)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/327.js#L724-L725) · [Before (L1498-L1499)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/327.js#L1498-L1499)

```diff
-         get variable() {
-           return this.prop.startsWith("--") || "$" === this.prop[0]
+         getAnimationRange(bb) {
+           return this._ranges[bb] || null
```

#### 82. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L1501-L1521` → after: `L727-L734`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R727) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L727-L734)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/327.js#L727-L734) · [Before (L1501-L1521)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/327.js#L1501-L1521)

```diff
-       }
-       return BC = Cs, Cs.default = Cs, BC
-     }
- 
-     function bt() {
-       if (KC) return cC;
-       KC = 1;
-       return cC = {
-         nanoid: function() {
-           let ss = "",
-             Cs = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 21;
-           for (; Cs--;) ss += "useandom-26T198340PX75pxJACKVERYMINDBUSHWOLF_GQZbfghjklqvwyzrict" [64 * Math.random() | 0];
-           return ss
-         },
-         customAlphabet: function(ss) {
-           let Cs = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 21;
- ... (5 more removed lines; see GitHub link above)
+         clone(Lb, Qb, Yb) {
+           const Vb = mb.b.Clone((() => new bb(Lb, this.N_())), this);
+           if (Qb && (Vb.parent = Qb), !Yb) {
+             const bb = this.getDescendants(!0);
+             for (let Qb = 0; Qb < bb.length; Qb++) {
+               const Yb = bb[Qb];
+               Yb.clone(Lb + "." + Yb.name, Vb)
+             }
```

#### 83. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L1524-L1562` → after: `L738-L742`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R738) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L738-L742)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/327.js#L738-L742) · [Before (L1524-L1562)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/327.js#L1524-L1562)

```diff
-       }, cC
-     }
- 
-     function ct() {
-       if (LC) return RC;
-       LC = 1;
-       let {
-         SourceMapConsumer: ss,
-         SourceMapGenerator: Cs
-       } = XC, {
-         existsSync: ts,
-         readFileSync: ks
-       } = XC, {
-         dirname: os,
-         join: Es
-       } = XC;
- ... (23 more removed lines; see GitHub link above)
+         getAnimationRanges() {
+           const bb = [];
+           let Lb;
+           for (Lb in this._ranges) bb.push(this._ranges[Lb]);
+           return bb
```

#### 84. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L1564-L1569` → after: `L744-L746`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R744) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L744-L746)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/327.js#L744-L746) · [Before (L1564-L1569)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/327.js#L1564-L1569)

```diff
-         loadAnnotation(ss) {
-           let Cs = ss.match(/\/\*\s*# sourceMappingURL=/gm);
-           if (!Cs) return;
-           let ts = ss.lastIndexOf(Cs.pop()),
-             ks = ss.indexOf("*/", ts);
-           ts > -1 && ks > -1 && (this.annotation = this.getAnnotationURL(ss.substring(ts, ks)))
+         beginAnimation(bb, Lb, Qb, Yb) {
+           const Vb = this.getAnimationRange(bb);
+           return Vb ? this._scene.beginAnimation(this, Vb.from, Vb.to, Lb, Qb, Yb) : null
```

#### 85. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L1571-L1572` → after: `L748-L756`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R748) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L748-L756)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/327.js#L748-L756) · [Before (L1571-L1572)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/327.js#L1571-L1572)

```diff
-         loadFile(ss) {
-           if (this.root = os(ss), ts(ss)) return this.mapFile = ss, ks(ss, "utf-8").toString().trim()
+         serializeAnimationRanges() {
+           const bb = [];
+           for (const Lb in this._ranges) {
+             const Qb = this._ranges[Lb];
+             if (!Qb) continue;
+             const Yb = {};
+             Yb.name = Lb, Yb.from = Qb.from, Yb.to = Qb.to, bb.push(Yb)
+           }
+           return bb
```

#### 86. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L1574-L1575` → after: `L758-L786`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R758) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L758-L786)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/327.js#L758-L786) · [Before (L1574-L1575)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/327.js#L1574-L1575)

```diff
-         loadMap(ts, ks) {
-           if (!1 === ks) return !1;
+         computeWorldMatrix(bb) {
+           return this._worldMatrix || (this._worldMatrix = Vb.c.Identity()), this._worldMatrix
+         }
+         dispose(bb) {
+           let Lb = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
+           if (this._nodeDataStorage._isDisposed = !0, !bb) {
+             const Qb = this.getDescendants(!0);
+             for (const Yb of Qb) Yb.dispose(bb, Lb)
+           }
+           this.parent ? this.parent = null : this._removeFromSceneRootNodes(), this.x_.notifyObservers(this), this.x_.clear(), this.onEnabledStateChangedObservable.clear(), this._nodeDataStorage._onEffectiveEnabledStateChangedObservable?.clear(), this.onClonedObservable.clear();
+           for (const Qb of this._behaviors) Qb.detach();
+           this._behaviors.length = 0, this.metadata = null
+         }
+         static ParseAnimationRanges(bb, Lb, Qb) {
+           if (Lb.mk)
+             for (let Yb = 0; Yb < Lb.mk.length; Yb++) {
+ ... (13 more added lines; see GitHub link above)
```

#### 87. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L1577-L1595` → after: `L788-L796`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R788) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L788-L796)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/327.js#L788-L796) · [Before (L1577-L1595)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/327.js#L1577-L1595)

```diff
-             if ("string" === typeof ks) return ks;
-             if ("function" !== typeof ks) {
-               if (ks instanceof ss) return Cs.fromSourceMap(ks).toString();
-               if (ks instanceof Cs) return ks.toString();
-               if (this.isMap(ks)) return JSON.stringify(ks);
-               throw new Error("Unsupported previous source map format: " + ks.toString())
-             } {
-               let ss = ks(ts);
-               if (ss) {
-                 let Cs = this.loadFile(ss);
-                 if (!Cs) throw new Error("Unable to load previous source map: " + ss.toString());
-                 return Cs
-               }
-             }
-           } else {
-             if (this.inline) return this.decodeInline(this.annotation);
- ... (3 more removed lines; see GitHub link above)
+             const Qb = this.getDescendants(!1);
+             for (const Hb of Qb) {
+               const Qb = Hb;
+               if (Qb.computeWorldMatrix(!0), Yb && !Yb(Qb)) continue;
+               if (!Qb.W9 || 0 === Qb.getTotalVertices()) continue;
+               const Sb = Qb.W9().boundingBox,
+                 rb = Sb.minimumWorld,
+                 fb = Sb.maximumWorld;
+               Vb.l.CheckExtends(rb, bb, Lb), Vb.l.CheckExtends(fb, bb, Lb)
```

#### 88. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L1598-L9686` → after: `L799-L815`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R799) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L799-L815)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/327.js#L799-L815) · [Before (L1598-L9686)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/327.js#L1598-L9686)

```diff
-         }
-         startWith(ss, Cs) {
-           return !!ss && ss.substr(0, Cs.length) === Cs
-         }
-         withContent() {
-           return !!(this.consumer().sourcesContent && this.consumer().sourcesContent.length > 0)
-         }
-       }
-       return RC = Ps, Ps.default = Ps, RC
-     }
- 
-     function Kt() {
-       if (UC) return gC;
-       UC = 1;
-       let {
-         SourceMapConsumer: ss,
- ... (8073 more removed lines; see GitHub link above)
+           return {
+             min: bb,
+             max: Lb
+           }
+         }
+       }, (() => {
+         const Vb = "function" === typeof Symbol && Symbol.metadata ? Object.create(null) : void 0;
+         Lb = [(0, Hb.E)()], Qb = [(0, Hb.E)()], Fb = [(0, Hb.E)()], wb = [(0, Hb.E)()], Xb = [(0, Hb.E)()], (0, Yb.i)(null, null, Lb, {
+           kind: "field",
+           name: "name",
+           static: !1,
+           private: !1,
+           access: {
+             has: bb => "name" in bb,
+             get: bb => bb.name,
+             set: (bb, Lb) => {
+ ... (1 more added lines; see GitHub link above)
```

#### 89. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L9689-L9706` → after: `L818-L828`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R818) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L818-L828)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/327.js#L818-L828) · [Before (L9689-L9706)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/327.js#L9689-L9706)

```diff
-           paused: {
-             on: {
-               PLAY: {
-                 target: "playing",
-                 actions: ["recordTimeOffset", "play"]
-               },
-               CAST_EVENT: {
-                 target: "paused",
-                 actions: "castEvent"
-               },
-               TO_LIVE: {
-                 target: "live",
-                 actions: ["startLive"]
-               },
-               ADD_EVENT: {
-                 target: "paused",
- ... (2 more removed lines; see GitHub link above)
+           metadata: Vb
+         }, Gb, Tb), (0, Yb.i)(null, null, Qb, {
+           kind: "field",
+           name: "id",
+           static: !1,
+           private: !1,
+           access: {
+             has: bb => "id" in bb,
+             get: bb => bb.id,
+             set: (bb, Lb) => {
+               bb.id = Lb
```

#### 90. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L9709-L9732` → after: `L831-L841`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R831) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L831-L841)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/327.js#L831-L841) · [Before (L9709-L9732)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/327.js#L9709-L9732)

```diff
-           live: {
-             on: {
-               ADD_EVENT: {
-                 target: "live",
-                 actions: ["addEvent"]
-               },
-               CAST_EVENT: {
-                 target: "live",
-                 actions: ["castEvent"]
-               }
-             }
-           }
-         }
-       }, {
-         actions: {
-           castEvent: ZO({
- ... (8 more removed lines; see GitHub link above)
+           metadata: Vb
+         }, kb, ib), (0, Yb.i)(null, null, Fb, {
+           kind: "field",
+           name: "uniqueId",
+           static: !1,
+           private: !1,
+           access: {
+             has: bb => "uniqueId" in bb,
+             get: bb => bb.uniqueId,
+             set: (bb, Lb) => {
+               bb.uniqueId = Lb
```

#### 91. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L9768-L9952` → after: `L844-L854`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R844) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L844-L854)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/327.js#L844-L854) · [Before (L9768-L9952)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/327.js#L9768-L9952)

```diff
-           pause(ss) {
-             ss.timer.clear()
-           },
-           resetLastPlayedEvent: ZO((ss => ({
-             ...ss,
-             lastPlayedEvent: null
-           }))),
-           startLive: ZO({
-             baselineTime: (ss, Cs) => (ss.timer.start(), "TO_LIVE" === Cs.type && Cs.payload.baselineTime ? Cs.payload.baselineTime : Date.now())
-           }),
-           addEvent: ZO(((ss, Cs) => {
-             const {
-               baselineTime: ks,
-               timer: os,
-               events: Es
-             } = ss;
- ... (169 more removed lines; see GitHub link above)
+           metadata: Vb
+         }, ab, lb), (0, Yb.i)(null, null, wb, {
+           kind: "field",
+           name: "state",
+           static: !1,
+           private: !1,
+           access: {
+             has: bb => "state" in bb,
+             get: bb => bb.state,
+             set: (bb, Lb) => {
+               bb.state = Lb
```

#### 92. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L10137-L10221` → after: `L857-L867`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R857) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L857-L867)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/327.js#L857-L867) · [Before (L10137-L10221)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/327.js#L10137-L10221)

```diff
-           emit: function(Cs, ts) {
-             var ks = ss.get(Cs);
-             ks && ks.slice().map((function(ss) {
-               ss(ts)
-             })), (ks = ss.get("*")) && ks.slice().map((function(ss) {
-               ss(Cs, ts)
-             }))
-           }
-         }
-       },
-       pz = "[replayer]",
-       xz = {
-         duration: 500,
-         lineCap: "round",
-         lineWidth: 3,
-         strokeStyle: "red"
- ... (69 more removed lines; see GitHub link above)
+           metadata: Vb
+         }, Nb, sb), (0, Yb.i)(null, null, Xb, {
+           kind: "field",
+           name: "metadata",
+           static: !1,
+           private: !1,
+           access: {
+             has: bb => "metadata" in bb,
+             get: bb => bb.metadata,
+             set: (bb, Lb) => {
+               bb.metadata = Lb
```

#### 93. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L10344-L10486` → after: `L870-L875`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R870) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L870-L875)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/327.js#L870-L875) · [Before (L10344-L10486)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/327.js#L10344-L10486)

```diff
-           initial: "normal",
-           states: {
-             normal: {
-               on: {
-                 FAST_FORWARD: {
-                   target: "skipping",
-                   actions: ["recordSpeed", "setSpeed"]
-                 },
-                 SET_SPEED: {
-                   target: "normal",
-                   actions: ["setSpeed"]
-                 }
-               }
-             },
-             skipping: {
-               on: {
- ... (127 more removed lines; see GitHub link above)
+           metadata: Vb
+         }, xb, zb), Vb && Object.defineProperty(bb, Symbol.metadata, {
+           enumerable: !0,
+           configurable: !0,
+           writable: !0,
+           value: Vb
```

#### 94. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L10488-L11249` → after: `L877-L880`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R877) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L877-L880)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/327.js#L877-L880) · [Before (L10488-L11249)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/327.js#L10488-L11249)

```diff
-       }
-       addEvent(ss) {
-         const Cs = this.config.unpackFn ? this.config.unpackFn(ss) : ss;
-         Dz(Cs) && this.mouse.classList.add("touch-device"), Promise.resolve().then((() => this.service.send({
-           type: "ADD_EVENT",
-           payload: {
-             event: Cs
-           }
-         })))
-       }
-       enableInteract() {
-         this.iframe.setAttribute("scrolling", "auto"), this.iframe.style.pointerEvents = "auto"
-       }
-       disableInteract() {
-         this.iframe.setAttribute("scrolling", "no"), this.iframe.style.pointerEvents = "none"
-       }
- ... (746 more removed lines; see GitHub link above)
+       })(), bb._AnimationRangeFactory = (bb, Lb, Qb) => {
+         throw (0, fb.h)("AnimationRange")
+       }, bb._NodeConstructors = {}, bb
+     })()
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/328.js` (g2svyd.62c6887b → c6caxy.bad429cd)

- **File**: `bundles/bloxd.io/chunks/js/328.js` (4 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-c86b71f4680b934fc9f1c986e9bea6377db94d5166c32d6e6df8f5e29184fe81)

#### 1. `bundles/bloxd.io/chunks/js/328.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-c86b71f4680b934fc9f1c986e9bea6377db94d5166c32d6e6df8f5e29184fe81R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-c86b71f4680b934fc9f1c986e9bea6377db94d5166c32d6e6df8f5e29184fe81) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/328.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/328.js#L4)

```diff
-   44060: (ss, Cs, ts) => {
+   45190: (bb, Lb, Qb) => {
```

#### 2. `bundles/bloxd.io/chunks/js/328.js` (Changed code · before: `L6-L7` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-c86b71f4680b934fc9f1c986e9bea6377db94d5166c32d6e6df8f5e29184fe81R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-c86b71f4680b934fc9f1c986e9bea6377db94d5166c32d6e6df8f5e29184fe81) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/328.js#L6) · [Before (L6-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/328.js#L6-L7)

```diff
-       c: () => Ds,
-       installListedShaderPack: () => xs
+       b: () => Cb
```

#### 3. `bundles/bloxd.io/chunks/js/328.js` (Changed code · before: `L9-L26` → after: `L8-L343`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-c86b71f4680b934fc9f1c986e9bea6377db94d5166c32d6e6df8f5e29184fe81R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-c86b71f4680b934fc9f1c986e9bea6377db94d5166c32d6e6df8f5e29184fe81) · [After (L8-L343)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/328.js#L8-L343) · [Before (L9-L26)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/328.js#L9-L26)

```diff
-     var ks = ts(8486),
-       os = ts(4560),
-       Es = ts(1438),
-       Ps = ts(8550),
-       Os = ts(4557),
-       zs = ts(4548),
-       hs = ts(8592),
-       ps = ts(8579);
-     async function xs(ss) {
-       const Cs = await (0, Ps.loadPageShaderPackCompiler)();
-       if (null === Cs) return {
-         kind: "failed",
-         reason: "compiler"
-       };
-       const ts = await Ds(ss, Cs);
-       return "failed" === ts.kind ? ts : await (0, hs.saveShaderPack)(ts.stored, Cs) ? ((0, zs.h)(), ts) : {
- ... (2 more removed lines; see GitHub link above)
+     var Yb = Qb(44185),
+       Vb = Qb(44189),
+       Hb = Qb(40655),
+       Sb = Qb(40628),
+       rb = Qb(40659),
+       fb = Qb(44415),
+       mb = Qb(44600),
+       Ab = Qb(44382),
+       Fb = Qb(44091),
+       wb = Qb(40630);
+     class Xb {
+       constructor() {
+         this._zoomStopsAnimation = !1, this._idleRotationSpeed = .05, this._idleRotationWaitTime = 2e3, this._idleRotationSpinupTime = 2e3, this.targetAlpha = null, this._attachedCamera = null, this._isPointerDown = !1, this._lastFrameTime = null, this._lastInteractionTime = -1 / … [truncated]
+       }
+       get name() {
+         return "AutoRotation"
+ ... (320 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/328.js` (Changed code · before: `L29-L81` → after: `L346-L1002`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-c86b71f4680b934fc9f1c986e9bea6377db94d5166c32d6e6df8f5e29184fe81R346) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-c86b71f4680b934fc9f1c986e9bea6377db94d5166c32d6e6df8f5e29184fe81) · [After (L346-L1002)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/328.js#L346-L1002) · [Before (L29-L81)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/328.js#L29-L81)

```diff
-     async function Ds(ss, Cs) {
-       const ts = await async function(ss) {
-         let {
-           packId: Cs,
-           sourceHash: ts
-         } = ss;
-         try {
-           const ss = await fetch(`${Es.clientSideServerUrls.s3Url}/${(0,ks.O)(Cs,ts)}`, {
-             headers: {
-               Accept: "application/json"
-             }
-           });
-           if (!ss.ok) return console.error(`Failed to download shader pack ${Cs} (${ss.status})`), null;
-           const os = await ss.json();
-           return "object" !== typeof os || null === os ? (console.error(`Shader pack ${Cs}'s source isn't an object`), null) : os
-         } catch (os) {
- ... (37 more removed lines; see GitHub link above)
+     ib.EasingFunction = new class extends Gb {
+       constructor() {
+         let bb = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 2;
+         super(), this.exponent = bb
+       }
+       easeInCore(bb) {
+         return this.exponent <= 0 ? bb : (Math.exp(this.exponent * bb) - 1) / (Math.exp(this.exponent) - 1)
+       }
+     }, ib.EasingMode = Gb.EASINGMODE_EASEINOUT, ib.IgnoreBoundsSizeMode = 0, ib.FitFrustumSidesMode = 1;
+     var ab = Qb(44413),
+       lb = Qb(44404),
+       Nb = Qb(44437),
+       sb = Qb(44290);
+     let xb = (() => {
+         var bb;
+         let Lb, Qb = [],
+ ... (641 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/329.js` (g2svyd.62c6887b → c6caxy.bad429cd)

- **File**: `bundles/bloxd.io/chunks/js/329.js` (1 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d6edeacb7e6ab4aa27b279913602c4d078507bbd3f7d578f5144ffa164b452ab)

#### 1. `bundles/bloxd.io/chunks/js/329.js` (Changed code · before: `L5-L27` → after: `L4-L2730`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d6edeacb7e6ab4aa27b279913602c4d078507bbd3f7d578f5144ffa164b452abR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d6edeacb7e6ab4aa27b279913602c4d078507bbd3f7d578f5144ffa164b452ab) · [After (L4-L2730)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/329.js#L4-L2730) · [Before (L5-L27)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/329.js#L5-L27)

```diff
-   44065: (ss, Cs, ts) => {
-     ts.r(Cs), ts.d(Cs, {
-       FirebaseError: () => ks.e,
-       SDK_VERSION: () => ks.h,
-       _DEFAULT_ENTRY_NAME: () => ks.i,
-       WPs: () => ks.j,
-       _addOrOverwriteComponent: () => ks.l,
-       _apps: () => ks.n,
-       _clearComponents: () => ks.q,
-       _components: () => ks.s,
-       _getProvider: () => ks.w,
-       _registerComponent: () => ks.A,
-       _removeServiceInstance: () => ks.B,
-       deleteApp: () => ks.C,
-       getApp: () => ks.F,
-       getApps: () => ks.E,
- ... (7 more removed lines; see GitHub link above)
+   44592: (bb, Lb, Qb) => {
+     Qb.d(Lb, {
+       c: () => Vb
+     });
+     var Yb = Qb(44191);
+ 
+     function Vb(bb) {
+       return class extends bb {
+         constructor() {
+           super(...arguments);
+           const bb = new.target;
+           if (!bb[Symbol.metadata]) {
+             const Lb = Object.getPrototypeOf(bb)?.[Symbol.metadata];
+             bb[Symbol.metadata] = Lb ? Object.create(Lb) : {}
+           }
+           const Lb = (0, Yb.e)(bb[Symbol.metadata]);
+ ... (2711 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/330.js` (g2svyd.62c6887b → c6caxy.bad429cd)

- **File**: `bundles/bloxd.io/chunks/js/330.js` (86 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-264c044cdbb36fbe4b454ffbce72e05a4f267ce6cee6d89177cdfe10598ed0e2)

#### 1. `bundles/bloxd.io/chunks/js/330.js` (Changed code · before: `L5` → after: `L4-L296`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-264c044cdbb36fbe4b454ffbce72e05a4f267ce6cee6d89177cdfe10598ed0e2R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-264c044cdbb36fbe4b454ffbce72e05a4f267ce6cee6d89177cdfe10598ed0e2) · [After (L4-L296)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/330.js#L4-L296) · [Before (L5)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/330.js#L5)

```diff
-   44082: (ss, Cs, ts) => {
+   44487: (bb, Lb, Qb) => {
+     Qb.d(Lb, {
+       b: () => Yb
+     });
+     class Yb {
+       constructor(bb, Lb, Qb) {
+         this.bu = bb, this.bv = Lb, this.distance = Qb, this.faceId = 0, this.subMeshId = 0, this._internalSubMeshId = 0
+       }
+     }
+   },
+   44500: (bb, Lb, Qb) => {
+     Qb.d(Lb, {
+       e: () => Sb
+     });
+     var Yb = Qb(40638),
+       Vb = Qb(40628),
+ ... (277 more added lines; see GitHub link above)
```

#### 2. `bundles/bloxd.io/chunks/js/330.js` (Changed code · before: `L22-L30` → after: `L301`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-264c044cdbb36fbe4b454ffbce72e05a4f267ce6cee6d89177cdfe10598ed0e2R301) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-264c044cdbb36fbe4b454ffbce72e05a4f267ce6cee6d89177cdfe10598ed0e2) · [After (L301)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/330.js#L301) · [Before (L22-L30)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/330.js#L22-L30)

```diff
-       g: () => Os,
-       i: () => Ps,
-       k: () => ys,
-       n: () => bs,
-       p: () => Vs,
-       s: () => Bs,
-       v: () => xs,
-       w: () => ps,
-       y: () => Ds
+       h: () => Sb
```

#### 3. `bundles/bloxd.io/chunks/js/330.js` (Changed code · before: `L32-L37` → after: `L303-L385`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-264c044cdbb36fbe4b454ffbce72e05a4f267ce6cee6d89177cdfe10598ed0e2R303) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-264c044cdbb36fbe4b454ffbce72e05a4f267ce6cee6d89177cdfe10598ed0e2) · [After (L303-L385)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/330.js#L303-L385) · [Before (L32-L37)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/330.js#L32-L37)

```diff
-     const ks = function(ss) {
-         const Cs = [];
-         let ts = 0;
-         for (let ks = 0; ks < ss.length; ks++) {
-           let os = ss.charCodeAt(ks);
-           os < 128 ? Cs[ts++] = os : os < 2048 ? (Cs[ts++] = os >> 6 | 192, Cs[ts++] = 63 & os | 128) : 55296 === (64512 & os) && ks + 1 < ss.length && 56320 === (64512 & ss.charCodeAt(ks + 1)) ? (os = 65536 + ((1023 & os) << 10) + (1023 & ss.charCodeAt(++ks)), Cs[ts++] = os >> 1 … [truncated]
+     var Yb = Qb(44354),
+       Vb = Qb(40628);
+ 
+     function Hb(bb) {
+       -1 === bb.indexOf("vClipPlane") && bb.push("vClipPlane"), -1 === bb.indexOf("vClipPlane2") && bb.push("vClipPlane2"), -1 === bb.indexOf("vClipPlane3") && bb.push("vClipPlane3"), -1 === bb.indexOf("vClipPlane4") && bb.push("vClipPlane4"), -1 === bb.indexOf("vClipPlane5") &&  … [truncated]
+     }
+ 
+     function Sb(bb, Lb, Qb) {
+       const Yb = !!(bb.clipPlane ?? Lb.clipPlane),
+         Vb = !!(bb.clipPlane2 ?? Lb.clipPlane2),
+         Hb = !!(bb.clipPlane3 ?? Lb.clipPlane3),
+         Sb = !!(bb.clipPlane4 ?? Lb.clipPlane4),
+         rb = !!(bb.clipPlane5 ?? Lb.clipPlane5),
+         fb = !!(bb.clipPlane6 ?? Lb.clipPlane6);
+       Yb && Qb.push("#define CLIPPLANE"), Vb && Qb.push("#define CLIPPLANE2"), Hb && Qb.push("#define CLIPPLANE3"), Sb && Qb.push("#define CLIPPLANE4"), rb && Qb.push("#define CLIPPLANE5"), fb && Qb.push("#define CLIPPLANE6")
+     }
+ ... (67 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/330.js` (Changed code · before: `L40-L69` → after: `L388-L972`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-264c044cdbb36fbe4b454ffbce72e05a4f267ce6cee6d89177cdfe10598ed0e2R388) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-264c044cdbb36fbe4b454ffbce72e05a4f267ce6cee6d89177cdfe10598ed0e2) · [After (L388-L972)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/330.js#L388-L972) · [Before (L40-L69)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/330.js#L40-L69)

```diff
-       },
-       os = {
-         byteToCharMap_: null,
-         charToByteMap_: null,
-         byteToCharMapWebSafe_: null,
-         charToByteMapWebSafe_: null,
-         ENCODED_VALS_BASE: "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789",
-         get ENCODED_VALS() {
-           return this.ENCODED_VALS_BASE + "+/="
-         },
-         get ENCODED_VALS_WEBSAFE() {
-           return this.ENCODED_VALS_BASE + "-_."
-         },
-         HAS_NATIVE_SUPPORT: "function" === typeof atob,
-         encodeByteArray(ss, Cs) {
-           if (!Array.isArray(ss)) throw Error("encodeByteArray takes an array as a parameter");
- ... (14 more removed lines; see GitHub link above)
+       }
+     }
+   },
+   44475: (bb, Lb, Qb) => {
+     Qb.d(Lb, {
+       c: () => ab
+     });
+     var Yb = Qb(44185),
+       Vb = Qb(44189),
+       Hb = Qb(44290),
+       Sb = Qb(40655),
+       rb = Qb(40647),
+       fb = Qb(44484),
+       mb = Qb(44326),
+       Ab = Qb(42366),
+       Fb = Qb(41349),
+ ... (569 more added lines; see GitHub link above)
```

#### 5. `bundles/bloxd.io/chunks/js/330.js` (Changed code · before: `L71-L77` → after: `L974-L999`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-264c044cdbb36fbe4b454ffbce72e05a4f267ce6cee6d89177cdfe10598ed0e2R974) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-264c044cdbb36fbe4b454ffbce72e05a4f267ce6cee6d89177cdfe10598ed0e2) · [After (L974-L999)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/330.js#L974-L999) · [Before (L71-L77)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/330.js#L71-L77)

```diff
-           return ks.join("")
-         },
-         encodeString(ss, Cs) {
-           return this.HAS_NATIVE_SUPPORT && !Cs ? btoa(ss) : this.encodeByteArray(ks(ss), Cs)
-         },
-         decodeString(ss, Cs) {
-           return this.HAS_NATIVE_SUPPORT && !Cs ? atob(ss) : function(ss) {
+           if (this.disableColorWrite) {
+             this._scene.MG().setColorWrite(this._cachedColorWriteState)
+           }
+         }
+         getAnimatables() {
+           return this._eventInfo.animatables = [], this._callbackPluginEventGeneric(256, this._eventInfo), this._eventInfo.animatables
+         }
+         getActiveTextures() {
+           return this._eventInfo.activeTextures = [], this._callbackPluginEventGeneric(512, this._eventInfo), this._eventInfo.activeTextures
+         }
+         hasTexture(bb) {
+           return this._eventInfo.hasTexture = !1, this._eventInfo.texture = bb, this._callbackPluginEventGeneric(1024, this._eventInfo), this._eventInfo.hasTexture
+         }
+         clone(bb) {
+           return null
+         }
+ ... (10 more added lines; see GitHub link above)
```

#### 6. `bundles/bloxd.io/chunks/js/330.js` (Changed code · before: `L79-L94` → after: `L1001-L1003`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-264c044cdbb36fbe4b454ffbce72e05a4f267ce6cee6d89177cdfe10598ed0e2R1001) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-264c044cdbb36fbe4b454ffbce72e05a4f267ce6cee6d89177cdfe10598ed0e2) · [After (L1001-L1003)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/330.js#L1001-L1003) · [Before (L79-L94)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/330.js#L79-L94)

```diff
-             let ts = 0,
-               ks = 0;
-             for (; ts < ss.length;) {
-               const os = ss[ts++];
-               if (os < 128) Cs[ks++] = String.fromCharCode(os);
-               else if (os > 191 && os < 224) {
-                 const Es = ss[ts++];
-                 Cs[ks++] = String.fromCharCode((31 & os) << 6 | 63 & Es)
-               } else if (os > 239 && os < 365) {
-                 const Es = ((7 & os) << 18 | (63 & ss[ts++]) << 12 | (63 & ss[ts++]) << 6 | 63 & ss[ts++]) - 65536;
-                 Cs[ks++] = String.fromCharCode(55296 + (Es >> 10)), Cs[ks++] = String.fromCharCode(56320 + (1023 & Es))
-               } else {
-                 const Es = ss[ts++],
-                   Ps = ss[ts++];
-                 Cs[ks++] = String.fromCharCode((15 & os) << 12 | (63 & Es) << 6 | 63 & Ps)
-               }
+             for (const Lb in this.meshMap) {
+               const Qb = this.meshMap[Lb];
+               Qb && bb.push(Qb)
```

#### 7. `bundles/bloxd.io/chunks/js/330.js` (Changed code · before: `L96-L116` → after: `L1005-L1026`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-264c044cdbb36fbe4b454ffbce72e05a4f267ce6cee6d89177cdfe10598ed0e2R1005) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-264c044cdbb36fbe4b454ffbce72e05a4f267ce6cee6d89177cdfe10598ed0e2) · [After (L1005-L1026)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/330.js#L1005-L1026) · [Before (L96-L116)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/330.js#L96-L116)

```diff
-             return Cs.join("")
-           }(this.decodeStringToByteArray(ss, Cs))
-         },
-         decodeStringToByteArray(ss, Cs) {
-           this.init_();
-           const ts = Cs ? this.charToByteMapWebSafe_ : this.charToByteMap_,
-             ks = [];
-           for (let os = 0; os < ss.length;) {
-             const Cs = ts[ss.charAt(os++)],
-               Ps = os < ss.length ? ts[ss.charAt(os)] : 0;
-             ++os;
-             const Os = os < ss.length ? ts[ss.charAt(os)] : 64;
-             ++os;
-             const zs = os < ss.length ? ts[ss.charAt(os)] : 64;
-             if (++os, null == Cs || null == Ps || null == Os || null == zs) throw new Es;
-             const hs = Cs << 2 | Ps >> 4;
- ... (5 more removed lines; see GitHub link above)
+             return bb
+           }
+           return this._scene.meshes.filter((bb => bb.material === this))
+         }
+         forceCompilation(bb, Lb, Qb, Yb) {
+           const Vb = {
+               clipPlane: !1,
+               useInstances: !1,
+               ...Qb
+             },
+             Hb = this.N_(),
+             Sb = this.allowShaderHotSwapping;
+           this.allowShaderHotSwapping = !1;
+           const rb = () => {
+             if (!this._scene || !this._scene.MG()) return;
+             const Qb = Hb.clipPlane;
+ ... (6 more added lines; see GitHub link above)
```

#### 8. `bundles/bloxd.io/chunks/js/330.js` (Changed code · before: `L118` → after: `L1028-L1106`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-264c044cdbb36fbe4b454ffbce72e05a4f267ce6cee6d89177cdfe10598ed0e2R1028) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-264c044cdbb36fbe4b454ffbce72e05a4f267ce6cee6d89177cdfe10598ed0e2) · [After (L1028-L1106)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/330.js#L1028-L1106) · [Before (L118)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/330.js#L118)

```diff
-             }
+               Qb && (this.allowShaderHotSwapping = Sb, Hb && Yb && Yb(Hb), Lb && Lb(this))
+             } else this.isReady() ? (this.allowShaderHotSwapping = Sb, Lb && Lb(this)) : setTimeout(rb, 16);
+             Vb.clipPlane && (Hb.clipPlane = Qb)
+           };
+           rb()
+         }
+         async forceCompilationAsync(bb, Lb) {
+           return await new Promise(((Qb, Yb) => {
+             this.forceCompilation(bb, (() => {
+               Qb()
+             }), Lb, (bb => {
+               Yb(bb)
+             }))
+           }))
+         }
+         qHb(Lb) {
+ ... (63 more added lines; see GitHub link above)
```

#### 9. `bundles/bloxd.io/chunks/js/330.js` (Changed code · before: `L120-L125` → after: `L1108-L1116`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-264c044cdbb36fbe4b454ffbce72e05a4f267ce6cee6d89177cdfe10598ed0e2R1108) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-264c044cdbb36fbe4b454ffbce72e05a4f267ce6cee6d89177cdfe10598ed0e2) · [After (L1108-L1116)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/330.js#L1108-L1116) · [Before (L120-L125)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/330.js#L120-L125)

```diff
-           return ks
-         },
-         init_() {
-           if (!this.byteToCharMap_) {
-             this.byteToCharMap_ = {}, this.charToByteMap_ = {}, this.byteToCharMapWebSafe_ = {}, this.charToByteMapWebSafe_ = {};
-             for (let ss = 0; ss < this.ENCODED_VALS.length; ss++) this.byteToCharMap_[ss] = this.ENCODED_VALS.charAt(ss), this.charToByteMap_[this.byteToCharMap_[ss]] = ss, this.byteToCharMapWebSafe_[ss] = this.ENCODED_VALS_WEBSAFE.charAt(ss), this.charToByteMapWebSafe_[this.byte … [truncated]
+         }
+         setPrePassRenderer(bb) {
+           return !1
+         }
+         dispose(bb, Lb, Qb) {
+           const Yb = this.N_();
+           if (Yb.stopAnimation(this), Yb.freeProcessedMaterials(), Yb.removeMaterial(this), this._eventInfo.forceDisposeTextures = Lb, this._callbackPluginEventGeneric(2, this._eventInfo), this._parentContainer) {
+             const bb = this._parentContainer.materials.indexOf(this);
+             bb > -1 && this._parentContainer.materials.splice(bb, 1), this._parentContainer = null
```

#### 10. `bundles/bloxd.io/chunks/js/330.js` (Changed code · before: `L128-L144` → after: `L1129-L1144`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-264c044cdbb36fbe4b454ffbce72e05a4f267ce6cee6d89177cdfe10598ed0e2R1129) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-264c044cdbb36fbe4b454ffbce72e05a4f267ce6cee6d89177cdfe10598ed0e2) · [After (L1129-L1144)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/330.js#L1129-L1144) · [Before (L128-L144)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/330.js#L128-L144)

```diff
-       };
-     class Es extends Error {
-       constructor() {
-         super(...arguments), this.name = "DecodeBase64StringError"
-       }
-     }
-     const Ps = function(ss) {
-         return function(ss) {
-           const Cs = ks(ss);
-           return os.encodeByteArray(Cs, !0)
-         }(ss).replace(/\./g, "")
-       },
-       Os = function(ss) {
-         try {
-           return os.decodeString(ss, !0)
-         } catch (Cs) {
- ... (1 more removed lines; see GitHub link above)
+         _disposeMeshResources(bb) {
+           if (!bb) return;
+           const Lb = bb.geometry,
+             Qb = bb._internalAbstractMeshDataInfo._materialForRenderPass;
+           if (this._storeEffectOnSubMeshes) {
+             if (bb.bC && Qb)
+               for (const Yb of bb.bC) {
+                 const bb = Yb._drawWrappers;
+                 for (let Vb = 0; Vb < bb.length; Vb++) {
+                   const Hb = bb[Vb]?.effect;
+                   if (!Hb) continue;
+                   Qb[Vb] === this && (Lb?._releaseVertexArrayObject(Hb), Yb._removeDrawWrapper(Vb, !0, !0))
+                 }
+               }
+           } else Lb?._releaseVertexArrayObject(this._drawWrapper.effect);
+           bb.material !== this || bb.rFb || (bb.material = null)
```

#### 11. `bundles/bloxd.io/chunks/js/330.js` (Changed code · before: `L146-L164` → after: `L1146-L1173`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-264c044cdbb36fbe4b454ffbce72e05a4f267ce6cee6d89177cdfe10598ed0e2R1146) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-264c044cdbb36fbe4b454ffbce72e05a4f267ce6cee6d89177cdfe10598ed0e2) · [After (L1146-L1173)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/330.js#L1146-L1173) · [Before (L146-L164)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/330.js#L146-L164)

```diff
-         return null
-       };
-     const zs = () => function() {
-         if ("undefined" !== typeof self) return self;
-         if ("undefined" !== typeof window) return window;
-         if ("undefined" !== typeof ts.g) return ts.g;
-         throw new Error("Unable to locate global object.")
-       }().__FIREBASE_DEFAULTS__,
-       hs = () => {
-         try {
-           return zs() || (() => {
-             if ("undefined" === typeof process) return
-           })() || (() => {
-             if ("undefined" === typeof document) return;
-             let ss;
-             try {
- ... (3 more removed lines; see GitHub link above)
+         serialize() {
+           const bb = Xb.b.Serialize(this);
+           return bb.stencil = this.stencil.serialize(), bb.uniqueId = this.uniqueId, this._serializePlugins(bb), bb
+         }
+         _serializePlugins(bb) {
+           if (bb.plugins = {}, this.pluginManager)
+             for (const Lb of this.pluginManager._plugins) Lb.doNotSerialize || (bb.plugins[Lb.getClassName()] = Lb.serialize())
+         }
+         static ParseAlphaMode(bb, Lb) {
+           void 0 !== bb._alphaMode ? Lb._alphaMode = Array.isArray(bb._alphaMode) ? [...bb._alphaMode] : [bb._alphaMode] : void 0 !== bb.alphaMode ? Lb._alphaMode = Array.isArray(bb.alphaMode) ? [...bb.alphaMode] : [bb.alphaMode] : Lb._alphaMode = [2]
+         }
+         static Parse(Lb, Qb, Yb) {
+           if (Lb.customType) {
+             if ("BABYLON.PBRMaterial" === Lb.customType && Lb.overloadedAlbedo && (Lb.customType = "BABYLON.LegacyPBRMaterial", !BABYLON.LegacyPBRMaterial)) return Ab.d.Error("Your scene is trying to load a legacy version of the PBRMaterial, please, include it from the materials  … [truncated]
+           } else Lb.customType = "BABYLON.StandardMaterial";
+           const Vb = Hb.g.Instantiate(Lb.customType).Parse(Lb, Qb, Yb);
+ ... (12 more added lines; see GitHub link above)
```

#### 12. `bundles/bloxd.io/chunks/js/330.js` (Changed code · before: `L172-L184` → after: `L1176-L1563`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-264c044cdbb36fbe4b454ffbce72e05a4f267ce6cee6d89177cdfe10598ed0e2R1176) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-264c044cdbb36fbe4b454ffbce72e05a4f267ce6cee6d89177cdfe10598ed0e2) · [After (L1176-L1563)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/330.js#L1176-L1563) · [Before (L172-L184)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/330.js#L172-L184)

```diff
-       },
-       ps = ss => {
-         var Cs, ts;
-         return null === (ts = null === (Cs = hs()) || void 0 === Cs ? void 0 : Cs.emulatorHosts) || void 0 === ts ? void 0 : ts[ss]
-       },
-       xs = () => {
-         var ss;
-         return null === (ss = hs()) || void 0 === ss ? void 0 : ss.config
-       },
-       Ds = ss => {
-         var Cs;
-         return null === (Cs = hs()) || void 0 === Cs ? void 0 : Cs[`_${ss}`]
-       };
+       }, (() => {
+         const Hb = "function" === typeof Symbol && Symbol.metadata ? Object.create(null) : void 0;
+         Lb = [(0, Vb.E)()], Qb = [(0, Vb.E)()], ib = [(0, Vb.E)()], ab = [(0, Vb.E)()], lb = [(0, Vb.E)()], Nb = [(0, Vb.E)()], sb = [(0, Vb.E)()], xb = [(0, Vb.E)("alpha")], zb = [(0, Vb.E)("backFaceCulling")], Pb = [(0, Vb.E)("textureRepetitionMode")], gb = [(0, Vb.E)("textureR … [truncated]
+           kind: "getter",
+           name: "pointsCloud",
+           static: !1,
+           private: !1,
+           access: {
+             has: bb => "pointsCloud" in bb,
+             get: bb => bb.pointsCloud
+           },
+           metadata: Hb
+         }, null, Wb), (0, Yb.i)(bb, null, qb, {
+           kind: "getter",
+           name: "fillMode",
+           static: !1,
+ ... (372 more added lines; see GitHub link above)
```

#### 13. `bundles/bloxd.io/chunks/js/330.js` (Changed code · before: `L186-L189` → after: `L1565-L1566`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-264c044cdbb36fbe4b454ffbce72e05a4f267ce6cee6d89177cdfe10598ed0e2R1565) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-264c044cdbb36fbe4b454ffbce72e05a4f267ce6cee6d89177cdfe10598ed0e2) · [After (L1565-L1566)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/330.js#L1565-L1566) · [Before (L186-L189)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/330.js#L186-L189)

```diff
-       constructor() {
-         this.reject = () => {}, this.resolve = () => {}, this.promise = new Promise(((ss, Cs) => {
-           this.resolve = ss, this.reject = Cs
-         }))
+       static get DiffuseTextureEnabled() {
+         return this._DiffuseTextureEnabled
```

#### 14. `bundles/bloxd.io/chunks/js/330.js` (Changed code · before: `L191-L194` → after: `L1568-L1713`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-264c044cdbb36fbe4b454ffbce72e05a4f267ce6cee6d89177cdfe10598ed0e2R1568) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-264c044cdbb36fbe4b454ffbce72e05a4f267ce6cee6d89177cdfe10598ed0e2) · [After (L1568-L1713)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/330.js#L1568-L1713) · [Before (L191-L194)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/330.js#L191-L194)

```diff
-       wrapCallback(ss) {
-         return (Cs, ts) => {
-           Cs ? this.reject(Cs) : this.resolve(ts), "function" === typeof ss && (this.promise.catch((() => {})), 1 === ss.length ? ss(Cs) : ss(Cs, ts))
-         }
+       static set DiffuseTextureEnabled(bb) {
+         this._DiffuseTextureEnabled !== bb && (this._DiffuseTextureEnabled = bb, Yb.e.MarkAllMaterialsAsDirty(1))
+       }
+       static get BaseWeightTextureEnabled() {
+         return this._BaseWeightTextureEnabled
+       }
+       static set BaseWeightTextureEnabled(bb) {
+         this._BaseWeightTextureEnabled !== bb && (this._BaseWeightTextureEnabled = bb, Yb.e.MarkAllMaterialsAsDirty(1))
+       }
+       static get BaseDiffuseRoughnessTextureEnabled() {
+         return this._BaseDiffuseRoughnessTextureEnabled
+       }
+       static set BaseDiffuseRoughnessTextureEnabled(bb) {
+         this._BaseDiffuseRoughnessTextureEnabled !== bb && (this._BaseDiffuseRoughnessTextureEnabled = bb, Yb.e.MarkAllMaterialsAsDirty(1))
+       }
+       static get DetailTextureEnabled() {
+ ... (130 more added lines; see GitHub link above)
```

#### 15. `bundles/bloxd.io/chunks/js/330.js` (Changed code · before: `L198-L199` → after: `L1776-L1778`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-264c044cdbb36fbe4b454ffbce72e05a4f267ce6cee6d89177cdfe10598ed0e2R1776) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-264c044cdbb36fbe4b454ffbce72e05a4f267ce6cee6d89177cdfe10598ed0e2) · [After (L1776-L1778)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/330.js#L1776-L1778) · [Before (L198-L199)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/330.js#L198-L199)

```diff
-     function fs() {
-       return "undefined" !== typeof navigator && "string" === typeof navigator.userAgent ? navigator.userAgent : ""
+     function Fb(bb, Lb, Qb) {
+       let Yb = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
+       Qb && bb.fogEnabled && (!Lb || Lb.applyFog) && 0 !== bb.fogMode && (Qb.setFloat4("vFogInfos", bb.fogMode, bb.fogStart, bb.fogEnd, bb.fogDensity), Yb ? (bb.fogColor.toLinearSpaceToRef(mb, bb.MG().useExactSrgbConversions), Qb.setColor3("vFogColor", mb)) : Qb.setColor3("vFogCo … [truncated]
```

#### 16. `bundles/bloxd.io/chunks/js/330.js` (Changed code · before: `L202-L203` → after: `L1781-L1783`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-264c044cdbb36fbe4b454ffbce72e05a4f267ce6cee6d89177cdfe10598ed0e2R1781) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-264c044cdbb36fbe4b454ffbce72e05a4f267ce6cee6d89177cdfe10598ed0e2) · [After (L1781-L1783)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/330.js#L1781-L1783) · [Before (L202-L203)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/330.js#L202-L203)

```diff
-     function Hs() {
-       return "undefined" !== typeof window && !!(window.cordova || window.phonegap || window.PhoneGap) && /ios|iphone|ipod|ipad|android|blackberry|iemobile/i.test(fs())
+     function wb(bb, Lb, Qb, Yb, Vb, Hb, Sb, rb, fb, mb) {
+       const Fb = bb.numMaxInfluencers || bb.numInfluencers;
+       return Fb <= 0 ? 0 : (Lb.push("#define MORPHTARGETS"), bb.hasPositions && Lb.push("#define MORPHTARGETTEXTURE_HASPOSITIONS"), bb.hasNormals && Lb.push("#define MORPHTARGETTEXTURE_HASNORMALS"), bb.hasTangents && Lb.push("#define MORPHTARGETTEXTURE_HASTANGENTS"), bb.hasUVs && … [truncated]
```

#### 17. `bundles/bloxd.io/chunks/js/330.js` (Changed code · before: `L206-L208` → after: `L1786-L1800`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-264c044cdbb36fbe4b454ffbce72e05a4f267ce6cee6d89177cdfe10598ed0e2R1786) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-264c044cdbb36fbe4b454ffbce72e05a4f267ce6cee6d89177cdfe10598ed0e2) · [After (L1786-L1800)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/330.js#L1786-L1800) · [Before (L206-L208)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/330.js#L206-L208)

```diff
-     function Ts() {
-       const ss = "object" === typeof chrome ? chrome.runtime : "object" === typeof browser ? browser.runtime : void 0;
-       return "object" === typeof ss && void 0 !== ss.id
+     function Xb(bb, Lb, Qb) {
+       let Hb = !(arguments.length > 3 && void 0 !== arguments[3]) || arguments[3];
+       const Sb = Qb.NUM_MORPH_INFLUENCERS;
+       if (Sb > 0 && Vb.e.LastCreatedEngine) {
+         const rb = Vb.e.LastCreatedEngine.getCaps().maxVertexAttribs,
+           fb = Lb.morphTargetManager;
+         if (fb?.isUsingTextureForTargets) return;
+         const mb = fb && fb.supportsPositions && Hb,
+           Ab = fb && fb.supportsNormals && Qb.NORMAL,
+           Fb = fb && fb.supportsTangents && Qb.TANGENT,
+           wb = fb && fb.supportsUVs && Qb.UV1,
+           Xb = fb && fb.supportsUV2s && Qb.UV2,
+           Gb = fb && fb.supportsColors && Qb.VERTEXCOLOR;
+         for (let Qb = 0; Qb < Sb; Qb++) mb && bb.push("position" + Qb), Ab && bb.push("normal" + Qb), Fb && bb.push("tangent" + Qb), wb && bb.push("uv_" + Qb), Xb && bb.push("uv2_" + Qb), Gb && bb.push("color" + Qb), bb.length > rb && Yb.d.Error("Cannot add more vertex attributes … [truncated]
+       }
```

#### 18. `bundles/bloxd.io/chunks/js/330.js` (Changed code · before: `L211-L212` → after: `L1803-L1805`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-264c044cdbb36fbe4b454ffbce72e05a4f267ce6cee6d89177cdfe10598ed0e2R1803) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-264c044cdbb36fbe4b454ffbce72e05a4f267ce6cee6d89177cdfe10598ed0e2) · [After (L1803-L1805)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/330.js#L1803-L1805) · [Before (L211-L212)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/330.js#L211-L212)

```diff
-     function Ms() {
-       return "object" === typeof navigator && "ReactNative" === navigator.product
+     function Gb(bb) {
+       let Lb = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
+       bb.push("world0"), bb.push("world1"), bb.push("world2"), bb.push("world3"), Lb && (bb.push("previousWorld0"), bb.push("previousWorld1"), bb.push("previousWorld2"), bb.push("previousWorld3"))
```

#### 19. `bundles/bloxd.io/chunks/js/330.js` (Changed code · before: `L215-L217` → after: `L1808-L1810`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-264c044cdbb36fbe4b454ffbce72e05a4f267ce6cee6d89177cdfe10598ed0e2R1808) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-264c044cdbb36fbe4b454ffbce72e05a4f267ce6cee6d89177cdfe10598ed0e2) · [After (L1808-L1810)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/330.js#L1808-L1810) · [Before (L215-L217)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/330.js#L215-L217)

```diff
-     function ws() {
-       const ss = fs();
-       return ss.indexOf("MSIE ") >= 0 || ss.indexOf("Trident/") >= 0
+     function Tb(bb, Lb) {
+       const Qb = bb.morphTargetManager;
+       bb && Qb && Lb.setFloatArray("morphTargetInfluences", Qb.influences)
```

#### 20. `bundles/bloxd.io/chunks/js/330.js` (Changed code · before: `L220-L225` → after: `L1813-L1814`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-264c044cdbb36fbe4b454ffbce72e05a4f267ce6cee6d89177cdfe10598ed0e2R1813) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-264c044cdbb36fbe4b454ffbce72e05a4f267ce6cee6d89177cdfe10598ed0e2) · [After (L1813-L1814)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/330.js#L1813-L1814) · [Before (L220-L225)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/330.js#L220-L225)

```diff
-     function Xs() {
-       try {
-         return "object" === typeof indexedDB
-       } catch (ss) {
-         return !1
-       }
+     function kb(bb, Lb) {
+       Lb.bindToEffect(bb, "Scene")
```

#### 21. `bundles/bloxd.io/chunks/js/330.js` (Changed code · before: `L228-L243` → after: `L1817-L1829`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-264c044cdbb36fbe4b454ffbce72e05a4f267ce6cee6d89177cdfe10598ed0e2R1817) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-264c044cdbb36fbe4b454ffbce72e05a4f267ce6cee6d89177cdfe10598ed0e2) · [After (L1817-L1829)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/330.js#L1817-L1829) · [Before (L228-L243)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/330.js#L228-L243)

```diff
-     function As() {
-       return new Promise(((ss, Cs) => {
-         try {
-           let ts = !0;
-           const ks = "validate-browser-context-for-indexeddb-analytics-module",
-             os = self.indexedDB.open(ks);
-           os.onsuccess = () => {
-             os.result.close(), ts || self.indexedDB.deleteDatabase(ks), ss(!0)
-           }, os.onupgradeneeded = () => {
-             ts = !1
-           }, os.onerror = () => {
-             var ss;
-             Cs((null === (ss = os.error) || void 0 === ss ? void 0 : ss.message) || "")
-           }
-         } catch (ts) {
-           Cs(ts)
+     function ib(bb, Lb, Qb, Yb) {
+       let Vb = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null,
+         Hb = arguments.length > 5 && void 0 !== arguments[5] && arguments[5],
+         Sb = arguments.length > 6 && void 0 !== arguments[6] && arguments[6],
+         fb = arguments.length > 7 && void 0 !== arguments[7] && arguments[7],
+         mb = arguments.length > 8 && void 0 !== arguments[8] && arguments[8],
+         Ab = arguments.length > 9 && void 0 !== arguments[9] && arguments[9],
+         Fb = arguments.length > 10 && void 0 !== arguments[10] && arguments[10],
+         wb = arguments.length > 11 && void 0 !== arguments[11] ? arguments[11] : 0;
+       if (bb.texturesEnabled && Vb && rb.c.ReflectionTextureEnabled) {
+         if (Qb.OYb("reflectionMatrix", Vb.getReflectionTextureMatrix()), Qb.updateFloat2("vReflectionInfos", Vb.level * bb.iblIntensity, wb), fb && Vb.boundingBoxSize) {
+           const bb = Vb;
+           Qb.updateVector3("vReflectionPosition", bb.boundingBoxPosition), Qb.updateVector3("vReflectionSize", bb.boundingBoxSize)
```

#### 22. `bundles/bloxd.io/chunks/js/330.js` (Changed code · before: `L245` → after: `L1831-L1845`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-264c044cdbb36fbe4b454ffbce72e05a4f267ce6cee6d89177cdfe10598ed0e2R1831) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-264c044cdbb36fbe4b454ffbce72e05a4f267ce6cee6d89177cdfe10598ed0e2) · [After (L1831-L1845)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/330.js#L1831-L1845) · [Before (L245)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/330.js#L245)

```diff
-       }))
+         if (Hb) {
+           const bb = Vb.getSize().width;
+           Qb.updateFloat2("vReflectionFilteringInfo", bb, Math.log2(bb))
+         }
+         if (Ab && !Lb.USEIRRADIANCEMAP) {
+           const bb = Vb.sphericalPolynomial;
+           if (Lb.USESPHERICALFROMREFLECTIONMAP && bb)
+             if (Lb.SPHERICAL_HARMONICS) {
+               const Lb = bb.preScaledHarmonics;
+               Qb.updateVector3("vSphericalL00", Lb.l00), Qb.updateVector3("vSphericalL1_1", Lb.l1_1), Qb.updateVector3("vSphericalL10", Lb.l10), Qb.updateVector3("vSphericalL11", Lb.l11), Qb.updateVector3("vSphericalL2_2", Lb.l2_2), Qb.updateVector3("vSphericalL2_1", Lb.l2_1), Qb … [truncated]
+             } else Qb.updateFloat3("vSphericalX", bb.x.x, bb.x.y, bb.x.z), Qb.updateFloat3("vSphericalY", bb.y.x, bb.y.y, bb.y.z), Qb.updateFloat3("vSphericalZ", bb.z.x, bb.z.y, bb.z.z), Qb.updateFloat3("vSphericalXX_ZZ", bb.xx.x - bb.zz.x, bb.xx.y - bb.zz.y, bb.xx.z - bb.zz.z),  … [truncated]
+         } else mb && Lb.USEIRRADIANCEMAP && Lb.USE_IRRADIANCE_DOMINANT_DIRECTION && Vb.irradianceTexture && Qb.updateVector3("vReflectionDominantDirection", Vb.irradianceTexture._dominantDirection);
+         Sb && Qb.updateFloat3("vReflectionMicrosurfaceInfos", Vb.getSize().width, Vb.lodGenerationScale, Vb.lodGenerationOffset)
+       }
+       Fb && Qb.updateColor3("vReflectionColor", Yb)
```

#### 23. `bundles/bloxd.io/chunks/js/330.js` (Changed code · before: `L248-L253` → after: `L1848-L1854`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-264c044cdbb36fbe4b454ffbce72e05a4f267ce6cee6d89177cdfe10598ed0e2R1848) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-264c044cdbb36fbe4b454ffbce72e05a4f267ce6cee6d89177cdfe10598ed0e2) · [After (L1848-L1854)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/330.js#L1848-L1854) · [Before (L248-L253)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/330.js#L248-L253)

```diff
-     function Ss() {
-       return !("undefined" === typeof navigator || !navigator.cookieEnabled)
-     }
-     class us extends Error {
-       constructor(ss, Cs, ts) {
-         super(Cs), this.code = ss, this.customData = ts, this.name = "FirebaseError", Object.setPrototypeOf(this, us.prototype), Error.captureStackTrace && Error.captureStackTrace(this, ns.prototype.create)
+     function ab(bb, Lb, Qb) {
+       let Yb = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null,
+         Vb = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
+       if (Yb && rb.c.ReflectionTextureEnabled) {
+         Lb.LODBASEDMICROSFURACE ? Qb.setTexture("reflectionSampler", Yb) : (Qb.setTexture("reflectionSampler", Yb._lodTextureMid || Yb), Qb.setTexture("reflectionSamplerLow", Yb._lodTextureLow || Yb), Qb.setTexture("reflectionSamplerHigh", Yb._lodTextureHigh || Yb)), Lb.USEIRRADI … [truncated]
+         const Hb = bb.iblCdfGenerator;
+         Vb && Hb && Qb.setTexture("icdfSampler", Hb.getIcdfTexture())
```

#### 24. `bundles/bloxd.io/chunks/js/330.js` (Changed code · before: `L256-L272` → after: `L1857-L1859`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-264c044cdbb36fbe4b454ffbce72e05a4f267ce6cee6d89177cdfe10598ed0e2R1857) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-264c044cdbb36fbe4b454ffbce72e05a4f267ce6cee6d89177cdfe10598ed0e2) · [After (L1857-L1859)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/330.js#L1857-L1859) · [Before (L256-L272)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/330.js#L256-L272)

```diff
-     class ns {
-       constructor(ss, Cs, ts) {
-         this.service = ss, this.serviceName = Cs, this.errors = ts
-       }
-       create(ss) {
-         const Cs = (arguments.length <= 1 ? void 0 : arguments[1]) || {},
-           ts = `${this.service}/${ss}`,
-           ks = this.errors[ss],
-           os = ks ? function(ss, Cs) {
-             return ss.replace(vs, ((ss, ts) => {
-               const ks = Cs[ts];
-               return null != ks ? String(ks) : `<${ts}?>`
-             }))
-           }(ks, Cs) : "Error",
-           Es = `${this.serviceName}: ${os} (${ts}).`;
-         return new us(ts, Es, Cs)
- ... (1 more removed lines; see GitHub link above)
+ 
+     function lb(bb, Lb, Qb) {
+       Lb._needUVs = !0, Lb[Qb] = !0, bb.optimizeUVAllocation && bb.getTextureMatrix().isIdentityAs3x2() ? (Lb[Qb + "DIRECTUV"] = bb.coordinatesIndex + 1, Lb["MAINUV" + (bb.coordinatesIndex + 1)] = !0) : Lb[Qb + "DIRECTUV"] = 0
```

#### 25. `bundles/bloxd.io/chunks/js/330.js` (Changed code · before: `L276-L279` → after: `L1862-L1864`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-264c044cdbb36fbe4b454ffbce72e05a4f267ce6cee6d89177cdfe10598ed0e2R1862) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-264c044cdbb36fbe4b454ffbce72e05a4f267ce6cee6d89177cdfe10598ed0e2) · [After (L1862-L1864)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/330.js#L1862-L1864) · [Before (L276-L279)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/330.js#L276-L279)

```diff
-     function ls(ss) {
-       for (const Cs in ss)
-         if (Object.prototype.hasOwnProperty.call(ss, Cs)) return !1;
-       return !0
+     function Nb(bb, Lb, Qb) {
+       const Yb = bb.getTextureMatrix();
+       Lb.OYb(Qb + "Matrix", Yb)
```

#### 26. `bundles/bloxd.io/chunks/js/330.js` (Changed code · before: `L282-L296` → after: `L1867-L1868`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-264c044cdbb36fbe4b454ffbce72e05a4f267ce6cee6d89177cdfe10598ed0e2R1867) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-264c044cdbb36fbe4b454ffbce72e05a4f267ce6cee6d89177cdfe10598ed0e2) · [After (L1867-L1868)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/330.js#L1867-L1868) · [Before (L282-L296)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/330.js#L282-L296)

```diff
-     function Vs(ss, Cs) {
-       if (ss === Cs) return !0;
-       const ts = Object.keys(ss),
-         ks = Object.keys(Cs);
-       for (const os of ts) {
-         if (!ks.includes(os)) return !1;
-         const ts = ss[os],
-           Es = Cs[os];
-         if (Gs(ts) && Gs(Es)) {
-           if (!Vs(ts, Es)) return !1
-         } else if (ts !== Es) return !1
-       }
-       for (const os of ks)
-         if (!ts.includes(os)) return !1;
-       return !0
+     function sb(bb, Lb, Qb) {
+       Qb.BAKED_VERTEX_ANIMATION_TEXTURE && Qb.INSTANCES && bb.push("bakedVertexAnimationSettingsInstanced")
```

#### 27. `bundles/bloxd.io/chunks/js/330.js` (Changed code · before: `L299-L300` → after: `L1871-L1882`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-264c044cdbb36fbe4b454ffbce72e05a4f267ce6cee6d89177cdfe10598ed0e2R1871) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-264c044cdbb36fbe4b454ffbce72e05a4f267ce6cee6d89177cdfe10598ed0e2) · [After (L1871-L1882)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/330.js#L1871-L1882) · [Before (L299-L300)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/330.js#L299-L300)

```diff
-     function Gs(ss) {
-       return null !== ss && "object" === typeof ss
+     function xb(bb, Lb, Qb) {
+       var Yb;
+       if (Lb && bb && (bb.computeBonesUsingShaders && Lb._bonesComputationForcedToCPU && (bb.computeBonesUsingShaders = !1), bb.useBones && bb.computeBonesUsingShaders && bb.skeleton)) {
+         const Vb = bb.skeleton;
+         if (Vb.isUsingTextureForMatrices && Lb.getUniformIndex("boneTextureInfo") > -1) {
+           const Qb = Vb.getTransformMatrixTexture(bb);
+           Lb.setTexture("boneSampler", Qb), Lb.setFloat2("boneTextureInfo", Vb._textureWidth, Vb._textureHeight)
+         } else {
+           const Hb = Vb.getTransformMatrices(bb);
+           Hb && (Lb.setMatrices("mBones", Hb), Qb && bb.N_().prePassRenderer && bb.N_().prePassRenderer.getIndex(2) && (Qb.previousBones[bb.uniqueId] || (Qb.previousBones[bb.uniqueId] = Hb.slice()), Lb.setMatrices("mPreviousBones", Qb.previousBones[bb.uniqueId]), Yb = Hb, Qb.prev … [truncated]
+         }
+       }
```

#### 28. `bundles/bloxd.io/chunks/js/330.js` (Changed code · before: `L303-L308` → after: `L1885-L1887`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-264c044cdbb36fbe4b454ffbce72e05a4f267ce6cee6d89177cdfe10598ed0e2R1885) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-264c044cdbb36fbe4b454ffbce72e05a4f267ce6cee6d89177cdfe10598ed0e2) · [After (L1885-L1887)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/330.js#L1885-L1887) · [Before (L303-L308)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/330.js#L303-L308)

```diff
-     function as(ss) {
-       const Cs = [];
-       for (const [ts, ks] of Object.entries(ss)) Array.isArray(ks) ? ks.forEach((ss => {
-         Cs.push(encodeURIComponent(ts) + "=" + encodeURIComponent(ss))
-       })) : Cs.push(encodeURIComponent(ts) + "=" + encodeURIComponent(ks));
-       return Cs.length ? "&" + Cs.join("&") : ""
+     function zb(bb, Lb, Qb, Yb, Vb) {
+       let Hb = !(arguments.length > 5 && void 0 !== arguments[5]) || arguments[5];
+       bb._bindLight(Lb, Qb, Yb, Vb, Hb)
```

#### 29. `bundles/bloxd.io/chunks/js/330.js` (Changed code · before: `L311-L318` → after: `L1892-L1897`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-264c044cdbb36fbe4b454ffbce72e05a4f267ce6cee6d89177cdfe10598ed0e2R1892) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-264c044cdbb36fbe4b454ffbce72e05a4f267ce6cee6d89177cdfe10598ed0e2) · [After (L1892-L1897)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/330.js#L1892-L1897) · [Before (L311-L318)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/330.js#L311-L318)

```diff
-     function Fs(ss) {
-       const Cs = {};
-       return ss.replace(/^\?/, "").split("&").forEach((ss => {
-         if (ss) {
-           const [ts, ks] = ss.split("=");
-           Cs[decodeURIComponent(ts)] = decodeURIComponent(ks)
-         }
-       })), Cs
+     function Jb(bb, Lb, Qb, Yb) {
+       let Vb = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 4;
+       const Hb = Math.min(Lb.lightSources.length, Vb);
+       for (let Sb = 0; Sb < Hb; Sb++) {
+         zb(Lb.lightSources[Sb], Sb, bb, Qb, "boolean" === typeof Yb ? Yb : Yb.SPECULARTERM, Lb.receiveShadows)
+       }
```

#### 30. `bundles/bloxd.io/chunks/js/330.js` (Changed code · before: `L321-L325` → after: `L1900-L1901`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-264c044cdbb36fbe4b454ffbce72e05a4f267ce6cee6d89177cdfe10598ed0e2R1900) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-264c044cdbb36fbe4b454ffbce72e05a4f267ce6cee6d89177cdfe10598ed0e2) · [After (L1900-L1901)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/330.js#L1900-L1901) · [Before (L321-L325)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/330.js#L321-L325)

```diff
-     function Bs(ss) {
-       const Cs = ss.indexOf("?");
-       if (!Cs) return "";
-       const ts = ss.indexOf("#", Cs);
-       return ss.substring(Cs, ts > 0 ? ts : void 0)
+     function eb(bb, Lb, Qb, Yb) {
+       Qb.NUM_BONE_INFLUENCERS > 0 && (Yb.addCPUSkinningFallback(0, Lb), bb.push("matricesIndices"), bb.push("matricesWeights"), Qb.NUM_BONE_INFLUENCERS > 4 && (bb.push("matricesIndicesExtra"), bb.push("matricesWeightsExtra")))
```

#### 31. `bundles/bloxd.io/chunks/js/330.js` (Changed code · before: `L329-L330` → after: `L1905`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-264c044cdbb36fbe4b454ffbce72e05a4f267ce6cee6d89177cdfe10598ed0e2R1905) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-264c044cdbb36fbe4b454ffbce72e05a4f267ce6cee6d89177cdfe10598ed0e2) · [After (L1905)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/330.js#L1905) · [Before (L329-L330)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/330.js#L329-L330)

```diff
-       const ts = new cs(ss, Cs);
-       return ts.subscribe.bind(ts)
+       (Lb.INSTANCES || Lb.THIN_INSTANCES) && Gb(bb, !!Lb.PREPASS_VELOCITY), Lb.INSTANCESCOLOR && bb.push("instanceColor")
```

#### 32. `bundles/bloxd.io/chunks/js/330.js` (Changed code · before: `L332-L394` → after: `L1907-L1927`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-264c044cdbb36fbe4b454ffbce72e05a4f267ce6cee6d89177cdfe10598ed0e2R1907) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-264c044cdbb36fbe4b454ffbce72e05a4f267ce6cee6d89177cdfe10598ed0e2) · [After (L1907-L1927)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/330.js#L1907-L1927) · [Before (L332-L394)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/330.js#L332-L394)

```diff
-     class cs {
-       constructor(ss, Cs) {
-         this.observers = [], this.unsubscribes = [], this.observerCount = 0, this.task = Promise.resolve(), this.finalized = !1, this.onNoObservers = Cs, this.task.then((() => {
-           ss(this)
-         })).catch((ss => {
-           this.error(ss)
-         }))
-       }
-       next(ss) {
-         this.forEachObserver((Cs => {
-           Cs.next(ss)
-         }))
-       }
-       error(ss) {
-         this.forEachObserver((Cs => {
-           Cs.error(ss)
- ... (47 more removed lines; see GitHub link above)
+ 
+     function pb(bb, Lb) {
+       let Qb = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 4,
+         Yb = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0,
+         Vb = 0;
+       for (let Hb = 0; Hb < Qb && bb["LIGHT" + Hb]; Hb++) Hb > 0 && (Vb = Yb + Hb, Lb.addFallback(Vb, "LIGHT" + Hb)), bb.SHADOWS || (bb["SHADOW" + Hb] && Lb.addFallback(Yb, "SHADOW" + Hb), bb["SHADOWPCF" + Hb] && Lb.addFallback(Yb, "SHADOWPCF" + Hb), bb["SHADOWPCSS" + Hb] && Lb.a … [truncated]
+       return Vb
+     }
+ 
+     function Mb(bb, Lb, Qb, Yb, Vb, Hb, Sb) {
+       let rb = arguments.length > 7 && void 0 !== arguments[7] && arguments[7],
+         fb = arguments.length > 8 && void 0 !== arguments[8] && arguments[8],
+         mb = arguments.length > 9 ? arguments[9] : void 0,
+         Ab = arguments.length > 10 ? arguments[10] : void 0;
+       if (Sb._areMiscDirty) {
+         Sb.LOGARITHMICDEPTH = Qb, Sb.POINTSIZE = Yb, Sb.FOG = Vb && function(bb, Lb) {
+ ... (5 more added lines; see GitHub link above)
```

#### 33. `bundles/bloxd.io/chunks/js/330.js` (Changed code · before: `L398-L402` → after: `L1931-L1939`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-264c044cdbb36fbe4b454ffbce72e05a4f267ce6cee6d89177cdfe10598ed0e2R1931) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-264c044cdbb36fbe4b454ffbce72e05a4f267ce6cee6d89177cdfe10598ed0e2) · [After (L1931-L1939)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/330.js#L1931-L1939) · [Before (L398-L402)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/330.js#L398-L402)

```diff
-     function Ks() {}
-     const Rs = 1e3,
-       Ls = 2,
-       gs = 144e5,
-       Us = .5;
+     function ob(bb, Lb, Qb) {
+       let Yb = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
+       if (!bb.lightsEnabled || Yb) return !0;
+       const Vb = Lb.lightSources,
+         Hb = Math.min(Vb.length, Qb);
+       for (let Sb = 0; Sb < Hb; Sb++)
+         if (!Vb[Sb].areLightTexturesReady()) return !1;
+       return !0
+     }
```

#### 34. `bundles/bloxd.io/chunks/js/330.js` (Changed code · before: `L404-L408` → after: `L1941-L1973`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-264c044cdbb36fbe4b454ffbce72e05a4f267ce6cee6d89177cdfe10598ed0e2R1941) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-264c044cdbb36fbe4b454ffbce72e05a4f267ce6cee6d89177cdfe10598ed0e2) · [After (L1941-L1973)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/330.js#L1941-L1973) · [Before (L404-L408)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/330.js#L404-L408)

```diff
-     function ys(ss) {
-       let Cs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Ls;
-       const ts = (arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Rs) * Math.pow(Cs, ss),
-         ks = Math.round(Us * ts * (Math.random() - .5) * 2);
-       return Math.min(gs, ts + ks)
+     function jb(bb, Lb, Qb, Vb) {
+       let Hb = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 4,
+         Sb = arguments.length > 5 && void 0 !== arguments[5] && arguments[5];
+       if (!Qb._areLightsDirty) return Qb._needNormals;
+       const rb = Hb;
+       Hb = function(bb, Lb) {
+         const Qb = bb.MG().getCaps().maxUniformBuffersPerShaderStage;
+         if (null == Qb) return Lb;
+         const Yb = Math.max(Qb - Pb, 1);
+         return Math.min(Lb, Yb)
+       }(bb, Hb);
+       let fb = 0;
+       const mb = {
+         needNormals: Qb._needNormals,
+         needRebuild: !1,
+         lightmapMode: !1,
+ ... (17 more added lines; see GitHub link above)
```

#### 35. `bundles/bloxd.io/chunks/js/330.js` (Changed code · before: `L411-L412` → after: `L1976-L2014`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-264c044cdbb36fbe4b454ffbce72e05a4f267ce6cee6d89177cdfe10598ed0e2R1976) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-264c044cdbb36fbe4b454ffbce72e05a4f267ce6cee6d89177cdfe10598ed0e2) · [After (L1976-L2014)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/330.js#L1976-L2014) · [Before (L411-L412)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/330.js#L411-L412)

```diff
-     function Ws(ss) {
-       return ss && ss._delegate ? ss._delegate : ss
+     function Ib(bb, Lb, Qb) {
+       let Yb = arguments.length > 3 && void 0 !== arguments[3] && arguments[3],
+         Vb = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 8,
+         Hb = arguments.length > 5 && void 0 !== arguments[5] && arguments[5];
+       if (Lb && rb.c.ReflectionTextureEnabled) {
+         if (!Lb.isReadyOrNotBlocking()) return !1;
+         Qb._needNormals = !0, Qb.REFLECTION = !0, Qb.GAMMAREFLECTION = Lb.gammaSpace, Qb.RGBDREFLECTION = Lb.isRGBD, Qb.LODINREFLECTIONALPHA = Lb.lodLevelInAlpha, Qb.LINEARSPECULARREFLECTION = Lb.linearSpecularLOD, Qb.USEIRRADIANCEMAP = !1, Qb.LODBASEDMICROSFURACE = bb.MG().getCa … [truncated]
+         const Sb = bb.MG();
+         switch (Yb && Vb > 0 ? (Qb.NUM_SAMPLES = "" + Vb, Sb._features.needTypeSuffixInShaderConstants && (Qb.NUM_SAMPLES = Qb.NUM_SAMPLES + "u"), Qb.REALTIME_FILTERING = !0, bb.iblCdfGenerator && (Qb.IBL_CDF_FILTERING = !0)) : Qb.REALTIME_FILTERING = !1, Qb.INVERTCUBICMAP = 6 == … [truncated]
+           case 0:
+             Qb.REFLECTIONMAP_EXPLICIT = !0;
+             break;
+           case 2:
+             Qb.REFLECTIONMAP_PLANAR = !0;
+             break;
+           case 4:
+ ... (23 more added lines; see GitHub link above)
```
