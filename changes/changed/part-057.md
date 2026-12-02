# Changed — Bundle Modifications Report (Part 057 / 134)

- **Updated at**: `2026-12-02T20:23 JST`
- **Part**: `57 / 134` (**307** changed item(s) on this page)
- **Navigation**: [Index (`changes/changed.md`)](../changed.md) · [← Part 056](part-056.md) · [Part 058 →](part-058.md)

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/310.js` (pvr3rl.a3e107be → e4gpbt.0c8acc4d · continued)

- **File**: `bundles/preprod.bloxd.io/chunks/js/310.js` (138 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-b2a5a8703a3b9bd13f03b042e5852012dc1fe3bac222f9f8c6c3525548a961e6)

#### 7. `bundles/preprod.bloxd.io/chunks/js/310.js` (Changed code · before: `L387-L411` → after: `L54-L61`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-b2a5a8703a3b9bd13f03b042e5852012dc1fe3bac222f9f8c6c3525548a961e6R54) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-b2a5a8703a3b9bd13f03b042e5852012dc1fe3bac222f9f8c6c3525548a961e6) · [After (L54-L61)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/310.js#L54-L61) · [Before (L387-L411)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/310.js#L387-L411)

```diff
-         return FF
-       }
-     }
-   },
-   43073: (FF, jF, pF) => {
-     pF.d(jF, {
-       d: () => JF
-     });
-     var HF = pF(42813),
-       oF = pF(42815),
-       vF = pF(42910),
-       WF = pF(39429),
-       tF = pF(39427),
-       KF = pF(43078),
-       zF = pF(42934),
-       CF = pF(41093),
- ... (9 more removed lines; see GitHub link above)
+         get radius() {
+           return this._radius
+         }
+         set radius(VV) {
+           this._radius = VV, this._computePhotometricScale()
+         }
+         get renderPriority() {
+           return (0, tV.c)(this, XV, "f")
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/310.js` (Changed code · before: `L413-L414` → after: `L63-L64`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-b2a5a8703a3b9bd13f03b042e5852012dc1fe3bac222f9f8c6c3525548a961e6R63) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-b2a5a8703a3b9bd13f03b042e5852012dc1fe3bac222f9f8c6c3525548a961e6) · [After (L63-L64)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/310.js#L63-L64) · [Before (L413-L414)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/310.js#L413-L414)

```diff
-         reset() {
-           this.enabled = !1, this.mask = 255, this.funcRef = 1, this.funcMask = 255, this.func = 519, this.opStencilFail = 7680, this.opDepthFail = 7680, this.opStencilDepthPass = 7681, this.backFunc = 519, this.backOpStencilFail = 7680, this.backOpDepthFail = 7680, this.backOpSt … [truncated]
+         set renderPriority(VV) {
+           (0, tV.g)(this, XV, VV, "f")
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/310.js` (Changed code · before: `L416-L417` → after: `L66-L67`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-b2a5a8703a3b9bd13f03b042e5852012dc1fe3bac222f9f8c6c3525548a961e6R66) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-b2a5a8703a3b9bd13f03b042e5852012dc1fe3bac222f9f8c6c3525548a961e6) · [After (L66-L67)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/310.js#L66-L67) · [Before (L416-L417)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/310.js#L416-L417)

```diff
-         get func() {
-           return this._func
+         get shadowEnabled() {
+           return this._shadowEnabled
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/310.js` (Changed code · before: `L419-L420` → after: `L69-L70`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-b2a5a8703a3b9bd13f03b042e5852012dc1fe3bac222f9f8c6c3525548a961e6R69) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-b2a5a8703a3b9bd13f03b042e5852012dc1fe3bac222f9f8c6c3525548a961e6) · [After (L69-L70)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/310.js#L69-L70) · [Before (L419-L420)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/310.js#L419-L420)

```diff
-         set func(FF) {
-           this._func = FF
+         set shadowEnabled(VV) {
+           this._shadowEnabled !== VV && (this._shadowEnabled = VV, this._markMeshesAsLightDirty())
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/310.js` (Changed code · before: `L422-L423` → after: `L72-L73`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-b2a5a8703a3b9bd13f03b042e5852012dc1fe3bac222f9f8c6c3525548a961e6R72) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-b2a5a8703a3b9bd13f03b042e5852012dc1fe3bac222f9f8c6c3525548a961e6) · [After (L72-L73)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/310.js#L72-L73) · [Before (L422-L423)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/310.js#L422-L423)

```diff
-         get backFunc() {
-           return this._backFunc
+         get includedOnlyMeshes() {
+           return this._includedOnlyMeshes
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/310.js` (Changed code · before: `L425-L426` → after: `L75-L76`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-b2a5a8703a3b9bd13f03b042e5852012dc1fe3bac222f9f8c6c3525548a961e6R75) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-b2a5a8703a3b9bd13f03b042e5852012dc1fe3bac222f9f8c6c3525548a961e6) · [After (L75-L76)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/310.js#L75-L76) · [Before (L425-L426)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/310.js#L425-L426)

```diff
-         set backFunc(FF) {
-           this._backFunc = FF
+         set includedOnlyMeshes(VV) {
+           this._includedOnlyMeshes = VV, this._hookArrayForIncludedOnly(VV)
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/310.js` (Changed code · before: `L428-L429` → after: `L78-L79`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-b2a5a8703a3b9bd13f03b042e5852012dc1fe3bac222f9f8c6c3525548a961e6R78) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-b2a5a8703a3b9bd13f03b042e5852012dc1fe3bac222f9f8c6c3525548a961e6) · [After (L78-L79)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/310.js#L78-L79) · [Before (L428-L429)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/310.js#L428-L429)

```diff
-         get funcRef() {
-           return this._funcRef
+         get excludedMeshes() {
+           return this._excludedMeshes
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/310.js` (Changed code · before: `L431-L432` → after: `L81-L82`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-b2a5a8703a3b9bd13f03b042e5852012dc1fe3bac222f9f8c6c3525548a961e6R81) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-b2a5a8703a3b9bd13f03b042e5852012dc1fe3bac222f9f8c6c3525548a961e6) · [After (L81-L82)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/310.js#L81-L82) · [Before (L431-L432)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/310.js#L431-L432)

```diff
-         set funcRef(FF) {
-           this._funcRef = FF
+         set excludedMeshes(VV) {
+           this._excludedMeshes = VV, this._hookArrayForExcluded(VV)
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/310.js` (Changed code · before: `L434-L435` → after: `L84-L85`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-b2a5a8703a3b9bd13f03b042e5852012dc1fe3bac222f9f8c6c3525548a961e6R84) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-b2a5a8703a3b9bd13f03b042e5852012dc1fe3bac222f9f8c6c3525548a961e6) · [After (L84-L85)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/310.js#L84-L85) · [Before (L434-L435)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/310.js#L434-L435)

```diff
-         get funcMask() {
-           return this._funcMask
+         get excludeWithLayerMask() {
+           return this._excludeWithLayerMask
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/310.js` (Changed code · before: `L437-L438` → after: `L87-L88`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-b2a5a8703a3b9bd13f03b042e5852012dc1fe3bac222f9f8c6c3525548a961e6R87) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-b2a5a8703a3b9bd13f03b042e5852012dc1fe3bac222f9f8c6c3525548a961e6) · [After (L87-L88)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/310.js#L87-L88) · [Before (L437-L438)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/310.js#L437-L438)

```diff
-         set funcMask(FF) {
-           this._funcMask = FF
+         set excludeWithLayerMask(VV) {
+           this._excludeWithLayerMask = VV, this._resyncMeshes()
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/310.js` (Changed code · before: `L440-L441` → after: `L90-L91`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-b2a5a8703a3b9bd13f03b042e5852012dc1fe3bac222f9f8c6c3525548a961e6R90) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-b2a5a8703a3b9bd13f03b042e5852012dc1fe3bac222f9f8c6c3525548a961e6) · [After (L90-L91)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/310.js#L90-L91) · [Before (L440-L441)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/310.js#L440-L441)

```diff
-         get opStencilFail() {
-           return this._opStencilFail
+         get includeOnlyWithLayerMask() {
+           return this._includeOnlyWithLayerMask
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/310.js` (Changed code · before: `L443-L444` → after: `L93-L94`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-b2a5a8703a3b9bd13f03b042e5852012dc1fe3bac222f9f8c6c3525548a961e6R93) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-b2a5a8703a3b9bd13f03b042e5852012dc1fe3bac222f9f8c6c3525548a961e6) · [After (L93-L94)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/310.js#L93-L94) · [Before (L443-L444)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/310.js#L443-L444)

```diff
-         set opStencilFail(FF) {
-           this._opStencilFail = FF
+         set includeOnlyWithLayerMask(VV) {
+           this._includeOnlyWithLayerMask = VV, this._resyncMeshes()
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/310.js` (Changed code · before: `L446-L447` → after: `L96-L97`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-b2a5a8703a3b9bd13f03b042e5852012dc1fe3bac222f9f8c6c3525548a961e6R96) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-b2a5a8703a3b9bd13f03b042e5852012dc1fe3bac222f9f8c6c3525548a961e6) · [After (L96-L97)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/310.js#L96-L97) · [Before (L446-L447)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/310.js#L446-L447)

```diff
-         get opDepthFail() {
-           return this._opDepthFail
+         get lightmapMode() {
+           return this._lightmapMode
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/310.js` (Changed code · before: `L449-L450` → after: `L99-L100`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-b2a5a8703a3b9bd13f03b042e5852012dc1fe3bac222f9f8c6c3525548a961e6R99) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-b2a5a8703a3b9bd13f03b042e5852012dc1fe3bac222f9f8c6c3525548a961e6) · [After (L99-L100)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/310.js#L99-L100) · [Before (L449-L450)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/310.js#L449-L450)

```diff
-         set opDepthFail(FF) {
-           this._opDepthFail = FF
+         set lightmapMode(VV) {
+           this._lightmapMode !== VV && (this._lightmapMode = VV, this._markMeshesAsLightDirty())
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/310.js` (Changed code · before: `L452-L453` → after: `L102-L112`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-b2a5a8703a3b9bd13f03b042e5852012dc1fe3bac222f9f8c6c3525548a961e6R102) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-b2a5a8703a3b9bd13f03b042e5852012dc1fe3bac222f9f8c6c3525548a961e6) · [After (L102-L112)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/310.js#L102-L112) · [Before (L452-L453)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/310.js#L452-L453)

```diff
-         get opStencilDepthPass() {
-           return this._opStencilDepthPass
+         getViewMatrix(VV) {
+           return null
+         }
+         getProjectionMatrix(VV, XV) {
+           return null
+         }
+         constructor(PV, pV, fV) {
+           super(PV, pV, !1), this.diffuse = ((0, tV.k)(this, OV), (0, tV.k)(this, FV, new IV.d(1, 1, 1))), this.specular = ((0, tV.k)(this, KV), (0, tV.k)(this, rV, new IV.d(1, 1, 1))), this.falloffType = ((0, tV.k)(this, WV), (0, tV.k)(this, dV, VV.FALLOFF_DEFAULT)), this.intens … [truncated]
+         }
+         transferTexturesToEffect(VV, XV) {
+           return this
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/310.js` (Changed code · before: `L455-L456` → after: `L114-L127`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-b2a5a8703a3b9bd13f03b042e5852012dc1fe3bac222f9f8c6c3525548a961e6R114) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-b2a5a8703a3b9bd13f03b042e5852012dc1fe3bac222f9f8c6c3525548a961e6) · [After (L114-L127)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/310.js#L114-L127) · [Before (L455-L456)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/310.js#L455-L456)

```diff
-         set opStencilDepthPass(FF) {
-           this._opStencilDepthPass = FF
+         _bindLight(VV, XV, PV, tV) {
+           let pV = !(arguments.length > 4 && void 0 !== arguments[4]) || arguments[4];
+           const fV = VV.toString();
+           let SV = !1;
+           if (this._uniformBuffer.bindToEffect(PV, "Light" + fV), this._renderId !== XV.getRenderId() || this._lastUseSpecular !== tV || !this._uniformBuffer.useUbo) {
+             this._renderId = XV.getRenderId(), this._lastUseSpecular = tV;
+             const VV = this.getScaledIntensity();
+             this.transferToEffect(PV, fV), this.diffuse.scaleToRef(VV, IV.l.Color3[0]), this._uniformBuffer.updateColor4("vLightDiffuse", IV.l.Color3[0], this.range, fV), tV && (this.specular.scaleToRef(VV, IV.l.Color3[1]), this._uniformBuffer.updateColor4("vLightSpecular", IV.l. … [truncated]
+           }
+           if (this.transferTexturesToEffect(PV, fV), XV.shadowsEnabled && this.shadowEnabled && pV) {
+             const VV = this.getShadowGenerator(XV.activeCamera) ?? this.getShadowGenerator();
+             VV && (VV.bindShadowLight(fV, PV), SV = !0)
+           }
+           SV ? this._uniformBuffer.update() : this._uniformBuffer.bindUniformBuffer()
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/310.js` (Changed code · before: `L458-L459` → after: `L129-L130`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-b2a5a8703a3b9bd13f03b042e5852012dc1fe3bac222f9f8c6c3525548a961e6R129) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-b2a5a8703a3b9bd13f03b042e5852012dc1fe3bac222f9f8c6c3525548a961e6) · [After (L129-L130)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/310.js#L129-L130) · [Before (L458-L459)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/310.js#L458-L459)

```diff
-         get backOpStencilFail() {
-           return this._backOpStencilFail
+         getClassName() {
+           return "Light"
```

#### 24. `bundles/preprod.bloxd.io/chunks/js/310.js` (Changed code · before: `L461-L462` → after: `L132-L136`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-b2a5a8703a3b9bd13f03b042e5852012dc1fe3bac222f9f8c6c3525548a961e6R132) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-b2a5a8703a3b9bd13f03b042e5852012dc1fe3bac222f9f8c6c3525548a961e6) · [After (L132-L136)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/310.js#L132-L136) · [Before (L461-L462)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/310.js#L461-L462)

```diff
-         set backOpStencilFail(FF) {
-           this._backOpStencilFail = FF
+         toString(VV) {
+           let XV = "Name: " + this.name;
+           if (XV += ", type: " + ["Point", "Directional", "Spot", "Hemispheric", "Clustered"][this.getTypeID()], this.animations)
+             for (let PV = 0; PV < this.animations.length; PV++) XV += ", animation[0]: " + this.animations[PV].toString(VV);
+           return XV
```

#### 25. `bundles/preprod.bloxd.io/chunks/js/310.js` (Changed code · before: `L464-L465` → after: `L138-L139`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-b2a5a8703a3b9bd13f03b042e5852012dc1fe3bac222f9f8c6c3525548a961e6R138) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-b2a5a8703a3b9bd13f03b042e5852012dc1fe3bac222f9f8c6c3525548a961e6) · [After (L138-L139)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/310.js#L138-L139) · [Before (L464-L465)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/310.js#L464-L465)

```diff
-         get backOpDepthFail() {
-           return this._backOpDepthFail
+         _syncParentEnabledState() {
+           super._syncParentEnabledState(), this.WK() || this._resyncMeshes()
```

#### 26. `bundles/preprod.bloxd.io/chunks/js/310.js` (Changed code · before: `L467-L468` → after: `L141-L142`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-b2a5a8703a3b9bd13f03b042e5852012dc1fe3bac222f9f8c6c3525548a961e6R141) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-b2a5a8703a3b9bd13f03b042e5852012dc1fe3bac222f9f8c6c3525548a961e6) · [After (L141-L142)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/310.js#L141-L142) · [Before (L467-L468)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/310.js#L467-L468)

```diff
-         set backOpDepthFail(FF) {
-           this._backOpDepthFail = FF
+         bC(VV) {
+           super.bC(VV), this._resyncMeshes()
```

#### 27. `bundles/preprod.bloxd.io/chunks/js/310.js` (Changed code · before: `L470-L471` → after: `L144-L146`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-b2a5a8703a3b9bd13f03b042e5852012dc1fe3bac222f9f8c6c3525548a961e6R144) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-b2a5a8703a3b9bd13f03b042e5852012dc1fe3bac222f9f8c6c3525548a961e6) · [After (L144-L146)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/310.js#L144-L146) · [Before (L470-L471)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/310.js#L470-L471)

```diff
-         get backOpStencilDepthPass() {
-           return this._backOpStencilDepthPass
+         getShadowGenerator() {
+           let VV = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null;
+           return null === this._shadowGenerators ? null : this._shadowGenerators.get(VV) ?? null
```

#### 28. `bundles/preprod.bloxd.io/chunks/js/310.js` (Changed code · before: `L473-L474` → after: `L148-L149`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-b2a5a8703a3b9bd13f03b042e5852012dc1fe3bac222f9f8c6c3525548a961e6R148) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-b2a5a8703a3b9bd13f03b042e5852012dc1fe3bac222f9f8c6c3525548a961e6) · [After (L148-L149)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/310.js#L148-L149) · [Before (L473-L474)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/310.js#L473-L474)

```diff
-         set backOpStencilDepthPass(FF) {
-           this._backOpStencilDepthPass = FF
+         getShadowGenerators() {
+           return this._shadowGenerators
```

#### 29. `bundles/preprod.bloxd.io/chunks/js/310.js` (Changed code · before: `L476-L477` → after: `L151-L152`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-b2a5a8703a3b9bd13f03b042e5852012dc1fe3bac222f9f8c6c3525548a961e6R151) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-b2a5a8703a3b9bd13f03b042e5852012dc1fe3bac222f9f8c6c3525548a961e6) · [After (L151-L152)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/310.js#L151-L152) · [Before (L476-L477)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/310.js#L476-L477)

```diff
-         get mask() {
-           return this._mask
+         getAbsolutePosition() {
+           return fV.o.Zero()
```

#### 30. `bundles/preprod.bloxd.io/chunks/js/310.js` (Changed code · before: `L479-L480` → after: `L154-L155`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-b2a5a8703a3b9bd13f03b042e5852012dc1fe3bac222f9f8c6c3525548a961e6R154) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-b2a5a8703a3b9bd13f03b042e5852012dc1fe3bac222f9f8c6c3525548a961e6) · [After (L154-L155)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/310.js#L154-L155) · [Before (L479-L480)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/310.js#L479-L480)

```diff
-         set mask(FF) {
-           this._mask = FF
+         canAffectMesh(VV) {
+           return !VV || !(this.includedOnlyMeshes && this.includedOnlyMeshes.length > 0 && -1 === this.includedOnlyMeshes.indexOf(VV)) && (!(this.excludedMeshes && this.excludedMeshes.length > 0 && -1 !== this.excludedMeshes.indexOf(VV)) && ((0 === this.includeOnlyWithLayerMask | … [truncated]
```

#### 31. `bundles/preprod.bloxd.io/chunks/js/310.js` (Changed code · before: `L482-L483` → after: `L157-L171`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-b2a5a8703a3b9bd13f03b042e5852012dc1fe3bac222f9f8c6c3525548a961e6R157) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-b2a5a8703a3b9bd13f03b042e5852012dc1fe3bac222f9f8c6c3525548a961e6) · [After (L157-L171)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/310.js#L157-L171) · [Before (L482-L483)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/310.js#L482-L483)

```diff
-         get enabled() {
-           return this._enabled
+         dispose(VV) {
+           let XV = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
+           if (this._shadowGenerators) {
+             const VV = this._shadowGenerators.values();
+             for (let XV = VV.next(); !0 !== XV.done; XV = VV.next()) {
+               XV.value.dispose()
+             }
+             this._shadowGenerators = null
+           }
+           if (this.xJ().stopAnimation(this), this._parentContainer) {
+             const VV = this._parentContainer.lights.indexOf(this);
+             VV > -1 && this._parentContainer.lights.splice(VV, 1), this._parentContainer = null
+           }
+           for (const PV of this.xJ().meshes) PV._removeLightSource(this, !0);
+           this._uniformBuffer.dispose(), this.xJ().removeLight(this), super.dispose(VV, XV)
```

#### 32. `bundles/preprod.bloxd.io/chunks/js/310.js` (Changed code · before: `L485-L486` → after: `L173-L174`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-b2a5a8703a3b9bd13f03b042e5852012dc1fe3bac222f9f8c6c3525548a961e6R173) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-b2a5a8703a3b9bd13f03b042e5852012dc1fe3bac222f9f8c6c3525548a961e6) · [After (L173-L174)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/310.js#L173-L174) · [Before (L485-L486)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/310.js#L485-L486)

```diff
-         set enabled(FF) {
-           this._enabled = FF
+         getTypeID() {
+           return 0
```

#### 33. `bundles/preprod.bloxd.io/chunks/js/310.js` (Changed code · before: `L488-L489` → after: `L176-L177`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-b2a5a8703a3b9bd13f03b042e5852012dc1fe3bac222f9f8c6c3525548a961e6R176) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-b2a5a8703a3b9bd13f03b042e5852012dc1fe3bac222f9f8c6c3525548a961e6) · [After (L176-L177)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/310.js#L176-L177) · [Before (L488-L489)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/310.js#L488-L489)

```diff
-         getClassName() {
-           return "MaterialStencilState"
+         getScaledIntensity() {
+           return this._photometricScale * this.intensity
```

#### 34. `bundles/preprod.bloxd.io/chunks/js/310.js` (Changed code · before: `L491-L492` → after: `L179-L184`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-b2a5a8703a3b9bd13f03b042e5852012dc1fe3bac222f9f8c6c3525548a961e6R179) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-b2a5a8703a3b9bd13f03b042e5852012dc1fe3bac222f9f8c6c3525548a961e6) · [After (L179-L184)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/310.js#L179-L184) · [Before (L491-L492)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/310.js#L491-L492)

```diff
-         copyTo(FF) {
-           iF.b.Clone((() => FF), this)
+         clone(XV) {
+           let PV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
+           const tV = VV.GetConstructorFromName(this.getTypeID(), XV, this.xJ());
+           if (!tV) return null;
+           const pV = cV.b.Clone(tV, this);
+           return XV && (pV.name = XV), PV && (pV.parent = PV), pV.bC(this.isEnabled()), this.onClonedObservable.notifyObservers(pV), pV
```

#### 35. `bundles/preprod.bloxd.io/chunks/js/310.js` (Changed code · before: `L495` → after: `L187-L248`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-b2a5a8703a3b9bd13f03b042e5852012dc1fe3bac222f9f8c6c3525548a961e6R187) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-b2a5a8703a3b9bd13f03b042e5852012dc1fe3bac222f9f8c6c3525548a961e6) · [After (L187-L248)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/310.js#L187-L248) · [Before (L495)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/310.js#L495)

```diff
-           return iF.b.Serialize(this)
+           const VV = cV.b.Serialize(this);
+           if (VV.uniqueId = this.uniqueId, VV.type = this.getTypeID(), this.parent && this.parent._serializeAsParent(VV), this.excludedMeshes.length > 0) {
+             VV.excludedMeshesIds = [];
+             for (const XV of this.excludedMeshes) VV.excludedMeshesIds.push(XV.id)
+           }
+           if (this.includedOnlyMeshes.length > 0) {
+             VV.includedOnlyMeshesIds = [];
+             for (const XV of this.includedOnlyMeshes) VV.includedOnlyMeshesIds.push(XV.id)
+           }
+           return cV.b.AppendSerializedAnimations(this, VV), VV.Lw = this.serializeAnimationRanges(), VV.isEnabled = this.isEnabled(), VV
+         }
+         static GetConstructorFromName(VV, XV, PV) {
+           const tV = SV.e.Construct("Light_Type_" + VV, XV, PV);
+           return tV || null
+         }
+         static Parse(XV, PV) {
+ ... (46 more added lines; see GitHub link above)
```

#### 36. `bundles/preprod.bloxd.io/chunks/js/310.js` (Changed code · before: `L497-L498` → after: `L250-L252`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-b2a5a8703a3b9bd13f03b042e5852012dc1fe3bac222f9f8c6c3525548a961e6R250) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-b2a5a8703a3b9bd13f03b042e5852012dc1fe3bac222f9f8c6c3525548a961e6) · [After (L250-L252)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/310.js#L250-L252) · [Before (L497-L498)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/310.js#L497-L498)

```diff
-         parse(FF, jF, pF) {
-           iF.b.Parse((() => this), FF, jF, pF)
+         _resyncMeshes() {
+           if (!this._clusteredContainer)
+             for (const VV of this.xJ().meshes) VV._resyncLightSource(this)
```

#### 37. `bundles/preprod.bloxd.io/chunks/js/310.js` (Changed code · before: `L500-L502` → after: `L254-L309`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-b2a5a8703a3b9bd13f03b042e5852012dc1fe3bac222f9f8c6c3525548a961e6R254) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-b2a5a8703a3b9bd13f03b042e5852012dc1fe3bac222f9f8c6c3525548a961e6) · [After (L254-L309)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/310.js#L254-L309) · [Before (L500-L502)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/310.js#L500-L502)

```diff
-       }, (() => {
-         const iF = "function" === typeof Symbol && Symbol.metadata ? Object.create(null) : void 0;
-         jF = [(0, oF.I)()], pF = [(0, oF.I)()], vF = [(0, oF.I)()], WF = [(0, oF.I)()], tF = [(0, oF.I)()], KF = [(0, oF.I)()], zF = [(0, oF.I)()], CF = [(0, oF.I)()], qF = [(0, oF.I)()], gF = [(0, oF.I)()], lF = [(0, oF.I)()], sF = [(0, oF.I)()], (0, HF.i)(FF, null, jF, {
+         _markMeshesAsLightDirty() {
+           for (const VV of this.xJ().meshes) - 1 !== VV.lightSources.indexOf(this) && VV._markSubMeshesAsLightDirty()
+         }
+         _computePhotometricScale() {
+           this._photometricScale = this._getPhotometricScale(), this.xJ().resetCachedMaterial()
+         }
+         _getPhotometricScale() {
+           let XV = 0;
+           const PV = this.getTypeID();
+           let tV = this.intensityMode;
+           switch (tV === VV.INTENSITYMODE_AUTOMATIC && (tV = PV === VV.LIGHTTYPEID_DIRECTIONALLIGHT ? VV.INTENSITYMODE_ILLUMINANCE : VV.INTENSITYMODE_LUMINOUSINTENSITY), PV) {
+             case VV.LIGHTTYPEID_POINTLIGHT:
+             case VV.LIGHTTYPEID_SPOTLIGHT:
+               switch (tV) {
+                 case VV.INTENSITYMODE_LUMINOUSPOWER:
+                   XV = 1 / (4 * Math.PI);
+ ... (40 more added lines; see GitHub link above)
```

#### 38. `bundles/preprod.bloxd.io/chunks/js/310.js` (Changed code · before: `L504` → after: `L311`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-b2a5a8703a3b9bd13f03b042e5852012dc1fe3bac222f9f8c6c3525548a961e6R311) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-b2a5a8703a3b9bd13f03b042e5852012dc1fe3bac222f9f8c6c3525548a961e6) · [After (L311)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/310.js#L311) · [Before (L504)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/310.js#L504)

```diff
-           name: "func",
+           name: "range",
```

#### 39. `bundles/preprod.bloxd.io/chunks/js/310.js` (Changed code · before: `L508-L509` → after: `L315-L316`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-b2a5a8703a3b9bd13f03b042e5852012dc1fe3bac222f9f8c6c3525548a961e6R315) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-b2a5a8703a3b9bd13f03b042e5852012dc1fe3bac222f9f8c6c3525548a961e6) · [After (L315-L316)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/310.js#L315-L316) · [Before (L508-L509)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/310.js#L508-L509)

```diff
-             has: FF => "func" in FF,
-             get: FF => FF.func
+             has: VV => "range" in VV,
+             get: VV => VV.range
```

#### 40. `bundles/preprod.bloxd.io/chunks/js/310.js` (Changed code · before: `L512` → after: `L319`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-b2a5a8703a3b9bd13f03b042e5852012dc1fe3bac222f9f8c6c3525548a961e6R319) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-b2a5a8703a3b9bd13f03b042e5852012dc1fe3bac222f9f8c6c3525548a961e6) · [After (L319)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/310.js#L319) · [Before (L512)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/310.js#L512)

```diff
-         }, null, ZF), (0, HF.i)(FF, null, pF, {
+         }, null, OV), (0, tV.j)(VV, null, wV, {
```

#### 41. `bundles/preprod.bloxd.io/chunks/js/310.js` (Changed code · before: `L514` → after: `L321`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-b2a5a8703a3b9bd13f03b042e5852012dc1fe3bac222f9f8c6c3525548a961e6R321) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-b2a5a8703a3b9bd13f03b042e5852012dc1fe3bac222f9f8c6c3525548a961e6) · [After (L321)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/310.js#L321) · [Before (L514)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/310.js#L514)

```diff
-           name: "backFunc",
+           name: "intensityMode",
```

#### 42. `bundles/preprod.bloxd.io/chunks/js/310.js` (Changed code · before: `L518-L519` → after: `L325-L326`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-b2a5a8703a3b9bd13f03b042e5852012dc1fe3bac222f9f8c6c3525548a961e6R325) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-b2a5a8703a3b9bd13f03b042e5852012dc1fe3bac222f9f8c6c3525548a961e6) · [After (L325-L326)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/310.js#L325-L326) · [Before (L518-L519)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/310.js#L518-L519)

```diff
-             has: FF => "backFunc" in FF,
-             get: FF => FF.backFunc
+             has: VV => "intensityMode" in VV,
+             get: VV => VV.intensityMode
```

#### 43. `bundles/preprod.bloxd.io/chunks/js/310.js` (Changed code · before: `L522` → after: `L329`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-b2a5a8703a3b9bd13f03b042e5852012dc1fe3bac222f9f8c6c3525548a961e6R329) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-b2a5a8703a3b9bd13f03b042e5852012dc1fe3bac222f9f8c6c3525548a961e6) · [After (L329)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/310.js#L329) · [Before (L522)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/310.js#L522)

```diff
-         }, null, ZF), (0, HF.i)(FF, null, vF, {
+         }, null, OV), (0, tV.j)(VV, null, nV, {
```

#### 44. `bundles/preprod.bloxd.io/chunks/js/310.js` (Changed code · before: `L524` → after: `L331`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-b2a5a8703a3b9bd13f03b042e5852012dc1fe3bac222f9f8c6c3525548a961e6R331) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-b2a5a8703a3b9bd13f03b042e5852012dc1fe3bac222f9f8c6c3525548a961e6) · [After (L331)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/310.js#L331) · [Before (L524)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/310.js#L524)

```diff
-           name: "funcRef",
+           name: "radius",
```

#### 45. `bundles/preprod.bloxd.io/chunks/js/310.js` (Changed code · before: `L528-L529` → after: `L335-L336`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-b2a5a8703a3b9bd13f03b042e5852012dc1fe3bac222f9f8c6c3525548a961e6R335) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-b2a5a8703a3b9bd13f03b042e5852012dc1fe3bac222f9f8c6c3525548a961e6) · [After (L335-L336)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/310.js#L335-L336) · [Before (L528-L529)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/310.js#L528-L529)

```diff
-             has: FF => "funcRef" in FF,
-             get: FF => FF.funcRef
+             has: VV => "radius" in VV,
+             get: VV => VV.radius
```

#### 46. `bundles/preprod.bloxd.io/chunks/js/310.js` (Changed code · before: `L532-L534` → after: `L339-L341`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-b2a5a8703a3b9bd13f03b042e5852012dc1fe3bac222f9f8c6c3525548a961e6R339) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-b2a5a8703a3b9bd13f03b042e5852012dc1fe3bac222f9f8c6c3525548a961e6) · [After (L339-L341)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/310.js#L339-L341) · [Before (L532-L534)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/310.js#L532-L534)

```diff
-         }, null, ZF), (0, HF.i)(FF, null, WF, {
-           kind: "getter",
-           name: "funcMask",
+         }, null, OV), (0, tV.j)(VV, null, sV, {
+           kind: "accessor",
+           name: "renderPriority",
```

#### 47. `bundles/preprod.bloxd.io/chunks/js/310.js` (Changed code · before: `L538-L539` → after: `L345-L349`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-b2a5a8703a3b9bd13f03b042e5852012dc1fe3bac222f9f8c6c3525548a961e6R345) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-b2a5a8703a3b9bd13f03b042e5852012dc1fe3bac222f9f8c6c3525548a961e6) · [After (L345-L349)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/310.js#L345-L349) · [Before (L538-L539)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/310.js#L538-L539)

```diff
-             has: FF => "funcMask" in FF,
-             get: FF => FF.funcMask
+             has: VV => "renderPriority" in VV,
+             get: VV => VV.renderPriority,
+             set: (VV, XV) => {
+               VV.renderPriority = XV
+             }
```

#### 48. `bundles/preprod.bloxd.io/chunks/js/310.js` (Changed code · before: `L542-L544` → after: `L352-L354`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-b2a5a8703a3b9bd13f03b042e5852012dc1fe3bac222f9f8c6c3525548a961e6R352) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-b2a5a8703a3b9bd13f03b042e5852012dc1fe3bac222f9f8c6c3525548a961e6) · [After (L352-L354)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/310.js#L352-L354) · [Before (L542-L544)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/310.js#L542-L544)

```diff
-         }, null, ZF), (0, HF.i)(FF, null, tF, {
-           kind: "getter",
-           name: "opStencilFail",
+         }, DV, BV), (0, tV.j)(null, null, PV, {
+           kind: "field",
+           name: "diffuse",
```

#### 49. `bundles/preprod.bloxd.io/chunks/js/310.js` (Changed code · before: `L548-L549` → after: `L358-L362`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-b2a5a8703a3b9bd13f03b042e5852012dc1fe3bac222f9f8c6c3525548a961e6R358) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-b2a5a8703a3b9bd13f03b042e5852012dc1fe3bac222f9f8c6c3525548a961e6) · [After (L358-L362)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/310.js#L358-L362) · [Before (L548-L549)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/310.js#L548-L549)

```diff
-             has: FF => "opStencilFail" in FF,
-             get: FF => FF.opStencilFail
+             has: VV => "diffuse" in VV,
+             get: VV => VV.diffuse,
+             set: (VV, XV) => {
+               VV.diffuse = XV
+             }
```

#### 50. `bundles/preprod.bloxd.io/chunks/js/310.js` (Changed code · before: `L552-L554` → after: `L365-L367`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-b2a5a8703a3b9bd13f03b042e5852012dc1fe3bac222f9f8c6c3525548a961e6R365) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-b2a5a8703a3b9bd13f03b042e5852012dc1fe3bac222f9f8c6c3525548a961e6) · [After (L365-L367)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/310.js#L365-L367) · [Before (L552-L554)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/310.js#L552-L554)

```diff
-         }, null, ZF), (0, HF.i)(FF, null, KF, {
-           kind: "getter",
-           name: "opDepthFail",
+         }, FV, KV), (0, tV.j)(null, null, bV, {
+           kind: "field",
+           name: "specular",
```

#### 51. `bundles/preprod.bloxd.io/chunks/js/310.js` (Changed code · before: `L558-L559` → after: `L371-L375`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-b2a5a8703a3b9bd13f03b042e5852012dc1fe3bac222f9f8c6c3525548a961e6R371) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-b2a5a8703a3b9bd13f03b042e5852012dc1fe3bac222f9f8c6c3525548a961e6) · [After (L371-L375)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/310.js#L371-L375) · [Before (L558-L559)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/310.js#L558-L559)

```diff
-             has: FF => "opDepthFail" in FF,
-             get: FF => FF.opDepthFail
+             has: VV => "specular" in VV,
+             get: VV => VV.specular,
+             set: (VV, XV) => {
+               VV.specular = XV
+             }
```

#### 52. `bundles/preprod.bloxd.io/chunks/js/310.js` (Changed code · before: `L562-L564` → after: `L378-L380`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-b2a5a8703a3b9bd13f03b042e5852012dc1fe3bac222f9f8c6c3525548a961e6R378) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-b2a5a8703a3b9bd13f03b042e5852012dc1fe3bac222f9f8c6c3525548a961e6) · [After (L378-L380)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/310.js#L378-L380) · [Before (L562-L564)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/310.js#L562-L564)

```diff
-         }, null, ZF), (0, HF.i)(FF, null, zF, {
-           kind: "getter",
-           name: "opStencilDepthPass",
+         }, rV, WV), (0, tV.j)(null, null, kV, {
+           kind: "field",
+           name: "falloffType",
```

#### 53. `bundles/preprod.bloxd.io/chunks/js/310.js` (Changed code · before: `L568-L569` → after: `L384-L388`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-b2a5a8703a3b9bd13f03b042e5852012dc1fe3bac222f9f8c6c3525548a961e6R384) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-b2a5a8703a3b9bd13f03b042e5852012dc1fe3bac222f9f8c6c3525548a961e6) · [After (L384-L388)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/310.js#L384-L388) · [Before (L568-L569)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/310.js#L568-L569)

```diff
-             has: FF => "opStencilDepthPass" in FF,
-             get: FF => FF.opStencilDepthPass
+             has: VV => "falloffType" in VV,
+             get: VV => VV.falloffType,
+             set: (VV, XV) => {
+               VV.falloffType = XV
+             }
```

#### 54. `bundles/preprod.bloxd.io/chunks/js/310.js` (Changed code · before: `L572-L574` → after: `L391-L393`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-b2a5a8703a3b9bd13f03b042e5852012dc1fe3bac222f9f8c6c3525548a961e6R391) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-b2a5a8703a3b9bd13f03b042e5852012dc1fe3bac222f9f8c6c3525548a961e6) · [After (L391-L393)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/310.js#L391-L393) · [Before (L572-L574)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/310.js#L572-L574)

```diff
-         }, null, ZF), (0, HF.i)(FF, null, CF, {
-           kind: "getter",
-           name: "backOpStencilFail",
+         }, dV, aV), (0, tV.j)(null, null, LV, {
+           kind: "field",
+           name: "intensity",
```

#### 55. `bundles/preprod.bloxd.io/chunks/js/310.js` (Changed code · before: `L578-L579` → after: `L397-L401`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-b2a5a8703a3b9bd13f03b042e5852012dc1fe3bac222f9f8c6c3525548a961e6R397) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-b2a5a8703a3b9bd13f03b042e5852012dc1fe3bac222f9f8c6c3525548a961e6) · [After (L397-L401)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/310.js#L397-L401) · [Before (L578-L579)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/310.js#L578-L579)

```diff
-             has: FF => "backOpStencilFail" in FF,
-             get: FF => FF.backOpStencilFail
+             has: VV => "intensity" in VV,
+             get: VV => VV.intensity,
+             set: (VV, XV) => {
+               VV.intensity = XV
+             }
```

#### 56. `bundles/preprod.bloxd.io/chunks/js/310.js` (Changed code · before: `L582-L584` → after: `L404-L406`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-b2a5a8703a3b9bd13f03b042e5852012dc1fe3bac222f9f8c6c3525548a961e6R404) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-b2a5a8703a3b9bd13f03b042e5852012dc1fe3bac222f9f8c6c3525548a961e6) · [After (L404-L406)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/310.js#L404-L406) · [Before (L582-L584)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/310.js#L582-L584)

```diff
-         }, null, ZF), (0, HF.i)(FF, null, qF, {
-           kind: "getter",
-           name: "backOpDepthFail",
+         }, iV, zV), (0, tV.j)(null, null, eV, {
+           kind: "field",
+           name: "_renderPriority",
```

#### 57. `bundles/preprod.bloxd.io/chunks/js/310.js` (Changed code · before: `L588-L589` → after: `L410-L414`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-b2a5a8703a3b9bd13f03b042e5852012dc1fe3bac222f9f8c6c3525548a961e6R410) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-b2a5a8703a3b9bd13f03b042e5852012dc1fe3bac222f9f8c6c3525548a961e6) · [After (L410-L414)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/310.js#L410-L414) · [Before (L588-L589)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/310.js#L588-L589)

```diff
-             has: FF => "backOpDepthFail" in FF,
-             get: FF => FF.backOpDepthFail
+             has: VV => "_renderPriority" in VV,
+             get: VV => VV._renderPriority,
+             set: (VV, XV) => {
+               VV._renderPriority = XV
+             }
```

#### 58. `bundles/preprod.bloxd.io/chunks/js/310.js` (Changed code · before: `L592-L594` → after: `L417-L419`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-b2a5a8703a3b9bd13f03b042e5852012dc1fe3bac222f9f8c6c3525548a961e6R417) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-b2a5a8703a3b9bd13f03b042e5852012dc1fe3bac222f9f8c6c3525548a961e6) · [After (L417-L419)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/310.js#L417-L419) · [Before (L592-L594)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/310.js#L592-L594)

```diff
-         }, null, ZF), (0, HF.i)(FF, null, gF, {
-           kind: "getter",
-           name: "backOpStencilDepthPass",
+         }, uV, vV), (0, tV.j)(null, null, YV, {
+           kind: "field",
+           name: "_shadowEnabled",
```

#### 59. `bundles/preprod.bloxd.io/chunks/js/310.js` (Changed code · before: `L598-L599` → after: `L423-L427`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-b2a5a8703a3b9bd13f03b042e5852012dc1fe3bac222f9f8c6c3525548a961e6R423) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-b2a5a8703a3b9bd13f03b042e5852012dc1fe3bac222f9f8c6c3525548a961e6) · [After (L423-L427)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/310.js#L423-L427) · [Before (L598-L599)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/310.js#L598-L599)

```diff
-             has: FF => "backOpStencilDepthPass" in FF,
-             get: FF => FF.backOpStencilDepthPass
+             has: VV => "_shadowEnabled" in VV,
+             get: VV => VV._shadowEnabled,
+             set: (VV, XV) => {
+               VV._shadowEnabled = XV
+             }
```

#### 60. `bundles/preprod.bloxd.io/chunks/js/310.js` (Changed code · before: `L602-L604` → after: `L430-L432`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-b2a5a8703a3b9bd13f03b042e5852012dc1fe3bac222f9f8c6c3525548a961e6R430) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-b2a5a8703a3b9bd13f03b042e5852012dc1fe3bac222f9f8c6c3525548a961e6) · [After (L430-L432)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/310.js#L430-L432) · [Before (L602-L604)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/310.js#L602-L604)

```diff
-         }, null, ZF), (0, HF.i)(FF, null, lF, {
-           kind: "getter",
-           name: "mask",
+         }, QV, oV), (0, tV.j)(null, null, UV, {
+           kind: "field",
+           name: "_excludeWithLayerMask",
```

#### 61. `bundles/preprod.bloxd.io/chunks/js/310.js` (Changed code · before: `L608-L609` → after: `L436-L440`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-b2a5a8703a3b9bd13f03b042e5852012dc1fe3bac222f9f8c6c3525548a961e6R436) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-b2a5a8703a3b9bd13f03b042e5852012dc1fe3bac222f9f8c6c3525548a961e6) · [After (L436-L440)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/310.js#L436-L440) · [Before (L608-L609)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/310.js#L608-L609)

```diff
-             has: FF => "mask" in FF,
-             get: FF => FF.mask
+             has: VV => "_excludeWithLayerMask" in VV,
+             get: VV => VV._excludeWithLayerMask,
+             set: (VV, XV) => {
+               VV._excludeWithLayerMask = XV
+             }
```

#### 62. `bundles/preprod.bloxd.io/chunks/js/310.js` (Changed code · before: `L612-L614` → after: `L443-L458`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-b2a5a8703a3b9bd13f03b042e5852012dc1fe3bac222f9f8c6c3525548a961e6R443) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-b2a5a8703a3b9bd13f03b042e5852012dc1fe3bac222f9f8c6c3525548a961e6) · [After (L443-L458)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/310.js#L443-L458) · [Before (L612-L614)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/310.js#L612-L614)

```diff
-         }, null, ZF), (0, HF.i)(FF, null, sF, {
-           kind: "getter",
-           name: "enabled",
+         }, hV, qV), (0, tV.j)(null, null, CV, {
+           kind: "field",
+           name: "_includeOnlyWithLayerMask",
+           static: !1,
+           private: !1,
+           access: {
+             has: VV => "_includeOnlyWithLayerMask" in VV,
+             get: VV => VV._includeOnlyWithLayerMask,
+             set: (VV, XV) => {
+               VV._includeOnlyWithLayerMask = XV
+             }
+           },
+           metadata: XV
+         }, GV, JV), (0, tV.j)(null, null, lV, {
+           kind: "field",
+           name: "_lightmapMode",
```

#### 63. `bundles/preprod.bloxd.io/chunks/js/310.js` (Changed code · before: `L618-L619` → after: `L462-L466`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-b2a5a8703a3b9bd13f03b042e5852012dc1fe3bac222f9f8c6c3525548a961e6R462) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-b2a5a8703a3b9bd13f03b042e5852012dc1fe3bac222f9f8c6c3525548a961e6) · [After (L462-L466)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/310.js#L462-L466) · [Before (L618-L619)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/310.js#L618-L619)

```diff
-             has: FF => "enabled" in FF,
-             get: FF => FF.enabled
+             has: VV => "_lightmapMode" in VV,
+             get: VV => VV._lightmapMode,
+             set: (VV, XV) => {
+               VV._lightmapMode = XV
+             }
```

#### 64. `bundles/preprod.bloxd.io/chunks/js/310.js` (Changed code · before: `L622` → after: `L469`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-b2a5a8703a3b9bd13f03b042e5852012dc1fe3bac222f9f8c6c3525548a961e6R469) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-b2a5a8703a3b9bd13f03b042e5852012dc1fe3bac222f9f8c6c3525548a961e6) · [After (L469)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/310.js#L469) · [Before (L622)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/310.js#L622)

```diff
-         }, null, ZF), iF && Object.defineProperty(FF, Symbol.metadata, {
+         }, NV, RV), XV && Object.defineProperty(VV, Symbol.metadata, {
```

#### 65. `bundles/preprod.bloxd.io/chunks/js/310.js` (Changed code · before: `L628-L632` → after: `L475-L493`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-b2a5a8703a3b9bd13f03b042e5852012dc1fe3bac222f9f8c6c3525548a961e6R475) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-b2a5a8703a3b9bd13f03b042e5852012dc1fe3bac222f9f8c6c3525548a961e6) · [After (L475-L493)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/310.js#L475-L493) · [Before (L628-L632)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/310.js#L628-L632)

```diff
-       })(), FF
-     })();
-     var sF = pF(43115),
-       ZF = pF(42727),
-       yF = pF(42697);
+       })(), VV.FALLOFF_DEFAULT = ZV.c.FALLOFF_DEFAULT, VV.FALLOFF_PHYSICAL = ZV.c.FALLOFF_PHYSICAL, VV.FALLOFF_GLTF = ZV.c.FALLOFF_GLTF, VV.FALLOFF_STANDARD = ZV.c.FALLOFF_STANDARD, VV.LIGHTMAP_DEFAULT = ZV.c.LIGHTMAP_DEFAULT, VV.LIGHTMAP_SPECULAR = ZV.c.LIGHTMAP_SPECULAR, VV.LIG … [truncated]
+     })()
+   },
+   43549: (VV, XV, PV) => {
+     PV.d(XV, {
+       e: () => cV
+     });
+     var tV = PV(43335),
+       pV = PV(39969),
+       fV = PV(43343),
+       IV = PV(39997),
+       SV = PV(39991),
+       gV = PV(43221),
+       jV = PV(43358);
+     class ZV {
+       constructor() {
+ ... (3 more added lines; see GitHub link above)
```

#### 66. `bundles/preprod.bloxd.io/chunks/js/310.js` (Changed code · before: `L635-L676` → after: `L496`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-b2a5a8703a3b9bd13f03b042e5852012dc1fe3bac222f9f8c6c3525548a961e6R496) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-b2a5a8703a3b9bd13f03b042e5852012dc1fe3bac222f9f8c6c3525548a961e6) · [After (L496)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/310.js#L496) · [Before (L635-L676)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/310.js#L635-L676)

```diff
-       let jF, pF, yF, JF, RF, DF, hF, bF, OF, YF, XF, QF, mF, IF, MF, TF, LF, xF, fF, aF, VF, EF, dF, nF, BF, AF, UF, eF, GF, SF = [],
-         wF = [],
-         cF = [],
-         uF = [],
-         rF = [],
-         kF = [],
-         PF = [],
-         NF = [],
-         Fj = [],
-         jj = [],
-         pj = [],
-         Hj = [],
-         oj = [],
-         vj = [],
-         Wj = [],
-         tj = [],
- ... (26 more removed lines; see GitHub link above)
+       let XV, PV, cV, bV, kV, LV = [],
```

#### 67. `bundles/preprod.bloxd.io/chunks/js/310.js` (Changed code · before: `L687-L688` → after: `L507-L508`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-b2a5a8703a3b9bd13f03b042e5852012dc1fe3bac222f9f8c6c3525548a961e6R507) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-b2a5a8703a3b9bd13f03b042e5852012dc1fe3bac222f9f8c6c3525548a961e6) · [After (L507-L508)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/310.js#L507-L508) · [Before (L687-L688)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/310.js#L687-L688)

```diff
-         get useVertexPulling() {
-           return this._useVertexPulling
+         static AddNodeConstructor(VV, XV) {
+           this._NodeConstructors[VV] = XV
```

#### 68. `bundles/preprod.bloxd.io/chunks/js/310.js` (Changed code · before: `L690-L691` → after: `L510-L512`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-b2a5a8703a3b9bd13f03b042e5852012dc1fe3bac222f9f8c6c3525548a961e6R510) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-b2a5a8703a3b9bd13f03b042e5852012dc1fe3bac222f9f8c6c3525548a961e6) · [After (L510-L512)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/310.js#L510-L512) · [Before (L690-L691)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/310.js#L690-L691)

```diff
-         set useVertexPulling(jF) {
-           this._useVertexPulling !== jF && (this._useVertexPulling = jF, this.AHF(FF.MiscDirtyFlag))
+         static Construct(VV, XV, PV, tV) {
+           const pV = this._NodeConstructors[VV];
+           return pV ? pV(XV, PV, tV) : null
```

#### 69. `bundles/preprod.bloxd.io/chunks/js/310.js` (Changed code · before: `L693-L694` → after: `L514-L515`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-b2a5a8703a3b9bd13f03b042e5852012dc1fe3bac222f9f8c6c3525548a961e6R514) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-b2a5a8703a3b9bd13f03b042e5852012dc1fe3bac222f9f8c6c3525548a961e6) · [After (L514-L515)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/310.js#L514-L515) · [Before (L693-L694)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/310.js#L693-L694)

```diff
-         get _supportGlowLayer() {
-           return !1
+         set accessibilityTag(VV) {
+           this._accessibilityTag = VV, this.onAccessibilityTagChangedObservable.notifyObservers(VV)
```

#### 70. `bundles/preprod.bloxd.io/chunks/js/310.js` (Changed code · before: `L696-L698` → after: `L517-L518`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-b2a5a8703a3b9bd13f03b042e5852012dc1fe3bac222f9f8c6c3525548a961e6R517) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-b2a5a8703a3b9bd13f03b042e5852012dc1fe3bac222f9f8c6c3525548a961e6) · [After (L517-L518)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/310.js#L517-L518) · [Before (L696-L698)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/310.js#L696-L698)

```diff
-         set _glowModeEnabled(FF) {}
-         get shaderLanguage() {
-           return this._shaderLanguage
+         get accessibilityTag() {
+           return this._accessibilityTag
```

#### 71. `bundles/preprod.bloxd.io/chunks/js/310.js` (Changed code · before: `L700-L701` → after: `L520-L521`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-b2a5a8703a3b9bd13f03b042e5852012dc1fe3bac222f9f8c6c3525548a961e6R520) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-b2a5a8703a3b9bd13f03b042e5852012dc1fe3bac222f9f8c6c3525548a961e6) · [After (L520-L521)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/310.js#L520-L521) · [Before (L700-L701)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/310.js#L700-L701)

```diff
-         get canRenderToMRT() {
-           return !1
+         get doNotSerialize() {
+           return !!this._nodeDataStorage._doNotSerialize || !!this._parentNode && this._parentNode.doNotSerialize
```

#### 72. `bundles/preprod.bloxd.io/chunks/js/310.js` (Changed code · before: `L703-L706` → after: `L523-L524`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-b2a5a8703a3b9bd13f03b042e5852012dc1fe3bac222f9f8c6c3525548a961e6R523) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-b2a5a8703a3b9bd13f03b042e5852012dc1fe3bac222f9f8c6c3525548a961e6) · [After (L523-L524)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/310.js#L523-L524) · [Before (L703-L706)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/310.js#L703-L706)

```diff
-         set alpha(jF) {
-           if (this._alpha === jF) return;
-           const pF = this._alpha;
-           this._alpha = jF, 1 !== pF && 1 !== jF || this.AHF(FF.MiscDirtyFlag + FF.PrePassDirtyFlag)
+         set doNotSerialize(VV) {
+           this._nodeDataStorage._doNotSerialize = VV
```

#### 73. `bundles/preprod.bloxd.io/chunks/js/310.js` (Changed code · before: `L708-L709` → after: `L526-L527`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-b2a5a8703a3b9bd13f03b042e5852012dc1fe3bac222f9f8c6c3525548a961e6R526) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-b2a5a8703a3b9bd13f03b042e5852012dc1fe3bac222f9f8c6c3525548a961e6) · [After (L526-L527)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/310.js#L526-L527) · [Before (L708-L709)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/310.js#L708-L709)

```diff
-         get alpha() {
-           return this._alpha
+         WK() {
+           return this._nodeDataStorage._isDisposed
```

#### 74. `bundles/preprod.bloxd.io/chunks/js/310.js` (Changed code · before: `L711-L712` → after: `L529-L535`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-b2a5a8703a3b9bd13f03b042e5852012dc1fe3bac222f9f8c6c3525548a961e6R529) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-b2a5a8703a3b9bd13f03b042e5852012dc1fe3bac222f9f8c6c3525548a961e6) · [After (L529-L535)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/310.js#L529-L535) · [Before (L711-L712)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/310.js#L711-L712)

```diff
-         set backFaceCulling(jF) {
-           this._backFaceCulling !== jF && (this._backFaceCulling = jF, this.AHF(FF.TextureDirtyFlag))
+         set parent(VV) {
+           if (this._parentNode === VV) return;
+           const XV = this._parentNode;
+           if (this._parentNode && void 0 !== this._parentNode._children && null !== this._parentNode._children) {
+             const XV = this._parentNode._children.indexOf(this); - 1 !== XV && this._parentNode._children.splice(XV, 1), VV || this._nodeDataStorage._isDisposed || this._addToSceneRootNodes()
+           }
+           this._parentNode = VV, this._isDirty = !0, this._parentNode && (void 0 !== this._parentNode._children && null !== this._parentNode._children || (this._parentNode._children = new Array), this._parentNode._children.push(this), XV || this._removeFromSceneRootNodes()), this … [truncated]
```

#### 75. `bundles/preprod.bloxd.io/chunks/js/310.js` (Changed code · before: `L714-L715` → after: `L537-L538`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-b2a5a8703a3b9bd13f03b042e5852012dc1fe3bac222f9f8c6c3525548a961e6R537) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-b2a5a8703a3b9bd13f03b042e5852012dc1fe3bac222f9f8c6c3525548a961e6) · [After (L537-L538)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/310.js#L537-L538) · [Before (L714-L715)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/310.js#L714-L715)

```diff
-         get backFaceCulling() {
-           return this._backFaceCulling
+         get parent() {
+           return this._parentNode
```

#### 76. `bundles/preprod.bloxd.io/chunks/js/310.js` (Changed code · before: `L717-L719` → after: `L540-L541`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-b2a5a8703a3b9bd13f03b042e5852012dc1fe3bac222f9f8c6c3525548a961e6R540) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-b2a5a8703a3b9bd13f03b042e5852012dc1fe3bac222f9f8c6c3525548a961e6) · [After (L540-L541)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/310.js#L540-L541) · [Before (L717-L719)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/310.js#L717-L719)

```diff
-         set textureRepetitionMode(jF) {
-           const pF = Math.max(0, Math.min(0 | jF, 4));
-           this._textureRepetitionMode !== pF && (this._textureRepetitionMode = pF, this.AHF(FF.TextureDirtyFlag))
+         get inheritVisibility() {
+           return this._nodeDataStorage._inheritVisibility
```

#### 77. `bundles/preprod.bloxd.io/chunks/js/310.js` (Changed code · before: `L721-L722` → after: `L543-L544`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-b2a5a8703a3b9bd13f03b042e5852012dc1fe3bac222f9f8c6c3525548a961e6R543) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-b2a5a8703a3b9bd13f03b042e5852012dc1fe3bac222f9f8c6c3525548a961e6) · [After (L543-L544)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/310.js#L543-L544) · [Before (L721-L722)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/310.js#L721-L722)

```diff
-         get textureRepetitionMode() {
-           return this._textureRepetitionMode
+         set inheritVisibility(VV) {
+           this._nodeDataStorage._inheritVisibility = VV
```

#### 78. `bundles/preprod.bloxd.io/chunks/js/310.js` (Changed code · before: `L724-L725` → after: `L546-L547`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-b2a5a8703a3b9bd13f03b042e5852012dc1fe3bac222f9f8c6c3525548a961e6R546) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-b2a5a8703a3b9bd13f03b042e5852012dc1fe3bac222f9f8c6c3525548a961e6) · [After (L546-L547)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/310.js#L546-L547) · [Before (L724-L725)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/310.js#L724-L725)

```diff
-         set cullBackFaces(jF) {
-           this._cullBackFaces !== jF && (this._cullBackFaces = jF, this.AHF(FF.TextureDirtyFlag))
+         get isVisible() {
+           return !(this.inheritVisibility && this._parentNode && !this._parentNode.isVisible) && this._nodeDataStorage._isVisible
```

#### 79. `bundles/preprod.bloxd.io/chunks/js/310.js` (Changed code · before: `L727-L728` → after: `L549-L550`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-b2a5a8703a3b9bd13f03b042e5852012dc1fe3bac222f9f8c6c3525548a961e6R549) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-b2a5a8703a3b9bd13f03b042e5852012dc1fe3bac222f9f8c6c3525548a961e6) · [After (L549-L550)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/310.js#L549-L550) · [Before (L727-L728)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/310.js#L727-L728)

```diff
-         get cullBackFaces() {
-           return this._cullBackFaces
+         set isVisible(VV) {
+           this._nodeDataStorage._isVisible = VV
```

#### 80. `bundles/preprod.bloxd.io/chunks/js/310.js` (Changed code · before: `L730-L731` → after: `L552-L553`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-b2a5a8703a3b9bd13f03b042e5852012dc1fe3bac222f9f8c6c3525548a961e6R552) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-b2a5a8703a3b9bd13f03b042e5852012dc1fe3bac222f9f8c6c3525548a961e6) · [After (L552-L553)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/310.js#L552-L553) · [Before (L730-L731)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/310.js#L730-L731)

```diff
-         get blockDirtyMechanism() {
-           return this._blockDirtyMechanism
+         _serializeAsParent(VV) {
+           VV.parentId = this.uniqueId
```

#### 81. `bundles/preprod.bloxd.io/chunks/js/310.js` (Changed code · before: `L733-L734` → after: `L555-L556`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-b2a5a8703a3b9bd13f03b042e5852012dc1fe3bac222f9f8c6c3525548a961e6R555) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-b2a5a8703a3b9bd13f03b042e5852012dc1fe3bac222f9f8c6c3525548a961e6) · [After (L555-L556)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/310.js#L555-L556) · [Before (L733-L734)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/310.js#L733-L734)

```diff
-         set blockDirtyMechanism(FF) {
-           this._blockDirtyMechanism !== FF && (this._blockDirtyMechanism = FF, FF || this.markDirty())
+         _addToSceneRootNodes() {
+           -1 === this._nodeDataStorage._sceneRootNodesIndex && (this._nodeDataStorage._sceneRootNodesIndex = this._scene.rootNodes.length, this._scene.rootNodes.push(this))
```

#### 82. `bundles/preprod.bloxd.io/chunks/js/310.js` (Changed code · before: `L736-L741` → after: `L558-L562`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-b2a5a8703a3b9bd13f03b042e5852012dc1fe3bac222f9f8c6c3525548a961e6R558) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-b2a5a8703a3b9bd13f03b042e5852012dc1fe3bac222f9f8c6c3525548a961e6) · [After (L558-L562)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/310.js#L558-L562) · [Before (L736-L741)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/310.js#L736-L741)

```diff
-         atomicMaterialsUpdate(FF) {
-           this.blockDirtyMechanism = !0;
-           try {
-             FF(this)
-           } finally {
-             this.blockDirtyMechanism = !1
+         _removeFromSceneRootNodes() {
+           if (-1 !== this._nodeDataStorage._sceneRootNodesIndex) {
+             const VV = this._scene.rootNodes,
+               XV = VV.length - 1;
+             VV[this._nodeDataStorage._sceneRootNodesIndex] = VV[XV], VV[this._nodeDataStorage._sceneRootNodesIndex]._nodeDataStorage._sceneRootNodesIndex = this._nodeDataStorage._sceneRootNodesIndex, this._scene.rootNodes.pop(), this._nodeDataStorage._sceneRootNodesIndex = -1
```

#### 83. `bundles/preprod.bloxd.io/chunks/js/310.js` (Changed code · before: `L744-L745` → after: `L565-L566`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-b2a5a8703a3b9bd13f03b042e5852012dc1fe3bac222f9f8c6c3525548a961e6R565) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-b2a5a8703a3b9bd13f03b042e5852012dc1fe3bac222f9f8c6c3525548a961e6) · [After (L565-L566)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/310.js#L565-L566) · [Before (L744-L745)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/310.js#L744-L745)

```diff
-         get hasRenderTargetTextures() {
-           return this._eventInfo.hasRenderTargetTextures = !1, this._callbackPluginEventHasRenderTargetTextures(this._eventInfo), this._eventInfo.hasRenderTargetTextures
+         get animationPropertiesOverride() {
+           return this._animationPropertiesOverride ? this._animationPropertiesOverride : this._scene.animationPropertiesOverride
```

#### 84. `bundles/preprod.bloxd.io/chunks/js/310.js` (Changed code · before: `L747-L748` → after: `L568-L569`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-b2a5a8703a3b9bd13f03b042e5852012dc1fe3bac222f9f8c6c3525548a961e6R568) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-b2a5a8703a3b9bd13f03b042e5852012dc1fe3bac222f9f8c6c3525548a961e6) · [After (L568-L569)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/310.js#L568-L569) · [Before (L747-L748)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/310.js#L747-L748)

```diff
-         set onDispose(FF) {
-           this._onDisposeObserver && this.aE.remove(this._onDisposeObserver), this._onDisposeObserver = this.aE.add(FF)
+         set animationPropertiesOverride(VV) {
+           this._animationPropertiesOverride = VV
```

#### 85. `bundles/preprod.bloxd.io/chunks/js/310.js` (Changed code · before: `L750-L751` → after: `L571-L572`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-b2a5a8703a3b9bd13f03b042e5852012dc1fe3bac222f9f8c6c3525548a961e6R571) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-b2a5a8703a3b9bd13f03b042e5852012dc1fe3bac222f9f8c6c3525548a961e6) · [After (L571-L572)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/310.js#L571-L572) · [Before (L750-L751)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/310.js#L750-L751)

```diff
-         get onBindObservable() {
-           return this._onBindObservable || (this._onBindObservable = new WF.d), this._onBindObservable
+         getClassName() {
+           return "Node"
```

#### 86. `bundles/preprod.bloxd.io/chunks/js/310.js` (Changed code · before: `L753-L754` → after: `L574-L575`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-b2a5a8703a3b9bd13f03b042e5852012dc1fe3bac222f9f8c6c3525548a961e6R574) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-b2a5a8703a3b9bd13f03b042e5852012dc1fe3bac222f9f8c6c3525548a961e6) · [After (L574-L575)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/310.js#L574-L575) · [Before (L753-L754)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/310.js#L753-L754)

```diff
-         set onBind(FF) {
-           this._onBindObserver && this.onBindObservable.remove(this._onBindObserver), this._onBindObserver = this.onBindObservable.add(FF)
+         set onDispose(VV) {
+           this._onDisposeObserver && this.HJ.remove(this._onDisposeObserver), this._onDisposeObserver = this.HJ.add(VV)
```

#### 87. `bundles/preprod.bloxd.io/chunks/js/310.js` (Changed code · before: `L756-L757` → after: `L577-L578`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-b2a5a8703a3b9bd13f03b042e5852012dc1fe3bac222f9f8c6c3525548a961e6R577) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-b2a5a8703a3b9bd13f03b042e5852012dc1fe3bac222f9f8c6c3525548a961e6) · [After (L577-L578)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/310.js#L577-L578) · [Before (L756-L757)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/310.js#L756-L757)

```diff
-         get onUnBindObservable() {
-           return this._onUnBindObservable || (this._onUnBindObservable = new WF.d), this._onUnBindObservable
+         get onEnabledStateChangedObservable() {
+           return this._nodeDataStorage._onEnabledStateChangedObservable
```

#### 88. `bundles/preprod.bloxd.io/chunks/js/310.js` (Changed code · before: `L759-L760` → after: `L580-L582`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-b2a5a8703a3b9bd13f03b042e5852012dc1fe3bac222f9f8c6c3525548a961e6R580) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-b2a5a8703a3b9bd13f03b042e5852012dc1fe3bac222f9f8c6c3525548a961e6) · [After (L580-L582)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/310.js#L580-L582) · [Before (L759-L760)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/310.js#L759-L760)

```diff
-         get onEffectCreatedObservable() {
-           return this._onEffectCreatedObservable || (this._onEffectCreatedObservable = new WF.d), this._onEffectCreatedObservable
+         get onEffectiveEnabledStateChangedObservable() {
+           var VV;
+           return (VV = this._nodeDataStorage)._onEffectiveEnabledStateChangedObservable ?? (VV._onEffectiveEnabledStateChangedObservable = new IV.b)
```

#### 89. `bundles/preprod.bloxd.io/chunks/js/310.js` (Changed code · before: `L762-L763` → after: `L584-L585`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-b2a5a8703a3b9bd13f03b042e5852012dc1fe3bac222f9f8c6c3525548a961e6R584) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-b2a5a8703a3b9bd13f03b042e5852012dc1fe3bac222f9f8c6c3525548a961e6) · [After (L584-L585)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/310.js#L584-L585) · [Before (L762-L763)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/310.js#L762-L763)

```diff
-         set alphaMode(FF) {
-           this._alphaMode[0] = FF
+         get onClonedObservable() {
+           return this._nodeDataStorage._onClonedObservable
```

#### 90. `bundles/preprod.bloxd.io/chunks/js/310.js` (Changed code · before: `L765-L766` → after: `L587-L590`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-b2a5a8703a3b9bd13f03b042e5852012dc1fe3bac222f9f8c6c3525548a961e6R587) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-b2a5a8703a3b9bd13f03b042e5852012dc1fe3bac222f9f8c6c3525548a961e6) · [After (L587-L590)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/310.js#L587-L590) · [Before (L765-L766)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/310.js#L765-L766)

```diff
-         get alphaMode() {
-           return this._alphaMode[0]
+         constructor(VV) {
+           let XV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
+             PV = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2];
+           this._isDirty = !1, this._nodeDataStorage = new ZV, this.name = (0, tV.k)(this, LV, void 0), this.id = ((0, tV.k)(this, TV), (0, tV.k)(this, wV, void 0)), this.uniqueId = ((0, tV.k)(this, nV), (0, tV.k)(this, eV, void 0)), this.state = ((0, tV.k)(this, sV), (0, tV.k)(th … [truncated]
```

#### 91. `bundles/preprod.bloxd.io/chunks/js/310.js` (Changed code · before: `L768-L769` → after: `L592-L593`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-b2a5a8703a3b9bd13f03b042e5852012dc1fe3bac222f9f8c6c3525548a961e6R592) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-b2a5a8703a3b9bd13f03b042e5852012dc1fe3bac222f9f8c6c3525548a961e6) · [After (L592-L593)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/310.js#L592-L593) · [Before (L768-L769)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/310.js#L768-L769)

```diff
-         get alphaModes() {
-           return this._alphaMode
+         xJ() {
+           return this._scene
```

#### 92. `bundles/preprod.bloxd.io/chunks/js/310.js` (Changed code · before: `L771-L773` → after: `L595-L596`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-b2a5a8703a3b9bd13f03b042e5852012dc1fe3bac222f9f8c6c3525548a961e6R595) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-b2a5a8703a3b9bd13f03b042e5852012dc1fe3bac222f9f8c6c3525548a961e6) · [After (L595-L596)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/310.js#L595-L596) · [Before (L771-L773)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/310.js#L771-L773)

```diff
-         setAlphaMode(jF) {
-           let pF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
-           this._alphaMode[pF] !== jF && (this._alphaMode[pF] = jF, this.AHF(FF.TextureDirtyFlag))
+         QL() {
+           return this._scene.QL()
```

#### 93. `bundles/preprod.bloxd.io/chunks/js/310.js` (Changed code · before: `L775-L776` → after: `L598-L602`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-b2a5a8703a3b9bd13f03b042e5852012dc1fe3bac222f9f8c6c3525548a961e6R598) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-b2a5a8703a3b9bd13f03b042e5852012dc1fe3bac222f9f8c6c3525548a961e6) · [After (L598-L602)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/310.js#L598-L602) · [Before (L775-L776)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/310.js#L775-L776)

```diff
-         set needDepthPrePass(FF) {
-           this._needDepthPrePass !== FF && (this._needDepthPrePass = FF, this._needDepthPrePass && (this.checkReadyOnEveryCall = !0))
+         addBehavior(VV) {
+           let XV = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
+           return -1 !== this._behaviors.indexOf(VV) || (VV.init(), this._scene.isLoading && !XV ? this._scene.onDataLoadedObservable.addOnce((() => {
+             this._behaviors.includes(VV) && VV.attach(this)
+           })) : VV.attach(this), this._behaviors.push(VV)), this
```

#### 94. `bundles/preprod.bloxd.io/chunks/js/310.js` (Changed code · before: `L778-L779` → after: `L604-L606`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-b2a5a8703a3b9bd13f03b042e5852012dc1fe3bac222f9f8c6c3525548a961e6R604) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-b2a5a8703a3b9bd13f03b042e5852012dc1fe3bac222f9f8c6c3525548a961e6) · [After (L604-L606)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/310.js#L604-L606) · [Before (L778-L779)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/310.js#L778-L779)

```diff
-         get needDepthPrePass() {
-           return this._needDepthPrePass
+         removeBehavior(VV) {
+           const XV = this._behaviors.indexOf(VV);
+           return -1 === XV || (this._behaviors.splice(XV, 1), VV.detach()), this
```

#### 95. `bundles/preprod.bloxd.io/chunks/js/310.js` (Changed code · before: `L781-L782` → after: `L608-L609`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-b2a5a8703a3b9bd13f03b042e5852012dc1fe3bac222f9f8c6c3525548a961e6R608) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-b2a5a8703a3b9bd13f03b042e5852012dc1fe3bac222f9f8c6c3525548a961e6) · [After (L608-L609)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/310.js#L608-L609) · [Before (L781-L782)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/310.js#L781-L782)

```diff
-         get isPrePassCapable() {
-           return !1
+         get behaviors() {
+           return this._behaviors
```

#### 96. `bundles/preprod.bloxd.io/chunks/js/310.js` (Changed code · before: `L784-L847` → after: `L611-L614`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-b2a5a8703a3b9bd13f03b042e5852012dc1fe3bac222f9f8c6c3525548a961e6R611) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-b2a5a8703a3b9bd13f03b042e5852012dc1fe3bac222f9f8c6c3525548a961e6) · [After (L611-L614)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/310.js#L611-L614) · [Before (L784-L847)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/310.js#L784-L847)

```diff
-         set fogEnabled(jF) {
-           this._fogEnabled !== jF && (this._fogEnabled = jF, this.AHF(FF.MiscDirtyFlag))
-         }
-         get fogEnabled() {
-           return this._fogEnabled
-         }
-         get wireframe() {
-           switch (this._fillMode) {
-             case FF.WireFrameFillMode:
-             case FF.LineListDrawMode:
-             case FF.LineLoopDrawMode:
-             case FF.LineStripDrawMode:
-               return !0
-           }
-           return this._scene.forceWireframe
-         }
- ... (48 more removed lines; see GitHub link above)
+         getBehaviorByName(VV) {
+           for (const XV of this._behaviors)
+             if (XV.name === VV) return XV;
+           return null
```

#### 97. `bundles/preprod.bloxd.io/chunks/js/310.js` (Changed code · before: `L849-L850` → after: `L616-L617`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-b2a5a8703a3b9bd13f03b042e5852012dc1fe3bac222f9f8c6c3525548a961e6R616) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-b2a5a8703a3b9bd13f03b042e5852012dc1fe3bac222f9f8c6c3525548a961e6) · [After (L616-L617)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/310.js#L616-L617) · [Before (L849-L850)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/310.js#L849-L850)

```diff
-         toString(FF) {
-           return "Name: " + this.name
+         getWorldMatrix() {
+           return this._currentRenderId !== this._scene.getRenderId() && this.computeWorldMatrix(), this._worldMatrix
```

#### 98. `bundles/preprod.bloxd.io/chunks/js/310.js` (Changed code · before: `L852-L853` → after: `L619-L620`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-b2a5a8703a3b9bd13f03b042e5852012dc1fe3bac222f9f8c6c3525548a961e6R619) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-b2a5a8703a3b9bd13f03b042e5852012dc1fe3bac222f9f8c6c3525548a961e6) · [After (L619-L620)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/310.js#L619-L620) · [Before (L852-L853)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/310.js#L852-L853)

```diff
-         getClassName() {
-           return "Material"
+         _getWorldMatrixDeterminant() {
+           return this._worldMatrixDeterminantIsDirty && (this._worldMatrixDeterminantIsDirty = !1, this._worldMatrixDeterminant = this._worldMatrix.determinant()), this._worldMatrixDeterminant
```

#### 99. `bundles/preprod.bloxd.io/chunks/js/310.js` (Changed code · before: `L855-L856` → after: `L622-L623`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-b2a5a8703a3b9bd13f03b042e5852012dc1fe3bac222f9f8c6c3525548a961e6R622) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-b2a5a8703a3b9bd13f03b042e5852012dc1fe3bac222f9f8c6c3525548a961e6) · [After (L622-L623)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/310.js#L622-L623) · [Before (L855-L856)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/310.js#L855-L856)

```diff
-         get _isMaterial() {
-           return !0
+         get worldMatrixFromCache() {
+           return this._worldMatrix
```

#### 100. `bundles/preprod.bloxd.io/chunks/js/310.js` (Changed code · before: `L858-L859` → after: `L625-L626`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-b2a5a8703a3b9bd13f03b042e5852012dc1fe3bac222f9f8c6c3525548a961e6R625) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-b2a5a8703a3b9bd13f03b042e5852012dc1fe3bac222f9f8c6c3525548a961e6) · [After (L625-L626)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/310.js#L625-L626) · [Before (L858-L859)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/310.js#L858-L859)

```diff
-         get isFrozen() {
-           return this.checkReadyOnlyOnce
+         _initCache() {
+           this._cache = {}
```

#### 101. `bundles/preprod.bloxd.io/chunks/js/310.js` (Changed code · before: `L861-L862` → after: `L628-L629`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-b2a5a8703a3b9bd13f03b042e5852012dc1fe3bac222f9f8c6c3525548a961e6R628) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-b2a5a8703a3b9bd13f03b042e5852012dc1fe3bac222f9f8c6c3525548a961e6) · [After (L628-L629)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/310.js#L628-L629) · [Before (L861-L862)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/310.js#L861-L862)

```diff
-         freeze() {
-           this.markDirty(), this.checkReadyOnlyOnce = !0
+         updateCache(VV) {
+           !VV && this.isSynchronized() || this._updateCache()
```

#### 102. `bundles/preprod.bloxd.io/chunks/js/310.js` (Changed code · before: `L864-L865` → after: `L631-L632`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-b2a5a8703a3b9bd13f03b042e5852012dc1fe3bac222f9f8c6c3525548a961e6R631) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-b2a5a8703a3b9bd13f03b042e5852012dc1fe3bac222f9f8c6c3525548a961e6) · [After (L631-L632)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/310.js#L631-L632) · [Before (L864-L865)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/310.js#L864-L865)

```diff
-         unfreeze() {
-           this.markDirty(), this.checkReadyOnlyOnce = !1
+         _getActionManagerForTrigger(VV) {
+           return this.parent ? this.parent._getActionManagerForTrigger(VV, !1) : null
```

#### 103. `bundles/preprod.bloxd.io/chunks/js/310.js` (Changed code · before: `L867` → after: `L634-L635`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-b2a5a8703a3b9bd13f03b042e5852012dc1fe3bac222f9f8c6c3525548a961e6R634) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-b2a5a8703a3b9bd13f03b042e5852012dc1fe3bac222f9f8c6c3525548a961e6) · [After (L634-L635)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/310.js#L634-L635) · [Before (L867)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/310.js#L867)

```diff
-         isReady(FF, jF) {
+         _updateCache(VV) {}
+         _isSynchronized() {
```

#### 104. `bundles/preprod.bloxd.io/chunks/js/310.js` (Changed code · before: `L870-L884` → after: `L638-L639`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-b2a5a8703a3b9bd13f03b042e5852012dc1fe3bac222f9f8c6c3525548a961e6R638) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-b2a5a8703a3b9bd13f03b042e5852012dc1fe3bac222f9f8c6c3525548a961e6) · [After (L638-L639)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/310.js#L638-L639) · [Before (L870-L884)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/310.js#L870-L884)

```diff
-         isReadyForSubMesh(FF, jF, pF) {
-           const HF = jF.materialDefines;
-           return !!HF && (this._eventInfo.isReadyForSubMesh = !0, this._eventInfo.defines = HF, this._callbackPluginEventIsReadyForSubMesh(this._eventInfo), this._eventInfo.isReadyForSubMesh)
-         }
-         getEffect() {
-           return this._drawWrapper.effect
-         }
-         TE() {
-           return this._scene
-         }
-         _getEffectiveOrientation(FF) {
-           return null !== this.sideOrientation ? this.sideOrientation : FF.sideOrientation
-         }
-         get transparencyMode() {
-           return this._transparencyMode
+         _markSyncedWithParent() {
+           this._parentNode && (this._parentUpdateId = this._parentNode._childUpdateId)
```

#### 105. `bundles/preprod.bloxd.io/chunks/js/310.js` (Changed code · before: `L886-L887` → after: `L641-L642`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-b2a5a8703a3b9bd13f03b042e5852012dc1fe3bac222f9f8c6c3525548a961e6R641) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-b2a5a8703a3b9bd13f03b042e5852012dc1fe3bac222f9f8c6c3525548a961e6) · [After (L641-L642)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/310.js#L641-L642) · [Before (L886-L887)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/310.js#L886-L887)

```diff
-         set transparencyMode(FF) {
-           this._transparencyMode = FF
+         isSynchronizedWithParent() {
+           return !this._parentNode || !this._parentNode._isDirty && this._parentUpdateId === this._parentNode._childUpdateId && this._parentNode.isSynchronized()
```

#### 106. `bundles/preprod.bloxd.io/chunks/js/310.js` (Changed code · before: `L889-L890` → after: `L644-L645`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-b2a5a8703a3b9bd13f03b042e5852012dc1fe3bac222f9f8c6c3525548a961e6R644) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-b2a5a8703a3b9bd13f03b042e5852012dc1fe3bac222f9f8c6c3525548a961e6) · [After (L644-L645)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/310.js#L644-L645) · [Before (L889-L890)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/310.js#L889-L890)

```diff
-         get _hasTransparencyMode() {
-           return null != this._transparencyMode
+         isSynchronized() {
+           return !(this._parentNode && !this.isSynchronizedWithParent()) && this._isSynchronized()
```

#### 107. `bundles/preprod.bloxd.io/chunks/js/310.js` (Changed code · before: `L892-L893` → after: `L647-L648`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-b2a5a8703a3b9bd13f03b042e5852012dc1fe3bac222f9f8c6c3525548a961e6R647) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-b2a5a8703a3b9bd13f03b042e5852012dc1fe3bac222f9f8c6c3525548a961e6) · [After (L647-L648)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/310.js#L647-L648) · [Before (L892-L893)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/310.js#L892-L893)

```diff
-         get _transparencyModeIsBlend() {
-           return this._transparencyMode === FF.MATERIAL_ALPHABLEND || this._transparencyMode === FF.MATERIAL_ALPHATESTANDBLEND
+         isReady() {
+           return this._nodeDataStorage._isReady
```

#### 108. `bundles/preprod.bloxd.io/chunks/js/310.js` (Changed code · before: `L895-L896` → after: `L650-L651`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-b2a5a8703a3b9bd13f03b042e5852012dc1fe3bac222f9f8c6c3525548a961e6R650) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-b2a5a8703a3b9bd13f03b042e5852012dc1fe3bac222f9f8c6c3525548a961e6) · [After (L650-L651)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/310.js#L650-L651) · [Before (L895-L896)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/310.js#L895-L896)

```diff
-         get _transparencyModeIsTest() {
-           return this._transparencyMode === FF.MATERIAL_ALPHATEST || this._transparencyMode === FF.MATERIAL_ALPHATESTANDBLEND
+         NtV(VV) {
+           return this._currentRenderId = Number.MAX_VALUE, this._isDirty = !0, this
```

#### 109. `bundles/preprod.bloxd.io/chunks/js/310.js` (Changed code · before: `L898-L899` → after: `L653-L654`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-b2a5a8703a3b9bd13f03b042e5852012dc1fe3bac222f9f8c6c3525548a961e6R653) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-b2a5a8703a3b9bd13f03b042e5852012dc1fe3bac222f9f8c6c3525548a961e6) · [After (L653-L654)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/310.js#L653-L654) · [Before (L898-L899)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/310.js#L898-L899)

```diff
-         get _disableAlphaBlending() {
-           return this._transparencyMode === FF.MATERIAL_OPAQUE || this._transparencyMode === FF.MATERIAL_ALPHATEST
+         isEnabled() {
+           return !1 === (!(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0]) ? this._nodeDataStorage._isEnabled : !!this._nodeDataStorage._isEnabled && this._nodeDataStorage._isParentEnabled
```

#### 110. `bundles/preprod.bloxd.io/chunks/js/310.js` (Changed code · before: `L901-L902` → after: `L656-L658`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-b2a5a8703a3b9bd13f03b042e5852012dc1fe3bac222f9f8c6c3525548a961e6R656) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-b2a5a8703a3b9bd13f03b042e5852012dc1fe3bac222f9f8c6c3525548a961e6) · [After (L656-L658)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/310.js#L656-L658) · [Before (L901-L902)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/310.js#L901-L902)

```diff
-         needAlphaBlending() {
-           return this._hasTransparencyMode ? this._transparencyModeIsBlend : !this._disableAlphaBlending && this.alpha < 1
+         _hasEffectiveEnabledStateObservers() {
+           const VV = this._nodeDataStorage._onEffectiveEnabledStateChangedObservable;
+           return !!VV && VV.hasObservers()
```

#### 111. `bundles/preprod.bloxd.io/chunks/js/310.js` (Changed code · before: `L904-L914` → after: `L660-L668`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-b2a5a8703a3b9bd13f03b042e5852012dc1fe3bac222f9f8c6c3525548a961e6R660) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-b2a5a8703a3b9bd13f03b042e5852012dc1fe3bac222f9f8c6c3525548a961e6) · [After (L660-L668)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/310.js#L660-L668) · [Before (L904-L914)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/310.js#L904-L914)

```diff
-         needAlphaBlendingForMesh(FF) {
-           return this._hasTransparencyMode ? this._transparencyModeIsBlend : FF.visibility < 1 || !this._disableAlphaBlending && (FF.hasVertexAlpha || this.needAlphaBlending())
-         }
-         needAlphaTesting() {
-           return !!this._hasTransparencyMode && this._transparencyModeIsTest
-         }
-         needAlphaTestingForMesh(FF) {
-           return this._hasTransparencyMode ? this._transparencyModeIsTest : !this.needAlphaBlendingForMesh(FF) && this.needAlphaTesting()
-         }
-         getAlphaTestTexture() {
-           return null
+         _syncParentEnabledState() {
+           const VV = this._hasEffectiveEnabledStateObservers(),
+             XV = VV ? this.isEnabled() : null;
+           if (this._nodeDataStorage._isParentEnabled = !this._parentNode || this._parentNode.isEnabled(), this._children)
+             for (const PV of this._children) PV._syncParentEnabledState();
+           if (VV) {
+             const VV = this.isEnabled();
+             VV !== XV && this._nodeDataStorage._onEffectiveEnabledStateChangedObservable.notifyObservers(VV)
+           }
```

#### 112. `bundles/preprod.bloxd.io/chunks/js/310.js` (Changed code · before: `L916-L931` → after: `L670-L677`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-b2a5a8703a3b9bd13f03b042e5852012dc1fe3bac222f9f8c6c3525548a961e6R670) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-b2a5a8703a3b9bd13f03b042e5852012dc1fe3bac222f9f8c6c3525548a961e6) · [After (L670-L677)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/310.js#L670-L677) · [Before (L916-L931)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/310.js#L916-L931)

```diff
-         markDirty() {
-           let jF = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
-           const pF = this.TE().meshes;
-           for (const FF of pF)
-             if (FF.hY)
-               for (const pF of FF.hY)
-                 if (pF.rl() === this)
-                   for (const FF of pF._drawWrappers) FF && this._materialContext === FF.materialContext && (FF._wasPreviouslyReady = !1, FF._wasPreviouslyUsingInstances = null, FF._forceRebindOnNextCall = jF);
-           jF && this.AHF(FF.AllDirtyFlag)
-         }
-         _preBind(jF) {
-           let pF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
-           const HF = this._scene.Gl(),
-             oF = (null == pF ? this.sideOrientation : pF) === FF.ClockWiseSideOrientation,
-             vF = jF || this._getDrawWrapper();
-           return (0, ZF.c)(vF) && vF.materialContext && (vF.materialContext.useVertexPulling = this.useVertexPulling), HF.enableEffect(vF), HF.setState(this.backFaceCulling, this.zOffset, !1, oF, this._scene._mirroredCameraPosition ? !this.cullBackFaces : this.cullBackFaces, this … [truncated]
+         bC(VV) {
+           if (this._nodeDataStorage._isEnabled === VV) return;
+           const XV = this._hasEffectiveEnabledStateObservers(),
+             PV = XV ? this.isEnabled() : null;
+           if (this._nodeDataStorage._isEnabled = VV, this._syncParentEnabledState(), this._nodeDataStorage._onEnabledStateChangedObservable.notifyObservers(VV), XV) {
+             const VV = this.isEnabled();
+             VV !== PV && this._nodeDataStorage._onEffectiveEnabledStateChangedObservable.notifyObservers(VV)
+           }
```

#### 113. `bundles/preprod.bloxd.io/chunks/js/310.js` (Changed code · before: `L933-L936` → after: `L679-L680`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-b2a5a8703a3b9bd13f03b042e5852012dc1fe3bac222f9f8c6c3525548a961e6R679) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-b2a5a8703a3b9bd13f03b042e5852012dc1fe3bac222f9f8c6c3525548a961e6) · [After (L679-L680)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/310.js#L679-L680) · [Before (L933-L936)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/310.js#L933-L936)

```diff
-         bind(FF, jF) {}
-         buildUniformLayout() {
-           const FF = this._uniformBuffer;
-           this._eventInfo.ubo = FF, this._callbackPluginEventGeneric(8, this._eventInfo), FF.create(), this._uniformBufferLayoutBuilt = !0
+         isDescendantOf(VV) {
+           return !!this.parent && (this.parent === VV || this.parent.isDescendantOf(VV))
```

#### 114. `bundles/preprod.bloxd.io/chunks/js/310.js` (Changed code · before: `L938-L940` → after: `L682-L689`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-b2a5a8703a3b9bd13f03b042e5852012dc1fe3bac222f9f8c6c3525548a961e6R682) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-b2a5a8703a3b9bd13f03b042e5852012dc1fe3bac222f9f8c6c3525548a961e6) · [After (L682-L689)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/310.js#L682-L689) · [Before (L938-L940)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/310.js#L938-L940)

```diff
-         bindForSubMesh(FF, jF, pF) {
-           const HF = pF._drawWrapper;
-           this._eventInfo.subMesh = pF, this._callbackPluginEventBindForSubMesh(this._eventInfo), HF._forceRebindOnNextCall = !1
+         _getDescendants(VV) {
+           let XV = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
+             PV = arguments.length > 2 ? arguments[2] : void 0;
+           if (this._children)
+             for (let tV = 0; tV < this._children.length; tV++) {
+               const pV = this._children[tV];
+               PV && !PV(pV) || VV.push(pV), XV || pV._getDescendants(VV, !1, PV)
+             }
```

#### 115. `bundles/preprod.bloxd.io/chunks/js/310.js` (Changed code · before: `L942-L944` → after: `L691-L693`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-b2a5a8703a3b9bd13f03b042e5852012dc1fe3bac222f9f8c6c3525548a961e6R691) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-b2a5a8703a3b9bd13f03b042e5852012dc1fe3bac222f9f8c6c3525548a961e6) · [After (L691-L693)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/310.js#L691-L693) · [Before (L942-L944)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/310.js#L942-L944)

```diff
-         bindOnlyWorldMatrix(FF) {}
-         bindView(FF) {
-           this._useUBO ? this._needToBindSceneUbo = !0 : FF.setMatrix("view", this.TE().getViewMatrix())
+         getDescendants(VV, XV) {
+           const PV = [];
+           return this._getDescendants(PV, VV, XV), PV
```

#### 116. `bundles/preprod.bloxd.io/chunks/js/310.js` (Changed code · before: `L946-L947` → after: `L695-L697`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-b2a5a8703a3b9bd13f03b042e5852012dc1fe3bac222f9f8c6c3525548a961e6R695) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-b2a5a8703a3b9bd13f03b042e5852012dc1fe3bac222f9f8c6c3525548a961e6) · [After (L695-L697)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/310.js#L695-L697) · [Before (L946-L947)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/310.js#L946-L947)

```diff
-         bindViewProjection(FF) {
-           this._useUBO ? this._needToBindSceneUbo = !0 : (FF.setMatrix("viewProjection", this.TE().getTransformMatrix()), FF.setMatrix("projection", this.TE().getProjectionMatrix()), FF.setMatrix("inverseProjection", this.TE().getInverseProjectionMatrix()))
+         getChildMeshes(VV, XV) {
+           const PV = [];
+           return this._getDescendants(PV, VV, (VV => (!XV || XV(VV)) && void 0 !== VV.cullingStrategy)), PV
```

#### 117. `bundles/preprod.bloxd.io/chunks/js/310.js` (Changed code · before: `L949-L950` → after: `L699-L701`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-b2a5a8703a3b9bd13f03b042e5852012dc1fe3bac222f9f8c6c3525548a961e6R699) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-b2a5a8703a3b9bd13f03b042e5852012dc1fe3bac222f9f8c6c3525548a961e6) · [After (L699-L701)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/310.js#L699-L701) · [Before (L949-L950)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/310.js#L949-L950)

```diff
-         bindEyePosition(FF, jF) {
-           this._useUBO ? this._needToBindSceneUbo = !0 : this._scene.bindEyePosition(FF, jF)
+         getChildren(VV) {
+           let XV = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
+           return this.getDescendants(XV, VV)
```

#### 118. `bundles/preprod.bloxd.io/chunks/js/310.js` (Changed code · before: `L952-L965` → after: `L703-L704`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-b2a5a8703a3b9bd13f03b042e5852012dc1fe3bac222f9f8c6c3525548a961e6R703) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-b2a5a8703a3b9bd13f03b042e5852012dc1fe3bac222f9f8c6c3525548a961e6) · [After (L703-L704)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/310.js#L703-L704) · [Before (L952-L965)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/310.js#L952-L965)

```diff
-         _afterBind(FF) {
-           let jF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
-           if (this._scene._cachedMaterial = this, this._needToBindSceneUbo && jF && (this._needToBindSceneUbo = !1, (0, sF.w)(jF, this.TE().getSceneUniformBuffer()), this._scene.finalizeSceneUbo()), this._scene._cachedVisibility = FF ? FF.visibility : 1, this._onBindObservable && … [truncated]
-             const FF = this._scene.Gl();
-             this._cachedDepthWriteState = FF.getDepthWrite(), FF.setDepthWrite(!1)
-           }
-           if (this.disableColorWrite) {
-             const FF = this._scene.Gl();
-             this._cachedColorWriteState = FF.getColorWrite(), FF.setColorWrite(!1)
-           }
-           if (0 !== this.depthFunction) {
-             const FF = this._scene.Gl();
-             this._cachedDepthFunctionState = FF.getDepthFunction() || 0, FF.setDepthFunction(this.depthFunction)
-           }
+         _setReady(VV) {
+           VV !== this._nodeDataStorage._isReady && (VV ? (this.onReady && this.onReady(this), this._nodeDataStorage._isReady = !0) : this._nodeDataStorage._isReady = !1)
```

#### 119. `bundles/preprod.bloxd.io/chunks/js/310.js` (Changed code · before: `L967-L972` → after: `L706-L709`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-b2a5a8703a3b9bd13f03b042e5852012dc1fe3bac222f9f8c6c3525548a961e6R706) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-b2a5a8703a3b9bd13f03b042e5852012dc1fe3bac222f9f8c6c3525548a961e6) · [After (L706-L709)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/310.js#L706-L709) · [Before (L967-L972)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/310.js#L967-L972)

```diff
-         unbind() {
-           if (this._scene.getSceneUniformBuffer().unbindEffect(), this._onUnBindObservable && this._onUnBindObservable.notifyObservers(this), 0 !== this.depthFunction) {
-             this._scene.Gl().setDepthFunction(this._cachedDepthFunctionState)
-           }
-           if (this.disableDepthWrite) {
-             this._scene.Gl().setDepthWrite(this._cachedDepthWriteState)
+         getAnimationByName(VV) {
+           for (let XV = 0; XV < this.animations.length; XV++) {
+             const PV = this.animations[XV];
+             if (PV.name === VV) return PV
```

#### 120. `bundles/preprod.bloxd.io/chunks/js/310.js` (Changed code · before: `L990-L996` → after: `L713-L717`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-b2a5a8703a3b9bd13f03b042e5852012dc1fe3bac222f9f8c6c3525548a961e6R713) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-b2a5a8703a3b9bd13f03b042e5852012dc1fe3bac222f9f8c6c3525548a961e6) · [After (L713-L717)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/310.js#L713-L717) · [Before (L990-L996)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/310.js#L990-L996)

```diff
-         _clonePlugins(jF, pF) {
-           const HF = {};
-           if (this._serializePlugins(HF), FF._ParsePlugins(HF, jF, this._scene, pF), this.pluginManager)
-             for (const FF of this.pluginManager._plugins) {
-               const pF = jF.pluginManager.getPlugin(FF.name);
-               pF && FF.copyTo(pF)
-             }
+         createAnimationRange(XV, PV, tV) {
+           if (!this._ranges[XV]) {
+             this._ranges[XV] = VV._AnimationRangeFactory(XV, PV, tV);
+             for (let VV = 0, pV = this.animations.length; VV < pV; VV++) this.animations[VV] && this.animations[VV].createRange(XV, PV, tV)
+           }
```

#### 121. `bundles/preprod.bloxd.io/chunks/js/310.js` (Changed code · before: `L998-L1003` → after: `L719-L733`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-b2a5a8703a3b9bd13f03b042e5852012dc1fe3bac222f9f8c6c3525548a961e6R719) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-b2a5a8703a3b9bd13f03b042e5852012dc1fe3bac222f9f8c6c3525548a961e6) · [After (L719-L733)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/310.js#L719-L733) · [Before (L998-L1003)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/310.js#L998-L1003)

```diff
-         getBindedMeshes() {
-           if (this.meshMap) {
-             const FF = [];
-             for (const jF in this.meshMap) {
-               const pF = this.meshMap[jF];
-               pF && FF.push(pF)
+         deleteAnimationRange(VV) {
+           let XV = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
+           for (let PV = 0, tV = this.animations.length; PV < tV; PV++) this.animations[PV] && this.animations[PV].deleteRange(VV, XV);
+           this._ranges[VV] = null
+         }
+         getAnimationRange(VV) {
+           return this._ranges[VV] || null
+         }
+         clone(XV, PV, tV) {
+           const pV = jV.b.Clone((() => new VV(XV, this.xJ())), this);
+           if (PV && (pV.parent = PV), !tV) {
+             const VV = this.getDescendants(!0);
+             for (let PV = 0; PV < VV.length; PV++) {
+               const tV = VV[PV];
+               tV.clone(XV + "." + tV.name, pV)
```

#### 122. `bundles/preprod.bloxd.io/chunks/js/310.js` (Changed code · before: `L1007-L1093` → after: `L736`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-b2a5a8703a3b9bd13f03b042e5852012dc1fe3bac222f9f8c6c3525548a961e6R736) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-b2a5a8703a3b9bd13f03b042e5852012dc1fe3bac222f9f8c6c3525548a961e6) · [After (L736)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/310.js#L736) · [Before (L1007-L1093)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/310.js#L1007-L1093)

```diff
-           return this._scene.meshes.filter((FF => FF.material === this))
-         }
-         forceCompilation(FF, jF, pF, HF) {
-           const oF = {
-               clipPlane: !1,
-               useInstances: !1,
-               ...pF
-             },
-             vF = this.TE(),
-             WF = this.allowShaderHotSwapping;
-           this.allowShaderHotSwapping = !1;
-           const tF = () => {
-             if (!this._scene || !this._scene.Gl()) return;
-             const pF = vF.clipPlane;
-             if (oF.clipPlane && (vF.clipPlane = new qF.d(0, 0, 0, 1)), this._storeEffectOnSubMeshes) {
-               let pF = !0,
- ... (71 more removed lines; see GitHub link above)
+           return pV
```

#### 123. `bundles/preprod.bloxd.io/chunks/js/310.js` (Changed code · before: `L1095-L1096` → after: `L738-L742`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-b2a5a8703a3b9bd13f03b042e5852012dc1fe3bac222f9f8c6c3525548a961e6R738) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-b2a5a8703a3b9bd13f03b042e5852012dc1fe3bac222f9f8c6c3525548a961e6) · [After (L738-L742)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/310.js#L738-L742) · [Before (L1095-L1096)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/310.js#L1095-L1096)

```diff
-         _markAllSubMeshesAsTexturesAndMiscDirty() {
-           this._markAllSubMeshesAsDirty(FF._TextureAndMiscDirtyCallBack)
+         getAnimationRanges() {
+           const VV = [];
+           let XV;
+           for (XV in this._ranges) VV.push(this._ranges[XV]);
+           return VV
```

#### 124. `bundles/preprod.bloxd.io/chunks/js/310.js` (Changed code · before: `L1098-L1106` → after: `L744-L754`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-b2a5a8703a3b9bd13f03b042e5852012dc1fe3bac222f9f8c6c3525548a961e6R744) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-b2a5a8703a3b9bd13f03b042e5852012dc1fe3bac222f9f8c6c3525548a961e6) · [After (L744-L754)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/310.js#L744-L754) · [Before (L1098-L1106)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/310.js#L1098-L1106)

```diff
-         _checkScenePerformancePriority() {
-           if (0 !== this._scene.performancePriority) {
-             this.checkReadyOnlyOnce = !0;
-             const FF = this._scene.onScenePerformancePriorityChangedObservable.addOnce((() => {
-               this.checkReadyOnlyOnce = !1
-             }));
-             this.aE.add((() => {
-               this._scene.onScenePerformancePriorityChangedObservable.remove(FF)
-             }))
+         beginAnimation(VV, XV, PV, tV) {
+           const pV = this.getAnimationRange(VV);
+           return pV ? this._scene.beginAnimation(this, pV.from, pV.to, XV, PV, tV) : null
+         }
+         serializeAnimationRanges() {
+           const VV = [];
+           for (const XV in this._ranges) {
+             const PV = this._ranges[XV];
+             if (!PV) continue;
+             const tV = {};
+             tV.name = XV, tV.from = PV.from, tV.to = PV.to, VV.push(tV)
```

#### 125. `bundles/preprod.bloxd.io/chunks/js/310.js` (Changed code · before: `L1109-L1110` → after: `L758-L759`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-b2a5a8703a3b9bd13f03b042e5852012dc1fe3bac222f9f8c6c3525548a961e6R758) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-b2a5a8703a3b9bd13f03b042e5852012dc1fe3bac222f9f8c6c3525548a961e6) · [After (L758-L759)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/310.js#L758-L759) · [Before (L1109-L1110)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/310.js#L1109-L1110)

```diff
-         setPrePassRenderer(FF) {
-           return !1
+         computeWorldMatrix(VV) {
+           return this._worldMatrix || (this._worldMatrix = pV.b.Identity()), this._worldMatrix
```

#### 126. `bundles/preprod.bloxd.io/chunks/js/310.js` (Changed code · before: `L1112-L1116` → after: `L761-L765`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-b2a5a8703a3b9bd13f03b042e5852012dc1fe3bac222f9f8c6c3525548a961e6R761) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-b2a5a8703a3b9bd13f03b042e5852012dc1fe3bac222f9f8c6c3525548a961e6) · [After (L761-L765)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/310.js#L761-L765) · [Before (L1112-L1116)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/310.js#L1112-L1116)

```diff
-         dispose(FF, jF, pF) {
-           const HF = this.TE();
-           if (HF.stopAnimation(this), HF.freeProcessedMaterials(), HF.removeMaterial(this), this._eventInfo.forceDisposeTextures = jF, this._callbackPluginEventGeneric(2, this._eventInfo), this._parentContainer) {
-             const FF = this._parentContainer.materials.indexOf(this);
-             FF > -1 && this._parentContainer.materials.splice(FF, 1), this._parentContainer = null
+         dispose(VV) {
+           let XV = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
+           if (this._nodeDataStorage._isDisposed = !0, !VV) {
+             const PV = this.getDescendants(!0);
+             for (const tV of PV) tV.dispose(VV, XV)
```

#### 127. `bundles/preprod.bloxd.io/chunks/js/310.js` (Changed code · before: `L1118-L1144` → after: `L767-L776`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-b2a5a8703a3b9bd13f03b042e5852012dc1fe3bac222f9f8c6c3525548a961e6R767) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-b2a5a8703a3b9bd13f03b042e5852012dc1fe3bac222f9f8c6c3525548a961e6) · [After (L767-L776)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/310.js#L767-L776) · [Before (L1118-L1144)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/310.js#L1118-L1144)

```diff
-           if (!0 !== pF)
-             if (this.meshMap)
-               for (const oF in this.meshMap) {
-                 const FF = this.meshMap[oF];
-                 this._disposeMeshResources(FF)
-               } else {
-                 const FF = HF.meshes;
-                 for (const jF of FF) this._disposeMeshResources(jF)
-               }
-           this._uniformBuffer.dispose(), this._drawWrapper.effect && (this._storeEffectOnSubMeshes || this._drawWrapper.effect.dispose(), this._drawWrapper.effect = null), this.metadata = null, this.aE.notifyObservers(this), this.aE.clear(), this._onBindObservable && this._onBind … [truncated]
-         }
-         _disposeMeshResources(FF) {
-           if (!FF) return;
-           const jF = FF.geometry,
-             pF = FF._internalAbstractMeshDataInfo._materialForRenderPass;
-           if (this._storeEffectOnSubMeshes) {
- ... (11 more removed lines; see GitHub link above)
+           this.parent ? this.parent = null : this._removeFromSceneRootNodes(), this.HJ.notifyObservers(this), this.HJ.clear(), this.onEnabledStateChangedObservable.clear(), this._nodeDataStorage._onEffectiveEnabledStateChangedObservable?.clear(), this.onClonedObservable.clear();
+           for (const PV of this._behaviors) PV.detach();
+           this._behaviors.length = 0, this.metadata = null
+         }
+         static ParseAnimationRanges(VV, XV, PV) {
+           if (XV.Lw)
+             for (let tV = 0; tV < XV.Lw.length; tV++) {
+               const PV = XV.Lw[tV];
+               VV.createAnimationRange(PV.name, PV.from, PV.to)
+             }
```

#### 128. `bundles/preprod.bloxd.io/chunks/js/310.js` (Changed code · before: `L1146-L1173` → after: `L778-L796`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-b2a5a8703a3b9bd13f03b042e5852012dc1fe3bac222f9f8c6c3525548a961e6R778) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-b2a5a8703a3b9bd13f03b042e5852012dc1fe3bac222f9f8c6c3525548a961e6) · [After (L778-L796)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/310.js#L778-L796) · [Before (L1146-L1173)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/310.js#L1146-L1173)

```diff
-         serialize() {
-           const FF = iF.b.Serialize(this);
-           return FF.stencil = this.stencil.serialize(), FF.uniqueId = this.uniqueId, this._serializePlugins(FF), FF
-         }
-         _serializePlugins(FF) {
-           if (FF.plugins = {}, this.pluginManager)
-             for (const jF of this.pluginManager._plugins) jF.doNotSerialize || (FF.plugins[jF.getClassName()] = jF.serialize())
-         }
-         static ParseAlphaMode(FF, jF) {
-           void 0 !== FF._alphaMode ? jF._alphaMode = Array.isArray(FF._alphaMode) ? [...FF._alphaMode] : [FF._alphaMode] : void 0 !== FF.alphaMode ? jF._alphaMode = Array.isArray(FF.alphaMode) ? [...FF.alphaMode] : [FF.alphaMode] : jF._alphaMode = [2]
-         }
-         static Parse(jF, pF, HF) {
-           if (jF.customType) {
-             if ("BABYLON.PBRMaterial" === jF.customType && jF.overloadedAlbedo && (jF.customType = "BABYLON.LegacyPBRMaterial", !BABYLON.LegacyPBRMaterial)) return CF.e.Error("Your scene is trying to load a legacy version of the PBRMaterial, please, include it from the materials  … [truncated]
-           } else jF.customType = "BABYLON.StandardMaterial";
-           const oF = vF.l.Instantiate(jF.customType).Parse(jF, pF, HF);
- ... (12 more removed lines; see GitHub link above)
+         getHierarchyBoundingVectors() {
+           let VV, XV, PV = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0],
+             tV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
+           this.xJ().incrementRenderId(), this.computeWorldMatrix(!0);
+           const fV = this;
+           if (fV.oR && fV.YF) {
+             const PV = fV.oR();
+             VV = PV.boundingBox.minimumWorld.clone(), XV = PV.boundingBox.maximumWorld.clone()
+           } else VV = new pV.o(Number.MAX_VALUE, Number.MAX_VALUE, Number.MAX_VALUE), XV = new pV.o(-Number.MAX_VALUE, -Number.MAX_VALUE, -Number.MAX_VALUE);
+           if (PV) {
+             const PV = this.getDescendants(!1);
+             for (const fV of PV) {
+               const PV = fV;
+               if (PV.computeWorldMatrix(!0), tV && !tV(PV)) continue;
+               if (!PV.oR || 0 === PV.getTotalVertices()) continue;
+               const IV = PV.oR().boundingBox,
+ ... (3 more added lines; see GitHub link above)
```

#### 129. `bundles/preprod.bloxd.io/chunks/js/310.js` (Changed code · before: `L1178-L1210` → after: `L806-L808`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-b2a5a8703a3b9bd13f03b042e5852012dc1fe3bac222f9f8c6c3525548a961e6R806) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-b2a5a8703a3b9bd13f03b042e5852012dc1fe3bac222f9f8c6c3525548a961e6) · [After (L806-L808)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/310.js#L806-L808) · [Before (L1178-L1210)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/310.js#L1178-L1210)

```diff
-         jF = [(0, oF.I)()], pF = [(0, oF.I)()], yF = [(0, oF.I)()], JF = [(0, oF.I)()], RF = [(0, oF.I)()], DF = [(0, oF.I)()], hF = [(0, oF.I)()], bF = [(0, oF.I)("alpha")], OF = [(0, oF.I)("backFaceCulling")], YF = [(0, oF.I)("textureRepetitionMode")], XF = [(0, oF.I)("textureR … [truncated]
-           kind: "getter",
-           name: "pointsCloud",
-           static: !1,
-           private: !1,
-           access: {
-             has: FF => "pointsCloud" in FF,
-             get: FF => FF.pointsCloud
-           },
-           metadata: vF
-         }, null, SF), (0, HF.i)(FF, null, AF, {
-           kind: "getter",
-           name: "fillMode",
-           static: !1,
-           private: !1,
-           access: {
- ... (17 more removed lines; see GitHub link above)
+         XV = [(0, fV.K)()], PV = [(0, fV.K)()], cV = [(0, fV.K)()], bV = [(0, fV.K)()], kV = [(0, fV.K)()], (0, tV.j)(null, null, XV, {
+           kind: "field",
+           name: "name",
```

#### 130. `bundles/preprod.bloxd.io/chunks/js/310.js` (Changed code · before: `L1214-L1215` → after: `L812-L816`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-b2a5a8703a3b9bd13f03b042e5852012dc1fe3bac222f9f8c6c3525548a961e6R812) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-b2a5a8703a3b9bd13f03b042e5852012dc1fe3bac222f9f8c6c3525548a961e6) · [After (L812-L816)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/310.js#L812-L816) · [Before (L1214-L1215)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/310.js#L1214-L1215)

```diff
-             has: FF => "transparencyMode" in FF,
-             get: FF => FF.transparencyMode
+             has: VV => "name" in VV,
+             get: VV => VV.name,
+             set: (VV, XV) => {
+               VV.name = XV
+             }
```

#### 131. `bundles/preprod.bloxd.io/chunks/js/310.js` (Changed code · before: `L1218` → after: `L819`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-b2a5a8703a3b9bd13f03b042e5852012dc1fe3bac222f9f8c6c3525548a961e6R819) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-b2a5a8703a3b9bd13f03b042e5852012dc1fe3bac222f9f8c6c3525548a961e6) · [After (L819)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/310.js#L819) · [Before (L1218)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/310.js#L1218)

```diff
-         }, null, SF), (0, HF.i)(null, null, jF, {
+         }, LV, TV), (0, tV.j)(null, null, PV, {
```

#### 132. `bundles/preprod.bloxd.io/chunks/js/310.js` (Changed code · before: `L1231` → after: `L832`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-b2a5a8703a3b9bd13f03b042e5852012dc1fe3bac222f9f8c6c3525548a961e6R832) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-b2a5a8703a3b9bd13f03b042e5852012dc1fe3bac222f9f8c6c3525548a961e6) · [After (L832)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/310.js#L832) · [Before (L1231)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/310.js#L1231)

```diff
-         }, wF, cF), (0, HF.i)(null, null, pF, {
+         }, wV, nV), (0, tV.j)(null, null, cV, {
```

#### 133. `bundles/preprod.bloxd.io/chunks/js/310.js` (Changed code · before: `L1244-L1296` → after: `L845`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-b2a5a8703a3b9bd13f03b042e5852012dc1fe3bac222f9f8c6c3525548a961e6R845) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-b2a5a8703a3b9bd13f03b042e5852012dc1fe3bac222f9f8c6c3525548a961e6) · [After (L845)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/310.js#L845) · [Before (L1244-L1296)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/310.js#L1244-L1296)

```diff
-         }, uF, rF), (0, HF.i)(null, null, yF, {
-           kind: "field",
-           name: "name",
-           static: !1,
-           private: !1,
-           access: {
-             has: FF => "name" in FF,
-             get: FF => FF.name,
-             set: (FF, jF) => {
-               FF.name = jF
-             }
-           },
-           metadata: vF
-         }, kF, PF), (0, HF.i)(null, null, JF, {
-           kind: "field",
-           name: "metadata",
- ... (37 more removed lines; see GitHub link above)
+         }, eV, sV), (0, tV.j)(null, null, bV, {
```

#### 134. `bundles/preprod.bloxd.io/chunks/js/310.js` (Changed code · before: `L1309-L1530` → after: `L858`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-b2a5a8703a3b9bd13f03b042e5852012dc1fe3bac222f9f8c6c3525548a961e6R858) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-b2a5a8703a3b9bd13f03b042e5852012dc1fe3bac222f9f8c6c3525548a961e6) · [After (L858)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/310.js#L858) · [Before (L1309-L1530)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/310.js#L1309-L1530)

```diff
-         }, vj, Wj), (0, HF.i)(null, null, bF, {
-           kind: "field",
-           name: "_alpha",
-           static: !1,
-           private: !1,
-           access: {
-             has: FF => "_alpha" in FF,
-             get: FF => FF._alpha,
-             set: (FF, jF) => {
-               FF._alpha = jF
-             }
-           },
-           metadata: vF
-         }, tj, Kj), (0, HF.i)(null, null, OF, {
-           kind: "field",
-           name: "_backFaceCulling",
- ... (206 more removed lines; see GitHub link above)
+         }, YV, UV), (0, tV.j)(null, null, kV, {
```

#### 135. `bundles/preprod.bloxd.io/chunks/js/310.js` (Changed code · before: `L1532` → after: `L860`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-b2a5a8703a3b9bd13f03b042e5852012dc1fe3bac222f9f8c6c3525548a961e6R860) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-b2a5a8703a3b9bd13f03b042e5852012dc1fe3bac222f9f8c6c3525548a961e6) · [After (L860)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/310.js#L860) · [Before (L1532)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/310.js#L1532)

```diff
-           name: "_isVertexOutputInvariant",
+           name: "metadata",
```

#### 136. `bundles/preprod.bloxd.io/chunks/js/310.js` (Changed code · before: `L1536-L1537` → after: `L864-L865`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-b2a5a8703a3b9bd13f03b042e5852012dc1fe3bac222f9f8c6c3525548a961e6R864) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-b2a5a8703a3b9bd13f03b042e5852012dc1fe3bac222f9f8c6c3525548a961e6) · [After (L864-L865)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/310.js#L864-L865) · [Before (L1536-L1537)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/310.js#L1536-L1537)

```diff
-             has: FF => "_isVertexOutputInvariant" in FF,
-             get: FF => FF._isVertexOutputInvariant,
+             has: VV => "metadata" in VV,
+             get: VV => VV.metadata,
```

#### 137. `bundles/preprod.bloxd.io/chunks/js/310.js` (Changed code · before: `L1539` → after: `L867`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-b2a5a8703a3b9bd13f03b042e5852012dc1fe3bac222f9f8c6c3525548a961e6R867) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-b2a5a8703a3b9bd13f03b042e5852012dc1fe3bac222f9f8c6c3525548a961e6) · [After (L867)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/310.js#L867) · [Before (L1539)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/310.js#L1539)

```diff
-               FF._isVertexOutputInvariant = jF
+               VV.metadata = XV
```

#### 138. `bundles/preprod.bloxd.io/chunks/js/310.js` (Changed code · before: `L1549-L2648` → after: `L877-L880`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-b2a5a8703a3b9bd13f03b042e5852012dc1fe3bac222f9f8c6c3525548a961e6R877) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-b2a5a8703a3b9bd13f03b042e5852012dc1fe3bac222f9f8c6c3525548a961e6) · [After (L877-L880)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/310.js#L877-L880) · [Before (L1549-L2648)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/310.js#L1549-L2648)

```diff
-       })(), FF.TriangleFillMode = 0, FF.WireFrameFillMode = 1, FF.PointFillMode = 2, FF.PointListDrawMode = 3, FF.LineListDrawMode = 4, FF.LineLoopDrawMode = 5, FF.LineStripDrawMode = 6, FF.TriangleStripDrawMode = 7, FF.TriangleFanDrawMode = 8, FF.ClockWiseSideOrientation = 0, FF … [truncated]
-         FF._FresnelDirtyCallBack(jF), FF._MiscDirtyCallBack(jF)
-       }, FF._TextureAndMiscDirtyCallBack = jF => {
-         FF._TextureDirtyCallBack(jF), FF._MiscDirtyCallBack(jF)
-       }, FF._DirtyCallbackArray = [], FF._RunDirtyCallBacks = jF => {
-         for (const pF of FF._DirtyCallbackArray) pF(jF)
-       }, FF
-     })();
-     Object.getOwnPropertyDescriptor(JF.prototype, "pluginManager") || Object.defineProperty(JF.prototype, "pluginManager", (0, yF.h)("Material", "pluginManager"))
-   },
-   43127: (FF, jF, pF) => {
-     pF.d(jF, {
-       b: () => oF
-     });
-     var HF = pF(42709);
-     class oF {
- ... (1084 more removed lines; see GitHub link above)
+       })(), VV._AnimationRangeFactory = (VV, XV, PV) => {
+         throw (0, gV.l)("AnimationRange")
+       }, VV._NodeConstructors = {}, VV
+     })()
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/311.js` (pvr3rl.a3e107be → e4gpbt.0c8acc4d)

- **File**: `bundles/preprod.bloxd.io/chunks/js/311.js` (43 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-61d6e7084cda14d66719d12d78ea53e9eea6acadc5459fe32bbca712e606551d)

#### 1. `bundles/preprod.bloxd.io/chunks/js/311.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-61d6e7084cda14d66719d12d78ea53e9eea6acadc5459fe32bbca712e606551dR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-61d6e7084cda14d66719d12d78ea53e9eea6acadc5459fe32bbca712e606551d) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/311.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/311.js#L4)

```diff
-   54988: (FF, jF, pF) => {
+   44186: (VV, XV, PV) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/311.js` (Changed code · before: `L8-L38` → after: `L8-L117`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-61d6e7084cda14d66719d12d78ea53e9eea6acadc5459fe32bbca712e606551dR8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-61d6e7084cda14d66719d12d78ea53e9eea6acadc5459fe32bbca712e606551d) · [After (L8-L117)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/311.js#L8-L117) · [Before (L8-L38)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/311.js#L8-L38)

```diff
-     class HF {}
-     HF.AUTOSAMPLERSUFFIX = "Sampler", HF.DISABLEUA = "#define DISABLE_UNIFORMITY_ANALYSIS", HF.ALPHA_DISABLE = 0, HF.ALPHA_ADD = 1, HF.ALPHA_COMBINE = 2, HF.ALPHA_SUBTRACT = 3, HF.ALPHA_MULTIPLY = 4, HF.ALPHA_MAXIMIZED = 5, HF.ALPHA_ONEONE = 6, HF.ALPHA_PREMULTIPLIED = 7, HF.ALPH … [truncated]
-   },
-   54969: (FF, jF, pF) => {
-     pF.d(jF, {
-       b: () => KF
-     });
-     var HF = pF(42813),
-       oF = pF(42815),
-       vF = pF(39410),
-       WF = pF(43046),
-       tF = pF(43017);
-     let KF = (() => {
-       var FF;
-       let jF, pF, KF, zF, CF = WF.d,
-         qF = [];
- ... (15 more removed lines; see GitHub link above)
+     var tV = PV(43335),
+       pV = PV(43343),
+       fV = PV(39997),
+       IV = PV(39969),
+       SV = PV(40003),
+       gV = PV(43549),
+       jV = PV(43717),
+       ZV = PV(43506),
+       cV = PV(43247),
+       bV = PV(39975);
+     class kV {
+       constructor() {
+         this._zoomStopsAnimation = !1, this._idleRotationSpeed = .05, this._idleRotationWaitTime = 2e3, this._idleRotationSpinupTime = 2e3, this.targetAlpha = null, this._attachedCamera = null, this._isPointerDown = !1, this._lastFrameTime = null, this._lastInteractionTime = -1 / … [truncated]
+       }
+       get name() {
+         return "AutoRotation"
+ ... (94 more added lines; see GitHub link above)
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/311.js` (Changed code · before: `L40-L41` → after: `L119-L281`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-61d6e7084cda14d66719d12d78ea53e9eea6acadc5459fe32bbca712e606551dR119) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-61d6e7084cda14d66719d12d78ea53e9eea6acadc5459fe32bbca712e606551d) · [After (L119-L281)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/311.js#L119-L281) · [Before (L40-L41)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/311.js#L40-L41)

```diff
-         get direction() {
-           return this._direction
+         return VV >= .5 ? .5 * (1 - this.easeInCore(2 * (1 - VV))) + .5 : .5 * this.easeInCore(2 * VV)
+       }
+     }
+     LV.EASINGMODE_EASEIN = 0, LV.EASINGMODE_EASEOUT = 1, LV.EASINGMODE_EASEINOUT = 2;
+     var TV = PV(44199);
+     class wV {
+       constructor() {
+         this.transitionDuration = 450, this.lowerRadiusTransitionRange = 2, this.upperRadiusTransitionRange = -2, this._autoTransitionRange = !1, this._attachedCamera = null, this._radiusIsAnimating = !1, this._radiusBounceTransition = null, this._animatables = new Array
+       }
+       get name() {
+         return "Bouncing"
+       }
+       get autoTransitionRange() {
+         return this._autoTransitionRange
+       }
+       set autoTransitionRange(VV) {
+ ... (147 more added lines; see GitHub link above)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/311.js` (Changed code · before: `L43-L44` → after: `L283-L296`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-61d6e7084cda14d66719d12d78ea53e9eea6acadc5459fe32bbca712e606551dR283) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-61d6e7084cda14d66719d12d78ea53e9eea6acadc5459fe32bbca712e606551d) · [After (L283-L296)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/311.js#L283-L296) · [Before (L43-L44)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/311.js#L43-L44)

```diff
-         set direction(FF) {
-           this._setDirection(FF)
+         this.zoomOnBoundingInfo(tV, pV, XV, PV)
+       }
+       zoomOnBoundingInfo(VV, XV) {
+         let PV, tV = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
+           pV = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null;
+         if (!this._attachedCamera) return !1;
+         const fV = VV.y,
+           SV = fV + (XV.y - fV) * this._positionScale,
+           gV = XV.subtract(VV).scale(.5);
+         if (!isFinite(SV)) return !1;
+         if (tV) PV = new IV.o(0, SV, 0);
+         else {
+           const XV = VV.add(gV);
+           PV = new IV.o(XV.x, SV, XV.z)
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/311.js` (Changed code · before: `L46-L47` → after: `L298-L308`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-61d6e7084cda14d66719d12d78ea53e9eea6acadc5459fe32bbca712e606551dR298) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-61d6e7084cda14d66719d12d78ea53e9eea6acadc5459fe32bbca712e606551d) · [After (L298-L308)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/311.js#L298-L308) · [Before (L46-L47)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/311.js#L46-L47)

```diff
-         get shadowMinZ() {
-           return this._shadowMinZ
+         this._vectorTransition || (this._vectorTransition = TV.e.CreateAnimation("target", TV.e.ANIMATIONTYPE_VECTOR3, 60, nV.EasingFunction)), this._betaIsAnimating = !0;
+         let jV = TV.e.TransitionTo("target", PV, this._attachedCamera, this._attachedCamera.xJ(), 60, this._vectorTransition, this._framingTime);
+         jV && this._animatables.push(jV);
+         let ZV = 0;
+         if (this._mode === nV.FitFrustumSidesMode) {
+           const PV = this._calculateLowerRadiusFromModelBoundingSphere(VV, XV);
+           this.autoCorrectCameraLimitsAndSensibility && (this._attachedCamera.lowerRadiusLimit = gV.length() + this._attachedCamera.minZ), ZV = PV
+         } else this._mode === nV.IgnoreBoundsSizeMode && (ZV = this._calculateLowerRadiusFromModelBoundingSphere(VV, XV), this.autoCorrectCameraLimitsAndSensibility && null === this._attachedCamera.lowerRadiusLimit && (this._attachedCamera.lowerRadiusLimit = this._attachedCamera. … [truncated]
+         if (this.autoCorrectCameraLimitsAndSensibility) {
+           const PV = XV.subtract(VV).length();
+           this._attachedCamera.panningSensibility = 5e3 / PV, this._attachedCamera.wheelPrecision = 100 / ZV
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/311.js` (Changed code · before: `L49-L50` → after: `L310-L330`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-61d6e7084cda14d66719d12d78ea53e9eea6acadc5459fe32bbca712e606551dR310) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-61d6e7084cda14d66719d12d78ea53e9eea6acadc5459fe32bbca712e606551d) · [After (L310-L330)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/311.js#L310-L330) · [Before (L49-L50)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/311.js#L49-L50)

```diff
-         set shadowMinZ(FF) {
-           this._shadowMinZ = FF, this.forceProjectionMatrixCompute()
+         return this._radiusTransition || (this._radiusTransition = TV.e.CreateAnimation("radius", TV.e.ANIMATIONTYPE_FLOAT, 60, nV.EasingFunction)), jV = TV.e.TransitionTo("radius", ZV, this._attachedCamera, this._attachedCamera.xJ(), 60, this._radiusTransition, this._framingTime … [truncated]
+           this.stopAllAnimations(), pV && pV(), this._attachedCamera && this._attachedCamera.useInputToRestoreState && this._attachedCamera.storeState()
+         })), jV && this._animatables.push(jV), !0
+       }
+       _calculateLowerRadiusFromModelBoundingSphere(VV, XV) {
+         const PV = this._attachedCamera;
+         if (!PV) return 0;
+         let tV = PV._calculateLowerRadiusFromModelBoundingSphere(VV, XV, this._radiusScale);
+         return PV.lowerRadiusLimit && this._mode === nV.IgnoreBoundsSizeMode && (tV = tV < PV.lowerRadiusLimit ? PV.lowerRadiusLimit : tV), PV.upperRadiusLimit && (tV = tV > PV.upperRadiusLimit ? PV.upperRadiusLimit : tV), tV
+       }
+       _maintainCameraAboveGround() {
+         if (this._elevationReturnTime < 0) return;
+         const VV = cV.d.Now - this._lastInteractionTime,
+           XV = .5 * Math.PI - this._defaultElevation,
+           PV = .5 * Math.PI;
+         if (this._attachedCamera && !this._betaIsAnimating && this._attachedCamera.beta > PV && VV >= this._elevationReturnWaitTime) {
+ ... (5 more added lines; see GitHub link above)
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/311.js` (Changed code · before: `L52-L53` → after: `L332-L784`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-61d6e7084cda14d66719d12d78ea53e9eea6acadc5459fe32bbca712e606551dR332) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-61d6e7084cda14d66719d12d78ea53e9eea6acadc5459fe32bbca712e606551d) · [After (L332-L784)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/311.js#L332-L784) · [Before (L52-L53)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/311.js#L52-L53)

```diff
-         get shadowMaxZ() {
-           return this._shadowMaxZ
+       }
+       _clearAnimationLocks() {
+         this._betaIsAnimating = !1
+       }
+       _applyUserInteraction() {
+         this.isUserIsMoving && (this._lastInteractionTime = cV.d.Now, this.stopAllAnimations(), this._clearAnimationLocks())
+       }
+       stopAllAnimations() {
+         for (this._attachedCamera && (this._attachedCamera.animations = []); this._animatables.length;) this._animatables[0] && (this._animatables[0].onAnimationEnd = null, this._animatables[0].stop()), this._animatables.shift()
+       }
+       get isUserIsMoving() {
+         return !!this._attachedCamera && (0 !== this._attachedCamera.inertialAlphaOffset || 0 !== this._attachedCamera.inertialBetaOffset || 0 !== this._attachedCamera.inertialRadiusOffset || 0 !== this._attachedCamera.inertialPanningX || 0 !== this._attachedCamera.inertialPannin … [truncated]
+       }
+     }
+     nV.EasingFunction = new class extends LV {
+       constructor() {
+ ... (437 more added lines; see GitHub link above)
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/311.js` (Changed code · before: `L55-L56` → after: `L786-L787`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-61d6e7084cda14d66719d12d78ea53e9eea6acadc5459fe32bbca712e606551dR786) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-61d6e7084cda14d66719d12d78ea53e9eea6acadc5459fe32bbca712e606551d) · [After (L786-L787)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/311.js#L786-L787) · [Before (L55-L56)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/311.js#L55-L56)

```diff
-         set shadowMaxZ(FF) {
-           this._shadowMaxZ = FF, this.forceProjectionMatrixCompute()
+         get useAltToZoom() {
+           return this._useAltToZoom
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/311.js` (Changed code · before: `L58-L59` → after: `L789-L790`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-61d6e7084cda14d66719d12d78ea53e9eea6acadc5459fe32bbca712e606551dR789) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-61d6e7084cda14d66719d12d78ea53e9eea6acadc5459fe32bbca712e606551d) · [After (L789-L790)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/311.js#L789-L790) · [Before (L58-L59)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/311.js#L58-L59)

```diff
-         computeTransformedInformation() {
-           return !(!this.parent || !this.parent.getWorldMatrix) && (this.transformedPosition || (this.transformedPosition = vF.q.Zero()), vF.q.TransformCoordinatesToRef(this.position, this.parent.getWorldMatrix(), this.transformedPosition), this.direction && (this.transformedDire … [truncated]
+         set useAltToZoom(VV) {
+           this._useAltToZoom = VV, this._applyUseAltToZoomToInputMap()
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/311.js` (Changed code · before: `L61-L62` → after: `L792-L806`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-61d6e7084cda14d66719d12d78ea53e9eea6acadc5459fe32bbca712e606551dR792) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-61d6e7084cda14d66719d12d78ea53e9eea6acadc5459fe32bbca712e606551d) · [After (L792-L806)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/311.js#L792-L806) · [Before (L61-L62)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/311.js#L61-L62)

```diff
-         getDepthScale() {
-           return 50
+         _applyUseAltToZoomToInputMap() {
+           if (!this.camera?.movement) return;
+           const VV = this.camera.movement.input,
+             XV = VV.getEntry("keyboard", "zoom", {
+               modifiers: {
+                 alt: !0
+               }
+             });
+           !this._useAltToZoom && XV ? VV.inputMap.splice(VV.inputMap.indexOf(XV), 1) : this._useAltToZoom && !XV && VV.addEntry({
+             source: "keyboard",
+             modifiers: {
+               alt: !0
+             },
+             interaction: "zoom"
+           })
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/311.js` (Changed code · before: `L64-L65` → after: `L808-L822`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-61d6e7084cda14d66719d12d78ea53e9eea6acadc5459fe32bbca712e606551dR808) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-61d6e7084cda14d66719d12d78ea53e9eea6acadc5459fe32bbca712e606551d) · [After (L808-L822)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/311.js#L808-L822) · [Before (L64-L65)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/311.js#L64-L65)

```diff
-         getShadowDirection(FF) {
-           return this.transformedDirection ? this.transformedDirection : this.direction
+         attachControl(VV) {
+           VV = UV.i.BackCompatCameraNoPreventDefault(arguments), this._onCanvasBlurObserver || (this._scene = this.camera.xJ(), this._engine = this._scene.QL(), this._applyUseAltToZoomToInputMap(), this._onCanvasBlurObserver = this._engine.onCanvasBlurObservable.add((() => {
+             this._keys.length = 0
+           })), this._onKeyboardObserver = this._scene.onKeyboardObservable.add((XV => {
+             const PV = XV.event;
+             if (!PV.metaKey)
+               if (XV.type === OV.e.KEYDOWN) {
+                 if (this._ctrlPressed = PV.ctrlKey, this._altPressed = PV.altKey, -1 !== this.keysUp.indexOf(PV.keyCode) || -1 !== this.keysDown.indexOf(PV.keyCode) || -1 !== this.keysLeft.indexOf(PV.keyCode) || -1 !== this.keysRight.indexOf(PV.keyCode) || -1 !== this.keysReset.i … [truncated]
+                   -1 === this._keys.indexOf(PV.keyCode) && this._keys.push(PV.keyCode), PV.preventDefault && (VV || PV.preventDefault())
+                 }
+               } else if (-1 !== this.keysUp.indexOf(PV.keyCode) || -1 !== this.keysDown.indexOf(PV.keyCode) || -1 !== this.keysLeft.indexOf(PV.keyCode) || -1 !== this.keysRight.indexOf(PV.keyCode) || -1 !== this.keysReset.indexOf(PV.keyCode) || -1 !== this.keysZoomIn.indexOf(PV.k … [truncated]
+               const XV = this._keys.indexOf(PV.keyCode);
+               XV >= 0 && this._keys.splice(XV, 1), PV.preventDefault && (VV || PV.preventDefault())
+             }
+           })))
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/311.js` (Changed code · before: `L67-L68` → after: `L824-L825`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-61d6e7084cda14d66719d12d78ea53e9eea6acadc5459fe32bbca712e606551dR824) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-61d6e7084cda14d66719d12d78ea53e9eea6acadc5459fe32bbca712e606551d) · [After (L824-L825)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/311.js#L824-L825) · [Before (L67-L68)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/311.js#L67-L68)

```diff
-         getAbsolutePosition() {
-           return this.transformedPosition ? this.transformedPosition : this.position
+         detachControl() {
+           this._scene && (this._onKeyboardObserver && this._scene.onKeyboardObservable.remove(this._onKeyboardObserver), this._onCanvasBlurObserver && this._engine.onCanvasBlurObservable.remove(this._onCanvasBlurObserver), this._onKeyboardObserver = null, this._onCanvasBlurObserv … [truncated]
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/311.js` (Changed code · before: `L70-L71` → after: `L827-L848`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-61d6e7084cda14d66719d12d78ea53e9eea6acadc5459fe32bbca712e606551dR827) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-61d6e7084cda14d66719d12d78ea53e9eea6acadc5459fe32bbca712e606551d) · [After (L827-L848)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/311.js#L827-L848) · [Before (L70-L71)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/311.js#L70-L71)

```diff
-         setDirectionToTarget(FF) {
-           return this.direction = vF.q.Normalize(FF.subtract(this.position)), this.direction
+         checkInputs() {
+           if (this._onKeyboardObserver) {
+             const VV = this.camera,
+               XV = VV.movement.input;
+             this._keyboardModifiers.ctrl = this._ctrlPressed, this._keyboardModifiers.alt = this._altPressed;
+             const PV = this._rotateDirection.set(0, 0),
+               tV = this._panDirection.set(0, 0);
+             let pV = 0,
+               fV = 0;
+             for (let IV = 0; IV < this._keys.length; IV++) {
+               const SV = this._keys[IV];
+               if (this._keyboardConditions.key = SV, -1 === this.keysReset.indexOf(SV)) {
+                 const VV = XV.resolveInteraction("keyboard", this._keyboardConditions);
+                 if (VV)
+                   if ("pan" === VV.interaction) fV = Math.max(fV, VV.sensitivity ?? 1 / this.panningSensibility), -1 !== this.keysLeft.indexOf(SV) ? tV.x -= 1 : -1 !== this.keysRight.indexOf(SV) ? tV.x += 1 : -1 !== this.keysUp.indexOf(SV) ? tV.y += 1 : -1 !== this.keysDown.index … [truncated]
+                   else if ("zoom" === VV.interaction) {
+ ... (6 more added lines; see GitHub link above)
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/311.js` (Changed code · before: `L73-L77` → after: `L850-L851`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-61d6e7084cda14d66719d12d78ea53e9eea6acadc5459fe32bbca712e606551dR850) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-61d6e7084cda14d66719d12d78ea53e9eea6acadc5459fe32bbca712e606551d) · [After (L850-L851)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/311.js#L850-L851) · [Before (L73-L77)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/311.js#L73-L77)

```diff
-         getRotation() {
-           this.direction.normalize();
-           const FF = vF.q.Cross(this.direction, tF.e.Y),
-             jF = vF.q.Cross(FF, this.direction);
-           return vF.q.RotationFromAxis(FF, jF, this.direction)
+         getClassName() {
+           return "ArcRotateCameraKeyboardMoveInput"
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/311.js` (Changed code · before: `L79-L80` → after: `L853-L854`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-61d6e7084cda14d66719d12d78ea53e9eea6acadc5459fe32bbca712e606551dR853) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-61d6e7084cda14d66719d12d78ea53e9eea6acadc5459fe32bbca712e606551d) · [After (L853-L854)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/311.js#L853-L854) · [Before (L79-L80)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/311.js#L79-L80)

```diff
-         needCube() {
-           return !1
+         getSimpleName() {
+           return "keyboard"
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/311.js` (Changed code · before: `L82-L83` → after: `L856-L1019`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-61d6e7084cda14d66719d12d78ea53e9eea6acadc5459fe32bbca712e606551dR856) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-61d6e7084cda14d66719d12d78ea53e9eea6acadc5459fe32bbca712e606551d) · [After (L856-L1019)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/311.js#L856-L1019) · [Before (L82-L83)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/311.js#L82-L83)

```diff
-         needProjectionMatrixCompute() {
-           return this._needProjectionMatrixCompute
+       }, (() => {
+         const IV = "function" === typeof Symbol && Symbol.metadata ? Object.create(null) : void 0;
+         XV = [(0, pV.K)()], PV = [(0, pV.K)()], fV = [(0, pV.K)()], SV = [(0, pV.K)()], gV = [(0, pV.K)()], jV = [(0, pV.K)()], ZV = [(0, pV.K)()], cV = [(0, pV.K)()], bV = [(0, pV.K)()], kV = [(0, pV.K)()], LV = [(0, pV.K)()], (0, tV.j)(VV, null, LV, {
+           kind: "getter",
+           name: "useAltToZoom",
+           static: !1,
+           private: !1,
+           access: {
+             has: VV => "useAltToZoom" in VV,
+             get: VV => VV.useAltToZoom
+           },
+           metadata: IV
+         }, null, TV), (0, tV.j)(null, null, XV, {
+           kind: "field",
+           name: "keysUp",
+           static: !1,
+ ... (148 more added lines; see GitHub link above)
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/311.js` (Changed code · before: `L85-L86` → after: `L1021-L1024`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-61d6e7084cda14d66719d12d78ea53e9eea6acadc5459fe32bbca712e606551dR1021) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-61d6e7084cda14d66719d12d78ea53e9eea6acadc5459fe32bbca712e606551d) · [After (L1021-L1024)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/311.js#L1021-L1024) · [Before (L85-L86)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/311.js#L85-L86)

```diff
-         forceProjectionMatrixCompute() {
-           this._needProjectionMatrixCompute = !0
+         _computeDeltaFromMouseWheelLegacyEvent(VV, XV) {
+           let PV;
+           const tV = .01 * VV * this.wheelDeltaPercentage * XV;
+           return PV = VV > 0 ? tV / (1 + this.wheelDeltaPercentage) : tV * (1 + this.wheelDeltaPercentage), PV
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/311.js` (Changed code · before: `L88-L89` → after: `L1026-L1047`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-61d6e7084cda14d66719d12d78ea53e9eea6acadc5459fe32bbca712e606551dR1026) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-61d6e7084cda14d66719d12d78ea53e9eea6acadc5459fe32bbca712e606551d) · [After (L1026-L1047)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/311.js#L1026-L1047) · [Before (L88-L89)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/311.js#L88-L89)

```diff
-         _initCache() {
-           super._initCache(), this._cache.position = vF.q.Zero()
+         attachControl(VV) {
+           VV = UV.i.BackCompatCameraNoPreventDefault(arguments), this._wheel = XV => {
+             if (XV.type !== ZV.e.POINTERWHEEL) return;
+             const PV = XV.event;
+             let tV;
+             const pV = PV.deltaMode === rV.b.DOM_DELTA_LINE ? 40 : 1,
+               fV = -PV.deltaY * pV;
+             if (this.customComputeDeltaFromMouseWheel) tV = this.customComputeDeltaFromMouseWheel(fV, this, PV);
+             else if (this.wheelDeltaPercentage) {
+               if (tV = this._computeDeltaFromMouseWheelLegacyEvent(fV, this.camera.radius), tV > 0) {
+                 const VV = this.zoomToMouseLocation ? this._zoomToMouseRadiusOffset : this.camera.inertialRadiusOffset;
+                 let XV = this.camera.radius,
+                   PV = VV + tV;
+                 for (let tV = 0; tV < 20 && !(XV <= PV) && !(Math.abs(PV * this.camera.inertia) < .001); tV++) XV -= PV, PV *= this.camera.inertia;
+                 XV = (0, SV.Clamp)(XV, 0, Number.MAX_VALUE), tV = this._computeDeltaFromMouseWheelLegacyEvent(fV, XV)
+               }
+ ... (6 more added lines; see GitHub link above)
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/311.js` (Changed code · before: `L91-L92` → after: `L1049-L1050`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-61d6e7084cda14d66719d12d78ea53e9eea6acadc5459fe32bbca712e606551dR1049) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-61d6e7084cda14d66719d12d78ea53e9eea6acadc5459fe32bbca712e606551d) · [After (L1049-L1050)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/311.js#L1049-L1050) · [Before (L91-L92)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/311.js#L91-L92)

```diff
-         _isSynchronized() {
-           return !!this._cache.position.equals(this.position)
+         detachControl() {
+           this._observer && (this.camera.xJ()._inputManager._removeCameraPointerObserver(this._observer), this._observer = null, this._wheel = null)
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/311.js` (Changed code · before: `L94-L95` → after: `L1052-L1059`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-61d6e7084cda14d66719d12d78ea53e9eea6acadc5459fe32bbca712e606551dR1052) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-61d6e7084cda14d66719d12d78ea53e9eea6acadc5459fe32bbca712e606551d) · [After (L1052-L1059)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/311.js#L1052-L1059) · [Before (L94-L95)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/311.js#L94-L95)

```diff
-         computeWorldMatrix(FF) {
-           return !FF && this.isSynchronized() ? (this._currentRenderId = this.TE().getRenderId(), this._worldMatrix) : (this._updateCache(), this._cache.position.wT(this.position), this._worldMatrix || (this._worldMatrix = vF.e.Identity()), vF.e.TranslationToRef(this.position.x,  … [truncated]
+         checkInputs() {
+           if (!this.zoomToMouseLocation) return;
+           const VV = this.camera;
+           if (Math.abs(this._zoomToMouseRadiusOffset) + this._inertialPanning.lengthSquared() + Math.abs(VV.inertialAlphaOffset) + Math.abs(VV.inertialBetaOffset) + Math.abs(VV.inertialRadiusOffset)) {
+             this._updateHitPlane(), VV.target.addInPlace(this._inertialPanning), VV.radius -= this._zoomToMouseRadiusOffset;
+             const XV = VV.movement.getFrameIndependentDecay(VV.inertia);
+             this._inertialPanning.scaleInPlace(XV), this._zoomToMouseRadiusOffset *= XV, this._zeroIfClose(this._inertialPanning), Math.abs(this._zoomToMouseRadiusOffset) < bV.e && (this._zoomToMouseRadiusOffset = 0)
+           }
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/311.js` (Changed code · before: `L97-L98` → after: `L1061-L1062`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-61d6e7084cda14d66719d12d78ea53e9eea6acadc5459fe32bbca712e606551dR1061) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-61d6e7084cda14d66719d12d78ea53e9eea6acadc5459fe32bbca712e606551d) · [After (L1061-L1062)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/311.js#L1061-L1062) · [Before (L97-L98)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/311.js#L97-L98)

```diff
-         getDepthMinZ(FF) {
-           return void 0 !== this.shadowMinZ ? this.shadowMinZ : FF?.minZ || 0
+         getClassName() {
+           return "ArcRotateCameraMouseWheelInput"
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/311.js` (Changed code · before: `L100-L101` → after: `L1064-L1065`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-61d6e7084cda14d66719d12d78ea53e9eea6acadc5459fe32bbca712e606551dR1064) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-61d6e7084cda14d66719d12d78ea53e9eea6acadc5459fe32bbca712e606551d) · [After (L1064-L1065)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/311.js#L1064-L1065) · [Before (L100-L101)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/311.js#L100-L101)

```diff
-         getDepthMaxZ(FF) {
-           return void 0 !== this.shadowMaxZ ? this.shadowMaxZ : FF?.maxZ || 1e4
+         getSimpleName() {
+           return "mousewheel"
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/311.js` (Changed code · before: `L103-L104` → after: `L1067-L1070`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-61d6e7084cda14d66719d12d78ea53e9eea6acadc5459fe32bbca712e606551dR1067) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-61d6e7084cda14d66719d12d78ea53e9eea6acadc5459fe32bbca712e606551d) · [After (L1067-L1070)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/311.js#L1067-L1070) · [Before (L103-L104)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/311.js#L103-L104)

```diff
-         setShadowProjectionMatrix(FF, jF, pF) {
-           return this.customProjectionMatrixBuilder ? this.customProjectionMatrixBuilder(jF, pF, FF) : this._setDefaultShadowProjectionMatrix(FF, jF, pF), this
+         _updateHitPlane() {
+           const VV = this.camera,
+             XV = VV.target.subtract(VV.position);
+           this._hitPlane = KV.d.FromPositionAndNormal(VV.target, XV)
```

#### 24. `bundles/preprod.bloxd.io/chunks/js/311.js` (Changed code · before: `L106-L107` → after: `L1072-L1078`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-61d6e7084cda14d66719d12d78ea53e9eea6acadc5459fe32bbca712e606551dR1072) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-61d6e7084cda14d66719d12d78ea53e9eea6acadc5459fe32bbca712e606551d) · [After (L1072-L1078)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/311.js#L1072-L1078) · [Before (L106-L107)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/311.js#L106-L107)

```diff
-         _syncParentEnabledState() {
-           super._syncParentEnabledState(), this.parent && this.parent.getWorldMatrix || (this.transformedPosition = null, this.transformedDirection = null)
+         _getPosition() {
+           const VV = this.camera,
+             XV = VV.xJ(),
+             PV = XV.createPickingRay(XV.pointerX, XV.pointerY, IV.b.Identity(), VV, !1);
+           0 === VV.targetScreenOffset.x && 0 === VV.targetScreenOffset.y || (this._viewOffset.set(VV.targetScreenOffset.x, VV.targetScreenOffset.y, 0), VV.getViewMatrix().invertToRef(VV._cameraTransformMatrix), this._globalOffset = IV.o.TransformNormal(this._viewOffset, VV._camer … [truncated]
+           let tV = 0;
+           return this._hitPlane && (tV = PV.intersectsPlane(this._hitPlane) ?? 0), PV.origin.addInPlace(PV.direction.scaleInPlace(tV))
```

#### 25. `bundles/preprod.bloxd.io/chunks/js/311.js` (Changed code · before: `L109-L114` → after: `L1080-L1095`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-61d6e7084cda14d66719d12d78ea53e9eea6acadc5459fe32bbca712e606551dR1080) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-61d6e7084cda14d66719d12d78ea53e9eea6acadc5459fe32bbca712e606551d) · [After (L1080-L1095)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/311.js#L1080-L1095) · [Before (L109-L114)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/311.js#L109-L114)

```diff
-         getViewMatrix(FF) {
-           const jF = vF.m.wl[0];
-           let pF = this.position;
-           this.computeTransformedInformation() && (pF = this.transformedPosition), vF.q.NormalizeToRef(this.getShadowDirection(FF), jF), 1 === Math.abs(vF.q.Dot(jF, vF.q.Up())) && (jF.z = 1e-13);
-           const HF = vF.m.wl[1];
-           return pF.addToRef(jF, HF), vF.e.LookAtLHToRef(pF, HF, vF.q.Up(), this._viewMatrix), this._viewMatrix
+         _zoomToMouse(VV) {
+           const XV = this.camera,
+             PV = 1 - XV.inertia,
+             tV = XV.movement.getFrameIndependentInputScale(XV.inertia);
+           if (XV.lowerRadiusLimit) {
+             const pV = XV.lowerRadiusLimit ?? 0;
+             XV.radius - (this._zoomToMouseRadiusOffset + VV * tV) / PV < pV && (VV = ((XV.radius - pV) * PV - this._zoomToMouseRadiusOffset) / tV)
+           }
+           if (XV.upperRadiusLimit) {
+             const pV = XV.upperRadiusLimit ?? 0;
+             XV.radius - (this._zoomToMouseRadiusOffset + VV * tV) / PV > pV && (VV = ((XV.radius - pV) * PV - this._zoomToMouseRadiusOffset) / tV)
+           }
+           const pV = VV / PV / XV.radius,
+             fV = this._getPosition(),
+             SV = IV.l.hL[6];
+           fV.subtractToRef(XV.target, SV), SV.scaleInPlace(pV), SV.scaleInPlace(PV), SV.scaleInPlace(tV), this._inertialPanning.addInPlace(SV), this._zoomToMouseRadiusOffset += VV * tV
```

#### 26. `bundles/preprod.bloxd.io/chunks/js/311.js` (Changed code · before: `L116-L117` → after: `L1097-L1098`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-61d6e7084cda14d66719d12d78ea53e9eea6acadc5459fe32bbca712e606551dR1097) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-61d6e7084cda14d66719d12d78ea53e9eea6acadc5459fe32bbca712e606551d) · [After (L1097-L1098)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/311.js#L1097-L1098) · [Before (L116-L117)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/311.js#L116-L117)

```diff
-         getProjectionMatrix(FF, jF) {
-           return this.setShadowProjectionMatrix(this._projectionMatrix, FF ?? this._viewMatrix, jF ?? []), this._projectionMatrix
+         _zeroIfClose(VV) {
+           Math.abs(VV.x) < bV.e && (VV.x = 0), Math.abs(VV.y) < bV.e && (VV.y = 0), Math.abs(VV.z) < bV.e && (VV.z = 0)
```

#### 27. `bundles/preprod.bloxd.io/chunks/js/311.js` (Changed code · before: `L120-L123` → after: `L1101-L1104`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-61d6e7084cda14d66719d12d78ea53e9eea6acadc5459fe32bbca712e606551dR1101) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-61d6e7084cda14d66719d12d78ea53e9eea6acadc5459fe32bbca712e606551d) · [After (L1101-L1104)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/311.js#L1101-L1104) · [Before (L120-L123)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/311.js#L120-L123)

```diff
-         const vF = "function" === typeof Symbol && Symbol.metadata ? Object.create(CF[Symbol.metadata] ?? null) : void 0;
-         jF = [(0, oF.F)()], pF = [(0, oF.F)()], KF = [(0, oF.I)()], zF = [(0, oF.I)()], (0, HF.i)(FF, null, jF, {
-           kind: "getter",
-           name: "position",
+         const IV = "function" === typeof Symbol && Symbol.metadata ? Object.create(null) : void 0;
+         XV = [(0, pV.K)()], PV = [(0, pV.K)()], fV = [(0, pV.K)()], (0, tV.j)(null, null, XV, {
+           kind: "field",
+           name: "wheelPrecision",
```

#### 28. `bundles/preprod.bloxd.io/chunks/js/311.js` (Changed code · before: `L127-L128` → after: `L1108-L1112`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-61d6e7084cda14d66719d12d78ea53e9eea6acadc5459fe32bbca712e606551dR1108) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-61d6e7084cda14d66719d12d78ea53e9eea6acadc5459fe32bbca712e606551d) · [After (L1108-L1112)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/311.js#L1108-L1112) · [Before (L127-L128)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/311.js#L127-L128)

```diff
-             has: FF => "position" in FF,
-             get: FF => FF.position
+             has: VV => "wheelPrecision" in VV,
+             get: VV => VV.wheelPrecision,
+             set: (VV, XV) => {
+               VV.wheelPrecision = XV
+             }
```

#### 29. `bundles/preprod.bloxd.io/chunks/js/311.js` (Changed code · before: `L131-L133` → after: `L1115-L1117`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-61d6e7084cda14d66719d12d78ea53e9eea6acadc5459fe32bbca712e606551dR1115) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-61d6e7084cda14d66719d12d78ea53e9eea6acadc5459fe32bbca712e606551d) · [After (L1115-L1117)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/311.js#L1115-L1117) · [Before (L131-L133)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/311.js#L131-L133)

```diff
-         }, null, qF), (0, HF.i)(FF, null, pF, {
-           kind: "getter",
-           name: "direction",
+         }, gV, jV), (0, tV.j)(null, null, PV, {
+           kind: "field",
+           name: "zoomToMouseLocation",
```

#### 30. `bundles/preprod.bloxd.io/chunks/js/311.js` (Changed code · before: `L137-L138` → after: `L1121-L1125`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-61d6e7084cda14d66719d12d78ea53e9eea6acadc5459fe32bbca712e606551dR1121) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-61d6e7084cda14d66719d12d78ea53e9eea6acadc5459fe32bbca712e606551d) · [After (L1121-L1125)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/311.js#L1121-L1125) · [Before (L137-L138)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/311.js#L137-L138)

```diff
-             has: FF => "direction" in FF,
-             get: FF => FF.direction
+             has: VV => "zoomToMouseLocation" in VV,
+             get: VV => VV.zoomToMouseLocation,
+             set: (VV, XV) => {
+               VV.zoomToMouseLocation = XV
+             }
```

#### 31. `bundles/preprod.bloxd.io/chunks/js/311.js` (Changed code · before: `L141-L143` → after: `L1128-L1130`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-61d6e7084cda14d66719d12d78ea53e9eea6acadc5459fe32bbca712e606551dR1128) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-61d6e7084cda14d66719d12d78ea53e9eea6acadc5459fe32bbca712e606551d) · [After (L1128-L1130)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/311.js#L1128-L1130) · [Before (L141-L143)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/311.js#L141-L143)

```diff
-         }, null, qF), (0, HF.i)(FF, null, KF, {
-           kind: "getter",
-           name: "shadowMinZ",
+         }, cV, kV), (0, tV.j)(null, null, fV, {
+           kind: "field",
+           name: "wheelDeltaPercentage",
```

#### 32. `bundles/preprod.bloxd.io/chunks/js/311.js` (Changed code · before: `L147-L148` → after: `L1134-L1138`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-61d6e7084cda14d66719d12d78ea53e9eea6acadc5459fe32bbca712e606551dR1134) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-61d6e7084cda14d66719d12d78ea53e9eea6acadc5459fe32bbca712e606551d) · [After (L1134-L1138)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/311.js#L1134-L1138) · [Before (L147-L148)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/311.js#L147-L148)

```diff
-             has: FF => "shadowMinZ" in FF,
-             get: FF => FF.shadowMinZ
+             has: VV => "wheelDeltaPercentage" in VV,
+             get: VV => VV.wheelDeltaPercentage,
+             set: (VV, XV) => {
+               VV.wheelDeltaPercentage = XV
+             }
```

#### 33. `bundles/preprod.bloxd.io/chunks/js/311.js` (Changed code · before: `L151-L161` → after: `L1141`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-61d6e7084cda14d66719d12d78ea53e9eea6acadc5459fe32bbca712e606551dR1141) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-61d6e7084cda14d66719d12d78ea53e9eea6acadc5459fe32bbca712e606551d) · [After (L1141)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/311.js#L1141) · [Before (L151-L161)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/311.js#L151-L161)

```diff
-         }, null, qF), (0, HF.i)(FF, null, zF, {
-           kind: "getter",
-           name: "shadowMaxZ",
-           static: !1,
-           private: !1,
-           access: {
-             has: FF => "shadowMaxZ" in FF,
-             get: FF => FF.shadowMaxZ
-           },
-           metadata: vF
-         }, null, qF), vF && Object.defineProperty(FF, Symbol.metadata, {
+         }, LV, TV), IV && Object.defineProperty(VV, Symbol.metadata, {
```

#### 34. `bundles/preprod.bloxd.io/chunks/js/311.js` (Changed code · before: `L168-L262` → after: `L1148-L1151`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-61d6e7084cda14d66719d12d78ea53e9eea6acadc5459fe32bbca712e606551dR1148) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-61d6e7084cda14d66719d12d78ea53e9eea6acadc5459fe32bbca712e606551d) · [After (L1148-L1151)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/311.js#L1148-L1151) · [Before (L168-L262)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/311.js#L168-L262)

```diff
-     })()
-   },
-   54981: (FF, jF, pF) => {
-     pF.d(jF, {
-       b: () => oF
-     });
-     var HF = pF(43248);
-     class oF extends HF.g {
-       constructor(FF, jF, pF, oF, vF) {
-         let WF = !(arguments.length > 5 && void 0 !== arguments[5]) || arguments[5],
-           tF = arguments.length > 6 && void 0 !== arguments[6] && arguments[6],
-           KF = arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : 3,
-           zF = arguments.length > 8 && void 0 !== arguments[8] ? arguments[8] : 0,
-           CF = arguments.length > 9 ? arguments[9] : void 0,
-           qF = arguments.length > 10 ? arguments[10] : void 0,
-           gF = arguments.length > 11 ? arguments[11] : void 0,
- ... (79 more removed lines; see GitHub link above)
+     })();
+     YV.d.ArcRotateCameraMouseWheelInput = WV;
+     var dV, aV, iV = PV(43221);
+     class zV extends YV.h {
```

#### 35. `bundles/preprod.bloxd.io/chunks/js/311.js` (Changed code · before: `L264-L284` → after: `L1153`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-61d6e7084cda14d66719d12d78ea53e9eea6acadc5459fe32bbca712e606551dR1153) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-61d6e7084cda14d66719d12d78ea53e9eea6acadc5459fe32bbca712e606551d) · [After (L1153)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/311.js#L1153) · [Before (L264-L284)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/311.js#L264-L284)

```diff
-         let jF = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null,
-           HF = arguments.length > 5 ? arguments[5] : void 0,
-           oF = arguments.length > 6 ? arguments[6] : void 0,
-           tF = arguments.length > 7 ? arguments[7] : void 0;
-         super(FF, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null, jF, arguments.length > 4 ? arguments[4] : void 0), this.useVertexColor = HF, this.useVertexAlpha = oF, this.color = new  … [truncated]
-         const KF = {
-           attributes: [WF.j.PositionKind],
-           uniforms: ["world", "viewProjection"],
-           needAlphaBlending: !0,
-           defines: [],
-           useClipPlane: null,
-           shaderLanguage: 0
-         };
-         if (this.useVertexAlpha ? KF.defines.push("#define VERTEXALPHA") : KF.needAlphaBlending = !1, this.useVertexColor ? (KF.defines.push("#define VERTEXCOLOR"), KF.attributes.push(WF.j.ColorKind)) : (KF.uniforms.push("color"), this._color4 = new vF.h), tF) this.material = tF;
-         else {
-           this.TE().Gl().isWebGPU && !gF.ForceGLSL && (this._shaderLanguage = 1), KF.shaderLanguage = this._shaderLanguage, KF.extraInitializationsAsync = async () => {
- ... (5 more removed lines; see GitHub link above)
+         super(VV)
```

#### 36. `bundles/preprod.bloxd.io/chunks/js/311.js` (Changed code · before: `L286-L334` → after: `L1155-L1156`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-61d6e7084cda14d66719d12d78ea53e9eea6acadc5459fe32bbca712e606551dR1155) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-61d6e7084cda14d66719d12d78ea53e9eea6acadc5459fe32bbca712e606551d) · [After (L1155-L1156)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/311.js#L1155-L1156) · [Before (L286-L334)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/311.js#L286-L334)

```diff
-       getClassName() {
-         return "LinesMesh"
-       }
-       get material() {
-         return this._internalAbstractMeshDataInfo._material
-       }
-       set material(FF) {
-         const jF = this.material;
-         if (jF === FF) return;
-         const pF = jF && this._ownsMaterial;
-         this._ownsMaterial = !1, this._setInternalMaterial(FF), pF && jF?.dispose()
-       }
-       _setInternalMaterial(FF) {
-         this._setMaterial(FF), this.material && (this.material.fillMode = zF.d.LineListDrawMode, this.material.disableLighting = !0)
-       }
-       get checkCollisions() {
- ... (33 more removed lines; see GitHub link above)
+       addMouseWheel() {
+         return this.add(new WV), this
```

#### 37. `bundles/preprod.bloxd.io/chunks/js/311.js` (Changed code · before: `L336-L342` → after: `L1158-L1159`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-61d6e7084cda14d66719d12d78ea53e9eea6acadc5459fe32bbca712e606551dR1158) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-61d6e7084cda14d66719d12d78ea53e9eea6acadc5459fe32bbca712e606551d) · [After (L1158-L1159)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/311.js#L1158-L1159) · [Before (L336-L342)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/311.js#L336-L342)

```diff
-       createInstance(FF) {
-         const jF = new iF(FF, this);
-         if (this.vU) {
-           jF.vU = {};
-           for (const FF in this.vU) jF.vU[FF] = this.vU[FF]
-         }
-         return jF
+       addPointers() {
+         return this.add(new EV), this
```

#### 38. `bundles/preprod.bloxd.io/chunks/js/311.js` (Changed code · before: `L344-L345` → after: `L1161-L1162`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-61d6e7084cda14d66719d12d78ea53e9eea6acadc5459fe32bbca712e606551dR1161) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-61d6e7084cda14d66719d12d78ea53e9eea6acadc5459fe32bbca712e606551d) · [After (L1161-L1162)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/311.js#L1161-L1162) · [Before (L344-L345)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/311.js#L344-L345)

```diff
-       serialize(FF) {
-         super.serialize(FF), FF.color = this.color.RvF(), FF.alpha = this.alpha
+       addKeyboard() {
+         return this.add(new FV), this
```

#### 39. `bundles/preprod.bloxd.io/chunks/js/311.js` (Changed code · before: `L347-L352` → after: `L1164-L1167`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-61d6e7084cda14d66719d12d78ea53e9eea6acadc5459fe32bbca712e606551dR1164) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-61d6e7084cda14d66719d12d78ea53e9eea6acadc5459fe32bbca712e606551d) · [After (L1164-L1167)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/311.js#L1164-L1167) · [Before (L347-L352)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/311.js#L347-L352)

```diff
-       static Parse(FF, jF) {
-         const pF = new gF(FF.name, jF);
-         return pF.color = vF.e.FromArray(FF.color), pF.alpha = FF.alpha, pF
-       }
-     }
-     gF.ForceGLSL = !1;
+     }(dV = zV.prototype).addVRDeviceOrientation ?? (dV.addVRDeviceOrientation = (0, iV.j)("ArcRotateCameraInputsManager", "addVRDeviceOrientation")), (aV = zV.prototype).addGamepad ?? (aV.addGamepad = (0, iV.j)("ArcRotateCameraInputsManager", "addGamepad"));
+     var uV = PV(40011),
+       vV = PV(43560),
+       DV = PV(43563);
```

#### 40. `bundles/preprod.bloxd.io/chunks/js/311.js` (Changed code · before: `L354-L355` → after: `L1169-L1180`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-61d6e7084cda14d66719d12d78ea53e9eea6acadc5459fe32bbca712e606551dR1169) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-61d6e7084cda14d66719d12d78ea53e9eea6acadc5459fe32bbca712e606551d) · [After (L1169-L1180)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/311.js#L1169-L1180) · [Before (L354-L355)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/311.js#L354-L355)

```diff
-       constructor(FF, jF) {
-         super(FF, jF), this.intersectionThreshold = jF.intersectionThreshold
+       constructor(VV, XV, PV) {
+         super(VV, XV, PV), this.input = new DV.c({
+           pan: (VV, XV) => {
+             this.panAccumulatedPixels.x += VV, this.panAccumulatedPixels.y += XV
+           },
+           rotate: (VV, XV) => {
+             this.rotationAccumulatedPixels.x += VV, this.rotationAccumulatedPixels.y += XV
+           },
+           zoom: VV => {
+             this.zoomAccumulatedPixels += VV
+           }
+         }, (() => this._createDefaultInputMap()))
```

#### 41. `bundles/preprod.bloxd.io/chunks/js/311.js` (Changed code · before: `L357-L358` → after: `L1182-L1220`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-61d6e7084cda14d66719d12d78ea53e9eea6acadc5459fe32bbca712e606551dR1182) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-61d6e7084cda14d66719d12d78ea53e9eea6acadc5459fe32bbca712e606551d) · [After (L1182-L1220)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/311.js#L1182-L1220) · [Before (L357-L358)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/311.js#L357-L358)

```diff
-       getClassName() {
-         return "InstancedLinesMesh"
+       _createDefaultInputMap() {
+         return [{
+           source: "pointer",
+           button: 0,
+           modifiers: {
+             ctrl: !0
+           },
+           interaction: "pan"
+         }, {
+           source: "pointer",
+           button: 0,
+           interaction: "rotate"
+         }, {
+           source: "pointer",
+           button: 2,
+           interaction: "pan"
+ ... (23 more added lines; see GitHub link above)
```

#### 42. `bundles/preprod.bloxd.io/chunks/js/311.js` (Changed code · before: `L361` → after: `L1223-L2232`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-61d6e7084cda14d66719d12d78ea53e9eea6acadc5459fe32bbca712e606551dR1223) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-61d6e7084cda14d66719d12d78ea53e9eea6acadc5459fe32bbca712e606551d) · [After (L1223-L2232)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/311.js#L1223-L2232) · [Before (L361)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/311.js#L361)

```diff
-     let lF = !1;
+ 
+     function QV(VV, XV) {
+       return isNaN(VV) ? XV : VV
+     }
+     let oV = (() => {
+         var VV;
+         let XV, PV, gV, ZV, cV, LV, TV, YV, CV, lV, EV, OV, FV, KV, rV, WV, dV, aV, iV, uV, vV, DV, oV, hV, qV, GV, JV, NV, RV = sV.h,
+           MV = [],
+           AV = [],
+           yV = [],
+           xV = [],
+           HV = [],
+           mV = [],
+           VX = [],
+           XX = [],
+           PX = [],
+ ... (994 more added lines; see GitHub link above)
```

#### 43. `bundles/preprod.bloxd.io/chunks/js/311.js` (Changed code · before: `L364-L365` → after: `L2235-L2236`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-61d6e7084cda14d66719d12d78ea53e9eea6acadc5459fe32bbca712e606551dR2235) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-61d6e7084cda14d66719d12d78ea53e9eea6acadc5459fe32bbca712e606551d) · [After (L2235-L2236)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/311.js#L2235-L2236) · [Before (L364-L365)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/311.js#L364-L365)

```diff
-       lF || (lF = !0, tF.b._LinesMeshParser = (FF, jF) => gF.Parse(FF, jF))
-     }(HF = gF.prototype).enableEdgesRendering ?? (HF.enableEdgesRendering = (0, qF.k)("LinesMesh", "enableEdgesRendering")), (oF = iF.prototype).enableEdgesRendering ?? (oF.enableEdgesRendering = (0, qF.k)("InstancedLinesMesh", "enableEdgesRendering"))
+       cV || (cV = !0, gV.e.AddNodeConstructor("Light_Type_3", ((VV, XV) => () => new ZV(VV, fV.o.Zero(), XV))), (0, jV.g)("BABYLON.HemisphericLight", ZV))
+     }
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/312.js` (pvr3rl.a3e107be → e4gpbt.0c8acc4d)

- **File**: `bundles/preprod.bloxd.io/chunks/js/312.js` (56 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5)

#### 1. `bundles/preprod.bloxd.io/chunks/js/312.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/312.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/312.js#L4)

```diff
-   43242: (FF, jF, pF) => {
+   43709: (VV, XV, PV) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/312.js` (Changed code · before: `L6-L11` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/312.js#L6) · [Before (L6-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/312.js#L6-L11)

```diff
-       d: () => OF,
-       h: () => hF,
-       k: () => RF,
-       o: () => DF,
-       r: () => JF,
-       t: () => yF
+       d: () => pV
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/312.js` (Changed code · before: `L13-L45` → after: `L8-L91`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5) · [After (L8-L91)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/312.js#L8-L91) · [Before (L13-L45)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/312.js#L13-L45)

```diff
-     var HF = pF(42835),
-       oF = pF(42907),
-       vF = pF(39410),
-       WF = pF(42944),
-       tF = pF(43248),
-       KF = pF(43131),
-       zF = pF(42860),
-       CF = pF(43129),
-       qF = pF(39427),
-       gF = pF(43121),
-       iF = pF(43115),
-       lF = pF(43154),
-       sF = pF(39443);
-     const ZF = {
-       effect: null,
-       subMesh: null
- ... (17 more removed lines; see GitHub link above)
+     var tV = PV(43346);
+ 
+     function pV(VV) {
+       return class extends VV {
+         constructor() {
+           super(...arguments);
+           const VV = new.target;
+           if (!VV[Symbol.metadata]) {
+             const XV = Object.getPrototypeOf(VV)?.[Symbol.metadata];
+             VV[Symbol.metadata] = XV ? Object.create(XV) : {}
+           }
+           const XV = (0, tV.e)(VV[Symbol.metadata]);
+           XV._imageProcessingConfiguration || (XV._imageProcessingConfiguration = {
+             type: 9,
+             sourceName: void 0
+           })
+ ... (68 more added lines; see GitHub link above)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/312.js` (Changed code · before: `L48-L49` → after: `L94-L303`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5R94) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5) · [After (L94-L303)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/312.js#L94-L303) · [Before (L48-L49)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/312.js#L48-L49)

```diff
-       get shaderPath() {
-         return this._shaderPath
+     }
+     class fV extends tV.d {
+       constructor() {
+         super(), this.IMAGEPROCESSING = !1, this.WHITEBALANCE = !1, this.VIGNETTE = !1, this.VIGNETTEBLENDMODEMULTIPLY = !1, this.VIGNETTEBLENDMODEOPAQUE = !1, this.TONEMAPPING = 0, this.CONTRAST = !1, this.COLORCURVES = !1, this.COLORGRADING = !1, this.COLORGRADING3D = !1, this. … [truncated]
+       }
+     }
+   },
+   43672: (VV, XV, PV) => {
+     PV.d(XV, {
+       c: () => cV
+     });
+     var tV = PV(43335),
+       pV = PV(43615),
+       fV = PV(43343),
+       IV = PV(43661),
+       SV = PV(43612),
+ ... (194 more added lines; see GitHub link above)
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/312.js` (Changed code · before: `L51-L52` → after: `L305-L306`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5R305) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5) · [After (L305-L306)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/312.js#L305-L306) · [Before (L51-L52)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/312.js#L51-L52)

```diff
-       set shaderPath(FF) {
-         this._shaderPath = FF
+       get isDirty() {
+         return this._isDirty
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/312.js` (Changed code · before: `L54-L55` → after: `L308-L309`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5R308) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5) · [After (L308-L309)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/312.js#L308-L309) · [Before (L54-L55)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/312.js#L54-L55)

```diff
-       get options() {
-         return this._options
+       markAsProcessed() {
+         this._isDirty = !1, this._areAttributesDirty = !1, this._areTexturesDirty = !1, this._areFresnelDirty = !1, this._areLightsDirty = !1, this._areLightsDisposed = !1, this._areMiscDirty = !1, this._arePrePassDirty = !1, this._areImageProcessingDirty = !1
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/312.js` (Changed code · before: `L57-L58` → after: `L311-L312`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5R311) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5) · [After (L311-L312)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/312.js#L311-L312) · [Before (L57-L58)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/312.js#L57-L58)

```diff
-       get isMultiview() {
-         return this._multiview
+       markAsUnprocessed() {
+         this._isDirty = !0
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/312.js` (Changed code · before: `L60-L61` → after: `L314-L315`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5R314) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5) · [After (L314-L315)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/312.js#L314-L315) · [Before (L60-L61)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/312.js#L60-L61)

```diff
-       getClassName() {
-         return "ShaderMaterial"
+       markAllAsDirty() {
+         this._areTexturesDirty = !0, this._areAttributesDirty = !0, this._areLightsDirty = !0, this._areFresnelDirty = !0, this._areMiscDirty = !0, this._arePrePassDirty = !0, this._areImageProcessingDirty = !0, this._isDirty = !0
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/312.js` (Changed code · before: `L63-L64` → after: `L317-L318`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5R317) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5) · [After (L317-L318)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/312.js#L317-L318) · [Before (L63-L64)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/312.js#L63-L64)

```diff
-       needAlphaBlending() {
-         return this.alpha < 1 || this._options.needAlphaBlending
+       markAsImageProcessingDirty() {
+         this._areImageProcessingDirty = !0, this._isDirty = !0
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/312.js` (Changed code · before: `L66-L67` → after: `L320-L322`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5R320) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5) · [After (L320-L322)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/312.js#L320-L322) · [Before (L66-L67)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/312.js#L66-L67)

```diff
-       needAlphaTesting() {
-         return this._options.needAlphaTesting
+       markAsLightDirty() {
+         let VV = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
+         this._areLightsDirty = !0, this._areLightsDisposed = this._areLightsDisposed || VV, this._isDirty = !0
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/312.js` (Changed code · before: `L69-L70` → after: `L324-L325`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5R324) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5) · [After (L324-L325)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/312.js#L324-L325) · [Before (L69-L70)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/312.js#L69-L70)

```diff
-       _checkUniform(FF) {
-         -1 === this._options.uniforms.indexOf(FF) && this._options.uniforms.push(FF)
+       markAsAttributesDirty() {
+         this._areAttributesDirty = !0, this._isDirty = !0
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/312.js` (Changed code · before: `L72-L73` → after: `L327-L328`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5R327) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5) · [After (L327-L328)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/312.js#L327-L328) · [Before (L72-L73)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/312.js#L72-L73)

```diff
-       setTexture(FF, jF) {
-         return -1 === this._options.samplers.indexOf(FF) && this._options.samplers.push(FF), this._textures[FF] = jF, this
+       markAsTexturesDirty() {
+         this._areTexturesDirty = !0, this._isDirty = !0
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/312.js` (Changed code · before: `L75-L76` → after: `L330-L331`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5R330) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5) · [After (L330-L331)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/312.js#L330-L331) · [Before (L75-L76)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/312.js#L75-L76)

```diff
-       setInternalTexture(FF, jF) {
-         return -1 === this._options.samplers.indexOf(FF) && this._options.samplers.push(FF), this._internalTextures[FF] = jF, this
+       markAsFresnelDirty() {
+         this._areFresnelDirty = !0, this._isDirty = !0
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/312.js` (Changed code · before: `L78-L79` → after: `L333-L334`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5R333) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5) · [After (L333-L334)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/312.js#L333-L334) · [Before (L78-L79)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/312.js#L78-L79)

```diff
-       removeTexture(FF) {
-         delete this._textures[FF]
+       markAsMiscDirty() {
+         this._areMiscDirty = !0, this._isDirty = !0
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/312.js` (Changed code · before: `L81-L82` → after: `L336-L337`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5R336) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5) · [After (L336-L337)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/312.js#L336-L337) · [Before (L81-L82)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/312.js#L81-L82)

```diff
-       setTextureArray(FF, jF) {
-         return -1 === this._options.samplers.indexOf(FF) && this._options.samplers.push(FF), this._checkUniform(FF), this._textureArrays[FF] = jF, this
+       markAsPrePassDirty() {
+         this._arePrePassDirty = !0, this._isDirty = !0
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/312.js` (Changed code · before: `L84-L85` → after: `L339-L343`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5R339) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5) · [After (L339-L343)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/312.js#L339-L343) · [Before (L84-L85)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/312.js#L84-L85)

```diff
-       setExternalTexture(FF, jF) {
-         return -1 === this._options.externalTextures.indexOf(FF) && this._options.externalTextures.push(FF), this._externalTextures[FF] = jF, this
+       rebuild() {
+         this._keys.length = 0;
+         for (const VV of Object.keys(this)) "_" !== VV[0] && this._keys.push(VV);
+         if (this._externalProperties)
+           for (const VV in this._externalProperties) - 1 === this._keys.indexOf(VV) && this._keys.push(VV)
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/312.js` (Changed code · before: `L87-L88` → after: `L345-L351`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5R345) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5) · [After (L345-L351)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/312.js#L345-L351) · [Before (L87-L88)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/312.js#L87-L88)

```diff
-       setFloat(FF, jF) {
-         return this._checkUniform(FF), this._floats[FF] = jF, this
+       isEqual(VV) {
+         if (this._keys.length !== VV._keys.length) return !1;
+         for (let XV = 0; XV < this._keys.length; XV++) {
+           const PV = this._keys[XV];
+           if (this[PV] !== VV[PV]) return !1
+         }
+         return !0
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/312.js` (Changed code · before: `L90-L91` → after: `L353-L358`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5R353) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5) · [After (L353-L358)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/312.js#L353-L358) · [Before (L90-L91)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/312.js#L90-L91)

```diff
-       setInt(FF, jF) {
-         return this._checkUniform(FF), this._ints[FF] = jF, this
+       cloneTo(VV) {
+         this._keys.length !== VV._keys.length && (VV._keys = this._keys.slice(0));
+         for (let XV = 0; XV < this._keys.length; XV++) {
+           const PV = this._keys[XV];
+           VV[PV] = this[PV]
+         }
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/312.js` (Changed code · before: `L93-L94` → after: `L360-L361`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5R360) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5) · [After (L360-L361)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/312.js#L360-L361) · [Before (L93-L94)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/312.js#L93-L94)

```diff
-       setUInt(FF, jF) {
-         return this._checkUniform(FF), this._uints[FF] = jF, this
+       reset() {
+         for (const VV of this._keys) this._setDefaultValue(VV)
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/312.js` (Changed code · before: `L96-L97` → after: `L363-L375`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5R363) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5) · [After (L363-L375)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/312.js#L363-L375) · [Before (L96-L97)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/312.js#L96-L97)

```diff
-       setFloats(FF, jF) {
-         return this._checkUniform(FF), this._floatsArrays[FF] = jF, this
+       _setDefaultValue(VV) {
+         const XV = this._externalProperties?.[VV]?.type ?? typeof this[VV],
+           PV = this._externalProperties?.[VV]?.default;
+         switch (XV) {
+           case "number":
+             this[VV] = PV ?? 0;
+             break;
+           case "string":
+             this[VV] = PV ?? "";
+             break;
+           default:
+             this[VV] = PV ?? !1
+         }
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/312.js` (Changed code · before: `L99-L100` → after: `L377-L391`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5R377) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5) · [After (L377-L391)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/312.js#L377-L391) · [Before (L99-L100)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/312.js#L99-L100)

```diff
-       setColor3(FF, jF) {
-         return this._checkUniform(FF), this._colors3[FF] = jF, this
+       toString() {
+         let VV = "";
+         for (let XV = 0; XV < this._keys.length; XV++) {
+           const PV = this._keys[XV],
+             tV = this[PV];
+           switch (typeof tV) {
+             case "number":
+             case "string":
+               VV += "#define " + PV + " " + tV + "\n";
+               break;
+             default:
+               tV && (VV += "#define " + PV + "\n")
+           }
+         }
+         return VV
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/312.js` (Changed code · before: `L102-L103` → after: `L393-L429`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5R393) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5) · [After (L393-L429)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/312.js#L393-L429) · [Before (L102-L103)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/312.js#L102-L103)

```diff
-       setColor3Array(FF, jF) {
-         return this._checkUniform(FF), this._colors3Arrays[FF] = jF.reduce(((FF, jF) => (FF.push(jF.r, jF.g, jF.b), FF)), []), this
+     }
+   },
+   43689: (VV, XV, PV) => {
+     PV.d(XV, {
+       b: () => SV,
+       c: () => IV,
+       e: () => fV
+     });
+     var tV, pV = PV(39969);
+ 
+     function fV(VV, XV) {
+       let PV = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 16777215;
+       const tV = XV(VV);
+       if (!Number.isInteger(tV) || tV < 0 || tV > PV) throw new Error(`Invalid geometry object ID ${tV} for mesh "${VV.name}". Object IDs must be integers between 0 and 0x${PV.toString(16).toUpperCase()}.`);
+       return tV
+     }
+ ... (21 more added lines; see GitHub link above)
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/312.js` (Changed code · before: `L105-L106` → after: `L431-L432`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5R431) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5) · [After (L431-L432)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/312.js#L431-L432) · [Before (L105-L106)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/312.js#L105-L106)

```diff
-       setColor4(FF, jF) {
-         return this._checkUniform(FF), this._colors4[FF] = jF, this
+       static DeleteConfiguration(VV) {
+         delete SV._Configurations[VV]
```

#### 24. `bundles/preprod.bloxd.io/chunks/js/312.js` (Changed code · before: `L108-L109` → after: `L434-L435`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5R434) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5) · [After (L434-L435)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/312.js#L434-L435) · [Before (L108-L109)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/312.js#L108-L109)

```diff
-       setColor4Array(FF, jF) {
-         return this._checkUniform(FF), this._colors4Arrays[FF] = jF.reduce(((FF, jF) => (FF.push(jF.r, jF.g, jF.b, jF.a), FF)), []), this
+       static GetConfiguration(VV) {
+         return SV._Configurations[VV]
```

#### 25. `bundles/preprod.bloxd.io/chunks/js/312.js` (Changed code · before: `L111-L112` → after: `L437-L445`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5R437) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5) · [After (L437-L445)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/312.js#L437-L445) · [Before (L111-L112)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/312.js#L111-L112)

```diff
-       setVector2(FF, jF) {
-         return this._checkUniform(FF), this._vectors2[FF] = jF, this
+       static _PrepareConfiguration(VV, XV, PV) {
+         const tV = SV._Configurations[VV];
+         tV._attachments = XV, tV._colorAttachments = PV, tV._mrtCount = XV.length;
+         let pV = "#define PREPASS\n";
+         for (const fV of SV.GeometryTextureDescriptions) {
+           const VV = tV.defines[fV.defineIndex];
+           void 0 !== VV && (pV += `#define ${fV.define}\n#define ${fV.defineIndex} ${VV}\n`)
+         }
+         tV.objectIdIsRedFormat && (pV += "#define PREPASS_OBJECT_ID_R8\n"), tV._defines = pV + `#define SCENE_MRT_COUNT ${XV.length}\n`
```

#### 26. `bundles/preprod.bloxd.io/chunks/js/312.js` (Changed code · before: `L114-L115` → after: `L447-L449`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5R447) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5) · [After (L447-L449)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/312.js#L447-L449) · [Before (L114-L115)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/312.js#L114-L115)

```diff
-       setVector3(FF, jF) {
-         return this._checkUniform(FF), this._vectors3[FF] = jF, this
+       static _PrepareStringDefines(VV, XV) {
+         const PV = SV._Configurations[VV];
+         return !!PV?._defines && (XV.push(PV._defines), !0)
```

#### 27. `bundles/preprod.bloxd.io/chunks/js/312.js` (Changed code · before: `L117-L118` → after: `L451-L453`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5R451) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5) · [After (L451-L453)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/312.js#L451-L453) · [Before (L117-L118)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/312.js#L117-L118)

```diff
-       setVector4(FF, jF) {
-         return this._checkUniform(FF), this._vectors4[FF] = jF, this
+       static _BindAttachmentsForEffect(VV, XV) {
+         const PV = SV._Configurations[VV.currentRenderPassId];
+         return !PV?._attachments || (VV.bindAttachments(XV._multiTarget ? PV._attachments : PV._colorAttachments), XV._multiTarget || void 0 !== PV.defines.PREPASS_COLOR_INDEX)
```

#### 28. `bundles/preprod.bloxd.io/chunks/js/312.js` (Changed code · before: `L120-L121` → after: `L455-L457`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5R455) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5) · [After (L455-L457)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/312.js#L455-L457) · [Before (L120-L121)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/312.js#L120-L121)

```diff
-       setQuaternion(FF, jF) {
-         return this._checkUniform(FF), this._quaternions[FF] = jF, this
+       static _RestoreAttachments(VV) {
+         const XV = SV._Configurations[VV.currentRenderPassId];
+         XV?._colorAttachments && VV.bindAttachments(XV._colorAttachments)
```

#### 29. `bundles/preprod.bloxd.io/chunks/js/312.js` (Changed code · before: `L123-L124` → after: `L459-L461`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5R459) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5) · [After (L459-L461)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/312.js#L459-L461) · [Before (L123-L124)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/312.js#L123-L124)

```diff
-       setQuaternionArray(FF, jF) {
-         return this._checkUniform(FF), this._quaternionsArrays[FF] = jF.reduce(((FF, jF) => (jF.toArray(FF, FF.length), FF)), []), this
+       static _BindColorAttachments(VV) {
+         const XV = SV._Configurations[VV.currentRenderPassId];
+         return !XV?._colorAttachments || (VV.bindAttachments(XV._colorAttachments), void 0 !== XV.defines.PREPASS_COLOR_INDEX)
```

#### 30. `bundles/preprod.bloxd.io/chunks/js/312.js` (Changed code · before: `L126-L127` → after: `L463-L465`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5R463) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5) · [After (L463-L465)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/312.js#L463-L465) · [Before (L126-L127)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/312.js#L126-L127)

```diff
-       setMatrix(FF, jF) {
-         return this._checkUniform(FF), this._matrices[FF] = jF, this
+       static _IsColorAttachmentEnabled(VV) {
+         const XV = SV._Configurations[VV.currentRenderPassId];
+         return !XV?._colorAttachments || void 0 !== XV.defines.PREPASS_COLOR_INDEX
```

#### 31. `bundles/preprod.bloxd.io/chunks/js/312.js` (Changed code · before: `L129-L135` → after: `L467-L472`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5R467) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5) · [After (L467-L472)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/312.js#L467-L472) · [Before (L129-L135)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/312.js#L129-L135)

```diff
-       setMatrices(FF, jF) {
-         this._checkUniform(FF);
-         const pF = new Float32Array(16 * jF.length);
-         for (let HF = 0; HF < jF.length; HF++) {
-           jF[HF].copyToArray(pF, 16 * HF)
-         }
-         return this._matrixArrays[FF] = pF, this
+       static _BindZeroAlphaDiscard(VV, XV) {
+         const PV = SV._Configurations[VV.currentRenderPassId];
+         if (!PV) return;
+         const tV = VV.getAlphaMode(),
+           pV = void 0 === PV.defines.PREPASS_COLOR_INDEX || 2 === tV || 1 === tV || 17 === tV;
+         XV.setFloat("geometryZeroAlphaDiscard", pV ? 1 : 0)
```

#### 32. `bundles/preprod.bloxd.io/chunks/js/312.js` (Changed code · before: `L137-L138` → after: `L474-L475`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5R474) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5) · [After (L474-L475)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/312.js#L474-L475) · [Before (L137-L138)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/312.js#L137-L138)

```diff
-       setMatrix3x3(FF, jF) {
-         return this._checkUniform(FF), this._matrices3x3[FF] = jF, this
+       static AddUniformsAndSamplers(VV, XV) {
+         VV.push("previousWorld", "previousViewProjection", "mPreviousBones", "objectId", "meshBlendTag")
```

#### 33. `bundles/preprod.bloxd.io/chunks/js/312.js` (Changed code · before: `L140-L141` → after: `L477-L480`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5R477) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5) · [After (L477-L480)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/312.js#L477-L480) · [Before (L140-L141)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/312.js#L140-L141)

```diff
-       setMatrix2x2(FF, jF) {
-         return this._checkUniform(FF), this._matrices2x2[FF] = jF, this
+       static MarkAsDirty(VV, XV) {
+         for (const PV of XV)
+           if (PV.YF)
+             for (const XV of PV.YF) XV._removeDrawWrapper(VV)
```

#### 34. `bundles/preprod.bloxd.io/chunks/js/312.js` (Changed code · before: `L143-L144` → after: `L482-L495`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5R482) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5) · [After (L482-L495)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/312.js#L482-L495) · [Before (L143-L144)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/312.js#L143-L144)

```diff
-       setArray2(FF, jF) {
-         return this._checkUniform(FF), this._vectors2Arrays[FF] = jF, this
+       static PrepareDefines(VV, XV, PV) {
+         if (!PV._arePrePassDirty) return;
+         const tV = SV._Configurations[VV];
+         if (!tV) return;
+         PV.PREPASS = !0;
+         let pV = 0;
+         for (let fV = 0; fV < SV.GeometryTextureDescriptions.length; fV++) {
+           const VV = SV.GeometryTextureDescriptions[fV],
+             XV = VV.define,
+             IV = VV.defineIndex,
+             gV = tV.defines[IV];
+           void 0 !== gV ? (PV[XV] = !0, PV[IV] = gV, pV++) : (PV[XV] = !1, delete PV[IV])
+         }
+         PV.PREPASS_OBJECT_ID_R8 = tV.objectIdIsRedFormat, PV.SCENE_MRT_COUNT = tV._mrtCount ?? pV, PV.BONES_VELOCITY_ENABLED = XV.useBones && XV.computeBonesUsingShaders && XV.skeleton && !XV.skeleton.isUsingTextureForMatrices && -1 === tV.excludedSkinnedMesh.indexOf(XV)
```

#### 35. `bundles/preprod.bloxd.io/chunks/js/312.js` (Changed code · before: `L146-L147` → after: `L497-L523`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5R497) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5) · [After (L497-L523)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/312.js#L497-L523) · [Before (L146-L147)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/312.js#L146-L147)

```diff
-       setArray3(FF, jF) {
-         return this._checkUniform(FF), this._vectors3Arrays[FF] = jF, this
+       static Bind(VV, XV, PV, tV, pV) {
+         const gV = SV._Configurations[VV];
+         if (!gV) return;
+         const jV = PV.xJ(),
+           ZV = jV.QL();
+         if (gV.reverseCulling && ZV.setStateCullFaceType(jV._mirroredCameraPosition ? pV.cullBackFaces : !pV.cullBackFaces), void 0 !== gV.defines.PREPASS_OBJECT_ID_INDEX) {
+           const VV = gV.objectIdIsRedFormat ? 255 : 16777215;
+           let tV = PV.uniqueId;
+           if (gV.objectIdProvider) tV = fV(PV, gV.objectIdProvider, VV);
+           else if (tV > VV) throw new Error(`Invalid geometry object ID ${tV} for mesh "${PV.name}". Object IDs must be integers between 0 and 0x${VV.toString(16).toUpperCase()}.`);
+           XV.setFloat("objectId", tV)
+         }
+         if (void 0 !== gV.defines.PREPASS_MESH_BLEND_TAG_INDEX) {
+           const VV = gV.meshBlendTagProvider ? IV(PV, gV.meshBlendTagProvider) : PV.meshBlendingTag;
+           XV.setInt("meshBlendTag", VV)
+         }
+ ... (11 more added lines; see GitHub link above)
```

#### 36. `bundles/preprod.bloxd.io/chunks/js/312.js` (Changed code · before: `L149-L150` → after: `L525-L642`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5R525) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5) · [After (L525-L642)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/312.js#L525-L642) · [Before (L149-L150)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/312.js#L149-L150)

```diff
-       setArray4(FF, jF) {
-         return this._checkUniform(FF), this._vectors4Arrays[FF] = jF, this
+     }
+     SV.GeometryTextureDescriptions = [{
+       type: 0,
+       name: "IrradianceLegacy",
+       clearType: 0,
+       define: "PREPASS_IRRADIANCE_LEGACY",
+       defineIndex: "PREPASS_IRRADIANCE_LEGACY_INDEX"
+     }, {
+       type: 1,
+       name: "WorldPosition",
+       clearType: 0,
+       define: "PREPASS_POSITION",
+       defineIndex: "PREPASS_POSITION_INDEX"
+     }, {
+       type: 2,
+       name: "Velocity",
+ ... (102 more added lines; see GitHub link above)
```

#### 37. `bundles/preprod.bloxd.io/chunks/js/312.js` (Changed code · before: `L152-L153` → after: `L644-L656`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5R644) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5) · [After (L644-L656)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/312.js#L644-L656) · [Before (L152-L153)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/312.js#L152-L153)

```diff
-       setUniformBuffer(FF, jF) {
-         return -1 === this._options.uniformBuffers.indexOf(FF) && this._options.uniformBuffers.push(FF), this._uniformBuffers[FF] = jF, this
+       _addPlugin(VV) {
+         for (let tV = 0; tV < this._plugins.length; ++tV)
+           if (this._plugins[tV].name === VV.name) return !1;
+         if (this._material._uniformBufferLayoutBuilt && (this._material.resetDrawCache(), this._material._createUniformBuffer()), !VV.isCompatible(this._material.shaderLanguage)) throw `The plugin "${VV.name}" can't be added to the material "${this._material.name}" because the pl … [truncated]
+         const XV = VV.getClassName();
+         gV._MaterialPluginClassToMainDefine[XV] || (gV._MaterialPluginClassToMainDefine[XV] = "MATERIALPLUGIN_" + ++gV._MaterialPluginCounter), this._material._callbackPluginEventGeneric = (VV, XV) => this._handlePluginEvent(VV, XV), this._plugins.push(VV), this._plugins.sort(((V … [truncated]
+         const PV = {};
+         PV[gV._MaterialPluginClassToMainDefine[XV]] = {
+           type: "boolean",
+           default: !0
+         };
+         for (const tV of this._plugins) tV.collectDefines(PV), this._collectPointNames("vertex", tV.getCustomCode("vertex", this._material.shaderLanguage)), this._collectPointNames("fragment", tV.getCustomCode("fragment", this._material.shaderLanguage));
+         return this._defineNamesFromPlugins = PV, !0
```

#### 38. `bundles/preprod.bloxd.io/chunks/js/312.js` (Changed code · before: `L155-L156` → after: `L658-L659`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5R658) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5) · [After (L658-L659)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/312.js#L658-L659) · [Before (L155-L156)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/312.js#L155-L156)

```diff
-       setTextureSampler(FF, jF) {
-         return -1 === this._options.samplerObjects.indexOf(FF) && this._options.samplerObjects.push(FF), this._textureSamplers[FF] = jF, this
+       _activatePlugin(VV) {
+         -1 === this._activePlugins.indexOf(VV) && (this._activePlugins.push(VV), this._activePlugins.sort(((VV, XV) => VV.priority - XV.priority)), this._material._callbackPluginEventIsReadyForSubMesh = this._handlePluginEventIsReadyForSubMesh.bind(this), this._material._callback … [truncated]
```

#### 39. `bundles/preprod.bloxd.io/chunks/js/312.js` (Changed code · before: `L158-L159` → after: `L661-L664`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5R661) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5) · [After (L661-L664)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/312.js#L661-L664) · [Before (L158-L159)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/312.js#L158-L159)

```diff
-       setStorageBuffer(FF, jF) {
-         return -1 === this._options.storageBuffers.indexOf(FF) && this._options.storageBuffers.push(FF), this._storageBuffers[FF] = jF, this
+       getPlugin(VV) {
+         for (let XV = 0; XV < this._plugins.length; ++XV)
+           if (this._plugins[XV].name === VV) return this._plugins[XV];
+         return null
```

#### 40. `bundles/preprod.bloxd.io/chunks/js/312.js` (Changed code · before: `L161-L164` → after: `L666-L669`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5R666) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5) · [After (L666-L669)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/312.js#L666-L669) · [Before (L161-L164)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/312.js#L161-L164)

```diff
-       setDefine(FF, jF) {
-         const pF = FF.trimEnd() + " ",
-           HF = this.options.defines.findIndex((jF => jF === FF || jF.startsWith(pF)));
-         return HF >= 0 && this.options.defines.splice(HF, 1), ("boolean" !== typeof jF || jF) && this.options.defines.push(pF + jF), this
+       _handlePluginEventIsReadyForSubMesh(VV) {
+         let XV = !0;
+         for (const PV of this._activePlugins) XV = XV && PV.isReadyForSubMesh(VV.defines, this._scene, this._engine, VV.subMesh);
+         VV.isReadyForSubMesh = XV
```

#### 41. `bundles/preprod.bloxd.io/chunks/js/312.js` (Changed code · before: `L166-L167` → after: `L671-L672`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5R671) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5) · [After (L671-L672)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/312.js#L671-L672) · [Before (L166-L167)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/312.js#L166-L167)

```diff
-       isReadyForSubMesh(FF, jF, pF) {
-         return this.isReady(FF, pF, jF)
+       _handlePluginEventPrepareDefinesBeforeAttributes(VV) {
+         for (const XV of this._activePlugins) XV.prepareDefinesBeforeAttributes(VV.defines, this._scene, VV.mesh)
```

#### 42. `bundles/preprod.bloxd.io/chunks/js/312.js` (Changed code · before: `L169-L243` → after: `L674-L675`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5R674) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5) · [After (L674-L675)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/312.js#L674-L675) · [Before (L169-L243)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/312.js#L169-L243)

```diff
-       isReady(FF, jF, pF) {
-         const HF = pF && this._storeEffectOnSubMeshes;
-         if (this.isFrozen) {
-           const FF = HF ? pF._drawWrapper : this._drawWrapper;
-           if (FF.effect && FF._wasPreviouslyReady && FF._wasPreviouslyUsingInstances === jF) return !0
-         }
-         const vF = this.TE(),
-           tF = vF.Gl(),
-           zF = [],
-           CF = [];
-         let qF = null,
-           sF = this._shaderPath,
-           yF = this._options.uniforms,
-           JF = this._options.uniformBuffers,
-           RF = this._options.samplers;
-         tF.getCaps().multiview && vF.activeCamera && vF.activeCamera.outputRenderTarget && vF.activeCamera.outputRenderTarget.getViewCount() > 1 && (this._multiview = !0, zF.push("#define MULTIVIEW"), -1 !== yF.indexOf("viewProjection") && -1 === yF.indexOf("viewProjectionR") &&  … [truncated]
- ... (59 more removed lines; see GitHub link above)
+       _handlePluginEventPrepareDefines(VV) {
+         for (const XV of this._activePlugins) XV.prepareDefines(VV.defines, this._scene, VV.mesh)
```

#### 43. `bundles/preprod.bloxd.io/chunks/js/312.js` (Changed code · before: `L245-L249` → after: `L677-L678`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5R677) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5) · [After (L677-L678)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/312.js#L677-L678) · [Before (L245-L249)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/312.js#L245-L249)

```diff
-       bindOnlyWorldMatrix(FF, jF) {
-         const pF = jF ?? this.getEffect();
-         if (!pF) return;
-         const HF = this._options.uniforms; - 1 !== HF.indexOf("world") && pF.setMatrix("world", FF);
-         const oF = this.TE(); - 1 !== HF.indexOf("worldView") && (FF.multiplyToRef(oF.getViewMatrix(), this._cachedWorldViewMatrix), pF.setMatrix("worldView", this._cachedWorldViewMatrix)), -1 !== HF.indexOf("worldViewProjection") && (FF.multiplyToRef(oF.getTransformMatrix(), thi … [truncated]
+       _handlePluginEventHardBindForSubMesh(VV) {
+         for (const XV of this._activePluginsForExtraEvents) XV.hardBindForSubMesh(this._material._uniformBuffer, this._scene, this._engine, VV.subMesh)
```

#### 44. `bundles/preprod.bloxd.io/chunks/js/312.js` (Changed code · before: `L251-L252` → after: `L680-L681`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5R680) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5) · [After (L680-L681)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/312.js#L680-L681) · [Before (L251-L252)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/312.js#L251-L252)

```diff
-       bindForSubMesh(FF, jF, pF) {
-         this.bind(FF, jF, pF._drawWrapperOverride?.effect, pF)
+       _handlePluginEventBindForSubMesh(VV) {
+         for (const XV of this._activePlugins) XV.bindForSubMesh(this._material._uniformBuffer, this._scene, this._engine, VV.subMesh)
```

#### 45. `bundles/preprod.bloxd.io/chunks/js/312.js` (Changed code · before: `L254-L260` → after: `L683`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5R683) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5) · [After (L683)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/312.js#L683) · [Before (L254-L260)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/312.js#L254-L260)

```diff
-       bind(FF, jF, pF, HF) {
-         const oF = HF && this._storeEffectOnSubMeshes,
-           vF = pF ?? (oF ? HF.effect : this.getEffect());
-         if (!vF) return;
-         const WF = this.TE();
-         this._activeEffect = vF, this.bindOnlyWorldMatrix(FF, pF);
-         const tF = this._options.uniformBuffers;
+       _handlePluginEventHasRenderTargetTextures(VV) {
```

#### 46. `bundles/preprod.bloxd.io/chunks/js/312.js` (Changed code · before: `L262-L269` → after: `L685-L756`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5R685) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5) · [After (L685-L756)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/312.js#L685-L756) · [Before (L262-L269)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/312.js#L262-L269)

```diff
-         if (vF && tF && tF.length > 0 && WF.Gl().supportsUniformBuffers)
-           for (let CF = 0; CF < tF.length; ++CF) {
-             switch (tF[CF]) {
-               case "Mesh":
-                 jF && (jF.getMeshUniformBuffer().bindToEffect(vF, "Mesh"), jF.transferToEffect(FF));
-                 break;
-               case "Scene":
-                 (0, iF.w)(vF, WF.getSceneUniformBuffer()), WF.finalizeSceneUbo(), KF = !0
+         for (const PV of this._activePluginsForExtraEvents)
+           if (XV = PV.hasRenderTargetTextures(), XV) break;
+         VV.hasRenderTargetTextures = XV
+       }
+       _handlePluginEventFillRenderTargetTextures(VV) {
+         for (const XV of this._activePluginsForExtraEvents) XV.fillRenderTargetTextures(VV.renderTargets)
+       }
+       _handlePluginEvent(VV, XV) {
+         switch (VV) {
+           case 512: {
+             const VV = XV;
+             for (const XV of this._activePlugins) XV.getActiveTextures(VV.activeTextures);
+             break
+           }
+           case 256: {
+             const VV = XV;
+ ... (56 more added lines; see GitHub link above)
```

#### 47. `bundles/preprod.bloxd.io/chunks/js/312.js` (Changed code · before: `L335-L389` → after: `L762-L764`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5R762) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5) · [After (L762-L764)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/312.js#L762-L764) · [Before (L335-L389)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/312.js#L335-L389)

```diff
-       hasTexture(FF) {
-         if (super.hasTexture(FF)) return !0;
-         for (const pF in this._textures)
-           if (this._textures[pF] === FF) return !0;
-         const jF = FF.getInternalTexture();
-         for (const pF in this._internalTextures)
-           if (this._internalTextures[pF] === jF) return !0;
-         for (const pF in this._textureArrays) {
-           const jF = this._textureArrays[pF];
-           for (let pF = 0; pF < jF.length; pF++)
-             if (jF[pF] === FF) return !0
-         }
-         return !1
-       }
-       clone(FF) {
-         const jF = HF.b.Clone((() => new yF(FF, this.TE(), this._shaderPath, this._options, this._storeEffectOnSubMeshes)), this);
- ... (39 more removed lines; see GitHub link above)
+       _collectPointNames(VV, XV) {
+         if (XV)
+           for (const PV in XV) this._codeInjectionPoints[VV] || (this._codeInjectionPoints[VV] = {}), this._codeInjectionPoints[VV][PV] = !0
```

#### 48. `bundles/preprod.bloxd.io/chunks/js/312.js` (Changed code · before: `L391-L447` → after: `L766-L818`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5R766) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5) · [After (L766-L818)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/312.js#L766-L818) · [Before (L391-L447)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/312.js#L391-L447)

```diff
-       dispose(FF, jF, pF) {
-         if (jF) {
-           let FF;
-           for (FF in this._textures) this._textures[FF].dispose();
-           for (FF in this._internalTextures) this._internalTextures[FF].dispose();
-           for (FF in this._textureArrays) {
-             const jF = this._textureArrays[FF];
-             for (let FF = 0; FF < jF.length; FF++) jF[FF].dispose()
-           }
-         }
-         this._textures = {}, this._internalTextures = {}, super.dispose(FF, jF, pF)
-       }
-       serialize() {
-         const FF = HF.b.Serialize(this);
-         let jF;
-         for (jF in FF.customType = "BABYLON.ShaderMaterial", FF.uniqueId = this.uniqueId, FF.options = this._options, FF.shaderPath = this._shaderPath, FF.storeEffectOnSubMeshes = this._storeEffectOnSubMeshes, FF.stencil = this.stencil.serialize(), FF.textures = {}, this._texture … [truncated]
- ... (41 more removed lines; see GitHub link above)
+       _injectCustomCode(VV, XV) {
+         return (PV, tV) => {
+           XV && (tV = XV(PV, tV)), this._uboDeclaration && (tV = tV.replace("#define ADDITIONAL_UBO_DECLARATION", this._uboDeclaration)), this._vertexDeclaration && (tV = tV.replace("#define ADDITIONAL_VERTEX_DECLARATION", this._vertexDeclaration)), this._fragmentDeclaration && ( … [truncated]
+           const pV = this._codeInjectionPoints?.[PV];
+           if (!pV) return tV;
+           let gV = null;
+           for (let XV in pV) {
+             let pV = "";
+             for (const tV of this._activePlugins) {
+               const SV = this._material.shaderLanguage;
+               let jV = tV.getCustomCode(PV, SV)?.[XV];
+               jV && (tV.resolveIncludes && (null === gV && (gV = {
+                 defines: [],
+                 indexParameters: VV.indexParameters,
+                 isFragment: !1,
+                 shouldUseHighPrecisionShader: this._engine._shouldUseHighPrecisionShader,
+ ... (37 more added lines; see GitHub link above)
```

#### 49. `bundles/preprod.bloxd.io/chunks/js/312.js` (Changed code · before: `L451-L456` → after: `L823-L839`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5R823) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5) · [After (L823-L839)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/312.js#L823-L839) · [Before (L451-L456)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/312.js#L451-L456)

```diff
-     function JF(FF, jF, pF) {
-       const oF = HF.b.Parse((() => new yF(FF.name, jF, FF.shaderPath, FF.options, FF.storeEffectOnSubMeshes)), FF, jF, pF);
-       let WF;
-       for (WF in FF.stencil && oF.stencil.parse(FF.stencil, jF, pF), FF.textures) oF.setTexture(WF, tF.g.Parse(FF.textures[WF], jF, pF));
-       for (WF in FF.textureArrays) {
-         const HF = FF.textureArrays[WF],
+     function jV(VV, XV) {
+       return VV.replace(/\$(\d+)/g, ((VV, PV) => {
+         const tV = Number(PV);
+         return tV < XV.length ? XV[tV] : ""
+       }))
+     }
+     var ZV = PV(43358),
+       cV = PV(40011);
+     let bV = (() => {
+         var VV;
+         let XV, PV, fV, IV, SV = [],
+           jV = [],
+           cV = [],
+           bV = [],
+           kV = [],
+           LV = [],
+ ... (1 more added lines; see GitHub link above)
```

#### 50. `bundles/preprod.bloxd.io/chunks/js/312.js` (Changed code · before: `L458-L504` → after: `L841-L982`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5R841) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5) · [After (L841-L982)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/312.js#L841-L982) · [Before (L458-L504)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/312.js#L458-L504)

```diff
-         for (let FF = 0; FF < HF.length; FF++) vF.push(tF.g.Parse(HF[FF], jF, pF));
-         oF.setTextureArray(WF, vF)
-       }
-       for (WF in FF.ints) oF.setInt(WF, FF.ints[WF]);
-       for (WF in FF.uints) oF.setUInt(WF, FF.uints[WF]);
-       for (WF in FF.floats) oF.setFloat(WF, FF.floats[WF]);
-       for (WF in FF.floatsArrays) oF.setFloats(WF, FF.floatsArrays[WF]);
-       for (WF in FF.colors3) {
-         const jF = FF.colors3[WF];
-         oF.setColor3(WF, {
-           r: jF[0],
-           g: jF[1],
-           b: jF[2]
-         })
-       }
-       for (WF in FF.colors3Arrays) {
- ... (31 more removed lines; see GitHub link above)
+         return VV = class {
+           isCompatible(VV) {
+             return 0 === VV
+           }
+           _enable(VV) {
+             VV && this._pluginManager._activatePlugin(this)
+           }
+           constructor(VV, XV, PV, pV) {
+             let fV = !(arguments.length > 4 && void 0 !== arguments[4]) || arguments[4],
+               IV = arguments.length > 5 && void 0 !== arguments[5] && arguments[5],
+               ZV = arguments.length > 6 && void 0 !== arguments[6] && arguments[6];
+             this.name = (0, tV.k)(this, SV, void 0), this.priority = ((0, tV.k)(this, jV), (0, tV.k)(this, cV, 500)), this.resolveIncludes = ((0, tV.k)(this, bV), (0, tV.k)(this, kV, !1)), this.registerForExtraEvents = ((0, tV.k)(this, LV), (0, tV.k)(this, TV, !1)), this.doNotSer … [truncated]
+               VV.pluginManager = void 0
+             }))), this._pluginDefineNames = pV, this._pluginManager = VV.pluginManager, fV && this._pluginManager._addPlugin(this), IV && this._enable(!0), this.markAllDefinesAsDirty = VV._dirtyCallbacks[127]
+           }
+           getClassName() {
+ ... (126 more added lines; see GitHub link above)
```

#### 51. `bundles/preprod.bloxd.io/chunks/js/312.js` (Changed code · before: `L506-L512` → after: `L984-L985`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5R984) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5) · [After (L984-L985)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/312.js#L984-L985) · [Before (L506-L512)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/312.js#L506-L512)

```diff
-       for (WF in FF.vectors3) {
-         const jF = FF.vectors3[WF];
-         oF.setVector3(WF, {
-           x: jF[0],
-           y: jF[1],
-           z: jF[2]
-         })
+       static AddUniforms(VV) {
+         VV.push("previousWorld", "previousViewProjection", "mPreviousBones")
```

#### 52. `bundles/preprod.bloxd.io/chunks/js/312.js` (Changed code · before: `L514-L521` → after: `L987-L993`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5R987) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5) · [After (L987-L993)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/312.js#L987-L993) · [Before (L514-L521)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/312.js#L514-L521)

```diff
-       for (WF in FF.vectors4) {
-         const jF = FF.vectors4[WF];
-         oF.setVector4(WF, {
-           x: jF[0],
-           y: jF[1],
-           z: jF[2],
-           w: jF[3]
-         })
+       static AddSamplers(VV) {}
+       bindForSubMesh(VV, XV, PV, tV, pV) {
+         if (XV.prePassRenderer && XV.prePassRenderer.enabled && XV.prePassRenderer.currentRTisSceneRT && (-1 !== XV.prePassRenderer.getIndex(2) || -1 !== XV.prePassRenderer.getIndex(11))) {
+           this.previousWorldMatrices[PV.uniqueId] || (this.previousWorldMatrices[PV.uniqueId] = tV.clone()), this.previousViewProjection || (this.previousViewProjection = XV.getTransformMatrix().clone(), this.currentViewProjection = XV.getTransformMatrix().clone());
+           const pV = XV.QL();
+           this.currentViewProjection.updateFlag !== XV.getTransformMatrix().updateFlag ? (this._lastUpdateFrameId = pV.frameId, this.previousViewProjection.oB(this.currentViewProjection), this.currentViewProjection.oB(XV.getTransformMatrix())) : this._lastUpdateFrameId !== pV.fra … [truncated]
+         }
```

#### 53. `bundles/preprod.bloxd.io/chunks/js/312.js` (Changed code · before: `L535-L546` → after: `L996-L1003`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5R996) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5) · [After (L996-L1003)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/312.js#L996-L1003) · [Before (L535-L546)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/312.js#L535-L546)

```diff
-     async function RF(FF, jF, pF) {
-       let HF = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : "";
-       return await new Promise(((oF, vF) => {
-         const WF = new zF.e;
-         WF.addEventListener("readystatechange", (() => {
-           if (4 == WF.readyState)
-             if (200 == WF.status) {
-               const jF = JF(JSON.parse(WF.responseText), pF || qF.e.LastCreatedScene, HF);
-               FF && (jF.name = FF), oF(jF)
-             } else vF("Unable to load the ShaderMaterial")
-         })), WF.open("GET", jF), WF.send()
-       }))
+   },
+   43702: (VV, XV, PV) => {
+     function tV(VV) {
+       return class extends VV {
+         constructor() {
+           super(...arguments), this.PREPASS = !1, this.PREPASS_COLOR = !1, this.PREPASS_COLOR_INDEX = -1, this.PREPASS_IRRADIANCE_LEGACY = !1, this.PREPASS_IRRADIANCE_LEGACY_INDEX = -1, this.PREPASS_IRRADIANCE = !1, this.PREPASS_IRRADIANCE_INDEX = -1, this.PREPASS_ALBEDO = !1, th … [truncated]
+         }
+       }
```

#### 54. `bundles/preprod.bloxd.io/chunks/js/312.js` (Changed code · before: `L548-L561` → after: `L1005-L1055`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5R1005) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5) · [After (L1005-L1055)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/312.js#L1005-L1055) · [Before (L548-L561)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/312.js#L548-L561)

```diff
-     async function DF(FF, jF) {
-       let pF = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "";
-       const HF = this?.SnippetUrl ?? yF.SnippetUrl;
-       return await new Promise(((oF, vF) => {
-         const WF = new zF.e;
-         WF.addEventListener("readystatechange", (() => {
-           if (4 == WF.readyState)
-             if (200 == WF.status) {
-               const HF = JSON.parse(JSON.parse(WF.responseText).jsonPayload),
-                 vF = JF(JSON.parse(HF.shaderMaterial), jF || qF.e.LastCreatedScene, pF);
-               vF.snippetId = FF, oF(vF)
-             } else vF("Unable to load the snippet " + FF)
-         })), WF.open("GET", HF + "/" + FF.replace(/#/g, "/")), WF.send()
-       }))
+     PV.d(XV, {
+       b: () => tV
+     })
+   },
+   43591: (VV, XV, PV) => {
+     PV.d(XV, {
+       StandardMaterial: () => tV.h
+     });
+     var tV = PV(43594);
+     (0, tV.d)()
+   },
+   43594: (VV, XV, PV) => {
+     PV.d(XV, {
+       d: () => vV,
+       h: () => zV
+     });
+ ... (35 more added lines; see GitHub link above)
```

#### 55. `bundles/preprod.bloxd.io/chunks/js/312.js` (Changed code · before: `L563-L565` → after: `L1057-L2674`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5R1057) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5) · [After (L1057-L2674)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/312.js#L1057-L2674) · [Before (L563-L565)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/312.js#L563-L565)

```diff
-     yF.SnippetUrl = "https://snippet.babylonjs.com";
-     const hF = DF;
-     let bF = !1;
+     class iV extends((0, FV.d)(LV.b)) {}
+     let zV = (() => {
+         var VV, XV, ZV, kV, EV, OV, FV, KV, rV, dV, zV, uV, vV, DV, BV, QV, oV, hV, qV, GV, JV, NV, RV, MV, AV, yV, xV, HV, mV, VX, XX, PX, tX;
+         let pX, fX, IX, SX, gX, jX, ZX, cX, bX, kX, LX, TX, wX, nX, eX, sX, YX, UX, CX, lX, EX, OX, FX, KX, rX, WX, dX, aX, iX, zX, uX, vX, DX, BX, QX, oX, hX, qX, GX, JX, NX, RX, MX, AX, yX, xX, HX, mX, VP, XP, PP, tP, pP, fP, IP, SP, gP, jP, ZP, cP, bP, kP, LP, TP, wP, nP, eP,  … [truncated]
+           FP = [],
+           KP = [],
+           rP = [],
+           WP = [],
+           dP = [],
+           aP = [],
+           iP = [],
+           zP = [],
+           uP = [],
+           vP = [],
+           DP = [],
+           BP = [],
+ ... (1602 more added lines; see GitHub link above)
```

#### 56. `bundles/preprod.bloxd.io/chunks/js/312.js` (Changed code · before: `L568` → after: `L2677-L2729`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5R2677) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5) · [After (L2677-L2729)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/312.js#L2677-L2729) · [Before (L568)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/312.js#L568)

```diff
-       bF || (bF = !0, yF.Parse = JF, yF.ParseFromFileAsync = RF, yF.ParseFromSnippetAsync = DF, yF.CreateFromSnippetAsync = hF, (0, sF.d)("BABYLON.ShaderMaterial", yF))
+       uV || (uV = !0, (0, cV.h)(), (0, KV.g)("BABYLON.StandardMaterial", zV), IV.f.DefaultMaterialFactory = VV => new zV("default material", VV))
+     }
+     Object.getOwnPropertyDescriptor(zV.prototype, "decalMap") || Object.defineProperty(zV.prototype, "decalMap", (0, rV.g)("StandardMaterial", "decalMap"))
+   },
+   43696: (VV, XV, PV) => {
+     function tV(VV) {
+       return class extends VV {
+         constructor() {
+           super(...arguments), this.MAINUV1 = !1, this.MAINUV2 = !1, this.MAINUV3 = !1, this.MAINUV4 = !1, this.MAINUV5 = !1, this.MAINUV6 = !1, this.UV1 = !1, this.UV2 = !1, this.UV3 = !1, this.UV4 = !1, this.UV5 = !1, this.UV6 = !1
+         }
+       }
+     }
+     PV.d(XV, {
+       d: () => tV
+     })
+   },
+ ... (37 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/313.js` (pvr3rl.a3e107be → e4gpbt.0c8acc4d)

- **File**: `bundles/preprod.bloxd.io/chunks/js/313.js` (121 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207)

#### 1. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L4-L6` → after: `L4-L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/313.js#L4-L6) · [Before (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/313.js#L4-L6)

```diff
-   43258: (FF, jF, pF) => {
-     pF.r(jF), pF.d(jF, {
-       default: () => Tp
+   43626: (VV, XV, PV) => {
+     PV.d(XV, {
+       c: () => tV
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L8-L23` → after: `L8-L10`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L8-L10)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/313.js#L8-L10) · [Before (L8-L23)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/313.js#L8-L23)

```diff
-     var HF = pF(51),
-       oF = pF(1233),
-       vF = pF.n(oF);
-     const WF = ["forward", "backward", "left", "right", "jump", "sprint", "crouch", "primary", "secondary", "middle"],
-       tF = 3e3;
- 
-     function KF(FF) {
-       return FF.down && FF.inPlay && !FF.bound
-     }
- 
-     function zF(FF, jF) {
-       let pF = 0,
-         HF = FF.length;
-       for (; pF < HF;) {
-         const oF = pF + HF >> 1;
-         FF[oF].atMs <= jF ? pF = oF + 1 : HF = oF
+     class tV {
+       constructor(VV, XV, PV) {
+         this.bu = VV, this.bv = XV, this.distance = PV, this.faceId = 0, this.subMeshId = 0, this._internalSubMeshId = 0
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L27-L33` → after: `L13-L140`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R13) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L13-L140)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/313.js#L13-L140) · [Before (L27-L33)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/313.js#L27-L33)

```diff
- 
-     function CF(FF) {
-       let {
-         code: jF,
-         unbound: pF
-       } = FF;
-       return `${jF}:${pF}`
+   },
+   43639: (VV, XV, PV) => {
+     PV.d(XV, {
+       c: () => IV
+     });
+     var tV = PV(39982),
+       pV = PV(39969),
+       fV = PV(39975);
+     class IV {
+       constructor(VV, XV, PV) {
+         this.vectors = (0, tV.b)(8, pV.o.Zero), this.center = pV.o.Zero(), this.centerWorld = pV.o.Zero(), this.extendSize = pV.o.Zero(), this.extendSizeWorld = pV.o.Zero(), this.directions = (0, tV.b)(3, pV.o.Zero), this.vectorsWorld = (0, tV.b)(8, pV.o.Zero), this.minimumWorld  … [truncated]
+       }
+       reConstruct(VV, XV, PV) {
+         const tV = VV.x,
+           fV = VV.y,
+           IV = VV.z,
+ ... (112 more added lines; see GitHub link above)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L35-L37` → after: `L142-L208`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R142) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L142-L208)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/313.js#L142-L208) · [Before (L35-L37)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/313.js#L35-L37)

```diff
- 
-     function qF(FF, jF) {
-       return jF[1] - FF[1] || (FF[0] < jF[0] ? -1 : 1)
+     IV._TmpVector3 = (0, tV.b)(3, pV.o.Zero)
+   },
+   43635: (VV, XV, PV) => {
+     PV.d(XV, {
+       e: () => cV
+     });
+     var tV = PV(39982),
+       pV = PV(39969),
+       fV = PV(43639);
+     class IV {
+       constructor(VV, XV, PV) {
+         this.center = pV.o.Zero(), this.centerWorld = pV.o.Zero(), this.minimum = pV.o.Zero(), this.maximum = pV.o.Zero(), this.reConstruct(VV, XV, PV)
+       }
+       reConstruct(VV, XV, PV) {
+         this.minimum.oB(VV), this.maximum.oB(XV);
+         const tV = pV.o.Distance(VV, XV);
+ ... (51 more added lines; see GitHub link above)
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L40-L72` → after: `L212-L304`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R212) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L212-L304)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/313.js#L212-L304) · [Before (L40-L72)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/313.js#L40-L72)

```diff
-       Mouse1: "Left click",
-       Mouse2: "Middle click",
-       Mouse3: "Right click",
-       Mouse4: "Back button",
-       Mouse5: "Forward button",
-       Space: "Space",
-       Escape: "Esc",
-       ShiftLeft: "Shift",
-       ShiftRight: "Right Shift",
-       ControlLeft: "Ctrl",
-       ControlRight: "Right Ctrl",
-       AltLeft: "Alt",
-       AltRight: "Right Alt",
-       MetaLeft: "Meta",
-       MetaRight: "Right Meta",
-       ArrowUp: "\u2191",
- ... (17 more removed lines; see GitHub link above)
+         min: 0,
+         max: 0
+       },
+       gV = {
+         min: 0,
+         max: 0
+       },
+       jV = (VV, XV, PV) => {
+         const tV = pV.o.Dot(XV.centerWorld, VV),
+           fV = Math.abs(pV.o.Dot(XV.directions[0], VV)) * XV.extendSize.x + Math.abs(pV.o.Dot(XV.directions[1], VV)) * XV.extendSize.y + Math.abs(pV.o.Dot(XV.directions[2], VV)) * XV.extendSize.z;
+         PV.min = tV - fV, PV.max = tV + fV
+       },
+       ZV = (VV, XV, PV) => (jV(VV, XV, SV), jV(VV, PV, gV), !(SV.min > gV.max || gV.min > SV.max));
+     class cV {
+       constructor(VV, XV, PV) {
+         this._isLocked = !1, this.boundingBox = new fV.c(VV, XV, PV), this.OgV = new IV(VV, XV, PV)
+ ... (77 more added lines; see GitHub link above)
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L75-L79` → after: `L307`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R307) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L307)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/313.js#L307) · [Before (L75-L79)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/313.js#L75-L79)

```diff
-       var jF;
-       const pF = gF[FF];
-       if (void 0 !== pF) return pF;
-       const HF = null !== (jF = /^(?:Key|Digit)(.)$/.exec(FF)) && void 0 !== jF ? jF : /^Numpad(.+)$/.exec(FF);
-       return null !== HF ? FF.startsWith("Numpad") ? `Num ${HF[1]}` : HF[1] : FF
+       -1 === VV.indexOf("vClipPlane") && VV.push("vClipPlane"), -1 === VV.indexOf("vClipPlane2") && VV.push("vClipPlane2"), -1 === VV.indexOf("vClipPlane3") && VV.push("vClipPlane3"), -1 === VV.indexOf("vClipPlane4") && VV.push("vClipPlane4"), -1 === VV.indexOf("vClipPlane5") &&  … [truncated]
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L86-L91` → after: `L310-L317`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R310) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L310-L317)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/313.js#L310-L317) · [Before (L86-L91)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/313.js#L86-L91)

```diff
-     function JF(FF) {
-       const jF = Math.max(0, Math.floor(FF / 1e3)),
-         pF = Math.floor(jF / 3600),
-         HF = Math.floor(jF % 3600 / 60),
-         oF = String(jF % 60).padStart(2, "0");
-       return pF > 0 ? `${pF}:${String(HF).padStart(2,"0")}:${oF}` : `${HF}:${oF}`
+     function IV(VV, XV, PV) {
+       const tV = !!(VV.clipPlane ?? XV.clipPlane),
+         pV = !!(VV.clipPlane2 ?? XV.clipPlane2),
+         fV = !!(VV.clipPlane3 ?? XV.clipPlane3),
+         IV = !!(VV.clipPlane4 ?? XV.clipPlane4),
+         SV = !!(VV.clipPlane5 ?? XV.clipPlane5),
+         gV = !!(VV.clipPlane6 ?? XV.clipPlane6);
+       tV && PV.push("#define CLIPPLANE"), pV && PV.push("#define CLIPPLANE2"), fV && PV.push("#define CLIPPLANE3"), IV && PV.push("#define CLIPPLANE4"), SV && PV.push("#define CLIPPLANE5"), gV && PV.push("#define CLIPPLANE6")
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L94-L95` → after: `L320-L328`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R320) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L320-L328)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/313.js#L320-L328) · [Before (L94-L95)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/313.js#L94-L95)

```diff
-     function RF(FF, jF) {
-       return getComputedStyle(FF).getPropertyValue(jF).trim()
+     function SV(VV, XV, PV) {
+       let tV = !1;
+       const pV = !!(VV.clipPlane ?? XV.clipPlane),
+         fV = !!(VV.clipPlane2 ?? XV.clipPlane2),
+         IV = !!(VV.clipPlane3 ?? XV.clipPlane3),
+         SV = !!(VV.clipPlane4 ?? XV.clipPlane4),
+         gV = !!(VV.clipPlane5 ?? XV.clipPlane5),
+         jV = !!(VV.clipPlane6 ?? XV.clipPlane6);
+       return PV.CLIPPLANE !== pV && (PV.CLIPPLANE = pV, tV = !0), PV.CLIPPLANE2 !== fV && (PV.CLIPPLANE2 = fV, tV = !0), PV.CLIPPLANE3 !== IV && (PV.CLIPPLANE3 = IV, tV = !0), PV.CLIPPLANE4 !== SV && (PV.CLIPPLANE4 = SV, tV = !0), PV.CLIPPLANE5 !== gV && (PV.CLIPPLANE5 = gV, tV = … [truncated]
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L98-L106` → after: `L331-L333`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R331) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L331-L333)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/313.js#L331-L333) · [Before (L98-L106)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/313.js#L98-L106)

```diff
-     function DF(FF, jF) {
-       switch (FF.kind) {
-         case "note":
-           return FF.label;
-         case "hidden":
-           return jF.tabHidden;
-         default:
-           return jF[FF.kind]
-       }
+     function gV(VV, XV, PV) {
+       let tV = XV.clipPlane ?? PV.clipPlane;
+       jV(VV, "vClipPlane", tV), tV = XV.clipPlane2 ?? PV.clipPlane2, jV(VV, "vClipPlane2", tV), tV = XV.clipPlane3 ?? PV.clipPlane3, jV(VV, "vClipPlane3", tV), tV = XV.clipPlane4 ?? PV.clipPlane4, jV(VV, "vClipPlane4", tV), tV = XV.clipPlane5 ?? PV.clipPlane5, jV(VV, "vClipPlane5 … [truncated]
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L109-L127` → after: `L336-L340`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R336) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L336-L340)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/313.js#L336-L340) · [Before (L109-L127)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/313.js#L109-L127)

```diff
-     function hF(FF) {
-       let {
-         draw: jF,
-         className: pF
-       } = FF;
-       const oF = (0, HF.useRef)(null);
-       return (0, HF.useEffect)((() => {
-         const FF = oF.current,
-           pF = FF.getContext("2d");
-         if (null === jF || null === pF) return;
-         const {
-           clientWidth: HF,
-           clientHeight: vF
-         } = FF, WF = window.devicePixelRatio;
-         FF.width = Math.round(HF * WF), FF.height = Math.round(vF * WF), pF.setTransform(WF, 0, 0, WF, 0, 0), jF(pF, HF, vF, FF)
-       }), [jF]), (0, ZF.jsx)("canvas", {
- ... (3 more removed lines; see GitHub link above)
+     function jV(VV, XV, PV) {
+       if (PV) {
+         const fV = tV.b.xJ()?.floatingOriginOffset || pV.o.ZeroReadOnly;
+         VV.setFloat4(XV, PV.normal.x, PV.normal.y, PV.normal.z, PV.d + pV.o.Dot(PV.normal, fV))
+       }
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L129-L154` → after: `L342-L379`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R342) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L342-L379)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/313.js#L342-L379) · [Before (L129-L154)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/313.js#L129-L154)

```diff
- 
-     function bF(FF) {
-       let {
-         controller: jF,
-         frames: pF,
-         input: oF,
-         markers: vF,
-         inactiveRanges: WF,
-         videoGaps: zF,
-         labels: CF
-       } = FF;
-       const {
-         timeline: gF
-       } = jF, bF = (0, HF.useRef)(null), [OF, YF] = (0, HF.useState)(0), [XF, QF] = (0, HF.useState)(null), mF = (0, HF.useRef)(null), IF = Math.max(1, gF.durationMs);
-       ! function(FF, jF, pF) {
-         (0, HF.useEffect)((() => {
- ... (10 more removed lines; see GitHub link above)
+   },
+   43669: (VV, XV, PV) => {
+     PV.d(XV, {
+       c: () => tV
+     });
+     class tV {
+       constructor() {
+         this._defines = {}, this._currentRank = 32, this._maxRank = -1, this._mesh = null
+       }
+       unBindMesh() {
+         this._mesh = null
+       }
+       addFallback(VV, XV) {
+         this._defines[VV] || (VV < this._currentRank && (this._currentRank = VV), VV > this._maxRank && (this._maxRank = VV), this._defines[VV] = new Array), this._defines[VV].push(XV)
+       }
+       addCPUSkinningFallback(VV, XV) {
+ ... (22 more added lines; see GitHub link above)
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L156-L173` → after: `L381-L741`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R381) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L381-L741)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/313.js#L381-L741) · [Before (L156-L173)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/313.js#L156-L173)

```diff
-         }), [FF])
-       }(jF, mF, bF), (0, HF.useEffect)((() => {
-         const FF = bF.current,
-           jF = new ResizeObserver((() => {
-             YF(FF.clientWidth)
-           }));
-         return jF.observe(FF), () => {
-           jF.disconnect()
-         }
-       }), []);
-       const MF = (0, HF.useMemo)((() => 0 === OF ? null : function(FF, jF, pF) {
-           const HF = Math.max(1, Math.min(pF, Math.floor(jF.durationMs / lF))),
-             oF = jF.durationMs / HF,
-             vF = new Array(HF).fill(0);
-           for (const WF of FF) jF.contains(WF.atMs) && vF[Math.min(HF - 1, Math.floor(jF.toPosition(WF.atMs) / oF))]++;
-           return {
- ... (2 more removed lines; see GitHub link above)
+         } else {
+           const XV = this._defines[this._currentRank];
+           if (XV)
+             for (let PV = 0; PV < XV.length; PV++) VV = VV.replace("#define " + XV[PV], "");
+           this._currentRank++
+         }
+         return VV
+       }
+     }
+   },
+   43615: (VV, XV, PV) => {
+     PV.d(XV, {
+       e: () => eV
+     });
+     var tV = PV(43335),
+       pV = PV(43343),
+ ... (345 more added lines; see GitHub link above)
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L175-L219` → after: `L743-L796`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R743) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L743-L796)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/313.js#L743-L796) · [Before (L175-L219)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/313.js#L175-L219)

```diff
-         }(pF, gF, Math.round(OF))), [pF, gF, OF]),
-         TF = jF.lowFps,
-         LF = (0, HF.useMemo)((() => null === MF ? null : (FF, jF, pF, HF) => {
-           ! function(FF, jF, pF, HF, oF, vF) {
-             FF.clearRect(0, 0, pF, HF);
-             const WF = pF / jF.fps.length;
-             jF.fps.forEach(((jF, pF) => {
-               if (null === jF) return;
-               const tF = Math.max(1, Math.min(jF, sF) / sF * HF);
-               FF.fillStyle = jF < oF ? vF.lowFps : vF.fps, FF.fillRect(pF * WF, HF - tF, Math.max(1, WF), tF)
-             }))
-           }(FF, MF, jF, pF, TF, {
-             fps: RF(HF, "--brv-fps"),
-             lowFps: RF(HF, "--brv-low-fps")
-           })
-         }), [MF, TF]),
- ... (29 more removed lines; see GitHub link above)
+         }
+         get hasRenderTargetTextures() {
+           return this._eventInfo.hasRenderTargetTextures = !1, this._callbackPluginEventHasRenderTargetTextures(this._eventInfo), this._eventInfo.hasRenderTargetTextures
+         }
+         set onDispose(VV) {
+           this._onDisposeObserver && this.HJ.remove(this._onDisposeObserver), this._onDisposeObserver = this.HJ.add(VV)
+         }
+         get onBindObservable() {
+           return this._onBindObservable || (this._onBindObservable = new IV.b), this._onBindObservable
+         }
+         set onBind(VV) {
+           this._onBindObserver && this.onBindObservable.remove(this._onBindObserver), this._onBindObserver = this.onBindObservable.add(VV)
+         }
+         get onUnBindObservable() {
+           return this._onUnBindObservable || (this._onUnBindObservable = new IV.b), this._onUnBindObservable
+         }
+ ... (38 more added lines; see GitHub link above)
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L221-L232` → after: `L798-L807`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R798) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L798-L807)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/313.js#L798-L807) · [Before (L221-L232)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/313.js#L221-L232)

```diff
-         }), [oF, gF, OF]),
-         fF = (0, HF.useMemo)((() => function(FF) {
-           const jF = [];
-           for (const HF of FF) {
-             var pF;
-             if (!KF(HF)) continue;
-             let FF = jF.at(-1);
-             (void 0 === FF || HF.atMs - FF.endMs > tF) && (FF = {
-               startMs: HF.atMs,
-               endMs: HF.atMs,
-               counts: new Map
-             }, jF.push(FF)), FF.endMs = HF.atMs, FF.counts.set(HF.code, (null !== (pF = FF.counts.get(HF.code)) && void 0 !== pF ? pF : 0) + 1)
+           return this._scene.forceWireframe
+         }
+         set wireframe(XV) {
+           this.fillMode = XV ? VV.WireFrameFillMode : VV.TriangleFillMode
+         }
+         get pointsCloud() {
+           switch (this._fillMode) {
+             case VV.PointFillMode:
+             case VV.PointListDrawMode:
+               return !0
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L234-L243` → after: `L809-L1003`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R809) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L809-L1003)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/313.js#L809-L1003) · [Before (L234-L243)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/313.js#L234-L243)

```diff
-           return jF.map((FF => {
-             let {
-               startMs: jF,
-               endMs: pF,
-               counts: HF
-             } = FF;
-             return {
-               startMs: jF,
-               endMs: pF,
-               keys: [...HF].sort(qF)
+           return this._scene.forcePointsCloud
+         }
+         set pointsCloud(XV) {
+           this.fillMode = XV ? VV.PointFillMode : VV.TriangleFillMode
+         }
+         get fillMode() {
+           return this._fillMode
+         }
+         set fillMode(XV) {
+           this._fillMode !== XV && (this._fillMode = XV, this.NtV(VV.MiscDirtyFlag))
+         }
+         get useLogarithmicDepth() {
+           return this._useLogarithmicDepth
+         }
+         set useLogarithmicDepth(VV) {
+           const XV = this.xJ().QL().getCaps().fragmentDepthSupported;
+ ... (179 more added lines; see GitHub link above)
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L246-L253` → after: `L1042-L1116`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R1042) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L1042-L1116)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/313.js#L1042-L1116) · [Before (L246-L253)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/313.js#L246-L253)

```diff
-         }(oF.keys.filter((FF => gF.contains(FF.atMs))))), [oF.keys, gF]),
-         aF = FF => gF.toPosition(FF) / IF * 100,
-         VF = FF => aF(FF) / 100 * OF,
-         EF = FF => {
-           const jF = bF.current.getBoundingClientRect();
-           return {
-             px: FF - jF.left,
-             positionMs: Math.max(0, Math.min(jF.width, FF - jF.left)) / jF.width * IF
+         }
+         NtV(XV) {
+           this.xJ().blockMaterialDirtyMechanism || this._blockDirtyMechanism || (VV._DirtyCallbackArray.length = 0, XV & VV.ImageProcessingDirtyFlag && VV._DirtyCallbackArray.push(VV._ImageProcessingDirtyCallBack), XV & VV.TextureDirtyFlag && VV._DirtyCallbackArray.push(VV._Textu … [truncated]
+         }
+         resetDrawCache() {
+           const VV = this.xJ().meshes;
+           for (const XV of VV)
+             if (XV.YF)
+               for (const VV of XV.YF) VV.NL() === this && VV.resetDrawCache()
+         }
+         _markAllSubMeshesAsDirty(VV) {
+           const XV = this.xJ();
+           if (XV.blockMaterialDirtyMechanism || this._blockDirtyMechanism) return;
+           const PV = XV.meshes;
+           for (const tV of PV)
+             if (tV.YF)
+ ... (59 more added lines; see GitHub link above)
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L255-L303` → after: `L1118-L1125`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R1118) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L1118-L1125)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/313.js#L1118-L1125) · [Before (L255-L303)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/313.js#L255-L303)

```diff
-         },
-         dF = null === XF || 0 === OF ? null : {
-           px: XF,
-           positionMs: Math.max(0, Math.min(OF, XF)) / OF * IF
-         },
-         nF = null === dF || null === MF ? null : function(FF, jF) {
-           const pF = Math.max(0, Math.min(FF.fps.length - 1, Math.floor(jF / FF.bucketMs))),
-             HF = FF.fps[pF];
-           return null === HF ? null : Math.round(HF)
-         }(MF, dF.positionMs),
-         BF = null !== dF && zF.some((FF => dF.px >= VF(FF.startMs) && dF.px < VF(FF.endMs))),
-         AF = null === dF ? void 0 : vF.find((FF => {
-           var jF;
-           return dF.px >= VF(FF.atMs) - yF && dF.px <= VF(null !== (jF = FF.endMs) && void 0 !== jF ? jF : FF.atMs) + yF
-         })),
-         UF = null === dF ? void 0 : fF.find((FF => dF.px >= VF(FF.startMs) - yF && dF.px <= VF(FF.endMs) + yF));
- ... (33 more removed lines; see GitHub link above)
+           if (!0 !== PV)
+             if (this.meshMap)
+               for (const pV in this.meshMap) {
+                 const VV = this.meshMap[pV];
+                 this._disposeMeshResources(VV)
+               } else {
+                 const VV = tV.meshes;
+                 for (const XV of VV) this._disposeMeshResources(XV)
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L305-L312` → after: `L1127-L1141`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R1127) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L1127-L1141)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/313.js#L1127-L1141) · [Before (L305-L312)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/313.js#L305-L312)

```diff
-             }, FF.startMs)
-           })), zF.map((FF => {
-             const jF = aF(FF.startMs);
-             return (0, ZF.jsx)("div", {
-               className: "brv-seekbar-video-gap",
-               style: {
-                 left: `${jF}%`,
-                 width: aF(FF.endMs) - jF + "%"
+           this._uniformBuffer.dispose(), this._drawWrapper.effect && (this._storeEffectOnSubMeshes || this._drawWrapper.effect.dispose(), this._drawWrapper.effect = null), this.metadata = null, this.HJ.notifyObservers(this), this.HJ.clear(), this._onBindObservable && this._onBind … [truncated]
+         }
+         _disposeMeshResources(VV) {
+           if (!VV) return;
+           const XV = VV.geometry,
+             PV = VV._internalAbstractMeshDataInfo._materialForRenderPass;
+           if (this._storeEffectOnSubMeshes) {
+             if (VV.YF && PV)
+               for (const tV of VV.YF) {
+                 const VV = tV._drawWrappers;
+                 for (let pV = 0; pV < VV.length; pV++) {
+                   const fV = VV[pV]?.effect;
+                   if (!fV) continue;
+                   PV[pV] === this && (XV?._releaseVertexArrayObject(fV), tV._removeDrawWrapper(pV, !0, !0))
+                 }
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L314-L336` → after: `L1143-L1171`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R1143) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L1143-L1171)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/313.js#L1143-L1171) · [Before (L314-L336)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/313.js#L314-L336)

```diff
-             }, FF.startMs)
-           })), (0, ZF.jsx)("div", {
-             className: "brv-seekbar-progress"
-           }), null !== dF && (0, ZF.jsx)("div", {
-             className: "brv-seekbar-hover",
-             style: {
-               left: dF.px
-             }
-           })]
-         }), oF.inputRecorded && (0, ZF.jsx)(hF, {
-           draw: xF,
-           className: "brv-seekbar-input"
-         }), (0, ZF.jsx)("div", {
-           className: "brv-seekbar-markers",
-           children: vF.map(((FF, jF) => {
-             var pF;
- ... (7 more removed lines; see GitHub link above)
+           } else XV?._releaseVertexArrayObject(this._drawWrapper.effect);
+           VV.material !== this || VV.RgV || (VV.material = null)
+         }
+         serialize() {
+           const VV = kV.b.Serialize(this);
+           return VV.stencil = this.stencil.serialize(), VV.uniqueId = this.uniqueId, this._serializePlugins(VV), VV
+         }
+         _serializePlugins(VV) {
+           if (VV.plugins = {}, this.pluginManager)
+             for (const XV of this.pluginManager._plugins) XV.doNotSerialize || (VV.plugins[XV.getClassName()] = XV.serialize())
+         }
+         static ParseAlphaMode(VV, XV) {
+           void 0 !== VV._alphaMode ? XV._alphaMode = Array.isArray(VV._alphaMode) ? [...VV._alphaMode] : [VV._alphaMode] : void 0 !== VV.alphaMode ? XV._alphaMode = Array.isArray(VV.alphaMode) ? [...VV.alphaMode] : [VV.alphaMode] : XV._alphaMode = [2]
+         }
+         static Parse(XV, PV, tV) {
+           if (XV.customType) {
+ ... (13 more added lines; see GitHub link above)
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L338-L345` → after: `L1173-L1185`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R1173) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L1173-L1185)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/313.js#L1173-L1185) · [Before (L338-L345)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/313.js#L338-L345)

```diff
-             }, jF)
-           }))
-         }), (0, ZF.jsx)("div", {
-           className: "brv-seekbar-playhead"
-         }), null !== dF && (0, ZF.jsxs)("div", {
-           className: "brv-tooltip",
-           style: {
-             left: dF.px
+               SV?.parse(IV, PV, tV)
+             }
+         }
+       }, (() => {
+         const fV = "function" === typeof Symbol && Symbol.metadata ? Object.create(null) : void 0;
+         XV = [(0, pV.K)()], PV = [(0, pV.K)()], nV = [(0, pV.K)()], eV = [(0, pV.K)()], sV = [(0, pV.K)()], YV = [(0, pV.K)()], UV = [(0, pV.K)()], CV = [(0, pV.K)("alpha")], lV = [(0, pV.K)("backFaceCulling")], EV = [(0, pV.K)("textureRepetitionMode")], OV = [(0, pV.K)("textureR … [truncated]
+           kind: "getter",
+           name: "pointsCloud",
+           static: !1,
+           private: !1,
+           access: {
+             has: VV => "pointsCloud" in VV,
+             get: VV => VV.pointsCloud
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L347-L370` → after: `L1187-L1547`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R1187) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L1187-L1547)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/313.js#L1187-L1547) · [Before (L347-L370)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/313.js#L347-L370)

```diff
-           children: [JF(dF.positionMs), null !== nF && ` \xb7 ${CF.fps(nF)}`, void 0 !== AF && ` \xb7 ${DF(AF,CF)}`, BF && ` \xb7 ${CF.videoGap}`, void 0 !== UF && ` \xb7 ${CF.unboundKeys((eF=UF.keys,eF.map((FF=>{let[jF,pF]=FF;return pF>1?`${iF(jF)} \xd7${pF}`:iF(jF)})).join(", " … [truncated]
-         })]
-       });
-       var eF
-     }
-     var OF = pF(5857),
-       YF = pF(1314),
-       XF = pF(5716),
-       QF = pF(1545),
-       mF = pF(1665),
-       IF = pF(1550),
-       MF = pF(7813),
-       TF = pF(6348),
-       LF = pF(6345);
-     const xF = [.5, 1, 2, 4, 8, 16];
-     var fF = pF(43265);
- ... (8 more removed lines; see GitHub link above)
+           metadata: fV
+         }, null, NV), (0, tV.j)(VV, null, hV, {
+           kind: "getter",
+           name: "fillMode",
+           static: !1,
+           private: !1,
+           access: {
+             has: VV => "fillMode" in VV,
+             get: VV => VV.fillMode
+           },
+           metadata: fV
+         }, null, NV), (0, tV.j)(VV, null, qV, {
+           kind: "getter",
+           name: "useLogarithmicDepth",
+           static: !1,
+           private: !1,
+ ... (345 more added lines; see GitHub link above)
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L372-L374` → after: `L1549-L1563`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R1549) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L1549-L1563)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/313.js#L1549-L1563) · [Before (L372-L374)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/313.js#L372-L374)

```diff
-       }
-       return pF
-     }
+       })(), VV.TriangleFillMode = 0, VV.WireFrameFillMode = 1, VV.PointFillMode = 2, VV.PointListDrawMode = 3, VV.LineListDrawMode = 4, VV.LineLoopDrawMode = 5, VV.LineStripDrawMode = 6, VV.TriangleStripDrawMode = 7, VV.TriangleFanDrawMode = 8, VV.ClockWiseSideOrientation = 0, VV … [truncated]
+         VV._FresnelDirtyCallBack(XV), VV._MiscDirtyCallBack(XV)
+       }, VV._TextureAndMiscDirtyCallBack = XV => {
+         VV._TextureDirtyCallBack(XV), VV._MiscDirtyCallBack(XV)
+       }, VV._DirtyCallbackArray = [], VV._RunDirtyCallBacks = XV => {
+         for (const PV of VV._DirtyCallbackArray) PV(XV)
+       }, VV
+     })();
+     Object.getOwnPropertyDescriptor(eV.prototype, "pluginManager") || Object.defineProperty(eV.prototype, "pluginManager", (0, nV.g)("Material", "pluginManager"))
+   },
+   43661: (VV, XV, PV) => {
+     PV.d(XV, {
+       b: () => pV
+     });
+     var tV = PV(43238);
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L376-L380` → after: `L1565-L1566`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R1565) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L1565-L1566)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/313.js#L1565-L1566) · [Before (L376-L380)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/313.js#L376-L380)

```diff
-       constructor(FF) {
-         this.TZ = void 0, this.durationMs = void 0, this.positionStarts = void 0, this.TZ = aF(FF), this.positionStarts = [];
-         let jF = 0;
-         for (const pF of this.TZ) this.positionStarts.push(jF), jF += pF.endMs - pF.startMs;
-         this.durationMs = jF
+       static get DiffuseTextureEnabled() {
+         return this._DiffuseTextureEnabled
```

#### 24. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L382-L384` → after: `L1568-L1569`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R1568) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L1568-L1569)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/313.js#L1568-L1569) · [Before (L382-L384)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/313.js#L382-L384)

```diff
-       get startMs() {
-         var FF, jF;
-         return null !== (FF = null === (jF = this.TZ[0]) || void 0 === jF ? void 0 : jF.startMs) && void 0 !== FF ? FF : 0
+       static set DiffuseTextureEnabled(VV) {
+         this._DiffuseTextureEnabled !== VV && (this._DiffuseTextureEnabled = VV, tV.d.MarkAllMaterialsAsDirty(1))
```

#### 25. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L386-L388` → after: `L1571-L1572`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R1571) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L1571-L1572)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/313.js#L1571-L1572) · [Before (L386-L388)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/313.js#L386-L388)

```diff
-       get endMs() {
-         var FF, jF;
-         return null !== (FF = null === (jF = this.TZ.at(-1)) || void 0 === jF ? void 0 : jF.endMs) && void 0 !== FF ? FF : 0
+       static get BaseWeightTextureEnabled() {
+         return this._BaseWeightTextureEnabled
```

#### 26. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L390-L395` → after: `L1574-L1575`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R1574) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L1574-L1575)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/313.js#L1574-L1575) · [Before (L390-L395)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/313.js#L390-L395)

```diff
-       toPosition(FF) {
-         for (let jF = 0; jF < this.TZ.length; jF++) {
-           const pF = this.TZ[jF];
-           if (FF < pF.endMs) return this.positionStarts[jF] + Math.max(0, FF - pF.startMs)
-         }
-         return this.durationMs
+       static set BaseWeightTextureEnabled(VV) {
+         this._BaseWeightTextureEnabled !== VV && (this._BaseWeightTextureEnabled = VV, tV.d.MarkAllMaterialsAsDirty(1))
```

#### 27. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L397-L401` → after: `L1577-L1578`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R1577) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L1577-L1578)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/313.js#L1577-L1578) · [Before (L397-L401)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/313.js#L397-L401)

```diff
-       toTime(FF) {
-         const jF = Math.max(0, Math.min(this.durationMs, FF));
-         for (let pF = this.TZ.length - 1; pF >= 0; pF--)
-           if (jF >= this.positionStarts[pF]) return this.TZ[pF].startMs + (jF - this.positionStarts[pF]);
-         return this.startMs
+       static get BaseDiffuseRoughnessTextureEnabled() {
+         return this._BaseDiffuseRoughnessTextureEnabled
```

#### 28. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L403-L404` → after: `L1580-L1581`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R1580) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L1580-L1581)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/313.js#L1580-L1581) · [Before (L403-L404)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/313.js#L403-L404)

```diff
-       contains(FF) {
-         return this.TZ.some((jF => FF >= jF.startMs && FF < jF.endMs))
+       static set BaseDiffuseRoughnessTextureEnabled(VV) {
+         this._BaseDiffuseRoughnessTextureEnabled !== VV && (this._BaseDiffuseRoughnessTextureEnabled = VV, tV.d.MarkAllMaterialsAsDirty(1))
```

#### 29. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L406-L411` → after: `L1583-L1584`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R1583) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L1583-L1584)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/313.js#L1583-L1584) · [Before (L406-L411)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/313.js#L406-L411)

```diff
-       nextPlayableTime(FF) {
-         for (const jF of this.TZ) {
-           if (FF < jF.startMs) return jF.startMs;
-           if (FF < jF.endMs) return FF
-         }
-         return null
+       static get DetailTextureEnabled() {
+         return this._DetailTextureEnabled
```

#### 30. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L413-L432` → after: `L1586-L1587`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R1586) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L1586-L1587)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/313.js#L1586-L1587) · [Before (L413-L432)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/313.js#L413-L432)

```diff
-     }
- 
-     function EF(FF) {
-       return [...FF].sort(((FF, jF) => FF.startMs - jF.startMs))
-     }
- 
-     function dF(FF, jF) {
-       let pF = 1 / 0,
-         HF = -1 / 0;
-       const oF = FF => {
-         pF = Math.min(pF, FF), HF = Math.max(HF, FF)
-       };
-       for (const vF of [...FF.videoSegments, ...FF.telemetryChunks]) oF(vF.startMs), oF(vF.endMs);
-       for (const vF of FF.domEvents) oF(jF.toEpoch(vF.timestamp));
-       return pF < HF ? {
-         startMs: pF,
- ... (4 more removed lines; see GitHub link above)
+       static set DetailTextureEnabled(VV) {
+         this._DetailTextureEnabled !== VV && (this._DetailTextureEnabled = VV, tV.d.MarkAllMaterialsAsDirty(1))
```

#### 31. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L434-L437` → after: `L1589-L1590`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R1589) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L1589-L1590)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/313.js#L1589-L1590) · [Before (L434-L437)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/313.js#L434-L437)

```diff
-     }
-     class nF {
-       constructor(FF, jF) {
-         this.wallNowMs = jF, this.anchorTimeMs = void 0, this.anchorWallMs = void 0, this.playingState = !1, this.speedState = 1, this.anchorTimeMs = FF, this.anchorWallMs = jF()
+       static get DecalMapEnabled() {
+         return this._DecalMapEnabled
```

#### 32. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L439-L440` → after: `L1592-L1593`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R1592) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L1592-L1593)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/313.js#L1592-L1593) · [Before (L439-L440)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/313.js#L439-L440)

```diff
-       get playing() {
-         return this.playingState
+       static set DecalMapEnabled(VV) {
+         this._DecalMapEnabled !== VV && (this._DecalMapEnabled = VV, tV.d.MarkAllMaterialsAsDirty(1))
```

#### 33. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L442-L443` → after: `L1595-L1596`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R1595) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L1595-L1596)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/313.js#L1595-L1596) · [Before (L442-L443)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/313.js#L442-L443)

```diff
-       get speed() {
-         return this.speedState
+       static get AmbientTextureEnabled() {
+         return this._AmbientTextureEnabled
```

#### 34. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L445-L446` → after: `L1598-L1599`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R1598) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L1598-L1599)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/313.js#L1598-L1599) · [Before (L445-L446)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/313.js#L445-L446)

```diff
-       timeMs() {
-         return this.timeAtWall(this.wallNowMs())
+       static set AmbientTextureEnabled(VV) {
+         this._AmbientTextureEnabled !== VV && (this._AmbientTextureEnabled = VV, tV.d.MarkAllMaterialsAsDirty(1))
```

#### 35. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L448-L449` → after: `L1601-L1602`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R1601) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L1601-L1602)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/313.js#L1601-L1602) · [Before (L448-L449)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/313.js#L448-L449)

```diff
-       timeAtWall(FF) {
-         return this.playingState ? this.anchorTimeMs + (FF - this.anchorWallMs) * this.speedState : this.anchorTimeMs
+       static get OpacityTextureEnabled() {
+         return this._OpacityTextureEnabled
```

#### 36. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L451-L452` → after: `L1604-L1605`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R1604) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L1604-L1605)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/313.js#L1604-L1605) · [Before (L451-L452)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/313.js#L451-L452)

```diff
-       play() {
-         this.reanchor(), this.playingState = !0
+       static set OpacityTextureEnabled(VV) {
+         this._OpacityTextureEnabled !== VV && (this._OpacityTextureEnabled = VV, tV.d.MarkAllMaterialsAsDirty(1))
```

#### 37. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L454-L455` → after: `L1607-L1608`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R1607) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L1607-L1608)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/313.js#L1607-L1608) · [Before (L454-L455)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/313.js#L454-L455)

```diff
-       pause() {
-         this.reanchor(), this.playingState = !1
+       static get ReflectionTextureEnabled() {
+         return this._ReflectionTextureEnabled
```

#### 38. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L457-L458` → after: `L1610-L1611`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R1610) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L1610-L1611)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/313.js#L1610-L1611) · [Before (L457-L458)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/313.js#L457-L458)

```diff
-       seek(FF) {
-         this.anchorTimeMs = FF, this.anchorWallMs = this.wallNowMs()
+       static set ReflectionTextureEnabled(VV) {
+         this._ReflectionTextureEnabled !== VV && (this._ReflectionTextureEnabled = VV, tV.d.MarkAllMaterialsAsDirty(1))
```

#### 39. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L460-L461` → after: `L1613-L1614`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R1613) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L1613-L1614)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/313.js#L1613-L1614) · [Before (L460-L461)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/313.js#L460-L461)

```diff
-       setSpeed(FF) {
-         this.reanchor(), this.speedState = FF
+       static get EmissiveTextureEnabled() {
+         return this._EmissiveTextureEnabled
```

#### 40. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L463-L465` → after: `L1616-L1617`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R1616) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L1616-L1617)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/313.js#L1616-L1617) · [Before (L463-L465)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/313.js#L463-L465)

```diff
-       reanchor() {
-         const FF = this.wallNowMs();
-         this.anchorTimeMs = this.timeAtWall(FF), this.anchorWallMs = FF
+       static set EmissiveTextureEnabled(VV) {
+         this._EmissiveTextureEnabled !== VV && (this._EmissiveTextureEnabled = VV, tV.d.MarkAllMaterialsAsDirty(1))
```

#### 41. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L467-L480` → after: `L1619-L1620`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R1619) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L1619-L1620)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/313.js#L1619-L1620) · [Before (L467-L480)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/313.js#L467-L480)

```diff
-     }
-     const BF = "bloxd-clock";
-     class AF {
-       constructor(FF) {
-         this.samples = void 0, this.samples = [];
-         for (const pF of FF) {
-           var jF;
-           const FF = pF.data;
-           pF.type === fF.c.Custom && (null === FF || void 0 === FF ? void 0 : FF.tag) === BF && "number" === typeof(null === (jF = FF.payload) || void 0 === jF ? void 0 : jF.epochMs) && this.samples.push({
-             domMs: pF.timestamp,
-             offsetMs: FF.payload.epochMs - pF.timestamp
-           })
-         }
-         this.samples.sort(((FF, jF) => FF.domMs - jF.domMs))
+       static get SpecularTextureEnabled() {
+         return this._SpecularTextureEnabled
```

#### 42. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L482-L483` → after: `L1622-L1623`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R1622) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L1622-L1623)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/313.js#L1622-L1623) · [Before (L482-L483)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/313.js#L482-L483)

```diff
-       toEpoch(FF) {
-         return FF + this.offsetAtDom(FF)
+       static set SpecularTextureEnabled(VV) {
+         this._SpecularTextureEnabled !== VV && (this._SpecularTextureEnabled = VV, tV.d.MarkAllMaterialsAsDirty(1))
```

#### 43. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L485-L486` → after: `L1625-L1626`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R1625) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L1625-L1626)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/313.js#L1625-L1626) · [Before (L485-L486)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/313.js#L485-L486)

```diff
-       toDom(FF) {
-         return FF - this.offsetAtDom(FF)
+       static get BumpTextureEnabled() {
+         return this._BumpTextureEnabled
```

#### 44. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L488-L496` → after: `L1628-L1713`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R1628) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L1628-L1713)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/313.js#L1628-L1713) · [Before (L488-L496)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/313.js#L488-L496)

```diff
-       offsetAtDom(FF) {
-         var jF, pF;
-         let HF = 0,
-           oF = this.samples.length - 1;
-         for (; HF < oF;) {
-           const jF = Math.ceil((HF + oF) / 2);
-           this.samples[jF].domMs <= FF ? HF = jF : oF = jF - 1
-         }
-         return null !== (jF = null === (pF = this.samples[HF]) || void 0 === pF ? void 0 : pF.offsetMs) && void 0 !== jF ? jF : 0
+       static set BumpTextureEnabled(VV) {
+         this._BumpTextureEnabled !== VV && (this._BumpTextureEnabled = VV, tV.d.MarkAllMaterialsAsDirty(1))
+       }
+       static get LightmapTextureEnabled() {
+         return this._LightmapTextureEnabled
+       }
+       static set LightmapTextureEnabled(VV) {
+         this._LightmapTextureEnabled !== VV && (this._LightmapTextureEnabled = VV, tV.d.MarkAllMaterialsAsDirty(1))
+       }
+       static get RefractionTextureEnabled() {
+         return this._RefractionTextureEnabled
+       }
+       static set RefractionTextureEnabled(VV) {
+         this._RefractionTextureEnabled !== VV && (this._RefractionTextureEnabled = VV, tV.d.MarkAllMaterialsAsDirty(1))
+       }
+       static get ColorGradingTextureEnabled() {
+ ... (70 more added lines; see GitHub link above)
```

#### 45. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L499-L502` → after: `L1716-L1766`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R1716) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L1716-L1766)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/313.js#L1716-L1766) · [Before (L499-L502)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/313.js#L499-L502)

```diff
-     const UF = new Set([fF.f.MouseMove, fF.f.MouseInteraction, fF.f.Scroll, fF.f.Input, fF.f.TouchMove, fF.f.Drag]),
-       eF = "bloxd-active",
-       GF = "player_death",
-       SF = "error",
+     pV._DiffuseTextureEnabled = !0, pV._BaseWeightTextureEnabled = !0, pV._BaseDiffuseRoughnessTextureEnabled = !0, pV._DetailTextureEnabled = !0, pV._DecalMapEnabled = !0, pV._AmbientTextureEnabled = !0, pV._OpacityTextureEnabled = !0, pV._ReflectionTextureEnabled = !0, pV._Emis … [truncated]
+   },
+   43650: (VV, XV, PV) => {
+     PV.d(XV, {
+       $: () => dV,
+       B: () => UV,
+       E: () => KV,
+       G: () => rV,
+       H: () => kV,
+       L: () => bV,
+       P: () => hV,
+       S: () => vV,
+       U: () => zV,
+       V: () => iV,
+       Z: () => sV,
+       b: () => aV,
+ ... (35 more added lines; see GitHub link above)
```

#### 46. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L504-L507` → after: `L1768-L1773`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R1768) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L1768-L1773)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/313.js#L1768-L1773) · [Before (L504-L507)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/313.js#L504-L507)

```diff
-         $exception: "error",
-         [SF]: "error",
-         death: "death",
-         [GF]: "death"
+         NUM_MORPH_INFLUENCERS: 0,
+         NORMAL: !1,
+         TANGENT: !1,
+         UV: !1,
+         UV2: !1,
+         COLOR: !1
```

#### 47. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L511-L535` → after: `L1777-L1778`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R1777) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L1777-L1778)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/313.js#L1777-L1778) · [Before (L511-L535)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/313.js#L511-L535)

```diff
-       return function(FF, jF) {
-         const pF = [];
-         for (const HF of FF) {
-           let FF = HF.startMs;
-           for (const oF of jF) oF.endMs <= FF || oF.startMs >= HF.endMs || (oF.startMs > FF && pF.push({
-             startMs: FF,
-             endMs: oF.startMs
-           }), FF = Math.max(FF, oF.endMs));
-           FF < HF.endMs && pF.push({
-             startMs: FF,
-             endMs: HF.endMs
-           })
-         }
-         return pF
-       }(function(FF) {
-         const jF = [];
- ... (9 more removed lines; see GitHub link above)
+       let tV = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
+       PV && VV.fogEnabled && (!XV || XV.applyFog) && 0 !== VV.fogMode && (PV.setFloat4("vFogInfos", VV.fogMode, VV.fogStart, VV.fogEnd, VV.fogDensity), tV ? (VV.fogColor.toLinearSpaceToRef(jV, VV.QL().useExactSrgbConversions), PV.setColor3("vFogColor", jV)) : PV.setColor3("vFogCo … [truncated]
```

#### 48. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L538-L540` → after: `L1781-L1783`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R1781) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L1781-L1783)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/313.js#L1781-L1783) · [Before (L538-L540)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/313.js#L538-L540)

```diff
-     function uF(FF) {
-       var jF, pF, HF;
-       return FF.type === fF.c.IncrementalSnapshot ? UF.has(null !== (pF = null === (HF = FF.data) || void 0 === HF ? void 0 : HF.source) && void 0 !== pF ? pF : -1) : FF.type === fF.c.Custom && (null === (jF = FF.data) || void 0 === jF ? void 0 : jF.tag) === eF
+     function bV(VV, XV, PV, tV, pV, fV, IV, SV, gV, jV) {
+       const cV = VV.numMaxInfluencers || VV.numInfluencers;
+       return cV <= 0 ? 0 : (XV.push("#define MORPHTARGETS"), VV.hasPositions && XV.push("#define MORPHTARGETTEXTURE_HASPOSITIONS"), VV.hasNormals && XV.push("#define MORPHTARGETTEXTURE_HASNORMALS"), VV.hasTangents && XV.push("#define MORPHTARGETTEXTURE_HASTANGENTS"), VV.hasUVs && … [truncated]
```

#### 49. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L543-L560` → after: `L1786-L1799`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R1786) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L1786-L1799)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/313.js#L1786-L1799) · [Before (L543-L560)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/313.js#L543-L560)

```diff
-     function rF(FF, jF) {
-       const pF = [];
-       for (const WF of FF)
-         if (WF.type === fF.c.Custom) {
-           var HF;
-           const FF = null === (HF = WF.data) || void 0 === HF ? void 0 : HF.tag,
-             oF = void 0 === FF ? void 0 : wF[FF];
-           void 0 !== oF && pF.push({
-             kind: oF,
-             atMs: jF.toEpoch(WF.timestamp)
-           })
-         } else if (WF.type === fF.c.Plugin) {
-         var oF, vF;
-         const FF = WF.data;
-         "rrweb/console@1" !== (null === FF || void 0 === FF ? void 0 : FF.plugin) || "error" !== (null === (oF = FF.payload) || void 0 === oF ? void 0 : oF.level) && "assert" !== (null === (vF = FF.payload) || void 0 === vF ? void 0 : vF.level) || pF.push({
-           kind: "error",
- ... (2 more removed lines; see GitHub link above)
+     function kV(VV, XV, PV) {
+       let fV = !(arguments.length > 3 && void 0 !== arguments[3]) || arguments[3];
+       const IV = PV.NUM_MORPH_INFLUENCERS;
+       if (IV > 0 && pV.c.LastCreatedEngine) {
+         const SV = pV.c.LastCreatedEngine.getCaps().maxVertexAttribs,
+           gV = XV.morphTargetManager;
+         if (gV?.isUsingTextureForTargets) return;
+         const jV = gV && gV.supportsPositions && fV,
+           ZV = gV && gV.supportsNormals && PV.NORMAL,
+           cV = gV && gV.supportsTangents && PV.TANGENT,
+           bV = gV && gV.supportsUVs && PV.UV1,
+           kV = gV && gV.supportsUV2s && PV.UV2,
+           LV = gV && gV.supportsColors && PV.VERTEXCOLOR;
+         for (let PV = 0; PV < IV; PV++) jV && VV.push("position" + PV), ZV && VV.push("normal" + PV), cV && VV.push("tangent" + PV), bV && VV.push("uv_" + PV), kV && VV.push("uv2_" + PV), LV && VV.push("color" + PV), VV.length > SV && tV.d.Error("Cannot add more vertex attributes … [truncated]
```

#### 50. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L564-L597` → after: `L1802-L1805`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R1802) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L1802-L1805)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/313.js#L1802-L1805) · [Before (L564-L597)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/313.js#L564-L597)

```diff
-     const kF = 3e6;
-     class PF {
-       constructor(FF, jF) {
-         let pF = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Date.now,
-           HF = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : kF;
-         this.fetchUrls = FF, this.onUrls = jF, this.wallNowMs = pF, this.refreshableAfterMs = HF, this.lastRefreshWallMs = -1 / 0, this.urlsFetchedAtWallMs = void 0, this.inFlight = !1, this.timer = null, this.destroyed = !1, this.urlsFetchedAtWallMs = pF()
-       }
-       get refreshing() {
-         return this.inFlight
-       }
-       request() {
-         if (null === this.fetchUrls || this.destroyed || null !== this.timer || this.inFlight) return;
-         if (this.wallNowMs() - this.urlsFetchedAtWallMs < this.refreshableAfterMs) return;
-         const FF = this.lastRefreshWallMs + 6e4 - this.wallNowMs();
-         FF > 0 ? this.timer = setTimeout((() => {
-           this.timer = null, this.request()
- ... (18 more removed lines; see GitHub link above)
+ 
+     function LV(VV) {
+       let XV = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
+       VV.push("world0"), VV.push("world1"), VV.push("world2"), VV.push("world3"), XV && (VV.push("previousWorld0"), VV.push("previousWorld1"), VV.push("previousWorld2"), VV.push("previousWorld3"))
```

#### 51. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L599-L649` → after: `L1807-L1810`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R1807) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L1807-L1810)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/313.js#L1807-L1810) · [Before (L599-L649)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/313.js#L599-L649)

```diff
-     class NF {
-       constructor(FF, jF) {
-         let pF = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Date.now,
-           HF = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : kF;
-         this.source = FF, this.description = jF, this.wallNowMs = pF, this.refreshableAfterMs = HF, this.entries = new Map, this.unavailable = new Set, this.inFlight = !1, this.failedFetches = 0, this.retryAtWallMs = -1 / 0, this.destroyed = !1
-       }
-       reset(FF) {
-         this.entries.clear(), this.unavailable.clear(), this.failedFetches = 0, this.retryAtWallMs = -1 / 0;
-         const jF = this.wallNowMs();
-         for (const pF of FF) this.entries.set(pF.sequence, {
-           urls: pF,
-           fetchedAtWallMs: jF
-         })
-       }
-       get(FF) {
-         const jF = this.getFresh(FF);
- ... (35 more removed lines; see GitHub link above)
+ 
+     function TV(VV, XV) {
+       const PV = VV.morphTargetManager;
+       VV && PV && XV.setFloatArray("morphTargetInfluences", PV.influences)
```

#### 52. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L651-L759` → after: `L1812-L1814`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R1812) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L1812-L1814)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/313.js#L1812-L1814) · [Before (L651-L759)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/313.js#L651-L759)

```diff
-     class Fj {
-       constructor(FF, jF, pF, HF) {
-         let oF = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null,
-           vF = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : Date.now,
-           WF = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : kF;
-         this.load = jF, this.onLoaded = pF, this.onFailed = HF, this.chunks = void 0, this.urls = void 0, this.loading = 0, this.merged = jj([]), this.hidden = [], this.destroyed = !1, this.chunks = [...FF].sort(((FF, jF) => FF.startMs - jF.startMs)).map((FF => ({
-           chunk: FF,
-           status: "idle",
-           attempts: 0,
-           telemetry: null
-         }))), this.urls = new NF(oF, "telemetry URLs", vF, WF), this.urls.reset(Hj(FF))
-       }
-       get telemetry() {
-         return this.merged
-       }
-       get hiddenRanges() {
- ... (93 more removed lines; see GitHub link above)
+ 
+     function wV(VV, XV) {
+       XV.bindToEffect(VV, "Scene")
```

#### 53. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L762-L770` → after: `L1817-L1845`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R1817) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L1817-L1845)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/313.js#L1817-L1845) · [Before (L762-L770)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/313.js#L762-L770)

```diff
-     function jj(FF) {
-       return {
-         inputRecorded: FF.some((FF => FF.keys.length > 0)),
-         frames: FF.flatMap((FF => FF.frames)),
-         states: FF.flatMap((FF => FF.states)),
-         events: FF.flatMap((FF => FF.events)),
-         actions: FF.flatMap((FF => FF.actions)),
-         keys: FF.flatMap((FF => FF.keys))
-       }
+     function nV(VV, XV, PV, tV) {
+       let pV = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null,
+         fV = arguments.length > 5 && void 0 !== arguments[5] && arguments[5],
+         IV = arguments.length > 6 && void 0 !== arguments[6] && arguments[6],
+         gV = arguments.length > 7 && void 0 !== arguments[7] && arguments[7],
+         jV = arguments.length > 8 && void 0 !== arguments[8] && arguments[8],
+         ZV = arguments.length > 9 && void 0 !== arguments[9] && arguments[9],
+         cV = arguments.length > 10 && void 0 !== arguments[10] && arguments[10],
+         bV = arguments.length > 11 && void 0 !== arguments[11] ? arguments[11] : 0;
+       if (VV.texturesEnabled && pV && SV.b.ReflectionTextureEnabled) {
+         if (PV.JXV("reflectionMatrix", pV.getReflectionTextureMatrix()), PV.updateFloat2("vReflectionInfos", pV.level * VV.iblIntensity, bV), gV && pV.boundingBoxSize) {
+           const VV = pV;
+           PV.updateVector3("vReflectionPosition", VV.boundingBoxPosition), PV.updateVector3("vReflectionSize", VV.boundingBoxSize)
+         }
+         if (fV) {
+           const VV = pV.getSize().width;
+ ... (13 more added lines; see GitHub link above)
```

#### 54. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L773-L782` → after: `L1848-L1854`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R1848) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L1848-L1854)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/313.js#L1848-L1854) · [Before (L773-L782)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/313.js#L773-L782)

```diff
-     function pj(FF, jF) {
-       const {
-         actions: pF
-       } = FF;
-       return !FF.inputRecorded || pF.length > 0 && pF[0].atMs <= jF.startMs + 1 ? FF : {
-         ...FF,
-         actions: [{
-           atMs: jF.startMs,
-           bits: 0
-         }, ...pF]
+     function eV(VV, XV, PV) {
+       let tV = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null,
+         pV = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
+       if (tV && SV.b.ReflectionTextureEnabled) {
+         XV.LODBASEDMICROSFURACE ? PV.setTexture("reflectionSampler", tV) : (PV.setTexture("reflectionSampler", tV._lodTextureMid || tV), PV.setTexture("reflectionSamplerLow", tV._lodTextureLow || tV), PV.setTexture("reflectionSamplerHigh", tV._lodTextureHigh || tV)), XV.USEIRRADI … [truncated]
+         const fV = VV.iblCdfGenerator;
+         pV && fV && PV.setTexture("icdfSampler", fV.getIcdfTexture())
```

#### 55. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L786-L796` → after: `L1858-L1859`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R1858) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L1858-L1859)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/313.js#L1858-L1859) · [Before (L786-L796)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/313.js#L786-L796)

```diff
-     function Hj(FF) {
-       return FF.flatMap((FF => {
-         let {
-           sequence: jF,
-           url: pF
-         } = FF;
-         return void 0 === jF || void 0 === pF ? [] : [{
-           sequence: jF,
-           url: pF
-         }]
-       }))
+     function sV(VV, XV, PV) {
+       XV._needUVs = !0, XV[PV] = !0, VV.optimizeUVAllocation && VV.getTextureMatrix().isIdentityAs3x2() ? (XV[PV + "DIRECTUV"] = VV.coordinatesIndex + 1, XV["MAINUV" + (VV.coordinatesIndex + 1)] = !0) : XV[PV + "DIRECTUV"] = 0
```

#### 56. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L799-L800` → after: `L1862-L1864`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R1862) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L1862-L1864)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/313.js#L1862-L1864) · [Before (L799-L800)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/313.js#L799-L800)

```diff
-     function oj(FF, jF) {
-       return FF < jF.startMs ? jF.startMs - FF : FF > jF.endMs ? 2 * (FF - jF.endMs) : 0
+     function YV(VV, XV, PV) {
+       const tV = VV.getTextureMatrix();
+       XV.JXV(PV + "Matrix", tV)
```

#### 57. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L802-L889` → after: `L1866-L1881`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R1866) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L1866-L1881)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/313.js#L1866-L1881) · [Before (L802-L889)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/313.js#L802-L889)

```diff
-     class vj {
-       constructor(FF, jF, pF, HF) {
-         this.data = FF, this.domClock = jF, this.timeline = pF, this.options = HF, this.telemetry = void 0, this.activityTimes = void 0, this.markerList = [], this.inactiveRangeList = [], this.videoGapRanges = [], this.activityTimes = function(FF, jF) {
-           return FF.filter(uF).map((FF => jF.toEpoch(FF.timestamp)))
-         }(FF.domEvents, jF), this.telemetry = new Fj(FF.telemetryChunks, HF.loadTelemetryChunk, (() => {
-           this.rebuild()
-         }), HF.onTelemetryFailed, HF.telemetryUrls), this.rebuild()
-       }
-       get markers() {
-         return this.markerList
-       }
-       get inactiveRanges() {
-         return this.inactiveRangeList
-       }
-       get videoGaps() {
-         return this.videoGapRanges
- ... (72 more removed lines; see GitHub link above)
+ 
+     function UV(VV, XV, PV) {
+       PV.BAKED_VERTEX_ANIMATION_TEXTURE && PV.INSTANCES && VV.push("bakedVertexAnimationSettingsInstanced")
+     }
+ 
+     function CV(VV, XV, PV) {
+       var tV;
+       if (XV && VV && (VV.computeBonesUsingShaders && XV._bonesComputationForcedToCPU && (VV.computeBonesUsingShaders = !1), VV.useBones && VV.computeBonesUsingShaders && VV.skeleton)) {
+         const pV = VV.skeleton;
+         if (pV.isUsingTextureForMatrices && XV.getUniformIndex("boneTextureInfo") > -1) {
+           const PV = pV.getTransformMatrixTexture(VV);
+           XV.setTexture("boneSampler", PV), XV.setFloat2("boneTextureInfo", pV._textureWidth, pV._textureHeight)
+         } else {
+           const fV = pV.getTransformMatrices(VV);
+           fV && (XV.setMatrices("mBones", fV), PV && VV.xJ().prePassRenderer && VV.xJ().prePassRenderer.getIndex(2) && (PV.previousBones[VV.uniqueId] || (PV.previousBones[VV.uniqueId] = fV.slice()), XV.setMatrices("mPreviousBones", PV.previousBones[VV.uniqueId]), tV = fV, PV.prev … [truncated]
+         }
```

#### 58. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L893-L894` → after: `L1885-L1887`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R1885) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L1885-L1887)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/313.js#L1885-L1887) · [Before (L893-L894)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/313.js#L893-L894)

```diff
-     function Wj(FF) {
-       return jF => FF >= jF.startMs && FF < jF.endMs
+     function lV(VV, XV, PV, tV, pV) {
+       let fV = !(arguments.length > 5 && void 0 !== arguments[5]) || arguments[5];
+       VV._bindLight(XV, PV, tV, pV, fV)
```

#### 59. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L896-L934` → after: `L1889-L1896`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R1889) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L1889-L1896)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/313.js#L1889-L1896) · [Before (L896-L934)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/313.js#L896-L934)

```diff
-     class tj {
-       constructor() {
-         this.addedAt = new Map, this.settleQueued = !1, this.plugin = {
-           handler: (FF, jF, pF) => {
-             let {
-               replayer: HF
-             } = pF;
-             this.record(FF), jF && !this.settleQueued && (this.settleQueued = !0, queueMicrotask((() => {
-               this.settleQueued = !1, this.settle(HF)
-             })))
-           }
-         }
-       }
-       settle(FF) {
-         const jF = FF.iframe.contentDocument;
-         if (null === jF || void 0 === jF || !jF.documentElement.classList.contains("rrweb-paused")) return;
- ... (23 more removed lines; see GitHub link above)
+     const EV = 4,
+       OV = new WeakMap;
+ 
+     function FV(VV, XV, PV, tV) {
+       let pV = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 4;
+       const fV = Math.min(XV.lightSources.length, pV);
+       for (let IV = 0; IV < fV; IV++) {
+         lV(XV.lightSources[IV], IV, VV, PV, "boolean" === typeof tV ? tV : tV.SPECULARTERM, XV.receiveShadows)
```

#### 60. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L949-L962` → after: `L1900-L1901`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R1900) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L1900-L1901)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/313.js#L1900-L1901) · [Before (L949-L962)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/313.js#L949-L962)

```diff
-     function Rj(FF, jF) {
-       let {
-         hosts: pF
-       } = jF, HF = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
-       const oF = FF.trim();
-       if (/[\\\u0000-\u001f]/.test(oF)) return !1;
-       if (!Zj.test(oF)) return !0;
-       let vF;
-       try {
-         vF = new URL(oF.startsWith("//") ? `https:${oF}` : oF)
-       } catch {
-         return !1
-       }
-       return "data:" === vF.protocol ? HF ? "text/css" !== oF.slice(5).split(/[,;]/)[0].trim().toLowerCase() : yj.test(oF) : "blob:" === vF.protocol || ("http:" === vF.protocol || "https:" === vF.protocol) && pF.some((FF => vF.hostname === FF || vF.hostname.endsWith(`.${FF}`)))
+     function KV(VV, XV, PV, tV) {
+       PV.NUM_BONE_INFLUENCERS > 0 && (tV.addCPUSkinningFallback(0, XV), VV.push("matricesIndices"), VV.push("matricesWeights"), PV.NUM_BONE_INFLUENCERS > 4 && (VV.push("matricesIndicesExtra"), VV.push("matricesWeightsExtra")))
```

#### 61. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L966-L971` → after: `L1905`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R1905) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L1905)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/313.js#L1905) · [Before (L966-L971)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/313.js#L966-L971)

```diff
-       return FF.replace(gj, (function(FF) {
-         for (var pF = arguments.length, HF = new Array(pF > 1 ? pF - 1 : 0), oF = 1; oF < pF; oF++) HF[oF - 1] = arguments[oF];
-         if (Rj(HF.slice(0, 7).find((FF => "string" === typeof FF)), jF, !0)) return FF;
-         const vF = FF.slice(0, 4).toLowerCase();
-         return "url(" === vF ? `url("${Jj}")` : "@imp" === vF ? `@import "${Jj}"` : `"${Jj}"`
-       }))
+       (XV.INSTANCES || XV.THIN_INSTANCES) && LV(VV, !!XV.PREPASS_VELOCITY), XV.INSTANCESCOLOR && VV.push("instanceColor")
```

#### 62. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L974-L975` → after: `L1908-L1913`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R1908) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L1908-L1913)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/313.js#L1908-L1913) · [Before (L974-L975)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/313.js#L974-L975)

```diff
-     function hj(FF) {
-       return sj.test(FF.replace(gj, '""'))
+     function WV(VV, XV) {
+       let PV = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 4,
+         tV = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0,
+         pV = 0;
+       for (let fV = 0; fV < PV && VV["LIGHT" + fV]; fV++) fV > 0 && (pV = tV + fV, XV.addFallback(pV, "LIGHT" + fV)), VV.SHADOWS || (VV["SHADOW" + fV] && XV.addFallback(tV, "SHADOW" + fV), VV["SHADOWPCF" + fV] && XV.addFallback(tV, "SHADOWPCF" + fV), VV["SHADOWPCSS" + fV] && XV.a … [truncated]
+       return pV
```

#### 63. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L978-L989` → after: `L1916-L1927`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R1916) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L1916-L1927)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/313.js#L1916-L1927) · [Before (L978-L989)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/313.js#L978-L989)

```diff
-     function bj(FF) {
-       let jF = "between";
-       for (let pF = 0; pF < FF.length; pF++) {
-         const HF = FF[pF];
-         if ("/" === HF && "*" === FF[pF + 1]) {
-           if (pF = FF.indexOf("*/", pF + 2), -1 === pF) return "open";
-           pF++, jF = "between"
-         } else if ('"' === HF || "'" === HF) {
-           for (pF++; pF < FF.length && FF[pF] !== HF && !/[\n\r\f]/.test(FF[pF]); pF++) "\\" === FF[pF] && pF++;
-           if (pF >= FF.length) return "open";
-           jF = "token"
-         } else "\\" === HF ? (pF++, jF = "token") : ";" === HF || "{" === HF || "}" === HF ? jF = "between" : /\s/.test(HF) || (jF = "token")
+     function dV(VV, XV, PV, tV, pV, fV, IV) {
+       let SV = arguments.length > 7 && void 0 !== arguments[7] && arguments[7],
+         gV = arguments.length > 8 && void 0 !== arguments[8] && arguments[8],
+         jV = arguments.length > 9 ? arguments[9] : void 0,
+         ZV = arguments.length > 10 ? arguments[10] : void 0;
+       if (IV._areMiscDirty) {
+         IV.LOGARITHMICDEPTH = PV, IV.POINTSIZE = tV, IV.FOG = pV && function(VV, XV) {
+           return XV.fogEnabled && VV.applyFog && 0 !== XV.fogMode
+         }(VV, XV), IV.NONUNIFORMSCALING = VV.nonUniformScaling, IV.ALPHATEST = fV, IV.DECAL_AFTER_DETAIL = SV, IV.USE_VERTEX_PULLING = gV, IV.RIGHT_HANDED = XV.useRightHandedSystem;
+         const cV = gV ? jV?.geometry?.getIndexBuffer() : null,
+           bV = !!jV && jV.isUnIndexed;
+         IV.VERTEX_PULLING_USE_INDEX_BUFFER = !!cV && !bV, IV.VERTEX_PULLING_INDEX_BUFFER_32BITS = !(!cV || bV) && cV.is32Bits, IV.VERTEXOUTPUT_INVARIANT = !!ZV
```

#### 64. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L994-L1001` → after: `L1931-L1938`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R1931) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L1931-L1938)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/313.js#L1931-L1938) · [Before (L994-L1001)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/313.js#L994-L1001)

```diff
-     function Oj(FF, jF) {
-       const pF = Dj(FF, jF);
-       if (hj(pF) || "open" === bj(pF)) return "";
-       if (!pF.includes("\\")) return pF;
-       const HF = function(FF) {
-         return FF.replace(lj, ((FF, jF, pF) => void 0 !== jF ? String.fromCodePoint(Math.min(parseInt(jF, 16), 1114111)) : null !== pF && void 0 !== pF ? pF : ""))
-       }(pF);
-       return Dj(HF, jF) !== HF || hj(HF) ? "" : pF
+     function aV(VV, XV, PV) {
+       let tV = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
+       if (!VV.lightsEnabled || tV) return !0;
+       const pV = XV.lightSources,
+         fV = Math.min(pV.length, PV);
+       for (let IV = 0; IV < fV; IV++)
+         if (!pV[IV].areLightTexturesReady()) return !1;
+       return !0
```

#### 65. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L1004-L1006` → after: `L1941-L1973`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R1941) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L1941-L1973)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/313.js#L1941-L1973) · [Before (L1004-L1006)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/313.js#L1004-L1006)

```diff
-     function Yj(FF, jF) {
-       const pF = ij.test(FF) ? Oj(FF, jF) : FF;
-       return pF.split("/* rr_split */").every((FF => "between" === bj(FF))) ? pF : ""
+     function iV(VV, XV, PV, pV) {
+       let fV = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 4,
+         IV = arguments.length > 5 && void 0 !== arguments[5] && arguments[5];
+       if (!PV._areLightsDirty) return PV._needNormals;
+       const SV = fV;
+       fV = function(VV, XV) {
+         const PV = VV.QL().getCaps().maxUniformBuffersPerShaderStage;
+         if (null == PV) return XV;
+         const tV = Math.max(PV - EV, 1);
+         return Math.min(XV, tV)
+       }(VV, fV);
+       let gV = 0;
+       const jV = {
+         needNormals: PV._needNormals,
+         needRebuild: !1,
+         lightmapMode: !1,
+ ... (17 more added lines; see GitHub link above)
```

#### 66. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L1010-L1037` → after: `L1977-L2033`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R1977) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L1977-L2033)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/313.js#L1977-L2033) · [Before (L1010-L1037)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/313.js#L1010-L1037)

```diff
-       if ("string" === typeof jF) {
-         const HF = FF.toLowerCase();
-         if (qj.has(HF)) return null;
-         if (zj.has(HF)) return function(FF, jF) {
-           return FF.split(",").every((FF => {
-             const pF = FF.trim().split(/\s+/)[0];
-             return void 0 === pF || "" === pF || Rj(pF, jF)
-           }))
-         }(jF, pF) ? jF : null;
-         if (Cj.has(HF)) {
-           return jF.split(";").every((FF => Rj(FF, pF))) ? Xj("", jF, pF) : null
-         }
-         return Kj.has(HF) ? Rj(jF, pF) ? jF : null : "_csstext" === HF ? Yj(jF, pF) : ij.test(jF) ? Oj(jF, pF) : jF
-       }
-       if (Array.isArray(jF)) return jF.map((FF => Xj("", FF, pF)));
-       if (null !== jF && "object" === typeof jF) {
- ... (12 more removed lines; see GitHub link above)
+       let tV = arguments.length > 3 && void 0 !== arguments[3] && arguments[3],
+         pV = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 8,
+         fV = arguments.length > 5 && void 0 !== arguments[5] && arguments[5];
+       if (XV && SV.b.ReflectionTextureEnabled) {
+         if (!XV.isReadyOrNotBlocking()) return !1;
+         PV._needNormals = !0, PV.REFLECTION = !0, PV.GAMMAREFLECTION = XV.gammaSpace, PV.RGBDREFLECTION = XV.isRGBD, PV.LODINREFLECTIONALPHA = XV.lodLevelInAlpha, PV.LINEARSPECULARREFLECTION = XV.linearSpecularLOD, PV.USEIRRADIANCEMAP = !1, PV.LODBASEDMICROSFURACE = VV.QL().getCa … [truncated]
+         const IV = VV.QL();
+         switch (tV && pV > 0 ? (PV.NUM_SAMPLES = "" + pV, IV._features.needTypeSuffixInShaderConstants && (PV.NUM_SAMPLES = PV.NUM_SAMPLES + "u"), PV.REALTIME_FILTERING = !0, VV.iblCdfGenerator && (PV.IBL_CDF_FILTERING = !0)) : PV.REALTIME_FILTERING = !1, PV.INVERTCUBICMAP = 6 == … [truncated]
+           case 0:
+             PV.REFLECTIONMAP_EXPLICIT = !0;
+             break;
+           case 2:
+             PV.REFLECTIONMAP_PLANAR = !0;
+             break;
+           case 4:
+             PV.REFLECTIONMAP_PROJECTION = !0;
+ ... (41 more added lines; see GitHub link above)
```

#### 67. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L1039` → after: `L2035-L2103`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R2035) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L2035-L2103)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/313.js#L2035-L2103) · [Before (L1039)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/313.js#L1039)

```diff
-       return jF
+       PV.lightmapMode != fV.c.LIGHTMAP_DEFAULT ? (SV.lightmapMode = !0, pV["LIGHTMAPEXCLUDED" + tV] = !0, pV["LIGHTMAPNOSPECULAR" + tV] = PV.lightmapMode == fV.c.LIGHTMAP_SHADOWSONLY) : (pV["LIGHTMAPEXCLUDED" + tV] = !1, pV["LIGHTMAPNOSPECULAR" + tV] = !1)
+     }
+ 
+     function vV(VV, XV, PV, tV, pV) {
+       let fV = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : null,
+         SV = arguments.length > 6 && void 0 !== arguments[6] && arguments[6],
+         gV = function(VV, XV) {
+           let PV = !1;
+           if (VV.activeCamera) {
+             const tV = XV.CAMERA_ORTHOGRAPHIC ? 1 : 0,
+               pV = XV.CAMERA_PERSPECTIVE ? 1 : 0,
+               fV = 1 === VV.activeCamera.mode ? 1 : 0,
+               IV = 0 === VV.activeCamera.mode ? 1 : 0;
+             (tV ^ fV || pV ^ IV) && (XV.CAMERA_ORTHOGRAPHIC = 1 === fV, XV.CAMERA_PERSPECTIVE = 1 === IV, PV = !0)
+           }
+           return PV
+ ... (53 more added lines; see GitHub link above)
```

#### 68. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L1043-L1053` → after: `L2107-L2109`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R2107) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L2107-L2109)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/313.js#L2107-L2109) · [Before (L1043-L1053)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/313.js#L1043-L1053)

```diff
-       const pF = (FF, HF) => {
-         if (null === FF || "object" !== typeof FF) return;
-         const oF = FF;
-         if (jF(oF, HF), Array.isArray(oF.childNodes))
-           for (const jF of oF.childNodes) pF(jF, oF.id)
-       };
-       for (const HF of FF) {
-         const FF = HF.data;
-         if (HF.type === fF.c.FullSnapshot) pF(null === FF || void 0 === FF ? void 0 : FF.node, null);
-         else if (HF.type === fF.c.IncrementalSnapshot && Array.isArray(null === FF || void 0 === FF ? void 0 : FF.adds))
-           for (const jF of FF.adds) pF(null === jF || void 0 === jF ? void 0 : jF.node, null === jF || void 0 === jF ? void 0 : jF.parentId)
+       if (VV.activeCamera) {
+         const PV = XV.MULTIVIEW;
+         XV.MULTIVIEW = null !== VV.activeCamera.outputRenderTarget && VV.activeCamera.outputRenderTarget.getViewCount() > 1, XV.MULTIVIEW != PV && XV.markAsUnprocessed()
```

#### 69. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L1057-L1076` → after: `L2113-L2116`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R2113) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L2113-L2116)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/313.js#L2113-L2116) · [Before (L1057-L1076)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/313.js#L1057-L1076)

```diff
-     function mj(FF) {
-       const jF = new Set,
-         pF = [];
-       Qj(FF, ((FF, HF) => {
-         let {
-           id: oF,
-           tagName: vF
-         } = FF;
-         "number" === typeof oF && ("string" === typeof vF && "style" === vF.toLowerCase() && jF.add(oF), pF.push({
-           id: oF,
-           parentId: HF
-         }))
-       }));
-       const HF = new Set;
-       for (const {
-           id: oF,
- ... (4 more removed lines; see GitHub link above)
+     function GV(VV, XV, PV) {
+       const tV = XV.ORDER_INDEPENDENT_TRANSPARENCY,
+         pV = XV.ORDER_INDEPENDENT_TRANSPARENCY_16BITS;
+       XV.ORDER_INDEPENDENT_TRANSPARENCY = VV.useOrderIndependentTransparency && PV, XV.ORDER_INDEPENDENT_TRANSPARENCY_16BITS = !VV.QL().getCaps().textureFloatLinearFiltering, tV === XV.ORDER_INDEPENDENT_TRANSPARENCY && pV === XV.ORDER_INDEPENDENT_TRANSPARENCY_16BITS || XV.markAsU … [truncated]
```

#### 70. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L1078-L1089` → after: `L2118-L2174`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R2118) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L2118-L2174)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/313.js#L2118-L2174) · [Before (L1078-L1089)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/313.js#L1078-L1089)

```diff
-     const Ij = {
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
+ 
+     function JV(VV, XV, PV) {
+       const tV = XV.PREPASS;
+       if (!XV._arePrePassDirty) return;
+       const pV = [{
+         type: 1,
+         define: "PREPASS_POSITION",
+         index: "PREPASS_POSITION_INDEX"
+       }, {
+         type: 9,
+         define: "PREPASS_LOCAL_POSITION",
+         index: "PREPASS_LOCAL_POSITION_INDEX"
+       }, {
+         type: 2,
+         define: "PREPASS_VELOCITY",
+         index: "PREPASS_VELOCITY_INDEX"
+ ... (41 more added lines; see GitHub link above)
```

#### 71. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L1091-L1103` → after: `L2176-L2181`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R2176) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L2176-L2181)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/313.js#L2176-L2181) · [Before (L1091-L1103)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/313.js#L1091-L1103)

```diff
-       },
-       Mj = {
-         pointer: ["none", "coarse", "fine"],
-         "any-pointer": ["none", "coarse", "fine"],
-         hover: ["none", "hover"],
-         "any-hover": ["none", "hover"]
-       },
-       Tj = "(min-width: 0px)",
-       Lj = "(not (min-width: 0px))",
-       xj = /@media\b[^{;]*/gi,
-       fj = /\(\s*((?:any-)?(?:pointer|hover))\s*(?::\s*([a-z]+)\s*)?\)/gi,
-       aj = /([{;]\s*)(mask-clip\s*:\s*([^;}]*\btext\b[^;}]*))/gi,
-       Vj = new Set(["_cssText", "rule", "replace", "replaceSync"]);
+       } else {
+         XV.PREPASS = !1;
+         for (let VV = 0; VV < pV.length; VV++) XV[pV[VV].define] = !1
+       }
+       XV.PREPASS != tV && (XV.markAsUnprocessed(), XV.markAsImageProcessingDirty())
+     }
```

#### 72. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L1105-L1109` → after: `L2183-L2190`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R2183) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L2183-L2190)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/313.js#L2183-L2190) · [Before (L1105-L1109)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/313.js#L1105-L1109)

```diff
-     function Ej(FF) {
-       const jF = FF.attributes,
-         pF = null === jF || void 0 === jF ? void 0 : jF.rel,
-         HF = null === jF || void 0 === jF ? void 0 : jF.href;
-       return "link" === FF.tagName && "string" === typeof pF && pF.toLowerCase().split(/\s+/).includes("stylesheet") && "string" === typeof HF ? HF : null
+     function NV(VV, XV, PV, tV) {
+       let pV = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null,
+         fV = arguments.length > 5 && void 0 !== arguments[5] && arguments[5],
+         IV = arguments.length > 6 && void 0 !== arguments[6] && arguments[6],
+         SV = arguments.length > 7 && void 0 !== arguments[7] && arguments[7],
+         gV = arguments.length > 8 && void 0 !== arguments[8] && arguments[8],
+         jV = arguments.length > 9 && void 0 !== arguments[9] && arguments[9];
+       pV && pV.push("Light" + VV), fV || (XV.push("vLightData" + VV, "vLightDiffuse" + VV, "vLightSpecular" + VV, "vLightDirection" + VV, "vLightWidth" + VV, "vLightHeight" + VV, "vLightFalloff" + VV, "vLightGround" + VV, "vSliceData" + VV, "vSliceRanges" + VV, "lightMatrix" + VV … [truncated]
```

#### 73. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L1112-L1129` → after: `L2193-L2196`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R2193) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L2193-L2196)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/313.js#L2193-L2196) · [Before (L1112-L1129)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/313.js#L1112-L1129)

```diff
-     function dj(FF) {
-       const jF = new Map;
-       Qj(FF, (FF => {
-         const pF = Ej(FF);
-         null !== pF && jF.set(FF.id, pF)
-       }));
-       const pF = new Map;
-       for (const oF of FF) {
-         const FF = oF.data;
-         if (oF.type === fF.c.IncrementalSnapshot && (null === FF || void 0 === FF ? void 0 : FF.source) === fF.f.Mutation)
-           for (const oF of null !== (HF = FF.attributes) && void 0 !== HF ? HF : []) {
-             var HF;
-             const FF = oF.attributes._cssText,
-               vF = jF.get(oF.id);
-             "string" !== typeof FF || void 0 === vF || pF.has(vF) || pF.set(vF, FF)
-           }
- ... (2 more removed lines; see GitHub link above)
+     function RV(VV, XV, PV) {
+       const tV = ["vReflectionMicrosurfaceInfos", "vReflectionDominantDirection", "reflectionMatrix", "vReflectionInfos", "vReflectionPosition", "vReflectionSize", "vReflectionColor", "vReflectionFilteringInfo"];
+       PV && tV.push("vSphericalX", "vSphericalY", "vSphericalZ", "vSphericalXX_ZZ", "vSphericalYY_ZZ", "vSphericalZZ", "vSphericalXY", "vSphericalYZ", "vSphericalZX", "vSphericalL00", "vSphericalL1_1", "vSphericalL10", "vSphericalL11", "vSphericalL2_2", "vSphericalL2_1", "vSpheri … [truncated]
+       XV.push("reflectionSampler", "reflectionSamplerLow", "reflectionSamplerHigh", "irradianceSampler", "icdfSampler")
```

#### 74. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L1133-L1181` → after: `L2200-L2207`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R2200) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L2200-L2207)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/313.js#L2200-L2207) · [Before (L1133-L1181)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/313.js#L1133-L1181)

```diff
-       var HF;
-       if ("string" === typeof FF) {
-         if (!jF) return FF;
-         const HF = function(FF) {
-           return FF.replace(aj, "$1-webkit-mask-clip: $3; $2")
-         }(FF);
-         return null === pF.pointer ? HF : function(FF, jF) {
-           return FF.replace(xj, (FF => FF.replace(fj, ((FF, pF, HF) => {
-             const oF = pF.toLowerCase(),
-               vF = Ij[jF][oF];
-             if (void 0 === HF) return "none" === vF ? Lj : Tj;
-             const WF = HF.toLowerCase();
-             return Mj[oF].includes(WF) ? WF === vF ? Tj : Lj : FF
-           }))))
-         }(HF, pF.pointer)
-       }
- ... (33 more removed lines; see GitHub link above)
+       let tV, pV, fV = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 4,
+         IV = null;
+       if (VV.uniformsNames) {
+         const SV = VV;
+         tV = SV.uniformsNames, pV = SV.uniformBuffersNames, XV = SV.samplers, PV = SV.defines, fV = SV.maxSimultaneousLights || 0, IV = SV.shaderLanguage ?? null
+       } else tV = VV, XV || (XV = []);
+       for (let SV = 0; SV < fV && PV["LIGHT" + SV]; SV++) NV(SV, tV, XV, PV["PROJECTEDLIGHTTEXTURE" + SV], pV, !1, PV["IESLIGHTTEXTURE" + SV], PV["CLUSTLIGHT" + SV], PV["RECTAREALIGHTEMISSIONTEXTURE" + SV], 1 === IV);
+       PV.NUM_MORPH_INFLUENCERS && (tV.push("morphTargetInfluences"), tV.push("morphTargetCount")), PV.BAKED_VERTEX_ANIMATION_TEXTURE && (tV.push("bakedVertexAnimationSettings"), tV.push("bakedVertexAnimationTextureSizeInverted"), tV.push("bakedVertexAnimationTime"), XV.push("bake … [truncated]
```

#### 75. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L1183-L1259` → after: `L2209-L2228`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R2209) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L2209-L2228)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/313.js#L2209-L2228) · [Before (L1183-L1259)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/313.js#L1183-L1259)

```diff
-     const Bj = "brv-styles",
-       Aj = [".brv-video-layer { position: absolute !important; margin: 0 !important; padding: 0 !important; border: 0 !important; }", ".brv-video-layer { overflow: hidden !important; pointer-events: none !important; background: none !important; transform: none !important; }", ".b … [truncated]
-       Uj = `\n.brv-player {\n\t--brv-bg: #22283b;\n\t--brv-panel: #2b3249;\n\t--brv-text: #f2f2f2;\n\t--brv-muted: #a4a4a4;\n\t--brv-accent: #ffb914;\n\t--brv-track: #3c4b68;\n\t--brv-fps: #1dd06d;\n\t--brv-low-fps: #e34f4f;\n\t--brv-inactive: rgba(164, 164, 164, 0.18);\n\t--brv- … [truncated]
-     class ej {
-       static create(FF, jF, pF, HF, oF, vF, WF, tF) {
-         if (!jF.some((FF => FF.type === fF.c.FullSnapshot))) return null;
-         const KF = function(FF, jF) {
-           const pF = {
-             sheets: dj(FF),
-             styleTextIds: mj(FF),
-             pointer: jF
-           };
-           return FF.map((FF => {
-             if (FF.type !== fF.c.FullSnapshot && FF.type !== fF.c.IncrementalSnapshot) return FF;
-             const jF = nj(FF.data, !1, pF);
-             return jF === FF.data ? FF : {
- ... (61 more removed lines; see GitHub link above)
+ 
+     function AV(VV) {
+       let XV = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
+         PV = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
+         tV = arguments.length > 3 && void 0 !== arguments[3] && arguments[3],
+         pV = arguments.length > 4 && void 0 !== arguments[4] && arguments[4],
+         fV = arguments.length > 5 && void 0 !== arguments[5] && arguments[5];
+       VV.addUniform("vReflectionInfos", 2), VV.addUniform("reflectionMatrix", 16), XV && VV.addUniform("vReflectionMicrosurfaceInfos", 3), PV && (VV.addUniform("vReflectionPosition", 3), VV.addUniform("vReflectionSize", 3)), tV && (VV.addUniform("vReflectionFilteringInfo", 2), VV … [truncated]
+     }
+   },
+   43665: (VV, XV, PV) => {
+     PV.d(XV, {
+       b: () => fV
+     });
+     var tV = PV(39969),
+       pV = PV(43615);
+ ... (4 more added lines; see GitHub link above)
```

#### 76. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L1261-L1263` → after: `L2230-L2231`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R2230) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L2230-L2231)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/313.js#L2230-L2231) · [Before (L1261-L1263)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/313.js#L1261-L1263)

```diff
-       checkDrift(FF) {
-         const jF = this.domOffsetAt(FF);
-         jF >= this.lastDomMs - this.firstDomMs || Math.abs(this.replayer.getCurrentTime() - jF) > 400 && this.replayer.play(jF)
+       getEffect() {
+         return this._storeEffectOnSubMeshes ? this._activeEffect : super.getEffect()
```
