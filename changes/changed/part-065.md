# Changed — Bundle Modifications Report (Part 065 / 155)

- **Updated at**: `2026-11-29T03:52 JST`
- **Part**: `65 / 155` (**428** changed item(s) on this page)
- **Navigation**: [Index (`changes/changed.md`)](../changed.md) · [← Part 064](part-064.md) · [Part 066 →](part-066.md)

## `bloxd.io` · `bundles/bloxd.io/chunks/js/288.js` (2ftl9.b431fc5e → 75ii39.2d2d305d · continued)

- **File**: `bundles/bloxd.io/chunks/js/288.js` (510 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1)

#### 172. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L3631` → after: `L3631`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R3631) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L3631)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/288.js#L3631) · [Before (L3631)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/288.js#L3631)

```diff
-         this.defines = "", this.onCompiled = null, this.onError = null, this.onBind = null, this.uniqueId = 0, this.onCompileObservable = new dt.d, this.onErrorObservable = new dt.d, this._onBindObservable = null, this._isDisposed = !1, this._refCount = 1, this._bonesComputationF … [truncated]
+         this.defines = "", this.onCompiled = null, this.onError = null, this.onBind = null, this.uniqueId = 0, this.onCompileObservable = new eJ.e, this.onErrorObservable = new eJ.e, this._onBindObservable = null, this._isDisposed = !1, this._refCount = 1, this._bonesComputationF … [truncated]
```

#### 173. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L3644-L3645` → after: `L3644-L3645`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R3644) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L3644-L3645)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/288.js#L3644-L3645) · [Before (L3644-L3645)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/288.js#L3644-L3645)

```diff
-             bt = new Error(`Effect async shader preparation failed for "${String(this.name)}": ${jt}`);
-           tt && "string" === typeof tt.stack && (bt.stack = `${bt.message}\nCaused by: ${tt.stack}`), this._processCompilationErrors(bt)
+             cJ = new Error(`Effect async shader preparation failed for "${String(this.name)}": ${ZJ}`);
+           JJ && "string" === typeof JJ.stack && (cJ.stack = `${cJ.message}\nCaused by: ${JJ.stack}`), this._processCompilationErrors(cJ)
```

#### 174. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L3647` → after: `L3647`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R3647) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L3647)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/288.js#L3647) · [Before (L3647)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/288.js#L3647)

```diff
-           this._onReleaseEffectsObserver = null, this.bM || this.dispose(!0)
+           this._onReleaseEffectsObserver = null, this.uH || this.dispose(!0)
```

#### 175. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L3663-L3664` → after: `L3663-L3664`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R3663) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L3663-L3664)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/288.js#L3663-L3664) · [Before (L3663-L3664)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/288.js#L3663-L3664)

```diff
-           shadersRepository: Kt.b.GetShadersRepository(this._shaderLanguage),
-           includesShadersStore: Kt.b.GetIncludesShadersStore(this._shaderLanguage),
+           shadersRepository: nJ.c.GetShadersRepository(this._shaderLanguage),
+           includesShadersStore: nJ.c.GetIncludesShadersStore(this._shaderLanguage),
```

#### 176. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L3669` → after: `L3669`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R3669) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L3669)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/288.js#L3669) · [Before (L3669)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/288.js#L3669)

```diff
-           Pqt: this._engine.Pqt,
+           YeJ: this._engine.YeJ,
```

#### 177. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L3687` → after: `L3687`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R3687) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L3687)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/288.js#L3687) · [Before (L3687)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/288.js#L3687)

```diff
-         return !!this._engine.bM || (!!this._isReady || !!this._pipelineContext && this._pipelineContext.isReady)
+         return !!this._engine.uH || (!!this._isReady || !!this._pipelineContext && this._pipelineContext.isReady)
```

#### 178. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L3742` → after: `L3742`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R3742) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L3742)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/288.js#L3742) · [Before (L3742)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/288.js#L3742)

```diff
-         (0, Dt.g)((() => this._isReadyInternal() || this._isDisposed), (() => {}), (jt => {
+         (0, PJ.f)((() => this._isReadyInternal() || this._isDisposed), (() => {}), (ZJ => {
```

#### 179. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L3775` → after: `L3775`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R3775) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L3775)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/288.js#L3775) · [Before (L3775)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/288.js#L3775)

```diff
-             Pqt: this._engine.Pqt,
+             YeJ: this._engine.YeJ,
```

#### 180. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L3788` → after: `L3788`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R3788) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L3788)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/288.js#L3788) · [Before (L3788)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/288.js#L3788)

```diff
-           const tt = this.HI().scenes;
+           const JJ = this.TC().scenes;
```

#### 181. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L3812-L3813` → after: `L3812-L3813`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R3812) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L3812-L3813)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/288.js#L3812-L3813) · [Before (L3812-L3813)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/288.js#L3812-L3813)

```diff
-           this._pipelineContext = (0, Wt.h)({
-             existingPipelineContext: tt ? jt : null,
+           this._pipelineContext = (0, WJ.g)({
+             existingPipelineContext: JJ ? ZJ : null,
```

#### 182. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L3840` → after: `L3840`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R3840) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L3840)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/288.js#L3840) · [Before (L3840)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/288.js#L3840)

```diff
-             dt.length >= jt && (qt = `Offending line [${jt}] in ${bt?"fragment":"vertex"} code: ${dt[jt-1]}`)
+             eJ.length >= ZJ && (sJ = `Offending line [${ZJ}] in ${cJ?"fragment":"vertex"} code: ${eJ[ZJ-1]}`)
```

#### 183. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L3850` → after: `L3850`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R3850) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L3850)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/288.js#L3850) · [Before (L3850)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/288.js#L3850)

```diff
-         if (qt.d.Error("Unable to compile effect:"), qt.d.Error(`Uniforms: ${this._uniformsNames.join(" ")}`), qt.d.Error(`Attributes: ${bt.join(" ")}`), qt.d.Error("Defines:\n" + this.defines), Qt.LogShaderCodeOnCompilationError) {
+         if (sJ.b.Error("Unable to compile effect:"), sJ.b.Error(`Uniforms: ${this._uniformsNames.join(" ")}`), sJ.b.Error(`Attributes: ${cJ.join(" ")}`), sJ.b.Error("Defines:\n" + this.defines), xJ.LogShaderCodeOnCompilationError) {
```

#### 184. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L3853` → after: `L3853`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R3853) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L3853)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/288.js#L3853) · [Before (L3853)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/288.js#L3853)

```diff
-           this._pipelineContext?._getVertexShaderCode() && ([tt, jt] = this._getShaderCodeAndErrorLine(this._pipelineContext._getVertexShaderCode(), this._compilationError, !1), tt && (qt.d.Error("Vertex code:"), qt.d.Error(tt))), this._pipelineContext?._getFragmentShaderCode() & … [truncated]
+           this._pipelineContext?._getVertexShaderCode() && ([JJ, ZJ] = this._getShaderCodeAndErrorLine(this._pipelineContext._getVertexShaderCode(), this._compilationError, !1), JJ && (sJ.b.Error("Vertex code:"), sJ.b.Error(JJ))), this._pipelineContext?._getFragmentShaderCode() & … [truncated]
```

#### 185. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L3855` → after: `L3855`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R3855) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L3855)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/288.js#L3855) · [Before (L3855)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/288.js#L3855)

```diff
-         qt.d.Error("Error: " + this._compilationError);
+         sJ.b.Error("Error: " + this._compilationError);
```

#### 186. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L3862` → after: `L3862`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R3862) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L3862)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/288.js#L3862) · [Before (L3862)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/288.js#L3862)

```diff
-         jt && (this._pipelineContext = jt, this._isReady = !0, Kt()), dt ? (this._pipelineContext = null, dt.hasMoreFallbacks ? (this._allFallbacksProcessed = !1, qt.d.Error("Trying next fallback."), this.defines = dt.reduce(this.defines, this), this._prepareEffect()) : (this._al … [truncated]
+         ZJ && (this._pipelineContext = ZJ, this._isReady = !0, nJ()), eJ ? (this._pipelineContext = null, eJ.hasMoreFallbacks ? (this._allFallbacksProcessed = !1, sJ.b.Error("Trying next fallback."), this.defines = eJ.reduce(this.defines, this), this._prepareEffect()) : (this._al … [truncated]
```

#### 187. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L4022` → after: `L4022`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R4022) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L4022)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/288.js#L4022) · [Before (L4022)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/288.js#L4022)

```diff
-         this._refCount > 0 || this._isDisposed || (this._onReleaseEffectsObserver && (this._engine.onReleaseEffectsObservable.remove(this._onReleaseEffectsObserver), this._onReleaseEffectsObserver = null), this._pipelineContext && (0, Wt.o)(this._pipelineContext), this._engine._r … [truncated]
+         this._refCount > 0 || this._isDisposed || (this._onReleaseEffectsObserver && (this._engine.onReleaseEffectsObservable.remove(this._onReleaseEffectsObserver), this._onReleaseEffectsObserver = null), this._pipelineContext && (0, WJ.l)(this._pipelineContext), this._engine._r … [truncated]
```

#### 188. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L4026` → after: `L4026`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R4026) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L4026)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/288.js#L4026) · [Before (L4026)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/288.js#L4026)

```diff
-         jt && (Kt.b.GetShadersStore(dt)[`${tt}PixelShader`] = jt), bt && (Kt.b.GetShadersStore(dt)[`${tt}VertexShader`] = bt)
+         ZJ && (nJ.c.GetShadersStore(eJ)[`${JJ}PixelShader`] = ZJ), cJ && (nJ.c.GetShadersStore(eJ)[`${JJ}VertexShader`] = cJ)
```

#### 189. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L4032` → after: `L4032`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R4032) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L4032)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/288.js#L4032) · [Before (L4032)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/288.js#L4032)

```diff
-     Qt.LogShaderCodeOnCompilationError = !0, Qt.PersistentMode = !1, Qt.AutomaticallyClearCodeCache = !1, Qt._UniqueIdSeed = 0, Qt._BaseCache = {}, Qt.ShadersStore = Kt.b.ShadersStore, Qt.IncludesShadersStore = Kt.b.IncludesShadersStore
+     xJ.LogShaderCodeOnCompilationError = !0, xJ.PersistentMode = !1, xJ.AutomaticallyClearCodeCache = !1, xJ._UniqueIdSeed = 0, xJ._BaseCache = {}, xJ.ShadersStore = nJ.c.ShadersStore, xJ.IncludesShadersStore = nJ.c.IncludesShadersStore
```

#### 190. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L4034` → after: `L4034`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R4034) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L4034)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/288.js#L4034) · [Before (L4034)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/288.js#L4034)

```diff
-   41964: (tt, jt, bt) => {
+   42100: (JJ, ZJ, cJ) => {
```

#### 191. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L4036-L4038` → after: `L4036-L4038`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R4036) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L4036-L4038)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/288.js#L4036-L4038) · [Before (L4036-L4038)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/288.js#L4036-L4038)

```diff
-       c: () => Jt,
-       f: () => Yt,
-       g: () => Bt
+       d: () => iJ,
+       e: () => AJ,
+       h: () => LJ
```

#### 192. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L4040-L4046` → after: `L4040-L4046`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R4040) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L4040-L4046)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/288.js#L4040-L4046) · [Before (L4040-L4046)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/288.js#L4040-L4046)

```diff
-     var dt = bt(41670),
-       qt = bt(38548),
-       Kt = bt(38586),
-       Wt = bt(41940);
-     const Dt = new qt.c,
-       Qt = new qt.c,
-       Ct = new qt.c,
+     var eJ = cJ(41807),
+       sJ = cJ(38579),
+       nJ = cJ(38618),
+       WJ = cJ(42077);
+     const PJ = new sJ.e,
+       xJ = new sJ.e,
+       FJ = new sJ.e,
```

#### 193. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L4048` → after: `L4048`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R4048) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L4048)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/288.js#L4048) · [Before (L4048)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/288.js#L4048)

```diff
-         Hx: () => {},
+         rM: () => {},
```

#### 194. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L4053-L4054` → after: `L4053-L4054`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R4053) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L4053-L4054)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/288.js#L4053-L4054) · [Before (L4053-L4054)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/288.js#L4053-L4054)

```diff
-       const dt = bt.RKt(),
-         qt = jt.RKt();
+       const eJ = cJ.gsJ(),
+         sJ = ZJ.gsJ();
```

#### 195. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L4060` → after: `L4060`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R4060) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L4060)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/288.js#L4060) · [Before (L4060)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/288.js#L4060)

```diff
-       return (0, Kt.l)(jt, Qt), Vt(tt, Qt, Ct), (0, Kt.l)(Ct, bt), bt
+       return (0, nJ.g)(ZJ, xJ), hJ(JJ, xJ, FJ), (0, nJ.g)(FJ, cJ), cJ
```

#### 196. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L4065-L4066` → after: `L4065-L4066`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R4065) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L4065-L4066)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/288.js#L4065-L4066) · [Before (L4065-L4066)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/288.js#L4065-L4066)

```diff
-       const dt = bt.RKt(),
-         qt = jt.RKt();
+       const eJ = cJ.gsJ(),
+         sJ = ZJ.gsJ();
```

#### 197. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L4072` → after: `L4072`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R4072) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L4072)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/288.js#L4072) · [Before (L4072)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/288.js#L4072)

```diff
-       return (0, Kt.s)(It(tt, jt, dt), bt, dt), dt
+       return (0, nJ.l)(RJ(JJ, ZJ, eJ), cJ, eJ), eJ
```

#### 198. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L4076` → after: `L4076`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R4076) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L4076)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/288.js#L4076) · [Before (L4076)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/288.js#L4076)

```diff
-       return (0, Kt.l)(bt, Qt), (0, Kt.s)(jt, Qt, Ct), Vt(tt, Ct, Qt), It(tt, bt, Ct), (0, Kt.s)(Qt, Ct, dt), dt
+       return (0, nJ.g)(cJ, xJ), (0, nJ.l)(ZJ, xJ, FJ), hJ(JJ, FJ, xJ), RJ(JJ, cJ, FJ), (0, nJ.l)(xJ, FJ, eJ), eJ
```

#### 199. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L4080` → after: `L4080`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R4080) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L4080)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/288.js#L4080) · [Before (L4080)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/288.js#L4080)

```diff
-       return (0, Kt.l)(bt, Qt), (0, Kt.s)(jt, Qt, Ct), Vt(tt, Ct, Qt), Tt(tt, dt, qt, Ct), (0, Kt.s)(Qt, Ct, Wt), Wt
+       return (0, nJ.g)(cJ, xJ), (0, nJ.l)(ZJ, xJ, FJ), hJ(JJ, FJ, xJ), CJ(JJ, eJ, sJ, FJ), (0, nJ.l)(xJ, FJ, WJ), WJ
```

#### 200. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L4084` → after: `L4084`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R4084) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L4084)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/288.js#L4084) · [Before (L4084)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/288.js#L4084)

```diff
-       const bt = Jt.Hx();
+       const cJ = iJ.rM();
```

#### 201. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L4111-L4112` → after: `L4111-L4112`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R4111) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L4111-L4112)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/288.js#L4111-L4112) · [Before (L4111-L4112)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/288.js#L4111-L4112)

```diff
-     const it = Wt.d,
-       Rt = dt.d,
+     const qJ = WJ.c,
+       jJ = eJ.b,
```

#### 202. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L4114` → after: `L4114`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R4114) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L4114)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/288.js#L4114) · [Before (L4114)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/288.js#L4114)

```diff
-       lt = dt.d.prototype.setMatrix;
+       wJ = eJ.b.prototype.setMatrix;
```

#### 203. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L4117` → after: `L4117`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R4117) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L4117)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/288.js#L4117) · [Before (L4117)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/288.js#L4117)

```diff
-       dt.d.prototype.setMatrix = lt, Rt._setMatrixOverride = void 0, it.prototype._updateMatrixForUniform = zt, it.prototype._updateMatrixForUniformOverride = void 0
+       eJ.b.prototype.setMatrix = wJ, jJ._setMatrixOverride = void 0, qJ.prototype._updateMatrixForUniform = IJ, qJ.prototype._updateMatrixForUniformOverride = void 0
```

#### 204. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L4128` → after: `L4128`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R4128) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L4128)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/288.js#L4128) · [Before (L4128)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/288.js#L4128)

```diff
-   41936: (tt, jt, bt) => {
+   42072: (JJ, ZJ, cJ) => {
```

#### 205. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L4130-L4131` → after: `L4130-L4131`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R4130) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L4130-L4131)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/288.js#L4130-L4131) · [Before (L4130-L4131)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/288.js#L4130-L4131)

```diff
-       d: () => Kt,
-       g: () => qt
+       c: () => nJ,
+       e: () => sJ
```

#### 206. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L4133` → after: `L4133`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R4133) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L4133)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/288.js#L4133) · [Before (L4133)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/288.js#L4133)

```diff
-     var dt = bt(41933);
+     var eJ = cJ(42069);
```

#### 207. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L4136` → after: `L4136`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R4136) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L4136)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/288.js#L4136) · [Before (L4136)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/288.js#L4136)

```diff
-       jt.WHITEBALANCE && tt.push("whiteBalanceMatrix"), jt.EXPOSURE && tt.push("exposureLinear"), jt.CONTRAST && tt.push("contrast"), jt.COLORGRADING && tt.push("colorTransformSettings"), (jt.VIGNETTE || jt.DITHER) && tt.push("vInverseScreenSize"), jt.VIGNETTE && (tt.push("vignet … [truncated]
+       ZJ.WHITEBALANCE && JJ.push("whiteBalanceMatrix"), ZJ.EXPOSURE && JJ.push("exposureLinear"), ZJ.CONTRAST && JJ.push("contrast"), ZJ.COLORGRADING && JJ.push("colorTransformSettings"), (ZJ.VIGNETTE || ZJ.DITHER) && JJ.push("vInverseScreenSize"), ZJ.VIGNETTE && (JJ.push("vignet … [truncated]
```

#### 208. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L4143` → after: `L4143`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R4143) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L4143)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/288.js#L4143) · [Before (L4143)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/288.js#L4143)

```diff
-   41929: (tt, jt, bt) => {
+   42062: (JJ, ZJ, cJ) => {
```

#### 209. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L4146` → after: `L4146`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R4146) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L4146)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/288.js#L4146) · [Before (L4146)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/288.js#L4146)

```diff
-       h: () => st
+       g: () => VJ
```

#### 210. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L4148-L4153` → after: `L4148-L4153`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R4148) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L4148-L4153)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/288.js#L4148-L4153) · [Before (L4148-L4153)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/288.js#L4148-L4153)

```diff
-     var dt = bt(41802),
-       qt = bt(41805),
-       Kt = bt(38578),
-       Wt = bt(38663),
-       Dt = bt(38584),
-       Qt = bt(38548);
+     var eJ = cJ(41949),
+       sJ = cJ(41952),
+       nJ = cJ(38612),
+       WJ = cJ(38702),
+       PJ = cJ(38615),
+       xJ = cJ(38579);
```

#### 211. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L4191` → after: `L4191`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R4191) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L4191)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/288.js#L4191) · [Before (L4191)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/288.js#L4191)

```diff
-       const bt = Number.isNaN(tt) ? Jt : Math.max(tt, Jt),
+       const cJ = Number.isNaN(JJ) ? iJ : Math.max(JJ, iJ),
```

#### 212. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L4197` → after: `L4197`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R4197) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L4197)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/288.js#L4197) · [Before (L4197)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/288.js#L4197)

```diff
-         Ct[tt][0] <= dt ? qt = tt : Kt = tt
+         FJ[JJ][0] <= eJ ? sJ = JJ : nJ = JJ
```

#### 213. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L4208` → after: `L4208`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R4208) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L4208)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/288.js#L4208) · [Before (L4208)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/288.js#L4208)

```diff
-       lt.GKt(Nt.scale(vt / 3e3));
+       wJ.VsJ(bJ.scale(EJ / 3e3));
```

#### 214. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L4214-L4215` → after: `L4214-L4215`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R4214) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L4214-L4215)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/288.js#L4214-L4215) · [Before (L4214-L4215)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/288.js#L4214-L4215)

```diff
-     const It = Qt.c.FromArray([.8951, -.7502, .0389, 0, .2664, 1.7135, -.0685, 0, -.1614, .0367, 1.0296, 0, 0, 0, 0, 1]),
-       Tt = Qt.c.Invert(It);
+     const RJ = xJ.e.FromArray([.8951, -.7502, .0389, 0, .2664, 1.7135, -.0685, 0, -.1614, .0367, 1.0296, 0, 0, 0, 0, 1]),
+       CJ = xJ.e.Invert(RJ);
```

#### 215. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L4218` → after: `L4218`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R4218) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L4218)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/288.js#L4218) · [Before (L4218)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/288.js#L4218)

```diff
-       const bt = jt > 0 ? tt / jt : 10;
+       const cJ = ZJ > 0 ? JJ / ZJ : 10;
```

#### 216. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L4225` → after: `L4225`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R4225) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L4225)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/288.js#L4225) · [Before (L4225)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/288.js#L4225)

```diff
-         qt = Qt.c.FromArray([nt(dt.x, bt.x), 0, 0, 0, 0, nt(dt.y, bt.y), 0, 0, 0, 0, nt(dt.z, bt.z), 0, 0, 0, 0, 1]);
+         sJ = xJ.e.FromArray([tJ(eJ.x, cJ.x), 0, 0, 0, 0, tJ(eJ.y, cJ.y), 0, 0, 0, 0, tJ(eJ.z, cJ.z), 0, 0, 0, 0, 1]);
```

#### 217. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L4229-L4230` → after: `L4229-L4230`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R4229) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L4229-L4230)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/288.js#L4229-L4230) · [Before (L4229-L4230)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/288.js#L4229-L4230)

```diff
-       it = Qt.c.FromArray([.4124564, .2126729, .0193339, 0, .3575761, .7151522, .119192, 0, .1804375, .072175, .9503041, 0, 0, 0, 0, 1]).multiply(ot(rt, pt(6500, 0))),
-       Rt = Qt.c.Invert(it),
+       qJ = xJ.e.FromArray([.4124564, .2126729, .0193339, 0, .3575761, .7151522, .119192, 0, .1804375, .072175, .9503041, 0, 0, 0, 0, 1]).multiply(gJ(pJ, SJ(6500, 0))),
+       jJ = xJ.e.Invert(qJ),
```

#### 218. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L4232-L4233` → after: `L4232-L4233`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R4232) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L4232-L4233)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/288.js#L4232-L4233) · [Before (L4232-L4233)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/288.js#L4232-L4233)

```diff
-     var lt = bt(41818),
-       Bt = bt(41933);
+     var wJ = cJ(41968),
+       LJ = cJ(42069);
```

#### 219. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L4262` → after: `L4262`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R4262) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L4262)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/288.js#L4262) · [Before (L4262)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/288.js#L4262)

```diff
-           this._dirty = !0, this._tempColor = new Wt.d(0, 0, 0, 0), this._globalCurve = new Wt.d(0, 0, 0, 0), this._highlightsCurve = new Wt.d(0, 0, 0, 0), this._midtonesCurve = new Wt.d(0, 0, 0, 0), this._shadowsCurve = new Wt.d(0, 0, 0, 0), this._positiveCurve = new Wt.d(0, 0,  … [truncated]
+           this._dirty = !0, this._tempColor = new WJ.f(0, 0, 0, 0), this._globalCurve = new WJ.f(0, 0, 0, 0), this._highlightsCurve = new WJ.f(0, 0, 0, 0), this._midtonesCurve = new WJ.f(0, 0, 0, 0), this._shadowsCurve = new WJ.f(0, 0, 0, 0), this._positiveCurve = new WJ.f(0, 0,  … [truncated]
```

#### 220. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L4422` → after: `L4422`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R4422) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L4422)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/288.js#L4422) · [Before (L4422)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/288.js#L4422)

```diff
-         jt = [(0, qt.J)()], bt = [(0, qt.J)()], Kt = [(0, qt.J)()], Dt = [(0, qt.J)()], Qt = [(0, qt.J)()], Ct = [(0, qt.J)()], Jt = [(0, qt.J)()], Vt = [(0, qt.J)()], pt = [(0, qt.J)()], It = [(0, qt.J)()], Tt = [(0, qt.J)()], nt = [(0, qt.J)()], (0, dt.i)(null, null, jt, {
+         ZJ = [(0, sJ.I)()], cJ = [(0, sJ.I)()], nJ = [(0, sJ.I)()], PJ = [(0, sJ.I)()], xJ = [(0, sJ.I)()], FJ = [(0, sJ.I)()], iJ = [(0, sJ.I)()], hJ = [(0, sJ.I)()], SJ = [(0, sJ.I)()], RJ = [(0, sJ.I)()], CJ = [(0, sJ.I)()], tJ = [(0, sJ.I)()], (0, eJ.h)(null, null, ZJ, {
```

#### 221. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L4435` → after: `L4435`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R4435) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L4435)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/288.js#L4435) · [Before (L4435)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/288.js#L4435)

```diff
-         }, ot, rt), (0, dt.i)(null, null, bt, {
+         }, gJ, pJ), (0, eJ.h)(null, null, cJ, {
```

#### 222. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L4448` → after: `L4448`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R4448) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L4448)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/288.js#L4448) · [Before (L4448)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/288.js#L4448)

```diff
-         }, it, Rt), (0, dt.i)(null, null, Kt, {
+         }, qJ, jJ), (0, eJ.h)(null, null, nJ, {
```

#### 223. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L4461` → after: `L4461`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R4461) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L4461)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/288.js#L4461) · [Before (L4461)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/288.js#L4461)

```diff
-         }, zt, Yt), (0, dt.i)(null, null, Dt, {
+         }, IJ, AJ), (0, eJ.h)(null, null, PJ, {
```

#### 224. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L4474` → after: `L4474`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R4474) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L4474)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/288.js#L4474) · [Before (L4474)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/288.js#L4474)

```diff
-         }, Nt, vt), (0, dt.i)(null, null, Qt, {
+         }, bJ, EJ), (0, eJ.h)(null, null, xJ, {
```

#### 225. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L4487` → after: `L4487`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R4487) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L4487)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/288.js#L4487) · [Before (L4487)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/288.js#L4487)

```diff
-         }, Ot, St), (0, dt.i)(null, null, Ct, {
+         }, HJ, aJ), (0, eJ.h)(null, null, FJ, {
```

#### 226. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L4500` → after: `L4500`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R4500) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L4500)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/288.js#L4500) · [Before (L4500)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/288.js#L4500)

```diff
-         }, Mt, Ht), (0, dt.i)(null, null, Jt, {
+         }, vJ, zJ), (0, eJ.h)(null, null, iJ, {
```

#### 227. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L4513` → after: `L4513`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R4513) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L4513)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/288.js#L4513) · [Before (L4513)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/288.js#L4513)

```diff
-         }, ct, st), (0, dt.i)(null, null, Vt, {
+         }, QJ, VJ), (0, eJ.h)(null, null, hJ, {
```

#### 228. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L4526` → after: `L4526`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R4526) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L4526)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/288.js#L4526) · [Before (L4526)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/288.js#L4526)

```diff
-         }, mt, et), (0, dt.i)(null, null, pt, {
+         }, GJ, kJ), (0, eJ.h)(null, null, SJ, {
```

#### 229. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L4539` → after: `L4539`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R4539) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L4539)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/288.js#L4539) · [Before (L4539)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/288.js#L4539)

```diff
-         }, Ut, Gt), (0, dt.i)(null, null, It, {
+         }, dJ, MJ), (0, eJ.h)(null, null, RJ, {
```

#### 230. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L4552` → after: `L4552`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R4552) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L4552)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/288.js#L4552) · [Before (L4552)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/288.js#L4552)

```diff
-         }, xt, ht), (0, dt.i)(null, null, Tt, {
+         }, YJ, uJ), (0, eJ.h)(null, null, CJ, {
```

#### 231. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L4565` → after: `L4565`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R4565) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L4565)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/288.js#L4565) · [Before (L4565)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/288.js#L4565)

```diff
-         }, Zt, Pt), (0, dt.i)(null, null, nt, {
+         }, OJ, KJ), (0, eJ.h)(null, null, tJ, {
```

#### 232. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L4584` → after: `L4584`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R4584) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L4584)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/288.js#L4584) · [Before (L4584)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/288.js#L4584)

```diff
-       })(), tt.PrepareUniforms = Bt.d, tt
+       })(), JJ.PrepareUniforms = LJ.c, JJ
```

#### 233. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L4593-L4595` → after: `L4593-L4595`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R4593) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L4593-L4595)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/288.js#L4593-L4595) · [Before (L4593-L4595)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/288.js#L4593-L4595)

```diff
-     var vt = bt(41754),
-       Ot = bt(41936),
-       St = bt(38591);
+     var EJ = cJ(41890),
+       HJ = cJ(42072),
+       aJ = cJ(38627);
```

#### 234. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L4656` → after: `L4656`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R4656) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L4656)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/288.js#L4656) · [Before (L4656)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/288.js#L4656)

```diff
-             this.colorCurves = (0, dt.l)(this, kt, new Yt), this._colorCurvesEnabled = ((0, dt.l)(this, ft), (0, dt.l)(this, wt, !1)), this._colorGradingTexture = ((0, dt.l)(this, At), (0, dt.l)(this, tj, void 0)), this._colorGradingEnabled = ((0, dt.l)(this, jj), (0, dt.l)(this, … [truncated]
+             this.colorCurves = (0, eJ.i)(this, fJ, new AJ), this._colorCurvesEnabled = ((0, eJ.i)(this, XJ), (0, eJ.i)(this, UJ, !1)), this._colorGradingTexture = ((0, eJ.i)(this, TJ), (0, eJ.i)(this, oJ, void 0)), this._colorGradingEnabled = ((0, eJ.i)(this, JZ), (0, eJ.i)(this, … [truncated]
```

#### 235. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L4722` → after: `L4722`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R4722) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L4722)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/288.js#L4722) · [Before (L4722)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/288.js#L4722)

```diff
-             tt = Number.isNaN(tt) ? Jt : Math.max(tt, Jt), this._temperature !== tt && (this._temperature = tt, this._updateParameters())
+             JJ = Number.isNaN(JJ) ? iJ : Math.max(JJ, iJ), this._temperature !== JJ && (this._temperature = JJ, this._updateParameters())
```

#### 236. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L4734` → after: `L4734`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R4734) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L4734)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/288.js#L4734) · [Before (L4734)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/288.js#L4734)

```diff
-               return Qt.c.GetAsMatrix3x3(dt)
+               return xJ.e.GetAsMatrix3x3(eJ)
```

#### 237. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L4816-L4817` → after: `L4816-L4817`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R4816) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L4816-L4817)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/288.js#L4816-L4817) · [Before (L4816-L4817)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/288.js#L4816-L4817)

```diff
-               const bt = 1 / (this.outputTextureWidth || tt.HI().getRenderWidth()),
-                 dt = 1 / (this.outputTextureHeight || tt.HI().getRenderHeight());
+               const cJ = 1 / (this.outputTextureWidth || JJ.TC().getRenderWidth()),
+                 eJ = 1 / (this.outputTextureHeight || JJ.TC().getRenderHeight());
```

#### 238. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L4819` → after: `L4819`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R4819) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L4819)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/288.js#L4819) · [Before (L4819)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/288.js#L4819)

```diff
-                 const qt = null != jt ? jt : dt / bt;
+                 const sJ = null != ZJ ? ZJ : eJ / cJ;
```

#### 239. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L4823` → after: `L4823`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R4823) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L4823)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/288.js#L4823) · [Before (L4823)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/288.js#L4823)

```diff
-                 Wt = (0, vt.m)(Wt, Dt, this.vignetteStretch), Kt = (0, vt.m)(Kt, Dt, this.vignetteStretch), tt.setFloat4("vignetteSettings1", Wt, Kt, -Wt * this.vignetteCenterX, -Kt * this.vignetteCenterY);
+                 WJ = (0, EJ.k)(WJ, PJ, this.vignetteStretch), nJ = (0, EJ.k)(nJ, PJ, this.vignetteStretch), JJ.setFloat4("vignetteSettings1", WJ, nJ, -WJ * this.vignetteCenterX, -nJ * this.vignetteCenterY);
```

#### 240. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L4848` → after: `L4848`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R4848) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L4848)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/288.js#L4848) · [Before (L4848)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/288.js#L4848)

```diff
-           jt = [(0, qt.l)()], bt = [(0, qt.J)()], Ct = [(0, qt.D)("colorGradingTexture")], It = [(0, qt.J)()], Tt = [(0, qt.J)()], nt = [(0, qt.J)()], rt = [(0, qt.J)()], Bt = [(0, qt.J)()], St = [(0, qt.J)()], Mt = [(0, qt.J)()], Ht = [(0, qt.J)()], ct = [(0, qt.J)()], st = [(0, … [truncated]
+           ZJ = [(0, sJ.i)()], cJ = [(0, sJ.I)()], FJ = [(0, sJ.A)("colorGradingTexture")], RJ = [(0, sJ.I)()], CJ = [(0, sJ.I)()], tJ = [(0, sJ.I)()], pJ = [(0, sJ.I)()], LJ = [(0, sJ.I)()], aJ = [(0, sJ.I)()], vJ = [(0, sJ.I)()], zJ = [(0, sJ.I)()], QJ = [(0, sJ.I)()], VJ = [(0, … [truncated]
```

#### 241. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L4861` → after: `L4861`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R4861) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L4861)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/288.js#L4861) · [Before (L4861)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/288.js#L4861)

```diff
-           }, kt, ft), (0, dt.i)(null, null, bt, {
+           }, fJ, XJ), (0, eJ.h)(null, null, cJ, {
```

#### 242. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L4874` → after: `L4874`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R4874) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L4874)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/288.js#L4874) · [Before (L4874)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/288.js#L4874)

```diff
-           }, wt, At), (0, dt.i)(null, null, Ct, {
+           }, UJ, TJ), (0, eJ.h)(null, null, FJ, {
```

#### 243. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L4887` → after: `L4887`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R4887) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L4887)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/288.js#L4887) · [Before (L4887)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/288.js#L4887)

```diff
-           }, tj, jj), (0, dt.i)(null, null, It, {
+           }, oJ, JZ), (0, eJ.h)(null, null, RJ, {
```

#### 244. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L4900` → after: `L4900`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R4900) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L4900)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/288.js#L4900) · [Before (L4900)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/288.js#L4900)

```diff
-           }, bj, dj), (0, dt.i)(null, null, Tt, {
+           }, ZZ, cZ), (0, eJ.h)(null, null, CJ, {
```

#### 245. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L4913` → after: `L4913`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R4913) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L4913)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/288.js#L4913) · [Before (L4913)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/288.js#L4913)

```diff
-           }, qj, Kj), (0, dt.i)(null, null, nt, {
+           }, eZ, sZ), (0, eJ.h)(null, null, tJ, {
```

#### 246. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L4926` → after: `L4926`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R4926) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L4926)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/288.js#L4926) · [Before (L4926)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/288.js#L4926)

```diff
-           }, Wj, Dj), (0, dt.i)(null, null, rt, {
+           }, nZ, WZ), (0, eJ.h)(null, null, pJ, {
```

#### 247. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L4939` → after: `L4939`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R4939) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L4939)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/288.js#L4939) · [Before (L4939)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/288.js#L4939)

```diff
-           }, aj, Qj), (0, dt.i)(null, null, Bt, {
+           }, PZ, xZ), (0, eJ.h)(null, null, LJ, {
```

#### 248. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L4952` → after: `L4952`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R4952) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L4952)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/288.js#L4952) · [Before (L4952)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/288.js#L4952)

```diff
-           }, Cj, Jj), (0, dt.i)(null, null, St, {
+           }, FZ, iZ), (0, eJ.h)(null, null, aJ, {
```

#### 249. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L4965` → after: `L4965`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R4965) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L4965)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/288.js#L4965) · [Before (L4965)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/288.js#L4965)

```diff
-           }, Vj, pj), (0, dt.i)(null, null, Mt, {
+           }, hZ, SZ), (0, eJ.h)(null, null, vJ, {
```

#### 250. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L4978` → after: `L4978`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R4978) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L4978)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/288.js#L4978) · [Before (L4978)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/288.js#L4978)

```diff
-           }, Ij, Tj), (0, dt.i)(null, null, Ht, {
+           }, RZ, CZ), (0, eJ.h)(null, null, zJ, {
```

#### 251. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L4991` → after: `L4991`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R4991) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L4991)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/288.js#L4991) · [Before (L4991)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/288.js#L4991)

```diff
-           }, nj, oj), (0, dt.i)(null, null, ct, {
+           }, tZ, gZ), (0, eJ.h)(null, null, QJ, {
```

#### 252. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L5004` → after: `L5004`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R5004) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L5004)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/288.js#L5004) · [Before (L5004)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/288.js#L5004)

```diff
-           }, rj, ij), (0, dt.i)(null, null, st, {
+           }, pZ, qZ), (0, eJ.h)(null, null, VJ, {
```

#### 253. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L5017` → after: `L5017`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R5017) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L5017)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/288.js#L5017) · [Before (L5017)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/288.js#L5017)

```diff
-           }, Rj, zj), (0, dt.i)(null, null, mt, {
+           }, jZ, IZ), (0, eJ.h)(null, null, GJ, {
```

#### 254. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L5030` → after: `L5030`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R5030) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L5030)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/288.js#L5030) · [Before (L5030)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/288.js#L5030)

```diff
-           }, lj, Bj), (0, dt.i)(null, null, et, {
+           }, wZ, LZ), (0, eJ.h)(null, null, kJ, {
```

#### 255. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L5043` → after: `L5043`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R5043) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L5043)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/288.js#L5043) · [Before (L5043)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/288.js#L5043)

```diff
-           }, Yj, Nj), (0, dt.i)(null, null, Ut, {
+           }, AZ, bZ), (0, eJ.h)(null, null, dJ, {
```

#### 256. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L5056` → after: `L5056`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R5056) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L5056)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/288.js#L5056) · [Before (L5056)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/288.js#L5056)

```diff
-           }, vj, Oj), (0, dt.i)(null, null, Gt, {
+           }, EZ, HZ), (0, eJ.h)(null, null, MJ, {
```

#### 257. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L5069` → after: `L5069`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R5069) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L5069)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/288.js#L5069) · [Before (L5069)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/288.js#L5069)

```diff
-           }, Sj, Mj), (0, dt.i)(null, null, xt, {
+           }, aZ, vZ), (0, eJ.h)(null, null, YJ, {
```

#### 258. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L5082` → after: `L5082`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R5082) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L5082)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/288.js#L5082) · [Before (L5082)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/288.js#L5082)

```diff
-           }, Hj, cj), (0, dt.i)(null, null, ht, {
+           }, zZ, QZ), (0, eJ.h)(null, null, uJ, {
```

#### 259. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L5095` → after: `L5095`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R5095) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L5095)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/288.js#L5095) · [Before (L5095)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/288.js#L5095)

```diff
-           }, sj, mj), (0, dt.i)(null, null, Zt, {
+           }, VZ, GZ), (0, eJ.h)(null, null, OJ, {
```

#### 260. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L5108` → after: `L5108`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R5108) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L5108)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/288.js#L5108) · [Before (L5108)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/288.js#L5108)

```diff
-           }, ej, Uj), (0, dt.i)(null, null, Pt, {
+           }, kZ, dZ), (0, eJ.h)(null, null, KJ, {
```

#### 261. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L5121` → after: `L5121`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R5121) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L5121)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/288.js#L5121) · [Before (L5121)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/288.js#L5121)

```diff
-           }, Gj, xj), (0, dt.i)(null, null, ut, {
+           }, MZ, YZ), (0, eJ.h)(null, null, lJ, {
```

#### 262. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L5134` → after: `L5134`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R5134) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L5134)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/288.js#L5134) · [Before (L5134)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/288.js#L5134)

```diff
-           }, hj, Zj), (0, dt.i)(null, null, gt, {
+           }, uZ, OZ), (0, eJ.h)(null, null, NJ, {
```

#### 263. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L5147` → after: `L5147`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R5147) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L5147)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/288.js#L5147) · [Before (L5147)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/288.js#L5147)

```diff
-           }, Pj, uj), (0, dt.i)(null, null, Xt, {
+           }, KZ, lZ), (0, eJ.h)(null, null, yJ, {
```

#### 264. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L5160` → after: `L5160`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R5160) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L5160)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/288.js#L5160) · [Before (L5160)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/288.js#L5160)

```diff
-           }, gj, Xj), (0, dt.i)(null, null, Et, {
+           }, NZ, yZ), (0, eJ.h)(null, null, DJ, {
```

#### 265. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L5173` → after: `L5173`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R5173) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L5173)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/288.js#L5173) · [Before (L5173)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/288.js#L5173)

```diff
-           }, Ej, Fj), (0, dt.i)(null, null, Ft, {
+           }, DZ, BZ), (0, eJ.h)(null, null, BJ, {
```

#### 266. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L5186` → after: `L5186`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R5186) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L5186)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/288.js#L5186) · [Before (L5186)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/288.js#L5186)

```diff
-           }, yj, Lj), (0, dt.i)(null, null, yt, {
+           }, rZ, mZ), (0, eJ.h)(null, null, rJ, {
```

#### 267. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L5199` → after: `L5199`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R5199) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L5199)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/288.js#L5199) · [Before (L5199)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/288.js#L5199)

```diff
-           }, kj, fj), (0, dt.i)(null, null, Lt, {
+           }, fZ, XZ), (0, eJ.h)(null, null, mJ, {
```

#### 268. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L5218` → after: `L5218`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R5218) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L5218)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/288.js#L5218) · [Before (L5218)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/288.js#L5218)

```diff
-         })(), tt.TONEMAPPING_STANDARD = 0, tt.TONEMAPPING_ACES = 1, tt.TONEMAPPING_KHR_PBR_NEUTRAL = 2, tt.PrepareUniforms = Ot.g, tt.PrepareSamplers = Ot.d, tt._VIGNETTEMODE_MULTIPLY = 0, tt._VIGNETTEMODE_OPAQUE = 1, tt
+         })(), JJ.TONEMAPPING_STANDARD = 0, JJ.TONEMAPPING_ACES = 1, JJ.TONEMAPPING_KHR_PBR_NEUTRAL = 2, JJ.PrepareUniforms = HJ.e, JJ.PrepareSamplers = HJ.c, JJ._VIGNETTEMODE_MULTIPLY = 0, JJ._VIGNETTEMODE_OPAQUE = 1, JJ
```

#### 269. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L5228` → after: `L5228`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R5228) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L5228)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/288.js#L5228) · [Before (L5228)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/288.js#L5228)

```diff
-       Ht || (Ht = !0, Mt.Parse = ct, lt.e._ImageProcessingConfigurationParser = ct, (0, St.g)("BABYLON.ImageProcessingConfiguration", Mt))
+       zJ || (zJ = !0, vJ.Parse = QJ, wJ.e._ImageProcessingConfigurationParser = QJ, (0, aJ.f)("BABYLON.ImageProcessingConfiguration", vJ))
```

#### 270. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L5231` → after: `L5231`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R5231) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L5231)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/288.js#L5231) · [Before (L5231)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/288.js#L5231)

```diff
-   41940: (tt, jt, bt) => {
+   42077: (JJ, ZJ, cJ) => {
```

#### 271. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L5233` → after: `L5233`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R5233) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L5233)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/288.js#L5233) · [Before (L5233)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/288.js#L5233)

```diff
-       d: () => Kt
+       c: () => nJ
```

#### 272. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L5235-L5236` → after: `L5235-L5236`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R5235) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L5235-L5236)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/288.js#L5235-L5236) · [Before (L5235-L5236)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/288.js#L5235-L5236)

```diff
-     var dt = bt(40187),
-       qt = bt(41912);
+     var eJ = cJ(40256),
+       sJ = cJ(42042);
```

#### 273. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L5243` → after: `L5243`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R5243) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L5243)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/288.js#L5243) · [Before (L5243)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/288.js#L5243)

```diff
-         this._uniformNames = [], this._valueCache = {}, this._engine = tt, this._noUBO = !tt.supportsUniformBuffers || qt, this._dynamic = bt, this._name = dt ?? "no-name", this._data = jt || [], this._uniformLocations = {}, this._uniformSizes = {}, this._uniformArraySizes = {},  … [truncated]
+         this._uniformNames = [], this._valueCache = {}, this._engine = JJ, this._noUBO = !JJ.supportsUniformBuffers || sJ, this._dynamic = cJ, this._name = eJ ?? "no-name", this._data = ZJ || [], this._uniformLocations = {}, this._uniformSizes = {}, this._uniformArraySizes = {},  … [truncated]
```

#### 274. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L5265` → after: `L5265`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R5265) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L5265)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/288.js#L5265) · [Before (L5265)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/288.js#L5265)

```diff
-         if (jt = tt <= 2 ? tt : 4, this._uniformLocationPointer % jt !== 0) {
+         if (ZJ = JJ <= 2 ? JJ : 4, this._uniformLocationPointer % ZJ !== 0) {
```

#### 275. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L5300` → after: `L5300`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R5300) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L5300)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/288.js#L5300) · [Before (L5300)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/288.js#L5300)

```diff
-         this.addUniform(tt, Array.prototype.slice.call(jt.RKt()))
+         this.addUniform(JJ, Array.prototype.slice.call(ZJ.gsJ()))
```

#### 276. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L5423` → after: `L5423`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R5423) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L5423)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/288.js#L5423) · [Before (L5423)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/288.js#L5423)

```diff
-           if (this._buffer) return void dt.d.Error("Cannot add an uniform after UBO has been created. uniformName=" + tt);
+           if (this._buffer) return void eJ.b.Error("Cannot add an uniform after UBO has been created. uniformName=" + JJ);
```

#### 277. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L5438` → after: `L5438`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R5438) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L5438)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/288.js#L5438) · [Before (L5438)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/288.js#L5438)

```diff
-         if (void 0 === Kt) return void dt.d.Error("Cannot add an uniform Array dynamically. Please, add it using addUniform and make sure that uniform buffers are supported by the current engine.");
+         if (void 0 === nJ) return void eJ.b.Error("Cannot add an uniform Array dynamically. Please, add it using addUniform and make sure that uniform buffers are supported by the current engine.");
```

#### 278. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L5449` → after: `L5449`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R5449) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L5449)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/288.js#L5449) · [Before (L5449)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/288.js#L5449)

```diff
-             if (this._bufferData[Kt + 4 * Dt + dt] !== qt.e.FloatRound(jt[Qt]) && (tt = !0, this._createBufferOnWrite && this._createNewBuffer(), this._bufferData[Kt + 4 * Dt + dt] = jt[Qt]), dt++, dt === Wt.strideSize) {
+             if (this._bufferData[nJ + 4 * PJ + eJ] !== sJ.h.FloatRound(ZJ[xJ]) && (JJ = !0, this._createBufferOnWrite && this._createNewBuffer(), this._bufferData[nJ + 4 * PJ + eJ] = ZJ[xJ]), eJ++, eJ === WJ.strideSize) {
```

#### 279. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L5544` → after: `L5544`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R5544) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L5544)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/288.js#L5544) · [Before (L5544)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/288.js#L5544)

```diff
-         this._cacheMatrix(tt, jt) && this.updateUniform(tt, jt.RKt(), 16)
+         this._cacheMatrix(JJ, ZJ) && this.updateUniform(JJ, ZJ.gsJ(), 16)
```

#### 280. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L5688` → after: `L5688`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R5688) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L5688)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/288.js#L5688) · [Before (L5688)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/288.js#L5688)

```diff
-   41745: (tt, jt, bt) => {
+   41877: (JJ, ZJ, cJ) => {
```

#### 281. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L5690` → after: `L5690`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R5690) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L5690)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/288.js#L5690) · [Before (L5690)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/288.js#L5690)

```diff
-       d: () => qt
+       c: () => sJ
```

#### 282. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L5692-L5693` → after: `L5692-L5693`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R5692) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L5692-L5693)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/288.js#L5692-L5693) · [Before (L5692-L5693)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/288.js#L5692-L5693)

```diff
-     var dt = bt(41750);
-     class qt extends dt.e {
+     var eJ = cJ(41886);
+     class sJ extends eJ.c {
```

#### 283. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L5702` → after: `L5702`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R5702) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L5702)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/288.js#L5702) · [Before (L5702)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/288.js#L5702)

```diff
-   41812: (tt, jt, bt) => {
+   41955: (JJ, ZJ, cJ) => {
```

#### 284. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L5704` → after: `L5704`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R5704) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L5704)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/288.js#L5704) · [Before (L5704)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/288.js#L5704)

```diff
-       c: () => Qt,
+       b: () => xJ,
```

#### 285. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L5723` → after: `L5723`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R5723) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L5723)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/288.js#L5723) · [Before (L5723)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/288.js#L5723)

```diff
-       return "function" === typeof tt ? tt : tt?.constructor
+       return "function" === typeof JJ ? JJ : JJ?.constructor
```

#### 286. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L5727` → after: `L5727`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R5727) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L5727)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/288.js#L5727) · [Before (L5727)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/288.js#L5727)

```diff
-       if (!tt) throw new Error(`Decorator metadata is unavailable; the Symbol.metadata (${String(Wt)}) polyfill must run before decorated classes are evaluated.`);
+       if (!JJ) throw new Error(`Decorator metadata is unavailable; the Symbol.metadata (${String(WJ)}) polyfill must run before decorated classes are evaluated.`);
```

#### 287. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L5748` → after: `L5748`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R5748) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L5748)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/288.js#L5748) · [Before (L5748)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/288.js#L5748)

```diff
-   41805: (tt, jt, bt) => {
+   41952: (JJ, ZJ, cJ) => {
```

#### 288. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L5751` → after: `L5752`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R5752) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L5752)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/288.js#L5752) · [Before (L5751)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/288.js#L5751)

```diff
-       G: () => Jt,
+       F: () => hJ,
```

#### 289. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L5753-L5754` → after: `L5754`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R5754) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L5754)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/288.js#L5754) · [Before (L5753-L5754)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/288.js#L5753-L5754)

```diff
-       J: () => Wt,
-       c: () => Rt,
+       b: () => jJ,
```

#### 290. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L5756` → after: `L5756-L5757`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R5756) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L5756-L5757)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/288.js#L5756-L5757) · [Before (L5756)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/288.js#L5756)

```diff
-       j: () => it,
+       g: () => qJ,
+       i: () => RJ,
```

#### 291. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L5761-L5763` → after: `L5762-L5763`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R5762) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L5762-L5763)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/288.js#L5762-L5763) · [Before (L5761-L5763)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/288.js#L5761-L5763)

```diff
-       s: () => ot,
-       v: () => pt,
-       z: () => nt
+       u: () => SJ,
+       x: () => tJ
```

#### 292. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L5765` → after: `L5765`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R5765) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L5765)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/288.js#L5765) · [Before (L5765)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/288.js#L5765)

```diff
-     var dt = bt(41812);
+     var eJ = cJ(41955);
```

#### 293. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L5771` → after: `L5771`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R5771) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L5771)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/288.js#L5771) · [Before (L5771)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/288.js#L5771)

```diff
-           Wt = (0, dt.c)(qt.metadata);
+           WJ = (0, eJ.b)(sJ.metadata);
```

#### 294. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L5883` → after: `L5883`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R5883) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L5883)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/288.js#L5883) · [Before (L5883)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/288.js#L5883)

```diff
-   41818: (tt, jt, bt) => {
+   41968: (JJ, ZJ, cJ) => {
```

#### 295. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L5887-L5891` → after: `L5887-L5891`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R5887) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L5887-L5891)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/288.js#L5887-L5891) · [Before (L5887-L5891)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/288.js#L5887-L5891)

```diff
-     var dt = bt(41707),
-       qt = bt(41820),
-       Kt = bt(38663),
-       Wt = bt(38548),
-       Dt = bt(41812);
+     var eJ = cJ(41835),
+       sJ = cJ(41976),
+       nJ = cJ(38702),
+       WJ = cJ(38579),
+       PJ = cJ(41955);
```

#### 296. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L5895` → after: `L5895`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R5895) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L5895)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/288.js#L5895) · [Before (L5895)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/288.js#L5895)

```diff
-       qt.d && qt.d.HasTags(jt) && qt.d.AddTagsTo(Kt, qt.d.GetTags(jt, !0));
+       sJ.e && sJ.e.HasTags(ZJ) && sJ.e.AddTagsTo(nJ, sJ.e.GetTags(ZJ, !0));
```

#### 297. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L5910` → after: `L5910`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R5910) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L5910)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/288.js#L5910) · [Before (L5910)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/288.js#L5910)

```diff
-             dt.cloneTexturesOnlyOnce && Qt[Dt.uniqueId] ? Kt[qt] = Qt[Dt.uniqueId] : (Kt[qt] = bt || Dt.isRenderTarget ? Dt : Dt.clone(), Qt[Dt.uniqueId] = Kt[qt]);
+             eJ.cloneTexturesOnlyOnce && xJ[PJ.uniqueId] ? nJ[sJ] = xJ[PJ.uniqueId] : (nJ[sJ] = cJ || PJ.isRenderTarget ? PJ : PJ.clone(), xJ[PJ.uniqueId] = nJ[sJ]);
```

#### 298. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L5921` → after: `L5921`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R5921) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L5921)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/288.js#L5921) · [Before (L5921)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/288.js#L5921)

```diff
-             Kt[qt] = bt ? Dt : Dt.clone()
+             nJ[sJ] = cJ ? PJ : PJ.clone()
```

#### 299. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L5937` → after: `L5937`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R5937) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L5937)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/288.js#L5937) · [Before (L5937)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/288.js#L5937)

```diff
-         jt || (jt = {}), qt.d && (jt.tags = qt.d.GetTags(tt));
+         ZJ || (ZJ = {}), sJ.e && (ZJ.tags = sJ.e.GetTags(JJ));
```

#### 300. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L5961` → after: `L5961`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R5961) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L5961)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/288.js#L5961) · [Before (L5961)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/288.js#L5961)

```diff
-               jt[Kt] = Dt.RKt();
+               ZJ[nJ] = PJ.gsJ();
```

#### 301. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L6005` → after: `L6005`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R6005) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L6005)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/288.js#L6005) · [Before (L6005)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/288.js#L6005)

```diff
-                 tt[Dt] = Kt.d.FromArray(Jt);
+                 JJ[PJ] = nJ.f.FromArray(iJ);
```

#### 302. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L6011` → after: `L6011`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R6011) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L6011)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/288.js#L6011) · [Before (L6011)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/288.js#L6011)

```diff
-                 tt[Dt] = Wt.e.FromArray(Jt);
+                 JJ[PJ] = WJ.f.FromArray(iJ);
```

#### 303. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L6017` → after: `L6017`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R6017) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L6017)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/288.js#L6017) · [Before (L6017)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/288.js#L6017)

```diff
-                 tt[Dt] = Wt.c.FromArray(Jt);
+                 JJ[PJ] = WJ.e.FromArray(iJ);
```

#### 304. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L6020` → after: `L6020`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R6020) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L6020)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/288.js#L6020) · [Before (L6020)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/288.js#L6020)

```diff
-                 tt[Dt] = Wt.s.FromArray(Jt)
+                 JJ[PJ] = WJ.r.FromArray(iJ)
```

#### 305. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L6028` → after: `L6028`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R6028) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L6028)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/288.js#L6028) · [Before (L6028)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/288.js#L6028)

```diff
-         return qt.d && qt.d.AddTagsTo(Kt, jt.tags), Ct.ParseProperties(jt, Kt, bt, dt), Kt
+         return sJ.e && sJ.e.AddTagsTo(nJ, ZJ.tags), FJ.ParseProperties(ZJ, nJ, cJ, eJ), nJ
```

#### 306. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L6038` → after: `L6038`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R6038) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L6038)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/288.js#L6038) · [Before (L6038)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/288.js#L6038)

```diff
-       throw (0, dt.m)("ImageProcessingConfiguration")
+       throw (0, eJ.h)("ImageProcessingConfiguration")
```

#### 307. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L6040` → after: `L6040`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R6040) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L6040)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/288.js#L6040) · [Before (L6040)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/288.js#L6040)

```diff
-       throw (0, dt.m)("FresnelParameters")
+       throw (0, eJ.h)("FresnelParameters")
```

#### 308. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L6042` → after: `L6042`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R6042) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L6042)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/288.js#L6042) · [Before (L6042)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/288.js#L6042)

```diff
-       throw (0, dt.m)("ColorCurves")
+       throw (0, eJ.h)("ColorCurves")
```

#### 309. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L6044` → after: `L6044`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R6044) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L6044)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/288.js#L6044) · [Before (L6044)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/288.js#L6044)

```diff
-       throw (0, dt.m)("Texture")
+       throw (0, eJ.h)("Texture")
```

#### 310. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L6047` → after: `L6047`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R6047) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L6047)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/288.js#L6047) · [Before (L6047)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/288.js#L6047)

```diff
-   41768: (tt, jt, bt) => {
+   41908: (JJ, ZJ, cJ) => {
```

#### 311. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L6051` → after: `L6051`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R6051) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L6051)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/288.js#L6051) · [Before (L6051)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/288.js#L6051)

```diff
-     var dt = bt(41723);
+     var eJ = cJ(41866);
```

#### 312. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L6084` → after: `L6084`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R6084) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L6084)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/288.js#L6084) · [Before (L6084)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/288.js#L6084)

```diff
-         qt.Enabled && (this._startMonitoringTime = dt.d.Now)
+         sJ.Enabled && (this._startMonitoringTime = eJ.b.Now)
```

#### 313. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L6090` → after: `L6090`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R6090) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L6090)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/288.js#L6090) · [Before (L6090)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/288.js#L6090)

```diff
-         const jt = dt.d.Now;
+         const ZJ = eJ.b.Now;
```

#### 314. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L6099` → after: `L6099`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R6099) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L6099)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/288.js#L6099) · [Before (L6099)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/288.js#L6099)

```diff
-         const tt = dt.d.Now;
+         const JJ = eJ.b.Now;
```

#### 315. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L6105` → after: `L6105`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R6105) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L6105)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/288.js#L6105) · [Before (L6105)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/288.js#L6105)

```diff
-   41921: (tt, jt, bt) => {
+   42058: (JJ, ZJ, cJ) => {
```

#### 316. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L6108` → after: `L6108`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R6108) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L6108)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/288.js#L6108) · [Before (L6108)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/288.js#L6108)

```diff
-       g: () => dt
+       e: () => eJ
```

#### 317. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L6168` → after: `L6168`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R6168) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L6168)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/288.js#L6168) · [Before (L6168)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/288.js#L6168)

```diff
-   41820: (tt, jt, bt) => {
+   41976: (JJ, ZJ, cJ) => {
```

#### 318. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L6170` → after: `L6170`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R6170) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L6170)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/288.js#L6170) · [Before (L6170)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/288.js#L6170)

```diff
-       d: () => qt
+       e: () => sJ
```

#### 319. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L6249` → after: `L6249`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R6249) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L6249)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/288.js#L6249) · [Before (L6249)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/288.js#L6249)

```diff
-   41957: (tt, jt, bt) => {
+   42094: (JJ, ZJ, cJ) => {
```

#### 320. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L6251` → after: `L6251`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R6251) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L6251)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/288.js#L6251) · [Before (L6251)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/288.js#L6251)

```diff
-       d: () => Kt
+       c: () => nJ
```

#### 321. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L6253-L6254` → after: `L6253-L6254`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R6253) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L6253-L6254)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/288.js#L6253-L6254) · [Before (L6253-L6254)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/288.js#L6253-L6254)

```diff
-     var dt = bt(41955),
-       qt = bt(38578);
+     var eJ = cJ(42085),
+       sJ = cJ(38612);
```

#### 322. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L6257` → after: `L6257`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R6257) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L6257)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/288.js#L6257) · [Before (L6257)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/288.js#L6257)

```diff
-         this._vertexBuffers = {}, this._activePostProcesses = [], this.onBeforeRenderObservable = new qt.d, this._scene = tt
+         this._vertexBuffers = {}, this._activePostProcesses = [], this.onBeforeRenderObservable = new sJ.e, this._scene = JJ
```

#### 323. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L6260` → after: `L6260`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R6260) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L6260)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/288.js#L6260) · [Before (L6260)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/288.js#L6260)

```diff
-         if (this._vertexBuffers[dt.m.PositionKind]) return;
+         if (this._vertexBuffers[eJ.j.PositionKind]) return;
```

#### 324. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L6262` → after: `L6262`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R6262) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L6262)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/288.js#L6262) · [Before (L6262)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/288.js#L6262)

```diff
-         tt.push(1, 1), tt.push(-1, 1), tt.push(-1, -1), tt.push(1, -1), this._vertexBuffers[dt.m.PositionKind] = new dt.m(this._scene.HI(), tt, dt.m.PositionKind, !1, !1, 2), this._buildIndexBuffer()
+         JJ.push(1, 1), JJ.push(-1, 1), JJ.push(-1, -1), JJ.push(1, -1), this._vertexBuffers[eJ.j.PositionKind] = new eJ.j(this._scene.TC(), JJ, eJ.j.PositionKind, !1, !1, 2), this._buildIndexBuffer()
```

#### 325. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L6266` → after: `L6266`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R6266) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L6266)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/288.js#L6266) · [Before (L6266)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/288.js#L6266)

```diff
-         tt.push(0), tt.push(1), tt.push(2), tt.push(0), tt.push(2), tt.push(3), this._indexBuffer = this._scene.HI().createIndexBuffer(tt)
+         JJ.push(0), JJ.push(1), JJ.push(2), JJ.push(0), JJ.push(2), JJ.push(3), this._indexBuffer = this._scene.TC().createIndexBuffer(JJ)
```

#### 326. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L6278` → after: `L6278`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R6278) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L6278)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/288.js#L6278) · [Before (L6278)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/288.js#L6278)

```diff
-         const tt = this._vertexBuffers[dt.m.PositionKind];
+         const JJ = this._vertexBuffers[eJ.j.PositionKind];
```

#### 327. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L6294` → after: `L6294`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R6294) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L6294)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/288.js#L6294) · [Before (L6294)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/288.js#L6294)

```diff
-         const Dt = this._scene.HI();
+         const PJ = this._scene.TC();
```

#### 328. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L6296` → after: `L6296`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R6296) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L6296)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/288.js#L6296) · [Before (L6296)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/288.js#L6296)

```diff
-           Qt < tt.length - 1 ? tt[Qt + 1].activate(this._scene.activeCamera || this._scene, jt?.texture) : (jt ? Dt.bindFramebuffer(jt, dt, void 0, void 0, bt, qt) : Kt || Dt.restoreDefaultFramebuffer(), Dt._debugInsertMarker?.(`post process ${tt[Qt].name} output`));
+           xJ < JJ.length - 1 ? JJ[xJ + 1].activate(this._scene.activeCamera || this._scene, ZJ?.texture) : (ZJ ? PJ.bindFramebuffer(ZJ, eJ, void 0, void 0, cJ, sJ) : nJ || PJ.restoreDefaultFramebuffer(), PJ._debugInsertMarker?.(`post process ${JJ[xJ].name} output`));
```

#### 329. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L6308` → after: `L6308`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R6308) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L6308)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/288.js#L6308) · [Before (L6308)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/288.js#L6308)

```diff
-         const Wt = this._scene.HI();
+         const WJ = this._scene.TC();
```

#### 330. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L6311` → after: `L6311`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R6311) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L6311)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/288.js#L6311) · [Before (L6311)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/288.js#L6311)

```diff
-           if (Dt < Qt - 1 ? Ct._outputTexture = dt[Dt + 1].activate(Kt, jt?.texture) : (jt ? (Wt.bindFramebuffer(jt, bt, void 0, void 0, qt), Ct._outputTexture = jt) : (Wt.restoreDefaultFramebuffer(), Ct._outputTexture = null), Wt._debugInsertMarker?.(`post process ${dt[Dt].name} … [truncated]
+           if (PJ < xJ - 1 ? FJ._outputTexture = eJ[PJ + 1].activate(nJ, ZJ?.texture) : (ZJ ? (WJ.bindFramebuffer(ZJ, cJ, void 0, void 0, sJ), FJ._outputTexture = ZJ) : (WJ.restoreDefaultFramebuffer(), FJ._outputTexture = null), WJ._debugInsertMarker?.(`post process ${eJ[PJ].name} … [truncated]
```

#### 331. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L6318-L6319` → after: `L6318-L6319`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R6318) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L6318-L6319)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/288.js#L6318-L6319) · [Before (L6318-L6319)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/288.js#L6318-L6319)

```diff
-         const tt = this._vertexBuffers[dt.m.PositionKind];
-         tt && (tt.dispose(), this._vertexBuffers[dt.m.PositionKind] = null), this._indexBuffer && (this._scene.HI()._releaseBuffer(this._indexBuffer), this._indexBuffer = null)
+         const JJ = this._vertexBuffers[eJ.j.PositionKind];
+         JJ && (JJ.dispose(), this._vertexBuffers[eJ.j.PositionKind] = null), this._indexBuffer && (this._scene.TC()._releaseBuffer(this._indexBuffer), this._indexBuffer = null)
```

#### 332. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L6323` → after: `L6323`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R6323) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L6323)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/288.js#L6323) · [Before (L6323)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/288.js#L6323)

```diff
-   41978: (tt, jt, bt) => {
+   42114: (JJ, ZJ, cJ) => {
```

#### 333. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L6325` → after: `L6325`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R6325) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L6325)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/288.js#L6325) · [Before (L6325)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/288.js#L6325)

```diff
-       b: () => Ct
+       c: () => FJ
```

#### 334. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L6327-L6328` → after: `L6327-L6328`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R6327) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L6327-L6328)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/288.js#L6327-L6328) · [Before (L6327-L6328)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/288.js#L6327-L6328)

```diff
-     var dt = bt(41921),
-       qt = bt(38548);
+     var eJ = cJ(42058),
+       sJ = cJ(38579);
```

#### 335. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L6350` → after: `L6350`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R6350) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L6350)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/288.js#L6350) · [Before (L6350)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/288.js#L6350)

```diff
-         this.index = tt, this._opaqueSubMeshes = new dt.g(256), this._transparentSubMeshes = new dt.g(256), this._alphaTestSubMeshes = new dt.g(256), this._depthOnlySubMeshes = new dt.g(256), this._particleSystems = new dt.g(256), this._spriteManagers = new dt.g(256), this._empty … [truncated]
+         this.index = JJ, this._opaqueSubMeshes = new eJ.e(256), this._transparentSubMeshes = new eJ.e(256), this._alphaTestSubMeshes = new eJ.e(256), this._depthOnlySubMeshes = new eJ.e(256), this._particleSystems = new eJ.e(256), this._spriteManagers = new eJ.e(256), this._empty … [truncated]
```

#### 336. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L6359` → after: `L6359`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R6359) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L6359)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/288.js#L6359) · [Before (L6359)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/288.js#L6359)

```diff
-         const Ct = this._scene.HI();
+         const FJ = this._scene.TC();
```

#### 337. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L6389` → after: `L6389`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R6389) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L6389)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/288.js#L6389) · [Before (L6389)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/288.js#L6389)

```diff
-           for (; Vt < tt.length; Vt++) Jt = tt.data[Vt], Jt._alphaIndex = Jt.getMesh().alphaIndex, Jt._distanceToCamera = qt.o.Distance(Jt.aE().PKt.centerWorld, pt);
+           for (; hJ < JJ.length; hJ++) iJ = JJ.data[hJ], iJ._alphaIndex = iJ.getMesh().alphaIndex, iJ._distanceToCamera = sJ.o.Distance(iJ.TY().MsJ.centerWorld, SJ);
```

#### 338. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L6405` → after: `L6405`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R6405) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L6405)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/288.js#L6405) · [Before (L6405)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/288.js#L6405)

```diff
-         const Kt = tt[0].getMesh().Hx();
+         const nJ = JJ[0].getMesh().rM();
```

#### 339. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L6410` → after: `L6410`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R6410) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L6410)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/288.js#L6410) · [Before (L6410)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/288.js#L6410)

```diff
-             const tt = qt.UI();
+             const JJ = sJ.et();
```

#### 340. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L6413` → after: `L6413`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R6413) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L6413)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/288.js#L6413) · [Before (L6413)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/288.js#L6413)

```diff
-               const bt = tt.Hx().HI();
+               const cJ = JJ.rM().TC();
```

#### 341. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L6430` → after: `L6430`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R6430) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L6430)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/288.js#L6430) · [Before (L6430)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/288.js#L6430)

```diff
-               bt(qt, tt[jt]) < 0 ? Wt = jt : Kt = jt + 1
+               cJ(sJ, JJ[ZJ]) < 0 ? WJ = ZJ : nJ = ZJ + 1
```

#### 342. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L6487` → after: `L6487`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R6487) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L6487)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/288.js#L6487) · [Before (L6487)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/288.js#L6487)

```diff
-         void 0 === jt && (jt = tt.getMesh()), void 0 === bt && (bt = tt.UI()), null !== bt && void 0 !== bt && (bt.needAlphaBlendingForMesh(jt) ? this._transparentSubMeshes.push(tt) : bt.needAlphaTestingForMesh(jt) ? (bt.needDepthPrePass && !this.disableDepthPrePass && this._dept … [truncated]
+         void 0 === ZJ && (ZJ = JJ.getMesh()), void 0 === cJ && (cJ = JJ.et()), null !== cJ && void 0 !== cJ && (cJ.needAlphaBlendingForMesh(ZJ) ? this._transparentSubMeshes.push(JJ) : cJ.needAlphaTestingForMesh(ZJ) ? (cJ.needDepthPrePass && !this.disableDepthPrePass && this._dept … [truncated]
```

#### 343. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L6520` → after: `L6520`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R6520) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L6520)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/288.js#L6520) · [Before (L6520)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/288.js#L6520)

```diff
-   41972: (tt, jt, bt) => {
+   42106: (JJ, ZJ, cJ) => {
```

#### 344. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L6522` → after: `L6522`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R6522) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L6522)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/288.js#L6522) · [Before (L6522)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/288.js#L6522)

```diff
-       b: () => Kt
+       e: () => nJ
```

#### 345. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L6524` → after: `L6524`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R6524) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L6524)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/288.js#L6524) · [Before (L6524)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/288.js#L6524)

```diff
-     var dt = bt(41978);
+     var eJ = cJ(42114);
```

#### 346. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L6542-L6543` → after: `L6542-L6543`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R6542) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L6542-L6543)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/288.js#L6542-L6543) · [Before (L6542-L6543)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/288.js#L6542-L6543)

```diff
-           if (tt.kN)
-             for (const jt of tt.kN) jt._wasDispatched = !1;
+           if (JJ.TE)
+             for (const ZJ of JJ.TE) ZJ._wasDispatched = !1;
```

#### 347. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L6546` → after: `L6546`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R6546) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L6546)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/288.js#L6546) · [Before (L6546)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/288.js#L6546)

```diff
-         for (const tt of this._scene.Dv) tt._wasDispatched = !1
+         for (const JJ of this._scene.ZH) JJ._wasDispatched = !1
```

#### 348. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L6566` → after: `L6566`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R6566) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L6566)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/288.js#L6566) · [Before (L6566)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/288.js#L6566)

```diff
-         this._depthStencilBufferAlreadyCleaned || (this._scene.HI().clear(null, !1, tt, jt), this._depthStencilBufferAlreadyCleaned = !0)
+         this._depthStencilBufferAlreadyCleaned || (this._scene.TC().clear(null, !1, JJ, ZJ), this._depthStencilBufferAlreadyCleaned = !0)
```

#### 349. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L6576` → after: `L6576`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R6576) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L6576)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/288.js#L6576) · [Before (L6576)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/288.js#L6576)

```diff
-         Vt.xT = this._scene, Vt.camera = this._scene.activeCamera, Vt.renderingManager = this;
+         hJ.hg = this._scene, hJ.camera = this._scene.activeCamera, hJ.renderingManager = this;
```

#### 350. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L6626` → after: `L6626`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R6626) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L6626)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/288.js#L6626) · [Before (L6626)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/288.js#L6626)

```diff
-         void 0 === this._renderingGroups[tt] && (this._renderingGroups[tt] = new dt.b(tt, this._scene, this._customOpaqueSortCompareFn[tt], this._customAlphaTestSortCompareFn[tt], this._customTransparentSortCompareFn[tt]), this._renderingGroups[tt].disableDepthPrePass = this._dis … [truncated]
+         void 0 === this._renderingGroups[JJ] && (this._renderingGroups[JJ] = new eJ.c(JJ, this._scene, this._customOpaqueSortCompareFn[JJ], this._customAlphaTestSortCompareFn[JJ], this._customTransparentSortCompareFn[JJ]), this._renderingGroups[JJ].disableDepthPrePass = this._dis … [truncated]
```

#### 351. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L6661` → after: `L6661`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R6661) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L6661)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/288.js#L6661) · [Before (L6661)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/288.js#L6661)

```diff
-   41729: (tt, jt, bt) => {
+   41871: (JJ, ZJ, cJ) => {
```

#### 352. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L6663` → after: `L6663`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R6663) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L6663)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/288.js#L6663) · [Before (L6663)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/288.js#L6663)

```diff
-       e: () => dt
+       c: () => eJ
```

#### 353. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L6710` → after: `L6710`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R6710) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L6710)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/288.js#L6710) · [Before (L6710)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/288.js#L6710)

```diff
-             const jt = qt < this._numTargetEnabled ? qt : 0;
+             const ZJ = sJ < this._numTargetEnabled ? sJ : 0;
```

#### 354. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L6717` → after: `L6717`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R6717) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L6717)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/288.js#L6717) · [Before (L6717)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/288.js#L6717)

```diff
-             const jt = tt < this._numTargetEnabled ? 4 * tt : 0;
+             const ZJ = JJ < this._numTargetEnabled ? 4 * JJ : 0;
```

#### 355. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L6724` → after: `L6724`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R6724) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L6724)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/288.js#L6724) · [Before (L6724)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/288.js#L6724)

```diff
-             const jt = tt < this._numTargetEnabled ? 2 * tt : 0;
+             const ZJ = JJ < this._numTargetEnabled ? 2 * JJ : 0;
```

#### 356. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L6800` → after: `L6800`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R6800) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L6800)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/288.js#L6800) · [Before (L6800)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/288.js#L6800)

```diff
-   42006: (tt, jt, bt) => {
+   42141: (JJ, ZJ, cJ) => {
```

#### 357. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L6802` → after: `L6802`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R6802) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L6802)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/288.js#L6802) · [Before (L6802)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/288.js#L6802)

```diff
-       b: () => dt
+       e: () => eJ
```

#### 358. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L6807` → after: `L6807`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R6807) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L6807)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/288.js#L6807) · [Before (L6807)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/288.js#L6807)

```diff
-   41904: (tt, jt, bt) => {
+   42035: (JJ, ZJ, cJ) => {
```

#### 359. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L6809-L6810` → after: `L6809-L6810`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R6809) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L6809-L6810)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/288.js#L6809-L6810) · [Before (L6809-L6810)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/288.js#L6809-L6810)

```diff
-       c: () => ab,
-       f: () => Wb
+       e: () => Pc,
+       h: () => nc
```

#### 360. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L6812-L6816` → after: `L6812-L6816`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R6812) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L6812-L6816)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/288.js#L6812-L6816) · [Before (L6812-L6816)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/288.js#L6812-L6816)

```diff
-     var dt = bt(41912),
-       qt = bt(41713),
-       Kt = bt(41723),
-       Wt = bt(38578),
-       Dt = bt(41921);
+     var eJ = cJ(42042),
+       sJ = cJ(41849),
+       nJ = cJ(41866),
+       WJ = cJ(38612),
+       PJ = cJ(42058);
```

#### 361. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L6834` → after: `L6834`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R6834) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L6834)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/288.js#L6834) · [Before (L6834)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/288.js#L6834)

```diff
-         return void 0 !== bt ? bt : (this.add(tt, jt), jt)
+         return void 0 !== cJ ? cJ : (this.add(JJ, ZJ), ZJ)
```

#### 362. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L6871-L6875` → after: `L6871-L6875`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R6871) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L6871-L6875)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/288.js#L6871-L6875) · [Before (L6871-L6875)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/288.js#L6871-L6875)

```diff
-     var Ct = bt(41820),
-       Jt = bt(38548),
-       Vt = bt(41929),
-       pt = bt(41940),
-       It = bt(41947);
+     var FJ = cJ(41976),
+       iJ = cJ(38579),
+       hJ = cJ(42062),
+       SJ = cJ(42077),
+       RJ = cJ(42083);
```

#### 363. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L6881` → after: `L6881`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R6881) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L6881)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/288.js#L6881) · [Before (L6881)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/288.js#L6881)

```diff
-         const dt = tt.Hx();
+         const eJ = JJ.rM();
```

#### 364. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L6894-L6901` → after: `L6894-L6901`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R6894) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L6894-L6901)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/288.js#L6894-L6901) · [Before (L6894-L6901)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/288.js#L6894-L6901)

```diff
-     var nt = bt(41957),
-       ot = bt(41964),
-       rt = bt(41972),
-       it = bt(41986),
-       Rt = bt(41688),
-       zt = bt(38570),
-       lt = bt(41707),
-       Bt = bt(41990);
+     var tJ = cJ(42094),
+       gJ = cJ(42100),
+       pJ = cJ(42106),
+       qJ = cJ(42117),
+       jJ = cJ(41819),
+       IJ = cJ(38604),
+       wJ = cJ(41835),
+       LJ = cJ(42123);
```

#### 365. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L6926` → after: `L6926`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R6926) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L6926)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/288.js#L6926) · [Before (L6926)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/288.js#L6926)

```diff
-     var Nt, vt, Ot, St, Mt, Ht, ct, st = bt(41992);
+     var bJ, EJ, HJ, aJ, vJ, zJ, QJ, VJ = cJ(42131);
```

#### 366. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L6948` → after: `L6948`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R6948) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L6948)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/288.js#L6948) · [Before (L6948)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/288.js#L6948)

```diff
-     var mt = bt(41999);
+     var GJ = cJ(42139);
```

#### 367. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L6959` → after: `L6959`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R6959) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L6959)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/288.js#L6959) · [Before (L6959)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/288.js#L6959)

```diff
-             throw `Unable to generate event for device ${Nt[tt]}`
+             throw `Unable to generate event for device ${bJ[JJ]}`
```

#### 368. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L7034` → after: `L7034`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R7034) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L7034)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/288.js#L7034) · [Before (L7034)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/288.js#L7034)

```diff
-         this._inputs = [], this._keyboardActive = !1, this._pointerActive = !1, this._usingSafari = dt.e.IsSafari(), this._usingMacOs = (0, Rt.j)() && /(Mac|iPhone|iPod|iPad)/i.test(navigator.platform), this._keyboardDownEvent = tt => {}, this._keyboardUpEvent = tt => {}, this._k … [truncated]
+         this._inputs = [], this._keyboardActive = !1, this._pointerActive = !1, this._usingSafari = eJ.h.IsSafari(), this._usingMacOs = (0, jJ.i)() && /(Mac|iPhone|iPod|iPad)/i.test(navigator.platform), this._keyboardDownEvent = JJ => {}, this._keyboardUpEvent = JJ => {}, this._k … [truncated]
```

#### 369. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L7040` → after: `L7040`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R7040) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L7040)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/288.js#L7040) · [Before (L7040)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/288.js#L7040)

```diff
-         if (!qt) throw `Unable to find device ${Nt[tt]}`;
+         if (!sJ) throw `Unable to find device ${bJ[JJ]}`;
```

#### 370. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L7043-L7044` → after: `L7043-L7044`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R7043) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L7043-L7044)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/288.js#L7043-L7044) · [Before (L7043-L7044)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/288.js#L7043-L7044)

```diff
-         if (void 0 === Kt) throw `Unable to find input ${bt} for device ${Nt[tt]} in slot ${jt}`;
-         return bt === vt.Move && dt.e.Warn("Unable to provide information for PointerInput.Move.  Try using PointerInput.Horizontal or PointerInput.Vertical for move data."), Kt
+         if (void 0 === nJ) throw `Unable to find input ${cJ} for device ${bJ[JJ]} in slot ${ZJ}`;
+         return cJ === EJ.Move && eJ.h.Warn("Unable to provide information for PointerInput.Move.  Try using PointerInput.Horizontal or PointerInput.Vertical for move data."), nJ
```

#### 371. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L7087` → after: `L7087`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R7087) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L7087)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/288.js#L7087) · [Before (L7087)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/288.js#L7087)

```diff
-         if (void 0 === jt) throw `Unable to register device ${Nt[tt]} to undefined slot.`;
+         if (void 0 === ZJ) throw `Unable to register device ${bJ[JJ]} to undefined slot.`;
```

#### 372. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L7133` → after: `L7133`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R7133) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L7133)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/288.js#L7133) · [Before (L7133)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/288.js#L7133)

```diff
-         this._maxTouchPoints = (0, Rt.j)() && navigator.maxTouchPoints || 2, this._activeTouchIds || (this._activeTouchIds = new Array(this._maxTouchPoints));
+         this._maxTouchPoints = (0, jJ.i)() && navigator.maxTouchPoints || 2, this._activeTouchIds || (this._activeTouchIds = new Array(this._maxTouchPoints));
```

#### 373. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L7141` → after: `L7141`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R7141) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L7141)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/288.js#L7141) · [Before (L7141)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/288.js#L7141)

```diff
-             if (!(qt >= 0)) return void dt.e.Warn(`Max number of touches exceeded.  Ignoring touches in excess of ${this._maxTouchPoints}`);
+             if (!(sJ >= 0)) return void eJ.h.Warn(`Max number of touches exceeded.  Ignoring touches in excess of ${this._maxTouchPoints}`);
```

#### 374. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L7155` → after: `L7155`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R7155) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L7155)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/288.js#L7155) · [Before (L7155)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/288.js#L7155)

```diff
-             if (-1 === jt && (jt = this._activeTouchIds.indexOf(-1)), !(jt >= 0)) return void dt.e.Warn(`Max number of touches exceeded.  Ignoring touches in excess of ${this._maxTouchPoints}`);
+             if (-1 === ZJ && (ZJ = this._activeTouchIds.indexOf(-1)), !(ZJ >= 0)) return void eJ.h.Warn(`Max number of touches exceeded.  Ignoring touches in excess of ${this._maxTouchPoints}`);
```

#### 375. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L7292` → after: `L7292`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R7292) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L7292)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/288.js#L7292) · [Before (L7292)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/288.js#L7292)

```diff
-         this.deviceType = jt, this.deviceSlot = bt, this.onInputChangedObservable = new Wt.d, this._deviceInputSystem = tt
+         this.deviceType = ZJ, this.deviceSlot = cJ, this.onInputChangedObservable = new WJ.e, this._deviceInputSystem = JJ
```

#### 376. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L7349` → after: `L7349`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R7349) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L7349)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/288.js#L7349) · [Before (L7349)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/288.js#L7349)

```diff
-         this._devices = new Array(jt), this._firstDevice = new Array(jt), this._engine = tt, this._engine._deviceSourceManager || (this._engine._deviceSourceManager = new Zt(tt)), this._engine._deviceSourceManager._refCount++, this.onDeviceConnectedObservable = new Wt.d((tt => {
+         this._devices = new Array(ZJ), this._firstDevice = new Array(ZJ), this._engine = JJ, this._engine._deviceSourceManager || (this._engine._deviceSourceManager = new OJ(JJ)), this._engine._deviceSourceManager._refCount++, this.onDeviceConnectedObservable = new WJ.e((JJ => {
```

#### 377. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L7353` → after: `L7353`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R7353) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L7353)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/288.js#L7353) · [Before (L7353)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/288.js#L7353)

```diff
-         })), this.onDeviceDisconnectedObservable = new Wt.d, this._engine._deviceSourceManager.registerManager(this), this._onDisposeObserver = tt.Zx.add((() => {
+         })), this.onDeviceDisconnectedObservable = new WJ.e, this._engine._deviceSourceManager.registerManager(this), this._onDisposeObserver = JJ.XM.add((() => {
```

#### 378. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L7358` → after: `L7358`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R7358) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L7358)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/288.js#L7358) · [Before (L7358)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/288.js#L7358)

```diff
-         this.onDeviceConnectedObservable.clear(), this.onDeviceDisconnectedObservable.clear(), this._engine._deviceSourceManager && (this._engine._deviceSourceManager.unregisterManager(this), --this._engine._deviceSourceManager._refCount < 1 && (this._engine._deviceSourceManager. … [truncated]
+         this.onDeviceConnectedObservable.clear(), this.onDeviceDisconnectedObservable.clear(), this._engine._deviceSourceManager && (this._engine._deviceSourceManager.unregisterManager(this), --this._engine._deviceSourceManager._refCount < 1 && (this._engine._deviceSourceManager. … [truncated]
```

#### 379. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L7394` → after: `L7394`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R7394) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L7394)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/288.js#L7394) · [Before (L7394)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/288.js#L7394)

```diff
-     var ut = bt(42006);
+     var lJ = cJ(42141);
```

#### 380. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L7450` → after: `L7450`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R7450) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L7450)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/288.js#L7450) · [Before (L7450)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/288.js#L7450)

```diff
-         const jt = this._scene.HI().getInputElementClientRect();
+         const ZJ = this._scene.TC().getInputElementClientRect();
```

#### 381. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L7455` → after: `L7455`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R7455) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L7455)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/288.js#L7455) · [Before (L7455)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/288.js#L7455)

```diff
-           dt = bt.HI(),
+           eJ = cJ.TC(),
```

#### 382. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L7463` → after: `L7463`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R7463) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L7463)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/288.js#L7463) · [Before (L7463)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/288.js#L7463)

```diff
-         const Kt = jt.inputIndex >= vt.MouseWheelX && jt.inputIndex <= vt.MouseWheelZ ? Bt.d.POINTERWHEEL : Bt.d.POINTERMOVE;
+         const nJ = ZJ.inputIndex >= EJ.MouseWheelX && ZJ.inputIndex <= EJ.MouseWheelZ ? LJ.c.POINTERWHEEL : LJ.c.POINTERMOVE;
```

#### 383. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L7465` → after: `L7465`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R7465) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L7465)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/288.js#L7465) · [Before (L7465)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/288.js#L7465)

```diff
-         bt.onPointerMove && (tt = tt || this._pickMove(jt), bt.onPointerMove(jt, tt, Kt)), tt ? (Wt = new Bt.j(Kt, jt, tt), this._setRayOnPointerInfo(tt, jt)) : (Wt = new Bt.j(Kt, jt, null, this), this._movePointerInfo = Wt), bt.onPointerObservable.hasObservers() && bt.onPointerO … [truncated]
+         cJ.onPointerMove && (JJ = JJ || this._pickMove(ZJ), cJ.onPointerMove(ZJ, JJ, nJ)), JJ ? (WJ = new LJ.f(nJ, ZJ, JJ), this._setRayOnPointerInfo(JJ, ZJ)) : (WJ = new LJ.f(nJ, ZJ, null, this), this._movePointerInfo = WJ), cJ.onPointerObservable.hasObservers() && cJ.onPointerO … [truncated]
```

#### 384. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L7469` → after: `L7469`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R7469) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L7469)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/288.js#L7469) · [Before (L7469)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/288.js#L7469)

```diff
-         tt && ut.b._IsPickingAvailable && (tt.ray || (tt.ray = bt.createPickingRay(jt.offsetX, jt.offsetY, Jt.c.Identity(), bt.activeCamera)))
+         JJ && lJ.e._IsPickingAvailable && (JJ.ray || (JJ.ray = cJ.createPickingRay(ZJ.offsetX, ZJ.offsetY, iJ.e.Identity(), cJ.activeCamera)))
```

#### 385. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L7482` → after: `L7482`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R7482) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L7482)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/288.js#L7482) · [Before (L7482)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/288.js#L7482)

```diff
-           qt = new Bt.g(bt, jt, this._unTranslatedPointerX, this._unTranslatedPointerY);
+           sJ = new LJ.e(cJ, ZJ, this._unTranslatedPointerX, this._unTranslatedPointerY);
```

#### 386. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L7487` → after: `L7487`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R7487) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L7487)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/288.js#L7487) · [Before (L7487)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/288.js#L7487)

```diff
-           bt = jt.ap(this._unTranslatedPointerX, this._unTranslatedPointerY, jt.pointerMovePredicate, jt.pointerMoveFastCheck, jt.cameraToUseForPointers, jt.pointerMoveTrianglePredicate);
+           cJ = ZJ.GR(this._unTranslatedPointerX, this._unTranslatedPointerY, ZJ.pointerMovePredicate, ZJ.pointerMoveFastCheck, ZJ.cameraToUseForPointers, ZJ.pointerMoveTrianglePredicate);
```

#### 387. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L7503` → after: `L7503`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R7503) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L7503)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/288.js#L7503) · [Before (L7503)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/288.js#L7503)

```diff
-         tt.pointerMovePredicate || (tt.pointerMovePredicate = jt => (jt._isPointerMovePickable ?? jt.ZT) && jt.isVisible && jt.isReady() && jt.isEnabled() && (jt.enablePointerMoveEvents || tt.constantlyUpdateMeshUnderPointer || null !== jt._getActionManagerForTrigger()) && (!tt.c … [truncated]
+         JJ.pointerMovePredicate || (JJ.pointerMovePredicate = ZJ => (ZJ._isPointerMovePickable ?? ZJ.Rg) && ZJ.isVisible && ZJ.isReady() && ZJ.isEnabled() && (ZJ.enablePointerMoveEvents || JJ.constantlyUpdateMeshUnderPointer || null !== ZJ._getActionManagerForTrigger()) && (!JJ.c … [truncated]
```

#### 388. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L7506` → after: `L7506`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R7506) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L7506)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/288.js#L7506) · [Before (L7506)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/288.js#L7506)

```diff
-         const dt = bt.HI().getInputElement();
+         const eJ = cJ.TC().getInputElement();
```

#### 389. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L7516` → after: `L7516`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R7516) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L7516)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/288.js#L7516) · [Before (L7516)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/288.js#L7516)

```diff
-         bt.inputIndex = vt.Move, this._checkPrePointerObservable(tt, bt, Bt.d.POINTERMOVE) || this._processPointerMove(tt, bt)
+         cJ.inputIndex = EJ.Move, this._checkPrePointerObservable(JJ, cJ, LJ.c.POINTERMOVE) || this._processPointerMove(JJ, cJ)
```

#### 390. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L7520` → after: `L7520`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R7520) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L7520)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/288.js#L7520) · [Before (L7520)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/288.js#L7520)

```diff
-         bt.inputIndex = bt.button + 2, this._checkPrePointerObservable(tt, bt, Bt.d.POINTERDOWN) || this._processPointerDown(tt, bt)
+         cJ.inputIndex = cJ.button + 2, this._checkPrePointerObservable(JJ, cJ, LJ.c.POINTERDOWN) || this._processPointerDown(JJ, cJ)
```

#### 391. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L7539` → after: `L7539`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R7539) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L7539)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/288.js#L7539) · [Before (L7539)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/288.js#L7539)

```diff
-               const tt = bt.ap(this._unTranslatedPointerX, this._unTranslatedPointerY, (tt => tt.ZT && tt.isVisible && tt.isReady() && tt.actionManager && tt.actionManager.hasSpecificTrigger(8) && tt === this._pickedDownMesh), !1, bt.cameraToUseForPointers);
+               const JJ = cJ.GR(this._unTranslatedPointerX, this._unTranslatedPointerY, (JJ => JJ.Rg && JJ.isVisible && JJ.isReady() && JJ.actionManager && JJ.actionManager.hasSpecificTrigger(8) && JJ === this._pickedDownMesh), !1, cJ.cameraToUseForPointers);
```

#### 392. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L7546-L7547` → after: `L7546-L7547`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R7546) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L7546-L7547)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/288.js#L7546-L7547) · [Before (L7546-L7547)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/288.js#L7546-L7547)

```diff
-         const qt = Bt.d.POINTERDOWN;
-         tt ? (bt.onPointerDown && bt.onPointerDown(jt, tt, qt), dt = new Bt.j(qt, jt, tt), this._setRayOnPointerInfo(tt, jt)) : dt = new Bt.j(qt, jt, null, this), bt.onPointerObservable.hasObservers() && bt.onPointerObservable.notifyObservers(dt, qt)
+         const sJ = LJ.c.POINTERDOWN;
+         JJ ? (cJ.onPointerDown && cJ.onPointerDown(ZJ, JJ, sJ), eJ = new LJ.f(sJ, ZJ, JJ), this._setRayOnPointerInfo(JJ, ZJ)) : eJ = new LJ.f(sJ, ZJ, null, this), cJ.onPointerObservable.hasObservers() && cJ.onPointerObservable.notifyObservers(eJ, sJ)
```

#### 393. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L7556` → after: `L7556`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R7556) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L7556)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/288.js#L7556) · [Before (L7556)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/288.js#L7556)

```diff
-         bt ? qt.wD = !0 : qt.singleClick = !0, this._checkPrePointerObservable(tt, dt, Bt.d.POINTERUP) || this._processPointerUp(tt, dt, qt)
+         cJ ? sJ.Rx = !0 : sJ.singleClick = !0, this._checkPrePointerObservable(JJ, eJ, LJ.c.POINTERUP) || this._processPointerUp(JJ, eJ, sJ)
```

#### 394. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L7562-L7563` → after: `L7562-L7563`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R7562) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L7562-L7563)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/288.js#L7562-L7563) · [Before (L7562-L7563)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/288.js#L7562-L7563)

```diff
-             const bt = Bt.d.POINTERPICK,
-               qt = new Bt.j(bt, jt, tt);
+             const cJ = LJ.c.POINTERPICK,
+               sJ = new LJ.f(cJ, ZJ, JJ);
```

#### 395. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L7570` → after: `L7570`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R7570) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L7570)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/288.js#L7570) · [Before (L7570)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/288.js#L7570)

```diff
-             bt.wD && dt && dt.processTrigger(6, Tt.CreateNew(tt.pickedMesh, jt, tt))
+             cJ.Rx && eJ && eJ.processTrigger(6, CJ.CreateNew(JJ.pickedMesh, ZJ, JJ))
```

#### 396. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L7573` → after: `L7573`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R7573) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L7573)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/288.js#L7573) · [Before (L7573)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/288.js#L7573)

```diff
-           for (const qt of dt._pointerUpStage) tt = qt.action(this._unTranslatedPointerX, this._unTranslatedPointerY, tt, jt, bt.wD);
+           for (const sJ of eJ._pointerUpStage) JJ = sJ.action(this._unTranslatedPointerX, this._unTranslatedPointerY, JJ, ZJ, cJ.Rx);
```

#### 397. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L7579-L7580` → after: `L7579-L7580`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R7579) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L7579-L7580)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/288.js#L7579-L7580) · [Before (L7579-L7580)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/288.js#L7579-L7580)

```diff
-           const qt = new Bt.j(Bt.d.POINTERUP, jt, tt);
-           if (this._setRayOnPointerInfo(tt, jt), dt.onPointerObservable.notifyObservers(qt, Bt.d.POINTERUP), dt.onPointerUp && dt.onPointerUp(jt, tt, Bt.d.POINTERUP), !bt.hasSwiped && !this._skipPointerTap && !this._isMultiTouchGesture) {
+           const sJ = new LJ.f(LJ.c.POINTERUP, ZJ, JJ);
+           if (this._setRayOnPointerInfo(JJ, ZJ), eJ.onPointerObservable.notifyObservers(sJ, LJ.c.POINTERUP), eJ.onPointerUp && eJ.onPointerUp(ZJ, JJ, LJ.c.POINTERUP), !cJ.hasSwiped && !this._skipPointerTap && !this._isMultiTouchGesture) {
```

#### 398. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L7582-L7583` → after: `L7582-L7583`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R7582) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L7582-L7583)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/288.js#L7582-L7583) · [Before (L7582-L7583)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/288.js#L7582-L7583)

```diff
-             if (bt.singleClick ? qt = Bt.d.POINTERTAP : bt.wD && (qt = Bt.d.POINTERDOUBLETAP), qt) {
-               const bt = new Bt.j(qt, jt, tt);
+             if (cJ.singleClick ? sJ = LJ.c.POINTERTAP : cJ.Rx && (sJ = LJ.c.POINTERDOUBLETAP), sJ) {
+               const cJ = new LJ.f(sJ, ZJ, JJ);
```

#### 399. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L7599` → after: `L7599`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R7599) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L7599)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/288.js#L7599) · [Before (L7599)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/288.js#L7599)

```diff
-           Kt = qt.HI();
+           nJ = sJ.TC();
```

#### 400. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L7602` → after: `L7602`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R7602) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L7602)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/288.js#L7602) · [Before (L7602)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/288.js#L7602)

```diff
-             const jt = qt.skipPointerUpPicking || 0 === qt._registeredActions && !this._checkForPicking() && !qt.onPointerUp ? null : qt.ap(this._unTranslatedPointerX, this._unTranslatedPointerY, qt.pointerUpPredicate, qt.pointerUpFastCheck, qt.cameraToUseForPointers, qt.pointerU … [truncated]
+             const ZJ = sJ.skipPointerUpPicking || 0 === sJ._registeredActions && !this._checkForPicking() && !sJ.onPointerUp ? null : sJ.GR(this._unTranslatedPointerX, this._unTranslatedPointerY, sJ.pointerUpPredicate, sJ.pointerUpFastCheck, sJ.cameraToUseForPointers, sJ.pointerU … [truncated]
```

#### 401. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L7609-L7610` → after: `L7609-L7610`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R7609) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L7609-L7610)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/288.js#L7609-L7610) · [Before (L7609-L7610)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/288.js#L7609-L7610)

```diff
-               bt = Bt.d.POINTERTAP,
-               dt = new Bt.j(bt, jt, this._currentPickResult);
+               cJ = LJ.c.POINTERTAP,
+               eJ = new LJ.f(cJ, ZJ, this._currentPickResult);
```

#### 402. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L7617` → after: `L7617`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R7617) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L7617)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/288.js#L7617) · [Before (L7617)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/288.js#L7617)

```diff
-             Wt = tt.hasSpecificMask(Bt.d.POINTERPICK) || jt.hasSpecificMask(Bt.d.POINTERPICK) || tt.hasSpecificMask(Bt.d.POINTERTAP) || jt.hasSpecificMask(Bt.d.POINTERTAP) || tt.hasSpecificMask(Bt.d.POINTERDOUBLETAP) || jt.hasSpecificMask(Bt.d.POINTERDOUBLETAP);
+             WJ = JJ.hasSpecificMask(LJ.c.POINTERPICK) || ZJ.hasSpecificMask(LJ.c.POINTERPICK) || JJ.hasSpecificMask(LJ.c.POINTERTAP) || ZJ.hasSpecificMask(LJ.c.POINTERTAP) || JJ.hasSpecificMask(LJ.c.POINTERDOUBLETAP) || ZJ.hasSpecificMask(LJ.c.POINTERDOUBLETAP);
```

#### 403. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L7624` → after: `L7624`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R7624) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L7624)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/288.js#L7624) · [Before (L7624)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/288.js#L7624)

```diff
-               if (Qt || (Qt = !tt.hasSpecificMask(Bt.d.POINTERDOUBLETAP) && !jt.hasSpecificMask(Bt.d.POINTERDOUBLETAP), Qt && !Yt.HasSpecificTrigger(6) && (Kt = this._initActionManager(Kt, qt), Kt && (Qt = !Kt.hasSpecificTrigger(6)))), Qt)(Date.now() - this._previousStartingPoint … [truncated]
+               if (xJ || (xJ = !JJ.hasSpecificMask(LJ.c.POINTERDOUBLETAP) && !ZJ.hasSpecificMask(LJ.c.POINTERDOUBLETAP), xJ && !AJ.HasSpecificTrigger(6) && (nJ = this._initActionManager(nJ, sJ), nJ && (xJ = !nJ.hasSpecificTrigger(6)))), xJ)(Date.now() - this._previousStartingPoint … [truncated]
```

#### 404. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L7633-L7634` → after: `L7633-L7634`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R7633) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L7633-L7634)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/288.js#L7633-L7634) · [Before (L7633-L7634)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/288.js#L7633-L7634)

```diff
-               let Ct = tt.hasSpecificMask(Bt.d.POINTERDOUBLETAP) || jt.hasSpecificMask(Bt.d.POINTERDOUBLETAP);
-               !Ct && Yt.HasSpecificTrigger(6) && (Kt = this._initActionManager(Kt, qt), Kt && (Ct = Kt.hasSpecificTrigger(6))), Ct && (Wt === this._previousButtonPressed && Date.now() - this._previousStartingPointerTime < Xt.DoubleClickDelay && !this._doubleClickOccured ? (qt.has … [truncated]
+               let FJ = JJ.hasSpecificMask(LJ.c.POINTERDOUBLETAP) || ZJ.hasSpecificMask(LJ.c.POINTERDOUBLETAP);
+               !FJ && AJ.HasSpecificTrigger(6) && (nJ = this._initActionManager(nJ, sJ), nJ && (FJ = nJ.hasSpecificTrigger(6))), FJ && (WJ === this._previousButtonPressed && Date.now() - this._previousStartingPointerTime < yJ.DoubleClickDelay && !this._doubleClickOccured ? (sJ.has … [truncated]
```

#### 405. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L7645` → after: `L7645`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R7645) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L7645)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/288.js#L7645) · [Before (L7645)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/288.js#L7645)

```diff
-             }), this._isSwiping || -1 === this._swipeButtonPressed || (this._isSwiping = Math.abs(this._startingPointerPosition.x - this._pointerX) > Xt.DragMovementThreshold || Math.abs(this._startingPointerPosition.y - this._pointerY) > Xt.DragMovementThreshold), Kt.isPointerLo … [truncated]
+             }), this._isSwiping || -1 === this._swipeButtonPressed || (this._isSwiping = Math.abs(this._startingPointerPosition.x - this._pointerX) > yJ.DragMovementThreshold || Math.abs(this._startingPointerPosition.y - this._pointerY) > yJ.DragMovementThreshold), nJ.isPointerLo … [truncated]
```

#### 406. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L7661-L7662` → after: `L7661-L7662`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R7661) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L7661-L7662)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/288.js#L7661-L7662) · [Before (L7661-L7662)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/288.js#L7661-L7662)

```diff
-                     bt = Bt.d.POINTERTAP,
-                     Kt = new Bt.j(bt, jt, this._currentPickResult);
+                     cJ = LJ.c.POINTERTAP,
+                     nJ = new LJ.f(cJ, ZJ, this._currentPickResult);
```

#### 407. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L7664` → after: `L7664`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R7664) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L7664)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/288.js#L7664) · [Before (L7664)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/288.js#L7664)

```diff
-                 } if (this._updatePointerPosition(tt), -1 === this._swipeButtonPressed && (this._swipeButtonPressed = tt.button), qt.preventDefaultOnPointerDown && dt && (tt.preventDefault(), dt.focus()), this._startingPointerPosition.x = this._pointerX, this._startingPointerPosi … [truncated]
+                 } if (this._updatePointerPosition(JJ), -1 === this._swipeButtonPressed && (this._swipeButtonPressed = JJ.button), sJ.preventDefaultOnPointerDown && eJ && (JJ.preventDefault(), eJ.focus()), this._startingPointerPosition.x = this._pointerX, this._startingPointerPosi … [truncated]
```

#### 408. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L7667` → after: `L7667`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R7667) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L7667)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/288.js#L7667) · [Before (L7667)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/288.js#L7667)

```diff
-           this._pointerCaptures[tt.pointerId] = !0, qt.pointerDownPredicate || (qt.pointerDownPredicate = tt => tt.ZT && tt.isVisible && tt.isReady() && tt.isEnabled() && (!qt.cameraToUseForPointers || 0 !== (qt.cameraToUseForPointers.layerMask & tt.layerMask))), this._pickedDown … [truncated]
+           this._pointerCaptures[JJ.pointerId] = !0, sJ.pointerDownPredicate || (sJ.pointerDownPredicate = JJ => JJ.Rg && JJ.isVisible && JJ.isReady() && JJ.isEnabled() && (!sJ.cameraToUseForPointers || 0 !== (sJ.cameraToUseForPointers.layerMask & JJ.layerMask))), this._pickedDown … [truncated]
```

#### 409. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L7671-L7672` → after: `L7671-L7672`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R7671) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L7671-L7672)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/288.js#L7671-L7672) · [Before (L7671-L7672)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/288.js#L7671-L7672)

```diff
-               if (this._checkPrePointerObservable(null, tt, Bt.d.POINTERUP)) return this._swipeButtonPressed === tt.button && (this._isSwiping = !1, this._swipeButtonPressed = -1), void(0 === tt.buttons && (this._pointerCaptures[tt.pointerId] = !1));
-               jt.hasSwiped || (jt.singleClick && qt.onPrePointerObservable.hasSpecificMask(Bt.d.POINTERTAP) && this._checkPrePointerObservable(null, tt, Bt.d.POINTERTAP) && (this._skipPointerTap = !0), jt.wD && qt.onPrePointerObservable.hasSpecificMask(Bt.d.POINTERDOUBLETAP) && t … [truncated]
+               if (this._checkPrePointerObservable(null, JJ, LJ.c.POINTERUP)) return this._swipeButtonPressed === JJ.button && (this._isSwiping = !1, this._swipeButtonPressed = -1), void(0 === JJ.buttons && (this._pointerCaptures[JJ.pointerId] = !1));
+               ZJ.hasSwiped || (ZJ.singleClick && sJ.onPrePointerObservable.hasSpecificMask(LJ.c.POINTERTAP) && this._checkPrePointerObservable(null, JJ, LJ.c.POINTERTAP) && (this._skipPointerTap = !0), ZJ.Rx && sJ.onPrePointerObservable.hasSpecificMask(LJ.c.POINTERDOUBLETAP) && t … [truncated]
```

#### 410. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L7674` → after: `L7674`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R7674) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L7674)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/288.js#L7674) · [Before (L7674)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/288.js#L7674)

```diff
-             this._pointerCaptures[tt.pointerId] ? (0 === tt.buttons && (this._pointerCaptures[tt.pointerId] = !1), (qt.cameraToUseForPointers || qt.activeCamera) && (qt.pointerUpPredicate || (qt.pointerUpPredicate = tt => tt.ZT && tt.isVisible && tt.isReady() && tt.isEnabled() && … [truncated]
+             this._pointerCaptures[JJ.pointerId] ? (0 === JJ.buttons && (this._pointerCaptures[JJ.pointerId] = !1), (sJ.cameraToUseForPointers || sJ.activeCamera) && (sJ.pointerUpPredicate || (sJ.pointerUpPredicate = JJ => JJ.Rg && JJ.isVisible && JJ.isReady() && JJ.isEnabled() && … [truncated]
```

#### 411. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L7683` → after: `L7683`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R7683) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L7683)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/288.js#L7683) · [Before (L7683)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/288.js#L7683)

```diff
-             const bt = new st.j(jt, tt);
+             const cJ = new VJ.k(ZJ, JJ);
```

#### 412. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L7694` → after: `L7694`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R7694) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L7694)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/288.js#L7694) · [Before (L7694)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/288.js#L7694)

```diff
-             const bt = new st.j(jt, tt);
+             const cJ = new VJ.k(ZJ, JJ);
```

#### 413. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L7737-L7739` → after: `L7737-L7739`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R7737) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L7737-L7739)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/288.js#L7737-L7739) · [Before (L7737-L7739)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/288.js#L7737-L7739)

```diff
-     var Et = bt(41768),
-       Ft = bt(38663),
-       yt = bt(39236);
+     var DJ = cJ(41908),
+       BJ = cJ(38702),
+       rJ = cJ(39259);
```

#### 414. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L7747-L7749` → after: `L7747-L7749`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R7747) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L7747-L7749)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/288.js#L7747-L7749) · [Before (L7747-L7749)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/288.js#L7747-L7749)

```diff
-     var kt = bt(41846),
-       ft = bt(42014),
-       wt = bt(38561);
+     var fJ = cJ(41988),
+       XJ = cJ(42145),
+       UJ = cJ(38590);
```

#### 415. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L7755-L7758` → after: `L7755-L7758`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R7755) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L7755-L7758)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/288.js#L7755-L7758) · [Before (L7755-L7758)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/288.js#L7755-L7758)

```diff
-     var tj, jj, bj, dj, qj, Kj, Wj, Dj, aj, Qj, Cj, Jj, Vj, pj, Ij, Tj, nj, oj, rj, ij, Rj, zj, lj, Bj, Yj, Nj, vj, Oj, Sj, Mj, Hj, cj, sj, mj, ej, Uj, Gj, xj, hj, Zj, Pj, uj, gj, Xj, Ej, Fj, yj, Lj, kj, fj, wj, Aj, tb, jb = bt(40187),
-       bb = bt(38591);
-     const db = new Jt.s,
-       qb = new Jt.s;
+     var oJ, JZ, ZZ, cZ, eZ, sZ, nZ, WZ, PZ, xZ, FZ, iZ, hZ, SZ, RZ, CZ, tZ, gZ, pZ, qZ, jZ, IZ, wZ, LZ, AZ, bZ, EZ, HZ, aZ, vZ, zZ, QZ, VZ, GZ, kZ, dZ, MZ, YZ, uZ, OZ, KZ, lZ, NZ, yZ, DZ, BZ, rZ, mZ, fZ, XZ, UZ, TZ, oZ, Jc = cJ(40256),
+       Zc = cJ(38627);
+     const cc = new iJ.r,
+       ec = new iJ.r;
```

#### 416. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L7765` → after: `L7765`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R7765) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L7765)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/288.js#L7765) · [Before (L7765)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/288.js#L7765)

```diff
-         throw (0, lt.m)("StandardMaterial")
+         throw (0, wJ.h)("StandardMaterial")
```

#### 417. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L7768` → after: `L7768`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R7768) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L7768)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/288.js#L7768) · [Before (L7768)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/288.js#L7768)

```diff
-         throw (0, lt.m)("DefaultCollisionCoordinator")
+         throw (0, wJ.h)("DefaultCollisionCoordinator")
```

#### 418. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L7834` → after: `L7834`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R7834) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L7834)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/288.js#L7834) · [Before (L7834)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/288.js#L7834)

```diff
-         this._onDisposeObserver && this.Zx.remove(this._onDisposeObserver), this._onDisposeObserver = this.Zx.add(tt)
+         this._onDisposeObserver && this.XM.remove(this._onDisposeObserver), this._onDisposeObserver = this.XM.add(JJ)
```

#### 419. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L7994` → after: `L7994`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R7994) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L7994)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/288.js#L7994) · [Before (L7994)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/288.js#L7994)

```diff
-         this._unObserveActiveCameras && (this._unObserveActiveCameras(), this._unObserveActiveCameras = null), tt && (this._unObserveActiveCameras = (0, wt.k)(tt, (() => {
+         this._unObserveActiveCameras && (this._unObserveActiveCameras(), this._unObserveActiveCameras = null), JJ && (this._unObserveActiveCameras = (0, UJ.i)(JJ, (() => {
```

#### 420. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L8047` → after: `L8047`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R8047) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L8047)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/288.js#L8047) · [Before (L8047)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/288.js#L8047)

```diff
-       cqt(tt) {
+       aeJ(JJ) {
```

#### 421. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L8061` → after: `L8061`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R8061) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L8061)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/288.js#L8061) · [Before (L8061)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/288.js#L8061)

```diff
-         this._inputManager = new Xt(this), this.cameraToUseForPointers = null, this._isScene = !0, this._blockEntityCollection = !1, this.autoClear = !0, this.autoClearDepthAndStencil = !0, this._clearColor = new Ft.d(.2, .2, .3, 1), this.onClearColorChangedObservable = new Wt.d, … [truncated]
+         this._inputManager = new yJ(this), this.cameraToUseForPointers = null, this._isScene = !0, this._blockEntityCollection = !1, this.autoClear = !0, this.autoClearDepthAndStencil = !0, this._clearColor = new BJ.f(.2, .2, .3, 1), this.onClearColorChangedObservable = new WJ.e, … [truncated]
```

#### 422. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L8067` → after: `L8067`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R8067) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L8067)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/288.js#L8067) · [Before (L8067)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/288.js#L8067)

```diff
-         }, this.onReadyTimeoutObservable = new Wt.d, this.onReadyTimeoutDuration = 12e4, this._timeoutChecksStartTime = 0, this._floatingOriginScene = void 0, this._preventFreeActiveMeshesAndRenderingGroups = !1, this._activeMeshesFrozen = !1, this._activeMeshesFrozenButKeepClipp … [truncated]
+         }, this.onReadyTimeoutObservable = new WJ.e, this.onReadyTimeoutDuration = 12e4, this._timeoutChecksStartTime = 0, this._floatingOriginScene = void 0, this._preventFreeActiveMeshesAndRenderingGroups = !1, this._activeMeshesFrozen = !1, this._activeMeshesFrozenButKeepClipp … [truncated]
```

#### 423. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L8077` → after: `L8077`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R8077) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L8077)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/288.js#L8077) · [Before (L8077)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/288.js#L8077)

```diff
-         this.defaultCameraLayerMask = bt.defaultCameraLayerMask, this.defaultRenderableLayerMask = bt.defaultRenderableLayerMask, tt = this._engine = tt || zt.d.LastCreatedEngine, bt.virtual ? tt._virtualScenes.push(this) : (zt.d._LastCreatedScene = this, tt.scenes.push(this)), ( … [truncated]
+         this.defaultCameraLayerMask = cJ.defaultCameraLayerMask, this.defaultRenderableLayerMask = cJ.defaultRenderableLayerMask, JJ = this._engine = JJ || IJ.d.LastCreatedEngine, cJ.virtual ? JJ._virtualScenes.push(this) : (IJ.d._LastCreatedScene = this, JJ.scenes.push(this)), ( … [truncated]
```

#### 424. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L8086` → after: `L8086`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R8086) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L8086)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/288.js#L8086) · [Before (L8086)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/288.js#L8086)

```diff
-         return this._defaultSubMeshCandidates.data = tt.kN, this._defaultSubMeshCandidates.length = tt.kN.length, this._defaultSubMeshCandidates
+         return this._defaultSubMeshCandidates.data = JJ.TE, this._defaultSubMeshCandidates.length = JJ.TE.length, this._defaultSubMeshCandidates
```

#### 425. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L8189` → after: `L8189`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R8189) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L8189)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/288.js#L8189) · [Before (L8189)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/288.js#L8189)

```diff
-         const bt = this.HI(),
+         const cJ = this.TC(),
```

#### 426. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L8195` → after: `L8195`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R8195) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L8195)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/288.js#L8195) · [Before (L8195)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/288.js#L8195)

```diff
-           if (!dt.kN || 0 === dt.kN.length) continue;
+           if (!eJ.TE || 0 === eJ.TE.length) continue;
```

#### 427. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L8208-L8209` → after: `L8208-L8209`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R8208) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L8208-L8209)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/288.js#L8208-L8209) · [Before (L8208-L8209)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/288.js#L8208-L8209)

```diff
-               for (const tt of dt.kN) {
-                 const jt = tt.UI();
+               for (const JJ of eJ.TE) {
+                 const ZJ = JJ.et();
```

#### 428. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L8227` → after: `L8227`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R8227) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L8227)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/288.js#L8227) · [Before (L8227)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/288.js#L8227)

```diff
-         for (const Kt of this.Dv) Kt.isReady() || (qt = !1);
+         for (const nJ of this.ZH) nJ.isReady() || (sJ = !1);
```

#### 429. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L8301-L8302` → after: `L8301-L8302`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R8301) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L8301-L8302)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/288.js#L8301-L8302) · [Before (L8301-L8302)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/288.js#L8301-L8302)

```diff
-         if (this._registerTransientComponents(), 0 === this._timeoutChecksStartTime) this._timeoutChecksStartTime = Kt.d.Now;
-         else if (this.onReadyTimeoutDuration > 0 && Kt.d.Now - this._timeoutChecksStartTime > this.onReadyTimeoutDuration) return this.onReadyTimeoutObservable.notifyObservers(this), void this._clearReadynessChecksData();
+         if (this._registerTransientComponents(), 0 === this._timeoutChecksStartTime) this._timeoutChecksStartTime = nJ.b.Now;
+         else if (this.onReadyTimeoutDuration > 0 && nJ.b.Now - this._timeoutChecksStartTime > this.onReadyTimeoutDuration) return this.onReadyTimeoutObservable.notifyObservers(this), void this._clearReadynessChecksData();
```

#### 430. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L8312` → after: `L8312`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R8312) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L8312)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/288.js#L8312) · [Before (L8312)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/288.js#L8312)

```diff
-         this._animationTimeLast = Kt.d.Now
+         this._animationTimeLast = nJ.b.Now
```

#### 431. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L8327` → after: `L8327`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R8327) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L8327)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/288.js#L8327) · [Before (L8327)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/288.js#L8327)

```diff
-         this._multiviewSceneUboIsActive = !!(bt && dt && this._multiviewSceneUbo), this._viewUpdateFlag === tt.updateFlag && this._projectionUpdateFlag === jt.updateFlag || (this._viewUpdateFlag = tt.updateFlag, this._projectionUpdateFlag = jt.updateFlag, this._viewMatrix = tt, t … [truncated]
+         this._multiviewSceneUboIsActive = !!(cJ && eJ && this._multiviewSceneUbo), this._viewUpdateFlag === JJ.updateFlag && this._projectionUpdateFlag === ZJ.updateFlag || (this._viewUpdateFlag = JJ.updateFlag, this._projectionUpdateFlag = ZJ.updateFlag, this._viewMatrix = JJ, t … [truncated]
```

#### 432. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L8333-L8334` → after: `L8333-L8334`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R8333) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L8333-L8334)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/288.js#L8333-L8334) · [Before (L8333-L8334)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/288.js#L8333-L8334)

```diff
-         const bt = "boolean" === typeof jt ? jt : jt?.trackUBOsInFrame,
-           dt = new pt.d(this._engine, void 0, !1, tt ?? "xT", void 0, bt);
+         const cJ = "boolean" === typeof ZJ ? ZJ : ZJ?.trackUBOsInFrame,
+           eJ = new SJ.c(this._engine, void 0, !1, JJ ?? "hg", void 0, cJ);
```

#### 433. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L8349` → after: `L8349`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R8349) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L8349)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/288.js#L8349) · [Before (L8349)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/288.js#L8349)

```diff
-       YKt(tt) {
+       jsJ(JJ) {
```

#### 434. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L8351` → after: `L8351`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R8351) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L8351)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/288.js#L8351) · [Before (L8351)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/288.js#L8351)

```diff
-         if (!this._blockEntityCollection && (this.meshes.push(tt), tt._resyncLightSources(), tt.parent || tt._addToSceneRootNodes(), qt.e.SetImmediate((() => {
+         if (!this._blockEntityCollection && (this.meshes.push(JJ), JJ._resyncLightSources(), JJ.parent || JJ._addToSceneRootNodes(), sJ.c.SetImmediate((() => {
```

#### 435. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L8355` → after: `L8355`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R8355) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L8355)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/288.js#L8355) · [Before (L8355)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/288.js#L8355)

```diff
-           for (const tt of jt) this.YKt(tt)
+           for (const JJ of ZJ) this.jsJ(JJ)
```

#### 436. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L8363` → after: `L8363`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R8363) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L8363)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/288.js#L8363) · [Before (L8363)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/288.js#L8363)

```diff
-           for (const tt of jt) this.sZ(tt)
+           for (const JJ of ZJ) this.pY(JJ)
```

#### 437. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L8368` → after: `L8368`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R8368) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L8368)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/288.js#L8368) · [Before (L8368)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/288.js#L8368)

```diff
-         this._blockEntityCollection || tt.Hx() === this && -1 !== tt._indexInSceneTransformNodesArray || (tt._indexInSceneTransformNodesArray = this.transformNodes.length, this.transformNodes.push(tt), tt.parent || tt._addToSceneRootNodes(), this.onNewTransformNodeAddedObservable … [truncated]
+         this._blockEntityCollection || JJ.rM() === this && -1 !== JJ._indexInSceneTransformNodesArray || (JJ._indexInSceneTransformNodesArray = this.transformNodes.length, this.transformNodes.push(JJ), JJ.parent || JJ._addToSceneRootNodes(), this.onNewTransformNodeAddedObservable … [truncated]
```

#### 438. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L8405-L8406` → after: `L8405-L8406`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R8405) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L8405-L8406)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/288.js#L8405-L8406) · [Before (L8405-L8406)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/288.js#L8405-L8406)

```diff
-         const jt = this.Dv.indexOf(tt);
-         return -1 !== jt && (this.Dv.splice(jt, 1), this._executeActiveContainerCleanup(this._activeParticleSystems)), this.onParticleSystemRemovedObservable.notifyObservers(tt), jt
+         const ZJ = this.ZH.indexOf(JJ);
+         return -1 !== ZJ && (this.ZH.splice(ZJ, 1), this._executeActiveContainerCleanup(this._activeParticleSystems)), this.onParticleSystemRemovedObservable.notifyObservers(JJ), ZJ
```

#### 439. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L8460` → after: `L8460`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R8460) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L8460)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/288.js#L8460) · [Before (L8460)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/288.js#L8460)

```diff
-           qt.e.SetImmediate((() => {
+           sJ.c.SetImmediate((() => {
```

#### 440. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L8466` → after: `L8466`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R8466) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L8466)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/288.js#L8466) · [Before (L8466)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/288.js#L8466)

```diff
-         this.requireLightSorting && this.lights.sort(ft.b.CompareLightsPriority)
+         this.requireLightSorting && this.lights.sort(XJ.e.CompareLightsPriority)
```

#### 441. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L8469` → after: `L8469`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R8469) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L8469)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/288.js#L8469) · [Before (L8469)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/288.js#L8469)

```diff
-         this._blockEntityCollection || (this.cameras.push(tt), qt.e.SetImmediate((() => {
+         this._blockEntityCollection || (this.cameras.push(JJ), sJ.c.SetImmediate((() => {
```

#### 442. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L8474` → after: `L8474`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R8474) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L8474)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/288.js#L8474) · [Before (L8474)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/288.js#L8474)

```diff
-         this._blockEntityCollection || (this.skeletons.push(tt), qt.e.SetImmediate((() => {
+         this._blockEntityCollection || (this.skeletons.push(JJ), sJ.c.SetImmediate((() => {
```

#### 443. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L8479` → after: `L8479`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R8479) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L8479)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/288.js#L8479) · [Before (L8479)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/288.js#L8479)

```diff
-         this._blockEntityCollection || (this.Dv.push(tt), qt.e.SetImmediate((() => {
+         this._blockEntityCollection || (this.ZH.push(JJ), sJ.c.SetImmediate((() => {
```

#### 444. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L8487` → after: `L8487`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R8487) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L8487)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/288.js#L8487) · [Before (L8487)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/288.js#L8487)

```diff
-         this._blockEntityCollection || (this.animationGroups.push(tt), qt.e.SetImmediate((() => {
+         this._blockEntityCollection || (this.animationGroups.push(JJ), sJ.c.SetImmediate((() => {
```

#### 445. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L8492` → after: `L8492`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R8492) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L8492)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/288.js#L8492) · [Before (L8492)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/288.js#L8492)

```diff
-         this._blockEntityCollection || (this.multiMaterials.push(tt), qt.e.SetImmediate((() => {
+         this._blockEntityCollection || (this.multiMaterials.push(JJ), sJ.c.SetImmediate((() => {
```

#### 446. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L8497` → after: `L8497`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R8497) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L8497)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/288.js#L8497) · [Before (L8497)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/288.js#L8497)

```diff
-         this._blockEntityCollection || tt.Hx() === this && -1 !== tt._indexInSceneMaterialArray || (tt._indexInSceneMaterialArray = this.materials.length, this.materials.push(tt), qt.e.SetImmediate((() => {
+         this._blockEntityCollection || JJ.rM() === this && -1 !== JJ._indexInSceneMaterialArray || (JJ._indexInSceneMaterialArray = this.materials.length, this.materials.push(JJ), sJ.c.SetImmediate((() => {
```

#### 447. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L8514` → after: `L8514`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R8514) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L8514)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/288.js#L8514) · [Before (L8514)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/288.js#L8514)

```diff
-         this.frameGraphs.push(tt), qt.e.SetImmediate((() => {
+         this.frameGraphs.push(JJ), sJ.c.SetImmediate((() => {
```

#### 448. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L8519` → after: `L8519`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R8519) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L8519)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/288.js#L8519) · [Before (L8519)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/288.js#L8519)

```diff
-         this.objectRenderers.push(tt), qt.e.SetImmediate((() => {
+         this.objectRenderers.push(JJ), sJ.c.SetImmediate((() => {
```

#### 449. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L8524` → after: `L8524`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R8524) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L8524)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/288.js#L8524) · [Before (L8524)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/288.js#L8524)

```diff
-         this._blockEntityCollection || (this.postProcesses.push(tt), qt.e.SetImmediate((() => {
+         this._blockEntityCollection || (this.postProcesses.push(JJ), sJ.c.SetImmediate((() => {
```

#### 450. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L8529` → after: `L8529`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R8529) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L8529)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/288.js#L8529) · [Before (L8529)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/288.js#L8529)

```diff
-         this._blockEntityCollection || (this.effectLayers.push(tt), qt.e.SetImmediate((() => {
+         this._blockEntityCollection || (this.effectLayers.push(JJ), sJ.c.SetImmediate((() => {
```

#### 451. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L8644-L8645` → after: `L8644-L8645`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R8644) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L8644-L8645)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/288.js#L8644-L8645) · [Before (L8644-L8645)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/288.js#L8644-L8645)

```diff
-         for (let jt = 0; jt < this.Dv.length; jt++)
-           if (this.Dv[jt].id === tt) return this.Dv[jt];
+         for (let ZJ = 0; ZJ < this.ZH.length; ZJ++)
+           if (this.ZH[ZJ].id === JJ) return this.ZH[ZJ];
```

#### 452. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L8668` → after: `L8668`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R8668) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L8668)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/288.js#L8668) · [Before (L8668)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/288.js#L8668)

```diff
-         return !(!jt && this._getGeometryByUniqueId(tt.uniqueId)) && (this.addGeometry(tt), qt.e.SetImmediate((() => {
+         return !(!ZJ && this._getGeometryByUniqueId(JJ.uniqueId)) && (this.addGeometry(JJ), sJ.c.SetImmediate((() => {
```

#### 453. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L8833` → after: `L8833`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R8833) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L8833)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/288.js#L8833) · [Before (L8833)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/288.js#L8833)

```diff
-         return this._uid || (this._uid = dt.e.RandomId()), this._uid
+         return this._uid || (this._uid = eJ.h.RandomId()), this._uid
```

#### 454. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L8852` → after: `L8852`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R8852) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L8852)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/288.js#L8852) · [Before (L8852)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/288.js#L8852)

```diff
-           const bt = tt.UI();
+           const cJ = JJ.et();
```

#### 455. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L8895` → after: `L8895`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R8895) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L8895)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/288.js#L8895) · [Before (L8895)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/288.js#L8895)

```diff
-           return this._freezeActiveMeshesCancel = (0, qt.g)((() => {
+           return this._freezeActiveMeshesCancel = (0, sJ.f)((() => {
```

#### 456. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L8907` → after: `L8907`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R8907) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L8907)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/288.js#L8907) · [Before (L8907)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/288.js#L8907)

```diff
-               bt ? bt(jt) : (jb.d.Error(jt), tt && jb.d.Error(tt))
+               cJ ? cJ(ZJ) : (Jc.b.Error(ZJ), JJ && Jc.b.Error(JJ))
```

#### 457. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L8910` → after: `L8910`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R8910) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L8910)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/288.js#L8910) · [Before (L8910)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/288.js#L8910)

```diff
-               bt ? bt(jt) : (jb.d.Error(jt), tt && (jb.d.Error(tt), tt.stack && jb.d.Error(tt.stack)))
+               cJ ? cJ(ZJ) : (Jc.b.Error(ZJ), JJ && (Jc.b.Error(JJ), JJ.stack && Jc.b.Error(JJ.stack)))
```

#### 458. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L8963` → after: `L8963`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R8963) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L8963)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/288.js#L8963) · [Before (L8963)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/288.js#L8963)

```diff
-             Kt = !dt && !jt.Xx && !jt._internalMeshDataInfo?._LODLevels.length;
+             nJ = !eJ && !ZJ.JY && !ZJ._internalMeshDataInfo?._LODLevels.length;
```

#### 459. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L8965` → after: `L8965`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R8965) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L8965)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/288.js#L8965) · [Before (L8965)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/288.js#L8965)

```diff
-           if ((Kt || (Wt = jt._internalAbstractMeshDataInfo._currentLOD.get(this.activeCamera), Wt ? Wt[1] = -1 : (Wt = [jt, -1], jt._internalAbstractMeshDataInfo._currentLOD.set(this.activeCamera, Wt))), !jt.isBlocked) && (bt && this._totalVertices.addCount(jt.getTotalVertices() … [truncated]
+           if ((nJ || (WJ = ZJ._internalAbstractMeshDataInfo._currentLOD.get(this.activeCamera), WJ ? WJ[1] = -1 : (WJ = [ZJ, -1], ZJ._internalAbstractMeshDataInfo._currentLOD.set(this.activeCamera, WJ))), !ZJ.isBlocked) && (cJ && this._totalVertices.addCount(ZJ.getTotalVertices() … [truncated]
```

#### 460. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L8968` → after: `L8968`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R8968) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L8968)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/288.js#L8968) · [Before (L8968)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/288.js#L8968)

```diff
-             if (Dt !== jt && 0 !== Dt.billboardMode && Dt.computeWorldMatrix(), jt._preActivate(), jt.isVisible && jt.visibility > 0 && 0 !== (jt.layerMask & this.activeCamera.layerMask) && (this._skipFrustumClipping || jt.cI || jt.isInFrustum(this._frustumPlanes))) {
+             if (PJ !== ZJ && 0 !== PJ.billboardMode && PJ.computeWorldMatrix(), ZJ._preActivate(), ZJ.isVisible && ZJ.visibility > 0 && 0 !== (ZJ.layerMask & this.activeCamera.layerMask) && (this._skipFrustumClipping || ZJ.oC || ZJ.isInFrustum(this._frustumPlanes))) {
```

#### 461. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L8973` → after: `L8973`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R8973) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L8973)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/288.js#L8973) · [Before (L8973)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/288.js#L8973)

```diff
-               jt._activate(this._renderId, !1) && (jt.Xx ? jt._internalAbstractMeshDataInfo._actAsRegularMesh && (Dt = jt) : Dt._internalAbstractMeshDataInfo._onlyForInstances = !1, Dt._internalAbstractMeshDataInfo._isActive = !0, this._activeMesh(jt, Dt)), jt._postActivate()
+               ZJ._activate(this._renderId, !1) && (ZJ.JY ? ZJ._internalAbstractMeshDataInfo._actAsRegularMesh && (PJ = ZJ) : PJ._internalAbstractMeshDataInfo._onlyForInstances = !1, PJ._internalAbstractMeshDataInfo._isActive = !0, this._activeMesh(ZJ, PJ)), ZJ._postActivate()
```

#### 462. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L8979-L8980` → after: `L8979-L8980`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R8979) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L8979-L8980)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/288.js#L8979-L8980) · [Before (L8979-L8980)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/288.js#L8979-L8980)

```diff
-           for (let tt = 0; tt < this.Dv.length; tt++) {
-             const jt = this.Dv[tt];
+           for (let JJ = 0; JJ < this.ZH.length; JJ++) {
+             const ZJ = this.ZH[JJ];
```

#### 463. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L8993-L8994` → after: `L8993-L8994`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R8993) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L8993-L8994)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/288.js#L8993-L8994) · [Before (L8993-L8994)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/288.js#L8993-L8994)

```diff
-         let bt = tt.JWt || tt.Xx || this.dispatchAllSubMeshesOfActiveMeshes || this._skipFrustumClipping || jt.cI;
-         if (jt && jt.kN && jt.kN.length > 0) {
+         let cJ = JJ.PnJ || JJ.JY || this.dispatchAllSubMeshesOfActiveMeshes || this._skipFrustumClipping || ZJ.oC;
+         if (ZJ && ZJ.TE && ZJ.TE.length > 0) {
```

#### 464. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L9046` → after: `L9046`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R9046) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L9046)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/288.js#L9046) · [Before (L9046)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/288.js#L9046)

```diff
-             dt.e.StartPerformanceCounter("Render targets", this._renderTargets.length > 0);
+             eJ.h.StartPerformanceCounter("Render targets", this._renderTargets.length > 0);
```

#### 465. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L9056` → after: `L9056`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R9056) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L9056)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/288.js#L9056) · [Before (L9056)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/288.js#L9056)

```diff
-             jt && tt && (jt.renderList.data = tt, jt.renderList.length = tt.length), dt.e.EndPerformanceCounter("Render targets", this._renderTargets.length > 0), this._renderId++
+             ZJ && JJ && (ZJ.renderList.data = JJ, ZJ.renderList.length = JJ.length), eJ.h.EndPerformanceCounter("Render targets", this._renderTargets.length > 0), this._renderId++
```

#### 466. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L9106` → after: `L9106`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R9106) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L9106)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/288.js#L9106) · [Before (L9106)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/288.js#L9106)

```diff
-                   qt = dt.dWt(jt, tt.usePreciseIntersection),
+                   sJ = eJ.osJ(ZJ, JJ.usePreciseIntersection),
```

#### 467. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L9126` → after: `L9126`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R9126) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L9126)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/288.js#L9126) · [Before (L9126)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/288.js#L9126)

```diff
-           for (Kt = Math.min(Kt, qt); tt > 0 && dt < Kt;) this.onBeforeStepObservable.notifyObservers(this), this._animationRatio = jt * bt, this._animate(jt), this.onAfterAnimationsObservable.notifyObservers(this), this.Uy && this._advancePhysicsEngineStep(jt), this.onAfterStepO … [truncated]
+           for (nJ = Math.min(nJ, sJ); JJ > 0 && eJ < nJ;) this.onBeforeStepObservable.notifyObservers(this), this._animationRatio = ZJ * cJ, this._animate(ZJ), this.onAfterAnimationsObservable.notifyObservers(this), this.oN && this._advancePhysicsEngineStep(ZJ), this.onAfterStepO … [truncated]
```

#### 468. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L9130` → after: `L9130`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R9130) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L9130)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/288.js#L9130) · [Before (L9130)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/288.js#L9130)

```diff
-           this._animationRatio = .06 * tt, this._animate(), this.onAfterAnimationsObservable.notifyObservers(this), this.Uy && this._advancePhysicsEngineStep(tt)
+           this._animationRatio = .06 * JJ, this._animate(), this.onAfterAnimationsObservable.notifyObservers(this), this.oN && this._advancePhysicsEngineStep(JJ)
```

#### 469. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L9165` → after: `L9165`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R9165) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L9165)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/288.js#L9165) · [Before (L9165)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/288.js#L9165)

```diff
-           this.environmentTexture && this.environmentTexture.isRenderTarget && this._renderTargets.pushNoDuplicate(this.environmentTexture), this._renderTargets.concatWithNoDuplicate(this.customRenderTargets), dt.e.StartPerformanceCounter("Custom render targets", this._renderTarg … [truncated]
+           this.environmentTexture && this.environmentTexture.isRenderTarget && this._renderTargets.pushNoDuplicate(this.environmentTexture), this._renderTargets.concatWithNoDuplicate(this.customRenderTargets), eJ.h.StartPerformanceCounter("Custom render targets", this._renderTarg … [truncated]
```

#### 470. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L9171` → after: `L9171`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R9171) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L9171)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/288.js#L9171) · [Before (L9171)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/288.js#L9171)

```diff
-           dt.e.EndPerformanceCounter("Custom render targets", this._renderTargets.length > 0), this._renderId++
+           eJ.h.EndPerformanceCounter("Custom render targets", this._renderTargets.length > 0), this._renderId++
```

#### 471. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L9195` → after: `L9195`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R9195) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L9195)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/288.js#L9195) · [Before (L9195)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/288.js#L9195)

```diff
-               bt._internalAbstractMeshDataInfo._wasActiveLastFrame = !1, bt.isBlocked || (this._totalVertices.addCount(bt.getTotalVertices(), !1), bt.isReady() && bt.isEnabled() && !bt.iJ.hasAZeroComponent && (bt.computeWorldMatrix(tt), bt.actionManager && bt.actionManager.hasSpe … [truncated]
+               cJ._internalAbstractMeshDataInfo._wasActiveLastFrame = !1, cJ.isBlocked || (this._totalVertices.addCount(cJ.getTotalVertices(), !1), cJ.isReady() && cJ.isEnabled() && !cJ.Nh.hasAZeroComponent && (cJ.computeWorldMatrix(JJ), cJ.actionManager && cJ.actionManager.hasSpe … [truncated]
```

#### 472. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L9198-L9199` → after: `L9198-L9199`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R9198) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L9198-L9199)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/288.js#L9198-L9199) · [Before (L9198-L9199)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/288.js#L9198-L9199)

```diff
-               for (let tt = 0; tt < this.Dv.length; tt++) {
-                 const jt = this.Dv[tt];
+               for (let JJ = 0; JJ < this.ZH.length; JJ++) {
+                 const ZJ = this.ZH[JJ];
```

#### 473. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L9220` → after: `L9220`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R9220) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L9220)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/288.js#L9220) · [Before (L9220)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/288.js#L9220)

```diff
-         if (this.bM) return;
+         if (this.uH) return;
```

#### 474. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L9229` → after: `L9229`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R9229) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L9229)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/288.js#L9229) · [Before (L9229)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/288.js#L9229)

```diff
-         if (this.onReadyObservable.hasObservers() && null === this._executeWhenReadyTimeoutId && this._checkIsReady(), ot.c.Hx = this._getFloatingOriginScene, this._frameId++, this._defaultFrameBufferCleared = !1, this._checkCameraRenderTarget(this.activeCamera), this.activeCamer … [truncated]
+         if (this.onReadyObservable.hasObservers() && null === this._executeWhenReadyTimeoutId && this._checkIsReady(), gJ.d.rM = this._getFloatingOriginScene, this._frameId++, this._defaultFrameBufferCleared = !1, this._checkCameraRenderTarget(this.activeCamera), this.activeCamer … [truncated]
```

#### 475. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L9248` → after: `L9248`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R9248) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L9248)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/288.js#L9248) · [Before (L9248)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/288.js#L9248)

```diff
-             dt.e.StartPerformanceCounter("Custom render targets", this.customRenderTargets.length > 0);
+             eJ.h.StartPerformanceCounter("Custom render targets", this.customRenderTargets.length > 0);
```

#### 476. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L9254` → after: `L9254`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R9254) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L9254)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/288.js#L9254) · [Before (L9254)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/288.js#L9254)

```diff
-             dt.e.EndPerformanceCounter("Custom render targets", this.customRenderTargets.length > 0), this._renderId++
+             eJ.h.EndPerformanceCounter("Custom render targets", this.customRenderTargets.length > 0), this._renderId++
```

#### 477. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L9291-L9292` → after: `L9291-L9292`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R9291) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L9291-L9292)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/288.js#L9291-L9292) · [Before (L9291-L9292)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/288.js#L9291-L9292)

```diff
-         if (this.bM) return;
-         if (this._isDisposing = !0, this.beforeRender = null, this.afterRender = null, this.metadata = null, this.skeletons.length = 0, this.morphTargetManagers.length = 0, this._transientComponents.length = 0, this._isReadyForMeshStage.clear(), this._beforeEvaluateActiveMeshStag … [truncated]
+         if (this.uH) return;
+         if (this._isDisposing = !0, this.beforeRender = null, this.afterRender = null, this.metadata = null, this.skeletons.length = 0, this.morphTargetManagers.length = 0, this._transientComponents.length = 0, this._isReadyForMeshStage.clear(), this._beforeEvaluateActiveMeshStag … [truncated]
```

#### 478. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L9301` → after: `L9301`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R9301) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L9301)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/288.js#L9301) · [Before (L9301)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/288.js#L9301)

```diff
-           this.Zx.notifyObservers(this)
+           this.XM.notifyObservers(this)
```

#### 479. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L9303` → after: `L9303`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R9303) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L9303)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/288.js#L9303) · [Before (L9303)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/288.js#L9303)

```diff
-           jb.d.Error("An error occurred while calling onDisposeObservable!", qt)
+           Jc.b.Error("An error occurred while calling onDisposeObservable!", sJ)
```

#### 480. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L9311` → after: `L9311`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R9311) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L9311)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/288.js#L9311) · [Before (L9311)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/288.js#L9311)

```diff
-         this._disposeList(bt), this._disposeList(this.Dv), this._disposeList(this.postProcesses), this._disposeList(this.textures), this._disposeList(this.morphTargetManagers), this._disposeList(this.frameGraphs), this._sceneUbo.dispose(), this._multiviewSceneUbo && this._multivi … [truncated]
+         this._disposeList(cJ), this._disposeList(this.ZH), this._disposeList(this.postProcesses), this._disposeList(this.textures), this._disposeList(this.morphTargetManagers), this._disposeList(this.frameGraphs), this._sceneUbo.dispose(), this._multiviewSceneUbo && this._multivi … [truncated]
```

#### 481. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L9313` → after: `L9313`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R9313) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L9313)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/288.js#L9313) · [Before (L9313)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/288.js#L9313)

```diff
-         if (dt > -1 && this._engine.scenes.splice(dt, 1), this._floatingOriginScene = void 0, 0 === this._engine.scenes.length && (0, ot.g)(), zt.d._LastCreatedScene === this) {
+         if (eJ > -1 && this._engine.scenes.splice(eJ, 1), this._floatingOriginScene = void 0, 0 === this._engine.scenes.length && (0, gJ.h)(), IJ.d._LastCreatedScene === this) {
```

#### 482. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L9325` → after: `L9325`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R9325) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L9325)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/288.js#L9325) · [Before (L9325)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/288.js#L9325)

```diff
-         dt = this._engine._virtualScenes.indexOf(this), dt > -1 && this._engine._virtualScenes.splice(dt, 1), this._engine.wipeCaches(!0), this.Zx.clear(), this.onBeforeRenderObservable.clear(), this.onAfterRenderObservable.clear(), this.onBeforeRenderTargetsRenderObservable.clea … [truncated]
+         eJ = this._engine._virtualScenes.indexOf(this), eJ > -1 && this._engine._virtualScenes.splice(eJ, 1), this._engine.wipeCaches(!0), this.XM.clear(), this.onBeforeRenderObservable.clear(), this.onAfterRenderObservable.clear(), this.onBeforeRenderTargetsRenderObservable.clea … [truncated]
```

#### 483. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L9353-L9354` → after: `L9353-L9354`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R9353) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L9353-L9354)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/288.js#L9353-L9354) · [Before (L9353-L9354)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/288.js#L9353-L9354)

```diff
-           if (qt.computeWorldMatrix(!0), !qt.kN || 0 === qt.kN.length || qt.infiniteDistance) continue;
-           const tt = qt.aE(),
+           if (sJ.computeWorldMatrix(!0), !sJ.TE || 0 === sJ.TE.length || sJ.infiniteDistance) continue;
+           const JJ = sJ.TY(),
```

#### 484. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L9368` → after: `L9368`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R9368) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L9368)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/288.js#L9368) · [Before (L9368)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/288.js#L9368)

```diff
-         throw (0, lt.m)("Ray")
+         throw (0, wJ.h)("Ray")
```

#### 485. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L9371` → after: `L9371`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R9371) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L9371)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/288.js#L9371) · [Before (L9371)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/288.js#L9371)

```diff
-         throw (0, lt.m)("Ray")
+         throw (0, wJ.h)("Ray")
```

#### 486. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L9374` → after: `L9374`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R9374) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L9374)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/288.js#L9374) · [Before (L9374)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/288.js#L9374)

```diff
-         throw (0, lt.m)("Ray")
+         throw (0, wJ.h)("Ray")
```

#### 487. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L9377` → after: `L9377`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R9377) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L9377)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/288.js#L9377) · [Before (L9377)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/288.js#L9377)

```diff
-         throw (0, lt.m)("Ray")
+         throw (0, wJ.h)("Ray")
```

#### 488. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L9380-L9381` → after: `L9380-L9381`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R9380) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L9380-L9381)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/288.js#L9380-L9381) · [Before (L9380-L9381)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/288.js#L9380-L9381)

```diff
-         const Wt = (0, lt.m)("Ray", !0);
-         return Wt && jb.d.Warn(Wt), new It.b
+         const WJ = (0, wJ.h)("Ray", !0);
+         return WJ && Jc.b.Warn(WJ), new RJ.b
```

#### 489. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L9384-L9385` → after: `L9384-L9385`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R9384) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L9384-L9385)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/288.js#L9384-L9385) · [Before (L9384-L9385)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/288.js#L9384-L9385)

```diff
-         const Kt = (0, lt.m)("Ray", !0);
-         return Kt && jb.d.Warn(Kt), new It.b
+         const nJ = (0, wJ.h)("Ray", !0);
+         return nJ && Jc.b.Warn(nJ), new RJ.b
```

#### 490. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L9388` → after: `L9388`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R9388) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L9388)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/288.js#L9388) · [Before (L9388)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/288.js#L9388)

```diff
-         throw (0, lt.m)("Ray")
+         throw (0, wJ.h)("Ray")
```

#### 491. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L9391` → after: `L9391`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R9391) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L9391)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/288.js#L9391) · [Before (L9391)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/288.js#L9391)

```diff
-         throw (0, lt.m)("Ray")
+         throw (0, wJ.h)("Ray")
```

#### 492. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L9394` → after: `L9394`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R9394) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L9394)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/288.js#L9394) · [Before (L9394)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/288.js#L9394)

```diff
-         throw (0, lt.m)("Ray")
+         throw (0, wJ.h)("Ray")
```

#### 493. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L9407` → after: `L9407`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R9407) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L9407)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/288.js#L9407) · [Before (L9407)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/288.js#L9407)

```diff
-         for (const tt of this.Dv) tt.rebuild();
+         for (const JJ of this.ZH) JJ.rebuild();
```

#### 494. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L9420` → after: `L9420`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R9420) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L9420)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/288.js#L9420) · [Before (L9420)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/288.js#L9420)

```diff
-           Ct.d && Ct.d.MatchesQuery(Kt, jt) && (!bt || bt(Kt)) && dt.push(Kt)
+           FJ.e && FJ.e.MatchesQuery(nJ, ZJ) && (!cJ || cJ(nJ)) && eJ.push(nJ)
```

#### 495. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L9464` → after: `L9464`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R9464) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L9464)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/288.js#L9464) · [Before (L9464)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/288.js#L9464)

```diff
-           for (const bt of this.materials) jt && !jt(bt) || bt.idt(tt)
+           for (const cJ of this.materials) ZJ && !ZJ(cJ) || cJ.jcJ(JJ)
```

#### 496. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L9467` → after: `L9467`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R9467) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L9467)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/288.js#L9467) · [Before (L9467)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/288.js#L9467)

```diff
-         const Dt = (0, kt.p)(tt, jt, bt, dt ? this.offlineProvider : void 0, qt, Kt, Wt);
+         const PJ = (0, fJ.o)(JJ, ZJ, cJ, eJ ? this.offlineProvider : void 0, sJ, nJ, WJ);
```

#### 497. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L9483` → after: `L9483`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R9483) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L9483)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/288.js#L9483) · [Before (L9483)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/288.js#L9483)

```diff
-         const dt = `${tt}|${jt?"binary":"string"}`;
+         const eJ = `${JJ}|${ZJ?"binary":"string"}`;
```

#### 498. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L9498` → after: `L9498`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R9498) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L9498)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/288.js#L9498) · [Before (L9498)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/288.js#L9498)

```diff
-         const Dt = (0, kt.z)(tt, jt, bt, dt ? this.offlineProvider : void 0, qt, Kt, Wt);
+         const PJ = (0, fJ.x)(JJ, ZJ, cJ, eJ ? this.offlineProvider : void 0, sJ, nJ, WJ);
```

#### 499. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L9513` → after: `L9513`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R9513) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L9513)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/288.js#L9513) · [Before (L9513)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/288.js#L9513)

```diff
-         const Kt = (0, kt.r)(tt, jt, bt, dt, qt);
+         const nJ = (0, fJ.s)(JJ, ZJ, cJ, eJ, sJ);
```

#### 500. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L9528` → after: `L9528`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R9528) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L9528)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/288.js#L9528) · [Before (L9528)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/288.js#L9528)

```diff
-         throw (0, lt.m)("performanceViewerSceneExtension")
+         throw (0, wJ.h)("performanceViewerSceneExtension")
```

#### 501. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L9598-L9599` → after: `L9598-L9599`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R9598) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L9598-L9599)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/288.js#L9598-L9599) · [Before (L9598-L9599)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/288.js#L9598-L9599)

```diff
-       Db || (Db = !0, (0, bb.g)("BABYLON.Scene", Wb))
-     }(tj = Wb.prototype).sortActiveAnimatables ?? (tj.sortActiveAnimatables = (0, lt.j)("Scene", "sortActiveAnimatables")), (jj = Wb.prototype).beginWeightedAnimation ?? (jj.beginWeightedAnimation = (0, lt.j)("Scene", "beginWeightedAnimation")), (bj = Wb.prototype).beginAnimation … [truncated]
+       Wc || (Wc = !0, (0, Zc.f)("BABYLON.Scene", nc))
+     }(oJ = nc.prototype).sortActiveAnimatables ?? (oJ.sortActiveAnimatables = (0, wJ.g)("Scene", "sortActiveAnimatables")), (JZ = nc.prototype).beginWeightedAnimation ?? (JZ.beginWeightedAnimation = (0, wJ.g)("Scene", "beginWeightedAnimation")), (ZZ = nc.prototype).beginAnimation … [truncated]
```

#### 502. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L9601` → after: `L9601`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R9601) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L9601)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/288.js#L9601) · [Before (L9601)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/288.js#L9601)

```diff
-   41986: (tt, jt, bt) => {
+   42117: (JJ, ZJ, cJ) => {
```

#### 503. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L9603-L9604` → after: `L9603-L9604`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R9603) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L9603-L9604)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/288.js#L9603-L9604) · [Before (L9603-L9604)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/288.js#L9603-L9604)

```diff
-       e: () => dt,
-       f: () => qt
+       d: () => eJ,
+       h: () => sJ
```

#### 504. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L9607` → after: `L9607`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R9607) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L9607)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/288.js#L9607) · [Before (L9607)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/288.js#L9607)

```diff
-     dt.NAME_EFFECTLAYER = "EffectLayer", dt.NAME_LAYER = "Layer", dt.NAME_LENSFLARESYSTEM = "LensFlareSystem", dt.NAME_BOUNDINGBOXRENDERER = "BoundingBoxRenderer", dt.NAME_PARTICLESYSTEM = "ParticleSystem", dt.NAME_GAMEPAD = "Gamepad", dt.NAME_SIMPLIFICATIONQUEUE = "Simplificatio … [truncated]
+     eJ.NAME_EFFECTLAYER = "EffectLayer", eJ.NAME_LAYER = "Layer", eJ.NAME_LENSFLARESYSTEM = "LensFlareSystem", eJ.NAME_BOUNDINGBOXRENDERER = "BoundingBoxRenderer", eJ.NAME_PARTICLESYSTEM = "ParticleSystem", eJ.NAME_GAMEPAD = "Gamepad", eJ.NAME_SIMPLIFICATIONQUEUE = "Simplificatio … [truncated]
```

#### 505. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L9631` → after: `L9631`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R9631) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L9631)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/288.js#L9631) · [Before (L9631)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/288.js#L9631)

```diff
-   41802: (tt, jt, bt) => {
+   41949: (JJ, ZJ, cJ) => {
```

#### 506. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L9636-L9637` → after: `L9637`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R9637) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L9637)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/288.js#L9637) · [Before (L9636-L9637)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/288.js#L9636-L9637)

```diff
-       l: () => qt,
-       n: () => Kt
+       j: () => nJ
```

#### 507. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L9645` → after: `L9645`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R9645) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L9645)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/288.js#L9645) · [Before (L9645)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/288.js#L9645)

```diff
-       for (var Dt, Qt = dt.kind, Ct = "getter" === Qt ? "get" : "setter" === Qt ? "set" : "value", Jt = !jt && tt ? dt.static ? tt : tt.prototype : null, Vt = jt || (Jt ? Object.getOwnPropertyDescriptor(Jt, dt.name) : {}), pt = !1, It = bt.length - 1; It >= 0; It--) {
+       for (var PJ, xJ = eJ.kind, FJ = "getter" === xJ ? "get" : "setter" === xJ ? "set" : "value", iJ = !ZJ && JJ ? eJ.static ? JJ : JJ.prototype : null, hJ = ZJ || (iJ ? Object.getOwnPropertyDescriptor(iJ, eJ.name) : {}), SJ = !1, RJ = cJ.length - 1; RJ >= 0; RJ--) {
```

#### 508. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L9668` → after: `L9668`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R9668) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L9668)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/288.js#L9668) · [Before (L9668)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/288.js#L9668)

```diff
-       return dt ? bt : void 0
+       return eJ ? cJ : void 0
```

#### 509. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L9682-L9683` → after: `L9682-L9683`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R9682) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L9682-L9683)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/288.js#L9682-L9683) · [Before (L9682-L9683)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/288.js#L9682-L9683)

```diff
-       if ("function" === typeof jt ? tt !== jt || !dt : !jt.has(tt)) throw new TypeError("Cannot read private member from an object whose class did not declare it");
-       return "m" === bt ? dt : "a" === bt ? dt.call(tt) : dt ? dt.value : jt.get(tt)
+       if ("function" === typeof ZJ ? JJ !== ZJ || !eJ : !ZJ.has(JJ)) throw new TypeError("Cannot read private member from an object whose class did not declare it");
+       return "m" === cJ ? eJ : "a" === cJ ? eJ.call(JJ) : eJ ? eJ.value : ZJ.get(JJ)
```

#### 510. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L9689-L9690` → after: `L9689-L9690`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R9689) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L9689-L9690)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/288.js#L9689-L9690) · [Before (L9689-L9690)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/288.js#L9689-L9690)

```diff
-       if ("function" === typeof jt ? tt !== jt || !qt : !jt.has(tt)) throw new TypeError("Cannot write private member to an object whose class did not declare it");
-       return "a" === dt ? qt.call(tt, bt) : qt ? qt.value = bt : jt.set(tt, bt), bt
+       if ("function" === typeof ZJ ? JJ !== ZJ || !sJ : !ZJ.has(JJ)) throw new TypeError("Cannot write private member to an object whose class did not declare it");
+       return "a" === eJ ? sJ.call(JJ, cJ) : sJ ? sJ.value = cJ : ZJ.set(JJ, cJ), cJ
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/289.js` (2ftl9.b431fc5e → 75ii39.2d2d305d)

- **File**: `bundles/bloxd.io/chunks/js/289.js` (5 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-c8b5dd7bed3156c3e2f3738ccac0ab08204f76064d1916bae09213927275e848)

#### 1. `bundles/bloxd.io/chunks/js/289.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-c8b5dd7bed3156c3e2f3738ccac0ab08204f76064d1916bae09213927275e848R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-c8b5dd7bed3156c3e2f3738ccac0ab08204f76064d1916bae09213927275e848) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/289.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/289.js#L4)

```diff
-   41674: (tt, jt, bt) => {
+   41811: (JJ, ZJ, cJ) => {
```

#### 2. `bundles/bloxd.io/chunks/js/289.js` (Changed code · before: `L6` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-c8b5dd7bed3156c3e2f3738ccac0ab08204f76064d1916bae09213927275e848R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-c8b5dd7bed3156c3e2f3738ccac0ab08204f76064d1916bae09213927275e848) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/289.js#L6) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/289.js#L6)

```diff
-       b: () => dt
+       c: () => eJ
```

#### 3. `bundles/bloxd.io/chunks/js/289.js` (Changed code · before: `L21` → after: `L21`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-c8b5dd7bed3156c3e2f3738ccac0ab08204f76064d1916bae09213927275e848R21) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-c8b5dd7bed3156c3e2f3738ccac0ab08204f76064d1916bae09213927275e848) · [After (L21)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/289.js#L21) · [Before (L21)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/289.js#L21)

```diff
-   64671: (tt, jt, bt) => {
+   64896: (JJ, ZJ, cJ) => {
```

#### 4. `bundles/bloxd.io/chunks/js/289.js` (Changed code · before: `L25` → after: `L25`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-c8b5dd7bed3156c3e2f3738ccac0ab08204f76064d1916bae09213927275e848R25) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-c8b5dd7bed3156c3e2f3738ccac0ab08204f76064d1916bae09213927275e848) · [After (L25)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/289.js#L25) · [Before (L25)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/289.js#L25)

```diff
-     var dt = bt(41674);
+     var eJ = cJ(41811);
```

#### 5. `bundles/bloxd.io/chunks/js/289.js` (Changed code · before: `L28` → after: `L28`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-c8b5dd7bed3156c3e2f3738ccac0ab08204f76064d1916bae09213927275e848R28) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-c8b5dd7bed3156c3e2f3738ccac0ab08204f76064d1916bae09213927275e848) · [After (L28)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/289.js#L28) · [Before (L28)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/289.js#L28)

```diff
-     dt.b.ShadersStore[qt] || (dt.b.ShadersStore[qt] = Kt);
+     eJ.c.ShadersStore[sJ] || (eJ.c.ShadersStore[sJ] = nJ);
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/290.js` (2ftl9.b431fc5e → 75ii39.2d2d305d)

- **File**: `bundles/bloxd.io/chunks/js/290.js` (88 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3b)

#### 1. `bundles/bloxd.io/chunks/js/290.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3bR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3b) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/290.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/290.js#L4)

```diff
-   41873: (tt, jt, bt) => {
+   42014: (JJ, ZJ, cJ) => {
```

#### 2. `bundles/bloxd.io/chunks/js/290.js` (Changed code · before: `L6-L7` → after: `L6-L7`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3bR6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3b) · [After (L6-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/290.js#L6-L7) · [Before (L6-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/290.js#L6-L7)

```diff
-       b: () => pt,
-       e: () => Vt,
+       c: () => SJ,
+       d: () => hJ,
```

#### 3. `bundles/bloxd.io/chunks/js/290.js` (Changed code · before: `L11-L12` → after: `L12`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3bR12) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3b) · [After (L12)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/290.js#L12) · [Before (L11-L12)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/290.js#L11-L12)

```diff
-       o: () => Dt,
-       r: () => Jt
+       n: () => iJ
```

#### 4. `bundles/bloxd.io/chunks/js/290.js` (Changed code · before: `L14-L15` → after: `L14-L15`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3bR14) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3b) · [After (L14-L15)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/290.js#L14-L15) · [Before (L14-L15)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/290.js#L14-L15)

```diff
-     var dt = bt(40187),
-       qt = bt(41882);
+     var eJ = cJ(40256),
+       sJ = cJ(42016);
```

#### 5. `bundles/bloxd.io/chunks/js/290.js` (Changed code · before: `L21` → after: `L21`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3bR21) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3b) · [After (L21)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/290.js#L21) · [Before (L21)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/290.js#L21)

```diff
-           return dt && (jt = Math.max(jt / 127, -1)), jt
+           return eJ && (ZJ = Math.max(ZJ / 127, -1)), ZJ
```

#### 6. `bundles/bloxd.io/chunks/js/290.js` (Changed code · before: `L25` → after: `L25`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3bR25) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3b) · [After (L25)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/290.js#L25) · [Before (L25)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/290.js#L25)

```diff
-           return dt && (jt /= 255), jt
+           return eJ && (ZJ /= 255), ZJ
```

#### 7. `bundles/bloxd.io/chunks/js/290.js` (Changed code · before: `L29` → after: `L29`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3bR29) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3b) · [After (L29)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/290.js#L29) · [Before (L29)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/290.js#L29)

```diff
-           return dt && (jt = Math.max(jt / 32767, -1)), jt
+           return eJ && (ZJ = Math.max(ZJ / 32767, -1)), ZJ
```

#### 8. `bundles/bloxd.io/chunks/js/290.js` (Changed code · before: `L33` → after: `L33`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3bR33) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3b) · [After (L33)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/290.js#L33) · [Before (L33)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/290.js#L33)

```diff
-           return dt && (jt /= 65535), jt
+           return eJ && (ZJ /= 65535), ZJ
```

#### 9. `bundles/bloxd.io/chunks/js/290.js` (Changed code · before: `L36` → after: `L36`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3bR36) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3b) · [After (L36)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/290.js#L36) · [Before (L36)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/290.js#L36)

```diff
-           return (0, qt.c)(tt.getUint16(bt, !0));
+           return (0, sJ.e)(JJ.getUint16(cJ, !0));
```

#### 10. `bundles/bloxd.io/chunks/js/290.js` (Changed code · before: `L44` → after: `L44`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3bR44) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3b) · [After (L44)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/290.js#L44) · [Before (L44)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/290.js#L44)

```diff
-           throw new Error(`Invalid component type ${jt}`)
+           throw new Error(`Invalid component type ${ZJ}`)
```

#### 11. `bundles/bloxd.io/chunks/js/290.js` (Changed code · before: `L63` → after: `L63`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3bR63) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3b) · [After (L63)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/290.js#L63) · [Before (L63)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/290.js#L63)

```diff
-           tt.setUint16(bt, (0, qt.g)(Kt), !0);
+           JJ.setUint16(cJ, (0, sJ.i)(nJ), !0);
```

#### 12. `bundles/bloxd.io/chunks/js/290.js` (Changed code · before: `L75` → after: `L75`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3bR75) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3b) · [After (L75)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/290.js#L75) · [Before (L75)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/290.js#L75)

```diff
-           throw new Error(`Invalid component type ${jt}`)
+           throw new Error(`Invalid component type ${ZJ}`)
```

#### 13. `bundles/bloxd.io/chunks/js/290.js` (Changed code · before: `L93` → after: `L93`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3bR93) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3b) · [After (L93)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/290.js#L93) · [Before (L93)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/290.js#L93)

```diff
-           throw new Error(`Invalid type '${tt}'`)
+           throw new Error(`Invalid type '${JJ}'`)
```

#### 14. `bundles/bloxd.io/chunks/js/290.js` (Changed code · before: `L137` → after: `L137`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3bR137) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3b) · [After (L137)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/290.js#L137) · [Before (L137)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/290.js#L137)

```diff
-           return 0 !== (3 & jt) && (dt.d.Warn("Float array must be aligned to 4-bytes border"), Jt = !0), Jt ? new Float32Array(tt.buffer.slice(jt, jt + pt * Float32Array.BYTES_PER_ELEMENT)) : new Float32Array(tt.buffer, jt, pt)
+           return 0 !== (3 & ZJ) && (eJ.b.Warn("Float array must be aligned to 4-bytes border"), iJ = !0), iJ ? new Float32Array(JJ.buffer.slice(ZJ, ZJ + SJ * Float32Array.BYTES_PER_ELEMENT)) : new Float32Array(JJ.buffer, ZJ, SJ)
```

#### 15. `bundles/bloxd.io/chunks/js/290.js` (Changed code · before: `L164` → after: `L164`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3bR164) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3b) · [After (L164)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/290.js#L164) · [Before (L164)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/290.js#L164)

```diff
-               throw new Error(`Invalid component type '${tt}'`)
+               throw new Error(`Invalid component type '${JJ}'`)
```

#### 16. `bundles/bloxd.io/chunks/js/290.js` (Changed code · before: `L195` → after: `L195`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3bR195) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3b) · [After (L195)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/290.js#L195) · [Before (L195)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/290.js#L195)

```diff
-       return 1 !== Jt && 0 !== (Tt & Jt - 1) && (dt.d.Warn("Array must be aligned to border of element size. Data will be copied."), Ct = !0), Ct ? new Vt(It.slice(Tt, Tt + pt * Jt)) : new Vt(It, Tt, pt)
+       return 1 !== iJ && 0 !== (CJ & iJ - 1) && (eJ.b.Warn("Array must be aligned to border of element size. Data will be copied."), FJ = !0), FJ ? new hJ(RJ.slice(CJ, CJ + SJ * iJ)) : new hJ(RJ, CJ, SJ)
```

#### 17. `bundles/bloxd.io/chunks/js/290.js` (Changed code · before: `L208` → after: `L208`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3bR208) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3b) · [After (L208)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/290.js#L208) · [Before (L208)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/290.js#L208)

```diff
-         if (0 !== (3 & jt)) return dt.d.Warn("Float array must be aligned to 4-bytes border"), void Jt.set(new Float32Array(tt.buffer.slice(jt, jt + pt * Float32Array.BYTES_PER_ELEMENT)));
+         if (0 !== (3 & ZJ)) return eJ.b.Warn("Float array must be aligned to 4-bytes border"), void iJ.set(new Float32Array(JJ.buffer.slice(ZJ, ZJ + SJ * Float32Array.BYTES_PER_ELEMENT)));
```

#### 18. `bundles/bloxd.io/chunks/js/290.js` (Changed code · before: `L237` → after: `L237`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3bR237) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3b) · [After (L237)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/290.js#L237) · [Before (L237)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/290.js#L237)

```diff
-   41711: (tt, jt, bt) => {
+   41843: (JJ, ZJ, cJ) => {
```

#### 19. `bundles/bloxd.io/chunks/js/290.js` (Changed code · before: `L239-L243` → after: `L239-L243`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3bR239) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3b) · [After (L239-L243)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/290.js#L239-L243) · [Before (L239-L243)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/290.js#L239-L243)

```diff
-       b: () => Nt,
-       d: () => Bt,
-       i: () => Yt,
-       f: () => st,
-       l: () => mt
+       e: () => bJ,
+       h: () => LJ,
+       n: () => AJ,
+       k: () => VJ,
+       r: () => GJ
```

#### 20. `bundles/bloxd.io/chunks/js/290.js` (Changed code · before: `L339` → after: `L339`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3bR339) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3b) · [After (L339)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/290.js#L339) · [Before (L339)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/290.js#L339)

```diff
-             jt.length -= 2, jt.push(`(${dt}${bt}${tt})`)
+             ZJ.length -= 2, ZJ.push(`(${eJ}${cJ}${JJ})`)
```

#### 21. `bundles/bloxd.io/chunks/js/290.js` (Changed code · before: `L442-L443` → after: `L442-L443`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3bR442) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3b) · [After (L442-L443)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/290.js#L442-L443) · [Before (L442-L443)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/290.js#L442-L443)

```diff
-     var pt = bt(41707),
-       It = bt(41702);
+     var SJ = cJ(41835),
+       RJ = cJ(41830);
```

#### 22. `bundles/bloxd.io/chunks/js/290.js` (Changed code · before: `L463` → after: `L463`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3bR463) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3b) · [After (L463)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/290.js#L463) · [Before (L463)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/290.js#L463)

```diff
-             const bt = jt.shouldUseHighPrecisionShader; - 1 === tt.indexOf("precision highp float") ? tt = bt ? "precision highp float;\n" + tt : "precision mediump float;\n" + tt : bt || (tt = tt.replace("precision highp float", "precision mediump float"));
+             const cJ = ZJ.shouldUseHighPrecisionShader; - 1 === JJ.indexOf("precision highp float") ? JJ = cJ ? "precision highp float;\n" + JJ : "precision mediump float;\n" + JJ : cJ || (JJ = JJ.replace("precision highp float", "precision mediump float"));
```

#### 23. `bundles/bloxd.io/chunks/js/290.js` (Changed code · before: `L517` → after: `L517`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3bR517) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3b) · [After (L517)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/290.js#L517) · [Before (L517)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/290.js#L517)

```diff
-           const dt = "&&" == qt ? new Jt : new Ct;
+           const eJ = "&&" == sJ ? new iJ : new FJ;
```

#### 24. `bundles/bloxd.io/chunks/js/290.js` (Changed code · before: `L553` → after: `L553`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3bR553) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3b) · [After (L553)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/290.js#L553) · [Before (L553)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/290.js#L553)

```diff
-                 dt.children.push(Wt), St(tt, dt, Wt, bt);
+                 eJ.children.push(WJ), aJ(JJ, eJ, WJ, cJ);
```

#### 25. `bundles/bloxd.io/chunks/js/290.js` (Changed code · before: `L565` → after: `L565`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3bR565) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3b) · [After (L565)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/290.js#L565) · [Before (L565)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/290.js#L565)

```diff
-                 dt.children.push(Wt), St(tt, dt, Wt, bt);
+                 eJ.children.push(WJ), aJ(JJ, eJ, WJ, cJ);
```

#### 26. `bundles/bloxd.io/chunks/js/290.js` (Changed code · before: `L571` → after: `L571`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3bR571) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3b) · [After (L571)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/290.js#L571) · [Before (L571)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/290.js#L571)

```diff
-                 jt.children.push(dt), dt.children.push(Wt), St(tt, dt, Wt, bt);
+                 ZJ.children.push(eJ), eJ.children.push(WJ), aJ(JJ, eJ, WJ, cJ);
```

#### 27. `bundles/bloxd.io/chunks/js/290.js` (Changed code · before: `L600` → after: `L600`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3bR600) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3b) · [After (L600)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/290.js#L600) · [Before (L600)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/290.js#L600)

```diff
-       return 0 === tt.processor?.shaderLanguage && (dt.GL_ES = "true"), dt.__VERSION__ = tt.version, dt[tt.platformName] = "true", (0, It.k)(dt, jt?.isNDCHalfZRange, jt?.Pqt, jt?.useExactSrgbConversions), dt
+       return 0 === JJ.processor?.shaderLanguage && (eJ.GL_ES = "true"), eJ.__VERSION__ = JJ.version, eJ[JJ.platformName] = "true", (0, RJ.l)(eJ, ZJ?.isNDCHalfZRange, ZJ?.YeJ, ZJ?.useExactSrgbConversions), eJ
```

#### 28. `bundles/bloxd.io/chunks/js/290.js` (Changed code · before: `L651` → after: `L651`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3bR651) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3b) · [After (L651)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/290.js#L651) · [Before (L651)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/290.js#L651)

```diff
-         throw (0, pt.m)("FileTools")
+         throw (0, SJ.h)("FileTools")
```

#### 29. `bundles/bloxd.io/chunks/js/290.js` (Changed code · before: `L655` → after: `L655`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3bR655) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3b) · [After (L655)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/290.js#L655) · [Before (L655)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/290.js#L655)

```diff
-   41702: (tt, jt, bt) => {
+   41830: (JJ, ZJ, cJ) => {
```

#### 30. `bundles/bloxd.io/chunks/js/290.js` (Changed code · before: `L658-L659` → after: `L658`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3bR658) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3b) · [After (L658)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/290.js#L658) · [Before (L658-L659)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/290.js#L658-L659)

```diff
-       g: () => Kt,
-       k: () => Dt,
+       h: () => nJ,
```

#### 31. `bundles/bloxd.io/chunks/js/290.js` (Changed code · before: `L661` → after: `L660-L661`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3bR660) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3b) · [After (L660-L661)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/290.js#L660-L661) · [Before (L661)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/290.js#L661)

```diff
-       o: () => Qt
+       n: () => WJ,
+       r: () => xJ
```

#### 32. `bundles/bloxd.io/chunks/js/290.js` (Changed code · before: `L663` → after: `L663`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3bR663) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3b) · [After (L663)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/290.js#L663) · [Before (L663)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/290.js#L663)

```diff
-     var dt = bt(41707);
+     var eJ = cJ(41835);
```

#### 33. `bundles/bloxd.io/chunks/js/290.js` (Changed code · before: `L672` → after: `L672`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3bR672) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3b) · [After (L672)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/290.js#L672) · [Before (L672)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/290.js#L672)

```diff
-       if (!Ct) throw (0, dt.m)("FileTools");
+       if (!FJ) throw (0, eJ.h)("FileTools");
```

#### 34. `bundles/bloxd.io/chunks/js/290.js` (Changed code · before: `L690` → after: `L690`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3bR690) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3b) · [After (L690)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/290.js#L690) · [Before (L690)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/290.js#L690)

```diff
-           return dt && tt.set(new Int8Array(dt)), tt
+           return eJ && JJ.set(new Int8Array(eJ)), JJ
```

#### 35. `bundles/bloxd.io/chunks/js/290.js` (Changed code · before: `L694` → after: `L694`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3bR694) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3b) · [After (L694)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/290.js#L694) · [Before (L694)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/290.js#L694)

```diff
-           return dt && tt.set(new Uint8Array(dt)), tt
+           return eJ && JJ.set(new Uint8Array(eJ)), JJ
```

#### 36. `bundles/bloxd.io/chunks/js/290.js` (Changed code · before: `L698` → after: `L698`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3bR698) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3b) · [After (L698)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/290.js#L698) · [Before (L698)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/290.js#L698)

```diff
-           return dt && tt.set(new Int16Array(dt)), tt
+           return eJ && JJ.set(new Int16Array(eJ)), JJ
```

#### 37. `bundles/bloxd.io/chunks/js/290.js` (Changed code · before: `L706` → after: `L706`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3bR706) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3b) · [After (L706)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/290.js#L706) · [Before (L706)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/290.js#L706)

```diff
-           return dt && tt.set(new Uint16Array(dt)), tt
+           return eJ && JJ.set(new Uint16Array(eJ)), JJ
```

#### 38. `bundles/bloxd.io/chunks/js/290.js` (Changed code · before: `L710` → after: `L710`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3bR710) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3b) · [After (L710)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/290.js#L710) · [Before (L710)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/290.js#L710)

```diff
-           return dt && tt.set(new Int32Array(dt)), tt
+           return eJ && JJ.set(new Int32Array(eJ)), JJ
```

#### 39. `bundles/bloxd.io/chunks/js/290.js` (Changed code · before: `L719` → after: `L719`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3bR719) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3b) · [After (L719)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/290.js#L719) · [Before (L719)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/290.js#L719)

```diff
-           return dt && tt.set(new Uint32Array(dt)), tt
+           return eJ && JJ.set(new Uint32Array(eJ)), JJ
```

#### 40. `bundles/bloxd.io/chunks/js/290.js` (Changed code · before: `L723` → after: `L723`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3bR723) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3b) · [After (L723)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/290.js#L723) · [Before (L723)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/290.js#L723)

```diff
-           return dt && tt.set(new Float32Array(dt)), tt
+           return eJ && JJ.set(new Float32Array(eJ)), JJ
```

#### 41. `bundles/bloxd.io/chunks/js/290.js` (Changed code · before: `L730` → after: `L730`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3bR730) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3b) · [After (L730)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/290.js#L730) · [Before (L730)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/290.js#L730)

```diff
-   41707: (tt, jt, bt) => {
+   41835: (JJ, ZJ, cJ) => {
```

#### 42. `bundles/bloxd.io/chunks/js/290.js` (Changed code · before: `L732` → after: `L732`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3bR732) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3b) · [After (L732)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/290.js#L732) · [Before (L732)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/290.js#L732)

```diff
-       c: () => Ct,
+       d: () => FJ,
```

#### 43. `bundles/bloxd.io/chunks/js/290.js` (Changed code · before: `L734-L735` → after: `L734-L735`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3bR734) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3b) · [After (L734-L735)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/290.js#L734-L735) · [Before (L734-L735)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/290.js#L734-L735)

```diff
-       j: () => Qt,
-       m: () => qt
+       g: () => xJ,
+       h: () => sJ
```

#### 44. `bundles/bloxd.io/chunks/js/290.js` (Changed code · before: `L740` → after: `L740`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3bR740) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3b) · [After (L740)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/290.js#L740) · [Before (L740)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/290.js#L740)

```diff
-       if (!(arguments.length > 1 && void 0 !== arguments[1] && arguments[1]) || !dt[tt]) return dt[tt] = !0, `${tt} needs to be imported before as it contains a side-effect required by your code.`
+       if (!(arguments.length > 1 && void 0 !== arguments[1] && arguments[1]) || !eJ[JJ]) return eJ[JJ] = !0, `${JJ} needs to be imported before as it contains a side-effect required by your code.`
```

#### 45. `bundles/bloxd.io/chunks/js/290.js` (Changed code · before: `L750-L751` → after: `L750-L751`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3bR750) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3b) · [After (L750-L751)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/290.js#L750-L751) · [Before (L750-L751)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/290.js#L750-L751)

```diff
-           const bt = `${tt}.${jt}`;
-           Kt[bt] || (Kt[bt] = !0, console.warn(`[Babylon.js] ${bt}() requires a side-effect import. See: https://doc.babylonjs.com/setup/treeshaking`))
+           const cJ = `${JJ}.${ZJ}`;
+           nJ[cJ] || (nJ[cJ] = !0, console.warn(`[Babylon.js] ${cJ}() requires a side-effect import. See: https://doc.babylonjs.com/setup/treeshaking`))
```

#### 46. `bundles/bloxd.io/chunks/js/290.js` (Changed code · before: `L777` → after: `L777`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3bR777) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3b) · [After (L777)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/290.js#L777) · [Before (L777)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/290.js#L777)

```diff
-   41688: (tt, jt, bt) => {
+   41819: (JJ, ZJ, cJ) => {
```

#### 47. `bundles/bloxd.io/chunks/js/290.js` (Changed code · before: `L798-L800` → after: `L799-L800`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3bR799) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3b) · [After (L799-L800)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/290.js#L799-L800) · [Before (L798-L800)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/290.js#L798-L800)

```diff
-       f: () => Kt,
-       j: () => qt,
-       k: () => dt
+       i: () => sJ,
+       m: () => eJ
```

#### 48. `bundles/bloxd.io/chunks/js/290.js` (Changed code · before: `L803` → after: `L803`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3bR803) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3b) · [After (L803)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/290.js#L803) · [Before (L803)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/290.js#L803)

```diff
-   41857: (tt, jt, bt) => {
+   42e3: (JJ, ZJ, cJ) => {
```

#### 49. `bundles/bloxd.io/chunks/js/290.js` (Changed code · before: `L805-L807` → after: `L805-L807`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3bR805) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3b) · [After (L805-L807)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/290.js#L805-L807) · [Before (L805-L807)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/290.js#L805-L807)

```diff
-       d: () => dt,
-       e: () => qt,
-       i: () => Kt
+       c: () => eJ,
+       f: () => sJ,
+       j: () => nJ
```

#### 50. `bundles/bloxd.io/chunks/js/290.js` (Changed code · before: `L826` → after: `L826`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3bR826) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3b) · [After (L826)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/290.js#L826) · [Before (L826)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/290.js#L826)

```diff
-   41846: (tt, jt, bt) => {
+   41988: (JJ, ZJ, cJ) => {
```

#### 51. `bundles/bloxd.io/chunks/js/290.js` (Changed code · before: `L830-L833` → after: `L831-L832`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3bR831) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3b) · [After (L831-L832)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/290.js#L831-L832) · [Before (L830-L833)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/290.js#L830-L833)

```diff
-       h: () => Ot,
-       l: () => Mt,
-       p: () => Nt,
-       q: () => Bt,
+       k: () => vJ,
+       o: () => bJ,
```

#### 52. `bundles/bloxd.io/chunks/js/290.js` (Changed code · before: `L836` → after: `L836`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3bR836) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3b) · [After (L836)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/290.js#L836) · [Before (L836)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/290.js#L836)

```diff
-       z: () => vt,
+       x: () => EJ,
```

#### 53. `bundles/bloxd.io/chunks/js/290.js` (Changed code · before: `L839-L841` → after: `L839-L841`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3bR839) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3b) · [After (L839-L841)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/290.js#L839-L841) · [Before (L839-L841)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/290.js#L839-L841)

```diff
-     var dt = bt(41849),
-       qt = bt(41688),
-       Kt = bt(38578);
+     var eJ = cJ(41992),
+       sJ = cJ(41819),
+       nJ = cJ(38612);
```

#### 54. `bundles/bloxd.io/chunks/js/290.js` (Changed code · before: `L844-L851` → after: `L844-L851`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3bR844) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3b) · [After (L844-L851)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/290.js#L844-L851) · [Before (L844-L851)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/290.js#L844-L851)

```diff
-     var Dt = bt(41857),
-       Qt = bt(41865),
-       Ct = bt(38570),
-       Jt = bt(41702),
-       Vt = bt(41711),
-       pt = bt(40187),
-       It = bt(41713),
-       Tt = bt(41873);
+     var PJ = cJ(42e3),
+       xJ = cJ(42008),
+       FJ = cJ(38604),
+       iJ = cJ(41830),
+       hJ = cJ(41843),
+       SJ = cJ(40256),
+       RJ = cJ(41849),
+       CJ = cJ(42014);
```

#### 55. `bundles/bloxd.io/chunks/js/290.js` (Changed code · before: `L853` → after: `L853`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3bR853) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3b) · [After (L853)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/290.js#L853) · [Before (L853)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/290.js#L853)

```diff
-     class ot extends Dt.i {
+     class gJ extends PJ.j {
```

#### 56. `bundles/bloxd.io/chunks/js/290.js` (Changed code · before: `L855` → after: `L855`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3bR855) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3b) · [After (L855)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/290.js#L855) · [Before (L855)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/290.js#L855)

```diff
-         super(tt, Dt.e.LoadFileError), this.name = "LoadFileError", Dt.d._setPrototypeOf(this, ot.prototype), jt instanceof dt.b ? this.request = jt : this.file = jt
+         super(JJ, PJ.f.LoadFileError), this.name = "LoadFileError", PJ.c._setPrototypeOf(this, gJ.prototype), ZJ instanceof eJ.b ? this.request = ZJ : this.file = ZJ
```

#### 57. `bundles/bloxd.io/chunks/js/290.js` (Changed code · before: `L858` → after: `L858`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3bR858) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3b) · [After (L858)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/290.js#L858) · [Before (L858)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/290.js#L858)

```diff
-     class rt extends Dt.i {
+     class pJ extends PJ.j {
```

#### 58. `bundles/bloxd.io/chunks/js/290.js` (Changed code · before: `L860` → after: `L860`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3bR860) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3b) · [After (L860)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/290.js#L860) · [Before (L860)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/290.js#L860)

```diff
-         super(tt, Dt.e.RequestFileError), this.request = jt, this.name = "RequestFileError", Dt.d._setPrototypeOf(this, rt.prototype)
+         super(JJ, PJ.f.RequestFileError), this.request = ZJ, this.name = "RequestFileError", PJ.c._setPrototypeOf(this, pJ.prototype)
```

#### 59. `bundles/bloxd.io/chunks/js/290.js` (Changed code · before: `L863` → after: `L863`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3bR863) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3b) · [After (L863)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/290.js#L863) · [Before (L863)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/290.js#L863)

```diff
-     class it extends Dt.i {
+     class qJ extends PJ.j {
```

#### 60. `bundles/bloxd.io/chunks/js/290.js` (Changed code · before: `L865` → after: `L865`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3bR865) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3b) · [After (L865)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/290.js#L865) · [Before (L865)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/290.js#L865)

```diff
-         super(tt, Dt.e.ReadFileError), this.file = jt, this.name = "ReadFileError", Dt.d._setPrototypeOf(this, it.prototype)
+         super(JJ, PJ.f.ReadFileError), this.file = ZJ, this.name = "ReadFileError", PJ.c._setPrototypeOf(this, qJ.prototype)
```

#### 61. `bundles/bloxd.io/chunks/js/290.js` (Changed code · before: `L903` → after: `L903`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3bR903) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3b) · [After (L903)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/290.js#L903) · [Before (L903)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/290.js#L903)

```diff
-             const jt = tt instanceof ArrayBuffer ? tt : (0, Tt.j)(tt);
+             const ZJ = JJ instanceof ArrayBuffer ? JJ : (0, CJ.j)(JJ);
```

#### 62. `bundles/bloxd.io/chunks/js/290.js` (Changed code · before: `L920` → after: `L920`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3bR920) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3b) · [After (L920)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/290.js#L920) · [Before (L920)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/290.js#L920)

```diff
-             jt = tt instanceof ArrayBuffer ? tt : (0, Tt.j)(tt), Kt = URL.createObjectURL(new Blob([jt], {
+             ZJ = JJ instanceof ArrayBuffer ? JJ : (0, CJ.j)(JJ), nJ = URL.createObjectURL(new Blob([ZJ], {
```

#### 63. `bundles/bloxd.io/chunks/js/290.js` (Changed code · before: `L923` → after: `L923`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3bR923) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3b) · [After (L923)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/290.js#L923) · [Before (L923)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/290.js#L923)

```diff
-           } else Kt = `data:${Dt};base64,` + (0, Qt.h)(tt);
+           } else nJ = `data:${PJ};base64,` + (0, xJ.k)(JJ);
```

#### 64. `bundles/bloxd.io/chunks/js/290.js` (Changed code · before: `L928` → after: `L928`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3bR928) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3b) · [After (L928)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/290.js#L928) · [Before (L928)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/290.js#L928)

```diff
-             bt(`Error while trying to load image: ${0===dt.indexOf("http")||dt.length<=128?dt:dt.slice(0,128)+"..."}`, jt)
+             cJ(`Error while trying to load image: ${0===eJ.indexOf("http")||eJ.length<=128?eJ:eJ.slice(0,128)+"..."}`, ZJ)
```

#### 65. `bundles/bloxd.io/chunks/js/290.js` (Changed code · before: `L973` → after: `L973`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3bR973) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3b) · [After (L973)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/290.js#L973) · [Before (L973)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/290.js#L973)

```diff
-             if (tt.blockedURI !== nt.src || "KJ" === tt.disposition) return;
+             if (JJ.blockedURI !== tJ.src || "Eh" === JJ.disposition) return;
```

#### 66. `bundles/bloxd.io/chunks/js/290.js` (Changed code · before: `L975` → after: `L975`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3bR975) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3b) · [After (L975)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/290.js#L975) · [Before (L975)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/290.js#L975)

```diff
-             const jt = new Error(`CSP violation of policy ${tt.effectiveDirective} ${tt.blockedURI}. Current policy is ${tt.originalPolicy}`);
+             const ZJ = new Error(`CSP violation of policy ${JJ.effectiveDirective} ${JJ.blockedURI}. Current policy is ${JJ.originalPolicy}`);
```

#### 67. `bundles/bloxd.io/chunks/js/290.js` (Changed code · before: `L984` → after: `L984`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3bR984) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3b) · [After (L984)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/290.js#L984) · [Before (L984)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/290.js#L984)

```diff
-             it || Bt || !dt.b.IsCustomRequestAvailable ? nt.src = Kt : Nt(Kt, ((tt, jt, bt) => {
+             qJ || LJ || !eJ.b.IsCustomRequestAvailable ? tJ.src = nJ : bJ(nJ, ((JJ, ZJ, cJ) => {
```

#### 68. `bundles/bloxd.io/chunks/js/290.js` (Changed code · before: `L986` → after: `L986`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3bR986) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3b) · [After (L986)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/290.js#L986) · [Before (L986)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/290.js#L986)

```diff
-                   type: !Dt && bt ? bt : Dt
+                   type: !PJ && cJ ? cJ : PJ
```

#### 69. `bundles/bloxd.io/chunks/js/290.js` (Changed code · before: `L1023` → after: `L1023`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3bR1023) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3b) · [After (L1023)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/290.js#L1023) · [Before (L1023)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/290.js#L1023)

```diff
-             onCompleteObservable: new Kt.d,
+             onCompleteObservable: new nJ.e,
```

#### 70. `bundles/bloxd.io/chunks/js/290.js` (Changed code · before: `L1027` → after: `L1027`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3bR1027) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3b) · [After (L1027)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/290.js#L1027) · [Before (L1027)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/290.js#L1027)

```diff
-           qt(new it(`Unable to read ${tt.name}`, tt))
+           sJ(new qJ(`Unable to read ${JJ.name}`, JJ))
```

#### 71. `bundles/bloxd.io/chunks/js/290.js` (Changed code · before: `L1049` → after: `L1049`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3bR1049) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3b) · [After (L1049)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/290.js#L1049) · [Before (L1049)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/290.js#L1049)

```diff
-             onCompleteObservable: new Kt.d,
+             onCompleteObservable: new nJ.e,
```

#### 72. `bundles/bloxd.io/chunks/js/290.js` (Changed code · before: `L1056` → after: `L1056`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3bR1056) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3b) · [After (L1056)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/290.js#L1056) · [Before (L1056)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/290.js#L1056)

```diff
-             Qt ? Qt(void 0, Dt) : pt.d.Error(Dt.message || "Failed to parse the Data URL")
+             xJ ? xJ(void 0, PJ) : SJ.b.Error(PJ.message || "Failed to parse the Data URL")
```

#### 73. `bundles/bloxd.io/chunks/js/290.js` (Changed code · before: `L1058` → after: `L1058`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3bR1058) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3b) · [After (L1058)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/290.js#L1058) · [Before (L1058)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/290.js#L1058)

```diff
-           return It.e.SetImmediate((() => {
+           return RJ.c.SetImmediate((() => {
```

#### 74. `bundles/bloxd.io/chunks/js/290.js` (Changed code · before: `L1073` → after: `L1073`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3bR1073) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3b) · [After (L1073)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/290.js#L1073) · [Before (L1073)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/290.js#L1073)

```diff
-             onCompleteObservable: new Kt.d,
+             onCompleteObservable: new nJ.e,
```

#### 75. `bundles/bloxd.io/chunks/js/290.js` (Changed code · before: `L1090` → after: `L1090`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3bR1090) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3b) · [After (L1090)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/290.js#L1090) · [Before (L1090)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/290.js#L1090)

```diff
-                 Qt && Kt ? Qt(new rt(jt, Kt)) : pt.d.Error(jt)
+                 xJ && nJ ? xJ(new pJ(ZJ, nJ)) : SJ.b.Error(ZJ)
```

#### 76. `bundles/bloxd.io/chunks/js/290.js` (Changed code · before: `L1101` → after: `L1101`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3bR1101) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3b) · [After (L1101)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/290.js#L1101) · [Before (L1101)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/290.js#L1101)

```diff
-                       if (tt && Kt.removeEventListener("readystatechange", tt), Kt.status >= 200 && Kt.status < 300 || 0 === Kt.status && (!(0, qt.k)() || St())) {
+                       if (JJ && nJ.removeEventListener("readystatechange", JJ), nJ.status >= 200 && nJ.status < 300 || 0 === nJ.status && (!(0, sJ.m)() || aJ())) {
```

#### 77. `bundles/bloxd.io/chunks/js/290.js` (Changed code · before: `L1152` → after: `L1152`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3bR1152) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3b) · [After (L1152)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/290.js#L1152) · [Before (L1152)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/290.js#L1152)

```diff
-           case "iG":
+           case "Zk":
```

#### 78. `bundles/bloxd.io/chunks/js/290.js` (Changed code · before: `L1186` → after: `L1186`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3bR1186) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3b) · [After (L1186)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/290.js#L1186) · [Before (L1186)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/290.js#L1186)

```diff
-       return (0, Qt.b)(tt.split(",")[1])
+       return (0, xJ.d)(JJ.split(",")[1])
```

#### 79. `bundles/bloxd.io/chunks/js/290.js` (Changed code · before: `L1188` → after: `L1188`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3bR1188) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3b) · [After (L1188)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/290.js#L1188) · [Before (L1188)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/290.js#L1188)

```diff
-     const st = tt => (0, Qt.d)(tt.split(",")[1]);
+     const VJ = JJ => (0, xJ.g)(JJ.split(",")[1]);
```

#### 80. `bundles/bloxd.io/chunks/js/290.js` (Changed code · before: `L1238` → after: `L1238`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3bR1238) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3b) · [After (L1238)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/290.js#L1238) · [Before (L1238)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/290.js#L1238)

```diff
-       Ut || (Ut = !0, et(ct, st, Rt, Mt, St, Nt, Bt, Yt, vt, zt), Jt.e.loadFile = Nt, Jt.e.loadImage = Bt, Vt.l.loadFile = Nt)
+       dJ || (dJ = !0, kJ(QJ, VJ, jJ, vJ, aJ, bJ, LJ, AJ, EJ, IJ), iJ.e.loadFile = bJ, iJ.e.loadImage = LJ, hJ.r.loadFile = bJ)
```

#### 81. `bundles/bloxd.io/chunks/js/290.js` (Changed code · before: `L1241` → after: `L1241`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3bR1241) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3b) · [After (L1241)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/290.js#L1241) · [Before (L1241)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/290.js#L1241)

```diff
-   41882: (tt, jt, bt) => {
+   42016: (JJ, ZJ, cJ) => {
```

#### 82. `bundles/bloxd.io/chunks/js/290.js` (Changed code · before: `L1243-L1245` → after: `L1243-L1245`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3bR1243) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3b) · [After (L1243-L1245)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/290.js#L1243-L1245) · [Before (L1243-L1245)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/290.js#L1243-L1245)

```diff
-       c: () => Dt,
-       f: () => Kt,
-       g: () => Wt
+       e: () => PJ,
+       g: () => nJ,
+       i: () => WJ
```

#### 83. `bundles/bloxd.io/chunks/js/290.js` (Changed code · before: `L1300` → after: `L1300`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3bR1300) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3b) · [After (L1300)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/290.js#L1300) · [Before (L1300)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/290.js#L1300)

```diff
-   41865: (tt, jt, bt) => {
+   42008: (JJ, ZJ, cJ) => {
```

#### 84. `bundles/bloxd.io/chunks/js/290.js` (Changed code · before: `L1304` → after: `L1303-L1304`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3bR1303) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3b) · [After (L1303-L1304)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/290.js#L1303-L1304) · [Before (L1304)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/290.js#L1304)

```diff
-       h: () => dt
+       g: () => sJ,
+       k: () => eJ
```
