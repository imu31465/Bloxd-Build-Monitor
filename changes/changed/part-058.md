# Changed — Bundle Modifications Report (Part 058 / 135)

- **Updated at**: `2026-12-30T20:51 JST`
- **Part**: `58 / 135` (**426** changed item(s) on this page)
- **Navigation**: [Index (`changes/changed.md`)](../changed.md) · [← Part 057](part-057.md) · [Part 059 →](part-059.md)

## `bloxd.io` · `bundles/bloxd.io/chunks/js/338.js` (damc28.c01b215b → sc9uua.5741bbec · continued)

- **File**: `bundles/bloxd.io/chunks/js/338.js` (2005 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07)

#### 521. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L9481` → after: `L9481`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R9481) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L9481)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/338.js#L9481) · [Before (L9481)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/338.js#L9481)

```diff
-         "WEBGL2" === this._engine.shaderPlatformName && (Mw = (0, vw.h)(tw, this._engine._gl) ?? Mw), this._attributeLocationByName = {}, this.uniqueId = Ww._UniqueIdSeed++, Mw ? (this._pipelineContext = Mw, this._pipelineContext.setEngine(this._engine), this._onRenderingStateCom … [truncated]
+         "WEBGL2" === this._engine.shaderPlatformName && (Im = (0, Dm.i)(lm, this._engine._gl) ?? Im), this._attributeLocationByName = {}, this.uniqueId = Pm._UniqueIdSeed++, Im ? (this._pipelineContext = Im, this._pipelineContext.setEngine(this._engine), this._onRenderingStateCom … [truncated]
```

#### 522. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L9483-L9484` → after: `L9483-L9484`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R9483) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L9483-L9484)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/338.js#L9483-L9484) · [Before (L9483-L9484)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/338.js#L9483-L9484)

```diff
-             xw = new Error(`Effect async shader preparation failed for "${String(this.name)}": ${dw}`);
-           ww && "string" === typeof ww.stack && (xw.stack = `${xw.message}\nCaused by: ${ww.stack}`), this._processCompilationErrors(xw)
+             Um = new Error(`Effect async shader preparation failed for "${String(this.name)}": ${Hm}`);
+           mm && "string" === typeof mm.stack && (Um.stack = `${Um.message}\nCaused by: ${mm.stack}`), this._processCompilationErrors(Um)
```

#### 523. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L9486` → after: `L9486`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R9486) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L9486)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/338.js#L9486) · [Before (L9486)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/338.js#L9486)

```diff
-           this._onReleaseEffectsObserver = null, this.cxw || this.dispose(!0)
+           this._onReleaseEffectsObserver = null, this.BUm || this.dispose(!0)
```

#### 524. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L9511` → after: `L9511`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R9511) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L9511)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/338.js#L9511) · [Before (L9511)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/338.js#L9511)

```diff
-         (0, vw.b)(Kw, this.name, this._processFinalCode, ((ww, xw) => {
+         (0, Dm.c)(xm, this.name, this._processFinalCode, ((mm, Um) => {
```

#### 525. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L9526` → after: `L9526`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R9526) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L9526)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/338.js#L9526) · [Before (L9526)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/338.js#L9526)

```diff
-         return !!this._engine.cxw || (!!this._isReady || !!this._pipelineContext && this._pipelineContext.isReady)
+         return !!this._engine.BUm || (!!this._isReady || !!this._pipelineContext && this._pipelineContext.isReady)
```

#### 526. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L9627` → after: `L9627`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R9627) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L9627)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/338.js#L9627) · [Before (L9627)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/338.js#L9627)

```diff
-           const ww = this.RY().scenes;
+           const mm = this.JR().scenes;
```

#### 527. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L9651-L9652` → after: `L9651-L9652`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R9651) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L9651-L9652)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/338.js#L9651-L9652) · [Before (L9651-L9652)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/338.js#L9651-L9652)

```diff
-           this._pipelineContext = (0, vw.f)({
-             existingPipelineContext: ww ? dw : null,
+           this._pipelineContext = (0, Dm.g)({
+             existingPipelineContext: mm ? Hm : null,
```

#### 528. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L9679` → after: `L9679`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R9679) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L9679)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/338.js#L9679) · [Before (L9679)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/338.js#L9679)

```diff
-             sw.length >= dw && (Kw = `Offending line [${dw}] in ${xw?"fragment":"vertex"} code: ${sw[dw-1]}`)
+             dm.length >= Hm && (xm = `Offending line [${Hm}] in ${Um?"fragment":"vertex"} code: ${dm[Hm-1]}`)
```

#### 529. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L9689` → after: `L9689`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R9689) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L9689)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/338.js#L9689) · [Before (L9689)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/338.js#L9689)

```diff
-         if (Kw.d.Error("Unable to compile effect:"), Kw.d.Error(`Uniforms: ${this._uniformsNames.join(" ")}`), Kw.d.Error(`Attributes: ${xw.join(" ")}`), Kw.d.Error("Defines:\n" + this.defines), Ww.LogShaderCodeOnCompilationError) {
+         if (xm.c.Error("Unable to compile effect:"), xm.c.Error(`Uniforms: ${this._uniformsNames.join(" ")}`), xm.c.Error(`Attributes: ${Um.join(" ")}`), xm.c.Error("Defines:\n" + this.defines), Pm.LogShaderCodeOnCompilationError) {
```

#### 530. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L9692` → after: `L9692`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R9692) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L9692)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/338.js#L9692) · [Before (L9692)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/338.js#L9692)

```diff
-           this._pipelineContext?._getVertexShaderCode() && ([ww, dw] = this._getShaderCodeAndErrorLine(this._pipelineContext._getVertexShaderCode(), this._compilationError, !1), ww && (Kw.d.Error("Vertex code:"), Kw.d.Error(ww))), this._pipelineContext?._getFragmentShaderCode() & … [truncated]
+           this._pipelineContext?._getVertexShaderCode() && ([mm, Hm] = this._getShaderCodeAndErrorLine(this._pipelineContext._getVertexShaderCode(), this._compilationError, !1), mm && (xm.c.Error("Vertex code:"), xm.c.Error(mm))), this._pipelineContext?._getFragmentShaderCode() & … [truncated]
```

#### 531. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L9694` → after: `L9694`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R9694) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L9694)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/338.js#L9694) · [Before (L9694)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/338.js#L9694)

```diff
-         Kw.d.Error("Error: " + this._compilationError);
+         xm.c.Error("Error: " + this._compilationError);
```

#### 532. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L9701` → after: `L9701`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R9701) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L9701)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/338.js#L9701) · [Before (L9701)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/338.js#L9701)

```diff
-         dw && (this._pipelineContext = dw, this._isReady = !0, ow()), sw ? (this._pipelineContext = null, sw.hasMoreFallbacks ? (this._allFallbacksProcessed = !1, Kw.d.Error("Trying next fallback."), this.defines = sw.reduce(this.defines, this), this._prepareEffect()) : (this._al … [truncated]
+         Hm && (this._pipelineContext = Hm, this._isReady = !0, Am()), dm ? (this._pipelineContext = null, dm.hasMoreFallbacks ? (this._allFallbacksProcessed = !1, xm.c.Error("Trying next fallback."), this.defines = dm.reduce(this.defines, this), this._prepareEffect()) : (this._al … [truncated]
```

#### 533. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L9861` → after: `L9861`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R9861) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L9861)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/338.js#L9861) · [Before (L9861)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/338.js#L9861)

```diff
-         this._refCount > 0 || this._isDisposed || (this._onReleaseEffectsObserver && (this._engine.onReleaseEffectsObservable.remove(this._onReleaseEffectsObserver), this._onReleaseEffectsObserver = null), this._pipelineContext && (0, vw.i)(this._pipelineContext), this._engine._r … [truncated]
+         this._refCount > 0 || this._isDisposed || (this._onReleaseEffectsObserver && (this._engine.onReleaseEffectsObservable.remove(this._onReleaseEffectsObserver), this._onReleaseEffectsObserver = null), this._pipelineContext && (0, Dm.m)(this._pipelineContext), this._engine._r … [truncated]
```

#### 534. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L9865` → after: `L9865`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R9865) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L9865)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/338.js#L9865) · [Before (L9865)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/338.js#L9865)

```diff
-         dw && (ow.e.GetShadersStore(sw)[`${ww}PixelShader`] = dw), xw && (ow.e.GetShadersStore(sw)[`${ww}VertexShader`] = xw)
+         Hm && (Am.e.GetShadersStore(dm)[`${mm}PixelShader`] = Hm), Um && (Am.e.GetShadersStore(dm)[`${mm}VertexShader`] = Um)
```

#### 535. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L9873` → after: `L9873`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R9873) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L9873)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/338.js#L9873) · [Before (L9873)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/338.js#L9873)

```diff
-   44255: (ww, dw, xw) => {
+   44547: (mm, Hm, Um) => {
```

#### 536. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L9875` → after: `L9875`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R9875) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L9875)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/338.js#L9875) · [Before (L9875)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/338.js#L9875)

```diff
-       b: () => sw
+       e: () => dm
```

#### 537. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L9896` → after: `L9896`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R9896) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L9896)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/338.js#L9896) · [Before (L9896)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/338.js#L9896)

```diff
-           const xw = this._mesh.Dxw();
+           const Um = this._mesh.xUm();
```

#### 538. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L9902-L9903` → after: `L9902-L9903`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R9902) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L9902-L9903)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/338.js#L9902-L9903) · [Before (L9902-L9903)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/338.js#L9902-L9903)

```diff
-                 else if (sw.txw)
-                 for (const ww of sw.txw) {
+                 else if (dm.DUm)
+                 for (const mm of dm.DUm) {
```

#### 539. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L9921` → after: `L9921`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R9921) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L9921)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/338.js#L9921) · [Before (L9921)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/338.js#L9921)

```diff
-   44100: (ww, dw, xw) => {
+   44394: (mm, Hm, Um) => {
```

#### 540. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L9924-L9925` → after: `L9924-L9925`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R9924) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L9924-L9925)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/338.js#L9924-L9925) · [Before (L9924-L9925)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/338.js#L9924-L9925)

```diff
-       h: () => yw,
-       k: () => Pw
+       e: () => Qm,
+       f: () => Km
```

#### 541. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L9927-L9930` → after: `L9927-L9930`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R9927) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L9927-L9930)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/338.js#L9927-L9930) · [Before (L9927-L9930)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/338.js#L9927-L9930)

```diff
-     var sw = xw(43790),
-       Kw = xw(43924),
-       ow = xw(43953),
-       vw = xw(44080);
+     var dm = Um(44105),
+       xm = Um(44226),
+       Am = Um(44250),
+       Dm = Um(44362);
```

#### 542. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L9935` → after: `L9935`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R9935) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L9935)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/338.js#L9935) · [Before (L9935)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/338.js#L9935)

```diff
-         Dxw: () => {},
+         xUm: () => {},
```

#### 543. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L9940-L9941` → after: `L9940-L9941`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R9940) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L9940-L9941)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/338.js#L9940-L9941) · [Before (L9940-L9941)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/338.js#L9940-L9941)

```diff
-       const sw = xw.bxw(),
-         Kw = dw.bxw();
+       const dm = Um.dUm(),
+         xm = Hm.dUm();
```

#### 544. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L9947` → after: `L9947`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R9947) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L9947)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/338.js#L9947) · [Before (L9947)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/338.js#L9947)

```diff
-       return (0, ow.g)(dw, Ww), Hw(ww, Ww, Sw), (0, ow.g)(Sw, xw), xw
+       return (0, Am.h)(Hm, Pm), hm(mm, Pm, Lm), (0, Am.h)(Lm, Um), Um
```

#### 545. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L9952-L9953` → after: `L9952-L9953`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R9952) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L9952-L9953)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/338.js#L9952-L9953) · [Before (L9952-L9953)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/338.js#L9952-L9953)

```diff
-       const sw = xw.bxw(),
-         Kw = dw.bxw();
+       const dm = Um.dUm(),
+         xm = Hm.dUm();
```

#### 546. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L9959` → after: `L9959`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R9959) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L9959)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/338.js#L9959) · [Before (L9959)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/338.js#L9959)

```diff
-       return (0, ow.o)(mw(ww, dw, sw), xw, sw), sw
+       return (0, Am.p)(am(mm, Hm, dm), Um, dm), dm
```

#### 547. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L9963` → after: `L9963`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R9963) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L9963)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/338.js#L9963) · [Before (L9963)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/338.js#L9963)

```diff
-       return (0, ow.g)(xw, Ww), (0, ow.o)(dw, Ww, Sw), Hw(ww, Sw, Ww), mw(ww, xw, Sw), (0, ow.o)(Ww, Sw, sw), sw
+       return (0, Am.h)(Um, Pm), (0, Am.p)(Hm, Pm, Lm), hm(mm, Lm, Pm), am(mm, Um, Lm), (0, Am.p)(Pm, Lm, dm), dm
```

#### 548. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L9967` → after: `L9967`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R9967) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L9967)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/338.js#L9967) · [Before (L9967)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/338.js#L9967)

```diff
-       return (0, ow.g)(xw, Ww), (0, ow.o)(dw, Ww, Sw), Hw(ww, Sw, Ww), Dw(ww, sw, Kw, Sw), (0, ow.o)(Ww, Sw, vw), vw
+       return (0, Am.h)(Um, Pm), (0, Am.p)(Hm, Pm, Lm), hm(mm, Lm, Pm), km(mm, dm, xm, Lm), (0, Am.p)(Pm, Lm, Dm), Dm
```

#### 549. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L9971` → after: `L9971`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R9971) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L9971)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/338.js#L9971) · [Before (L9971)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/338.js#L9971)

```diff
-       const xw = Cw.Dxw();
+       const Um = Fm.xUm();
```

#### 550. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L9998-L9999` → after: `L9998-L9999`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R9998) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L9998-L9999)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/338.js#L9998-L9999) · [Before (L9998-L9999)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/338.js#L9998-L9999)

```diff
-     const nw = vw.c,
-       Vw = sw.e,
+     const Nm = Dm.d,
+       sm = dm.b,
```

#### 551. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L10001` → after: `L10001`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R10001) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L10001)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/338.js#L10001) · [Before (L10001)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/338.js#L10001)

```diff
-       Nw = sw.e.prototype.setMatrix;
+       Mm = dm.b.prototype.setMatrix;
```

#### 552. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L10004` → after: `L10004`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R10004) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L10004)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/338.js#L10004) · [Before (L10004)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/338.js#L10004)

```diff
-       sw.e.prototype.setMatrix = Nw, Vw._setMatrixOverride = void 0, nw.prototype._updateMatrixForUniform = Iw, nw.prototype._updateMatrixForUniformOverride = void 0
+       dm.b.prototype.setMatrix = Mm, sm._setMatrixOverride = void 0, Nm.prototype._updateMatrixForUniform = pm, Nm.prototype._updateMatrixForUniformOverride = void 0
```

#### 553. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L10015` → after: `L10015`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R10015) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L10015)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/338.js#L10015) · [Before (L10015)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/338.js#L10015)

```diff
-   44073: (ww, dw, xw) => {
+   44358: (mm, Hm, Um) => {
```

#### 554. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L10017-L10018` → after: `L10017-L10018`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R10017) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L10017-L10018)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/338.js#L10017-L10018) · [Before (L10017-L10018)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/338.js#L10017-L10018)

```diff
-       e: () => Uw,
-       g: () => Aw
+       d: () => Zm,
+       f: () => om
```

#### 555. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L10020-L10025` → after: `L10020-L10025`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R10020) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L10020-L10025)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/338.js#L10020-L10025) · [Before (L10020-L10025)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/338.js#L10020-L10025)

```diff
-     var sw = xw(43968),
-       Kw = xw(43976),
-       ow = xw(43778),
-       vw = xw(44008),
-       Ow = xw(43944),
-       Ww = xw(43924);
+     var dm = Um(44259),
+       xm = Um(44264),
+       Am = Um(44085),
+       Dm = Um(44287),
+       Bm = Um(44246),
+       Pm = Um(44226);
```

#### 556. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L10063-L10064` → after: `L10063-L10064`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R10063) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L10063-L10064)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/338.js#L10063-L10064) · [Before (L10063-L10064)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/338.js#L10063-L10064)

```diff
-       const xw = Number.isNaN(ww) ? Cw : Math.max(ww, Cw),
-         sw = (0, Ow.e)(1e6 / xw, Sw[0][0], Sw[Sw.length - 1][0]);
+       const Um = Number.isNaN(mm) ? Fm : Math.max(mm, Fm),
+         dm = (0, Bm.c)(1e6 / Um, Lm[0][0], Lm[Lm.length - 1][0]);
```

#### 557. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L10069` → after: `L10069`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R10069) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L10069)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/338.js#L10069) · [Before (L10069)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/338.js#L10069)

```diff
-         Sw[ww][0] <= sw ? Kw = ww : ow = ww
+         Lm[mm][0] <= dm ? xm = mm : Am = mm
```

#### 558. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L10075-L10079` → after: `L10075-L10079`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R10075) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L10075-L10079)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/338.js#L10075-L10079) · [Before (L10075-L10079)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/338.js#L10075-L10079)

```diff
-         Nw = Ww.m.Lerp(new Ww.m(mw, Dw), new Ww.m(Mw, nw), Iw),
-         Pw = Ww.m.Normalize(new Ww.m(1, Yw)),
-         yw = Ww.m.Normalize(new Ww.m(1, Vw)),
-         Ew = Ww.m.Normalize(Ww.m.Lerp(Pw, yw, Iw)),
-         fw = (0, Ow.e)(dw, -150, Hw);
+         Mm = Pm.j.Lerp(new Pm.j(am, km), new Pm.j(Im, Nm), pm),
+         Km = Pm.j.Normalize(new Pm.j(1, Rm)),
+         Qm = Pm.j.Normalize(new Pm.j(1, sm)),
+         qm = Pm.j.Normalize(Pm.j.Lerp(Km, Qm, pm)),
+         cm = (0, Bm.c)(Hm, -150, hm);
```

#### 559. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L10084` → after: `L10084`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R10084) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L10084)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/338.js#L10084) · [Before (L10084)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/338.js#L10084)

```diff
-       return new Ww.q(pw / Tw, 1, (1 - pw - Tw) / Tw)
+       return new Pm.m(tm / jm, 1, (1 - tm - jm) / jm)
```

#### 560. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L10090-L10091` → after: `L10090-L10091`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R10090) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L10090-L10091)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/338.js#L10090-L10091) · [Before (L10090-L10091)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/338.js#L10090-L10091)

```diff
-       const xw = dw > 0 ? ww / dw : 10;
-       return (0, Ow.e)(xw, .1, 10)
+       const Um = Hm > 0 ? mm / Hm : 10;
+       return (0, Bm.c)(Um, .1, 10)
```

#### 561. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L10095-L10096` → after: `L10095-L10096`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R10095) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L10095-L10096)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/338.js#L10095-L10096) · [Before (L10095-L10096)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/338.js#L10095-L10096)

```diff
-       const xw = Ww.q.TransformNormal(ww, mw),
-         sw = Ww.q.TransformNormal(dw, mw),
+       const Um = Pm.m.TransformNormal(mm, am),
+         dm = Pm.m.TransformNormal(Hm, am),
```

#### 562. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L10100` → after: `L10100`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R10100) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L10100)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/338.js#L10100) · [Before (L10100)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/338.js#L10100)

```diff
-     const Mw = new Ww.q(.95047, 1, 1.08883),
+     const Im = new Pm.m(.95047, 1, 1.08883),
```

#### 563. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L10103-L10104` → after: `L10103-L10104`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R10103) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L10103-L10104)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/338.js#L10103-L10104) · [Before (L10103-L10104)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/338.js#L10103-L10104)

```diff
-       Iw = Ww.q.TransformNormal(new Ww.q(1, 1, 1), nw);
-     var Nw = xw(43997);
+       pm = Pm.m.TransformNormal(new Pm.m(1, 1, 1), Nm);
+     var Mm = Um(44282);
```

#### 564. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L10137` → after: `L10137`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R10137) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L10137)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/338.js#L10137) · [Before (L10137)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/338.js#L10137)

```diff
-           this._dirty = !0, this._tempColor = new vw.h(0, 0, 0, 0), this._globalCurve = new vw.h(0, 0, 0, 0), this._highlightsCurve = new vw.h(0, 0, 0, 0), this._midtonesCurve = new vw.h(0, 0, 0, 0), this._shadowsCurve = new vw.h(0, 0, 0, 0), this._positiveCurve = new vw.h(0, 0,  … [truncated]
+           this._dirty = !0, this._tempColor = new Dm.d(0, 0, 0, 0), this._globalCurve = new Dm.d(0, 0, 0, 0), this._highlightsCurve = new Dm.d(0, 0, 0, 0), this._midtonesCurve = new Dm.d(0, 0, 0, 0), this._shadowsCurve = new Dm.d(0, 0, 0, 0), this._positiveCurve = new Dm.d(0, 0,  … [truncated]
```

#### 565. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L10284` → after: `L10284`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R10284) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L10284)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/338.js#L10284) · [Before (L10284)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/338.js#L10284)

```diff
-           return Nw.e.Clone((() => new ww), this)
+           return Mm.b.Clone((() => new mm), this)
```

#### 566. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L10287` → after: `L10287`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R10287) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L10287)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/338.js#L10287) · [Before (L10287)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/338.js#L10287)

```diff
-           return Nw.e.Serialize(this)
+           return Mm.b.Serialize(this)
```

#### 567. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L10297` → after: `L10297`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R10297) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L10297)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/338.js#L10297) · [Before (L10297)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/338.js#L10297)

```diff
-         dw = [(0, Kw.z)()], xw = [(0, Kw.z)()], ow = [(0, Kw.z)()], Ow = [(0, Kw.z)()], Ww = [(0, Kw.z)()], Sw = [(0, Kw.z)()], Cw = [(0, Kw.z)()], Hw = [(0, Kw.z)()], bw = [(0, Kw.z)()], mw = [(0, Kw.z)()], Dw = [(0, Kw.z)()], Yw = [(0, Kw.z)()], (0, sw.h)(null, null, dw, {
+         Hm = [(0, xm.G)()], Um = [(0, xm.G)()], Am = [(0, xm.G)()], Bm = [(0, xm.G)()], Pm = [(0, xm.G)()], Lm = [(0, xm.G)()], Fm = [(0, xm.G)()], hm = [(0, xm.G)()], bm = [(0, xm.G)()], am = [(0, xm.G)()], km = [(0, xm.G)()], Rm = [(0, xm.G)()], (0, dm.h)(null, null, Hm, {
```

#### 568. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L10468` → after: `L10468`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R10468) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L10468)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/338.js#L10468) · [Before (L10468)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/338.js#L10468)

```diff
-     var fw = xw(43885);
+     var cm = Um(44196);
```

#### 569. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L10477` → after: `L10477`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R10477) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L10477)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/338.js#L10477) · [Before (L10477)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/338.js#L10477)

```diff
-     var Tw = xw(43959);
+     var jm = Um(44252);
```

#### 570. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L10538` → after: `L10538`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R10538) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L10538)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/338.js#L10538) · [Before (L10538)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/338.js#L10538)

```diff
-             this.colorCurves = (0, sw.j)(this, Bw, new yw), this._colorCurvesEnabled = ((0, sw.j)(this, Lw), (0, sw.j)(this, gw, !1)), this._colorGradingTexture = ((0, sw.j)(this, wd), (0, sw.j)(this, dd, void 0)), this._colorGradingEnabled = ((0, sw.j)(this, xd), (0, sw.j)(this, … [truncated]
+             this.colorCurves = (0, dm.i)(this, wm, new Qm), this._colorCurvesEnabled = ((0, dm.i)(this, Ym), (0, dm.i)(this, im, !1)), this._colorGradingTexture = ((0, dm.i)(this, mH), (0, dm.i)(this, HH, void 0)), this._colorGradingEnabled = ((0, dm.i)(this, UH), (0, dm.i)(this, … [truncated]
```

#### 571. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L10604` → after: `L10604`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R10604) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L10604)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/338.js#L10604) · [Before (L10604)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/338.js#L10604)

```diff
-             ww = Number.isNaN(ww) ? Cw : Math.max(ww, Cw), this._temperature !== ww && (this._temperature = ww, this._updateParameters())
+             mm = Number.isNaN(mm) ? Fm : Math.max(mm, Fm), this._temperature !== mm && (this._temperature = mm, this._updateParameters())
```

#### 572. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L10610` → after: `L10610`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R10610) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L10610)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/338.js#L10610) · [Before (L10610)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/338.js#L10610)

```diff
-             ww = (0, Ow.e)(ww, -150, Hw), this._tint !== ww && (this._tint = ww, this._updateParameters())
+             mm = (0, Bm.c)(mm, -150, hm), this._tint !== mm && (this._tint = mm, this._updateParameters())
```

#### 573. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L10698-L10699` → after: `L10698-L10699`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R10698) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L10698-L10699)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/338.js#L10698-L10699) · [Before (L10698-L10699)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/338.js#L10698-L10699)

```diff
-               const xw = 1 / (this.outputTextureWidth || ww.RY().getRenderWidth()),
-                 sw = 1 / (this.outputTextureHeight || ww.RY().getRenderHeight());
+               const Um = 1 / (this.outputTextureWidth || mm.JR().getRenderWidth()),
+                 dm = 1 / (this.outputTextureHeight || mm.JR().getRenderHeight());
```

#### 574. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L10701` → after: `L10701`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R10701) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L10701)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/338.js#L10701) · [Before (L10701)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/338.js#L10701)

```diff
-                 const Kw = null != dw ? dw : sw / xw;
+                 const xm = null != Hm ? Hm : dm / Um;
```

#### 575. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L10705` → after: `L10705`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R10705) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L10705)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/338.js#L10705) · [Before (L10705)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/338.js#L10705)

```diff
-                 vw = (0, fw.j)(vw, Ow, this.vignetteStretch), ow = (0, fw.j)(ow, Ow, this.vignetteStretch), ww.setFloat4("vignetteSettings1", vw, ow, -vw * this.vignetteCenterX, -ow * this.vignetteCenterY);
+                 Dm = (0, cm.h)(Dm, Bm, this.vignetteStretch), Am = (0, cm.h)(Am, Bm, this.vignetteStretch), mm.setFloat4("vignetteSettings1", Dm, Am, -Dm * this.vignetteCenterX, -Am * this.vignetteCenterY);
```

#### 576. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L10717` → after: `L10717`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R10717) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L10717)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/338.js#L10717) · [Before (L10717)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/338.js#L10717)

```diff
-             return Nw.e.Clone((() => new ww), this)
+             return Mm.b.Clone((() => new mm), this)
```

#### 577. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L10720` → after: `L10720`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R10720) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L10720)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/338.js#L10720) · [Before (L10720)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/338.js#L10720)

```diff
-             return Nw.e.Serialize(this)
+             return Mm.b.Serialize(this)
```

#### 578. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L10730` → after: `L10730`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R10730) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L10730)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/338.js#L10730) · [Before (L10730)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/338.js#L10730)

```diff
-           dw = [(0, Kw.j)()], xw = [(0, Kw.z)()], Sw = [(0, Kw.x)("colorGradingTexture")], mw = [(0, Kw.z)()], Dw = [(0, Kw.z)()], Yw = [(0, Kw.z)()], Mw = [(0, Kw.z)()], Pw = [(0, Kw.z)()], Tw = [(0, Kw.z)()], Uw = [(0, Kw.z)()], iw = [(0, Kw.z)()], aw = [(0, Kw.z)()], Aw = [(0, … [truncated]
+           Hm = [(0, xm.i)()], Um = [(0, xm.G)()], Lm = [(0, xm.y)("colorGradingTexture")], am = [(0, xm.G)()], km = [(0, xm.G)()], Rm = [(0, xm.G)()], Im = [(0, xm.G)()], Km = [(0, xm.G)()], jm = [(0, xm.G)()], Zm = [(0, xm.G)()], Cm = [(0, xm.G)()], nm = [(0, xm.G)()], om = [(0, … [truncated]
```

#### 579. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L11105` → after: `L11105`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R11105) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L11105)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/338.js#L11105) · [Before (L11105)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/338.js#L11105)

```diff
-       const dw = Nw.e.Parse((() => new Uw), ww, null, null);
+       const Hm = Mm.b.Parse((() => new Zm), mm, null, null);
```

#### 580. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L11110` → after: `L11110`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R11110) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L11110)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/338.js#L11110) · [Before (L11110)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/338.js#L11110)

```diff
-       iw || (iw = !0, Uw.Parse = aw, Nw.e._ImageProcessingConfigurationParser = aw, (0, Tw.g)("BABYLON.ImageProcessingConfiguration", Uw))
+       Cm || (Cm = !0, Zm.Parse = nm, Mm.b._ImageProcessingConfigurationParser = nm, (0, jm.g)("BABYLON.ImageProcessingConfiguration", Zm))
```

#### 581. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L11113` → after: `L11113`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R11113) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L11113)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/338.js#L11113) · [Before (L11113)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/338.js#L11113)

```diff
-   44196: (ww, dw, xw) => {
+   44490: (mm, Hm, Um) => {
```

#### 582. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L11117-L11127` → after: `L11117-L11127`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R11117) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L11117-L11127)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/338.js#L11117-L11127) · [Before (L11117-L11127)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/338.js#L11117-L11127)

```diff
-     var sw = xw(43968),
-       Kw = xw(43976),
-       ow = xw(44048),
-       vw = xw(43778),
-       Ow = xw(43780),
-       Ww = xw(44200),
-       Sw = xw(44080),
-       Cw = xw(43799),
-       Hw = xw(44144),
-       bw = xw(44215),
-       mw = xw(43997);
+     var dm = Um(44259),
+       xm = Um(44264),
+       Am = Um(44330),
+       Dm = Um(44085),
+       Bm = Um(44094),
+       Pm = Um(44496),
+       Lm = Um(44362),
+       Fm = Um(44114),
+       hm = Um(44442),
+       bm = Um(44509),
+       am = Um(44282);
```

#### 583. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L11133` → after: `L11133`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R11133) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L11133)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/338.js#L11133) · [Before (L11133)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/338.js#L11133)

```diff
-           this._func = (0, sw.j)(this, tw), this.reset()
+           this._func = (0, dm.i)(this, lm), this.reset()
```

#### 584. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L11214` → after: `L11214`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R11214) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L11214)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/338.js#L11214) · [Before (L11214)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/338.js#L11214)

```diff
-           mw.e.Clone((() => ww), this)
+           am.b.Clone((() => mm), this)
```

#### 585. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L11217` → after: `L11217`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R11217) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L11217)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/338.js#L11217) · [Before (L11217)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/338.js#L11217)

```diff
-           return mw.e.Serialize(this)
+           return am.b.Serialize(this)
```

#### 586. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L11220` → after: `L11220`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R11220) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L11220)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/338.js#L11220) · [Before (L11220)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/338.js#L11220)

```diff
-           mw.e.Parse((() => this), ww, dw, xw)
+           am.b.Parse((() => this), mm, Hm, Um)
```

#### 587. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L11224` → after: `L11224`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R11224) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L11224)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/338.js#L11224) · [Before (L11224)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/338.js#L11224)

```diff
-         dw = [(0, Kw.z)()], xw = [(0, Kw.z)()], ow = [(0, Kw.z)()], vw = [(0, Kw.z)()], Ow = [(0, Kw.z)()], Ww = [(0, Kw.z)()], Sw = [(0, Kw.z)()], Cw = [(0, Kw.z)()], Hw = [(0, Kw.z)()], bw = [(0, Kw.z)()], Dw = [(0, Kw.z)()], Yw = [(0, Kw.z)()], (0, sw.h)(ww, null, dw, {
+         Hm = [(0, xm.G)()], Um = [(0, xm.G)()], Am = [(0, xm.G)()], Dm = [(0, xm.G)()], Bm = [(0, xm.G)()], Pm = [(0, xm.G)()], Lm = [(0, xm.G)()], Fm = [(0, xm.G)()], hm = [(0, xm.G)()], bm = [(0, xm.G)()], km = [(0, xm.G)()], Rm = [(0, xm.G)()], (0, dm.h)(mm, null, Hm, {
```

#### 588. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L11352-L11354` → after: `L11352-L11354`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R11352) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L11352-L11354)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/338.js#L11352-L11354) · [Before (L11352-L11354)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/338.js#L11352-L11354)

```diff
-     var Yw = xw(44224),
-       tw = xw(43869),
-       Mw = xw(43831);
+     var Rm = Um(44516),
+       lm = Um(44176),
+       Im = Um(44136);
```

#### 589. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L11470` → after: `L11470`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R11470) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L11470)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/338.js#L11470) · [Before (L11470)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/338.js#L11470)

```diff
-           this._onDisposeObserver && this.Yxw.remove(this._onDisposeObserver), this._onDisposeObserver = this.Yxw.add(ww)
+           this._onDisposeObserver && this.AUm.remove(this._onDisposeObserver), this._onDisposeObserver = this.AUm.add(mm)
```

#### 590. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L11473` → after: `L11473`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R11473) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L11473)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/338.js#L11473) · [Before (L11473)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/338.js#L11473)

```diff
-           return this._onBindObservable || (this._onBindObservable = new vw.d), this._onBindObservable
+           return this._onBindObservable || (this._onBindObservable = new Dm.c), this._onBindObservable
```

#### 591. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L11479` → after: `L11479`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R11479) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L11479)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/338.js#L11479) · [Before (L11479)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/338.js#L11479)

```diff
-           return this._onUnBindObservable || (this._onUnBindObservable = new vw.d), this._onUnBindObservable
+           return this._onUnBindObservable || (this._onUnBindObservable = new Dm.c), this._onUnBindObservable
```

#### 592. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L11482` → after: `L11482`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R11482) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L11482)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/338.js#L11482) · [Before (L11482)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/338.js#L11482)

```diff
-           return this._onEffectCreatedObservable || (this._onEffectCreatedObservable = new vw.d), this._onEffectCreatedObservable
+           return this._onEffectCreatedObservable || (this._onEffectCreatedObservable = new Dm.c), this._onEffectCreatedObservable
```

#### 593. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L11546-L11547` → after: `L11546-L11547`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R11546) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L11546-L11547)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/338.js#L11546-L11547) · [Before (L11546-L11547)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/338.js#L11546-L11547)

```diff
-           const dw = this.Dxw().RY().getCaps().fragmentDepthSupported;
-           ww && !dw && Cw.d.Warn("Logarithmic depth has been requested for a material on a device that doesn't support it."), this._useLogarithmicDepth = ww && dw, this._markAllSubMeshesAsMiscDirty()
+           const Hm = this.xUm().JR().getCaps().fragmentDepthSupported;
+           mm && !Hm && Fm.c.Warn("Logarithmic depth has been requested for a material on a device that doesn't support it."), this._useLogarithmicDepth = mm && Hm, this._markAllSubMeshesAsMiscDirty()
```

#### 594. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L11563-L11565` → after: `L11563-L11565`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R11563) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L11563-L11565)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/338.js#L11563-L11565) · [Before (L11563-L11565)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/338.js#L11563-L11565)

```diff
-           this.customShaderNameResolve = (0, sw.j)(this, Gw), this.shadowDepthWrapper = null, this.allowShaderHotSwapping = !0, this._shaderLanguage = 0, this._forceGLSL = !1, this._useVertexPulling = !1, this.id = (0, sw.j)(this, Fw, void 0), this.uniqueId = ((0, sw.j)(this, Zw) … [truncated]
-           const Cw = xw || Ow.d.LastCreatedScene;
-           Cw && (this._scene = Cw, this._dirtyCallbacks = {}, this._forceGLSL = Ww, this._dirtyCallbacks[1] = this._markAllSubMeshesAsTexturesDirty.bind(this), this._dirtyCallbacks[2] = this._markAllSubMeshesAsLightsDirty.bind(this), this._dirtyCallbacks[4] = this._markAllSubMesh … [truncated]
+           this.customShaderNameResolve = (0, dm.i)(this, Wm), this.shadowDepthWrapper = null, this.allowShaderHotSwapping = !0, this._shaderLanguage = 0, this._forceGLSL = !1, this._useVertexPulling = !1, this.id = (0, dm.i)(this, Om, void 0), this.uniqueId = ((0, dm.i)(this, fm) … [truncated]
+           const Fm = Um || Bm.e.LastCreatedScene;
+           Fm && (this._scene = Fm, this._dirtyCallbacks = {}, this._forceGLSL = Pm, this._dirtyCallbacks[1] = this._markAllSubMeshesAsTexturesDirty.bind(this), this._dirtyCallbacks[2] = this._markAllSubMeshesAsLightsDirty.bind(this), this._dirtyCallbacks[4] = this._markAllSubMesh … [truncated]
```

#### 595. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L11568-L11569` → after: `L11568-L11569`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R11568) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L11568-L11569)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/338.js#L11568-L11569) · [Before (L11568-L11569)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/338.js#L11568-L11569)

```diff
-           const ww = this.Dxw().RY();
-           this._uniformBuffer?.dispose(), ww.isWebGPU && !this._forceGLSL ? (this._uniformBuffer = new Sw.c(ww, void 0, void 0, this.name, !0), this._shaderLanguage = 1) : this._uniformBuffer = new Sw.c(this._scene.RY(), void 0, void 0, this.name), this._uniformBufferLayoutBuilt  … [truncated]
+           const mm = this.xUm().JR();
+           this._uniformBuffer?.dispose(), mm.isWebGPU && !this._forceGLSL ? (this._uniformBuffer = new Lm.d(mm, void 0, void 0, this.name, !0), this._shaderLanguage = 1) : this._uniformBuffer = new Lm.d(this._scene.JR(), void 0, void 0, this.name), this._uniformBufferLayoutBuilt  … [truncated]
```

#### 596. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L11599` → after: `L11599`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R11599) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L11599)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/338.js#L11599) · [Before (L11599)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/338.js#L11599)

```diff
-         Dxw() {
+         xUm() {
```

#### 597. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L11640` → after: `L11640`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R11640) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L11640)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/338.js#L11640) · [Before (L11640)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/338.js#L11640)

```diff
-           const xw = this.Dxw().meshes;
+           const Um = this.xUm().meshes;
```

#### 598. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L11642-L11644` → after: `L11642-L11644`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R11642) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L11642-L11644)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/338.js#L11642-L11644) · [Before (L11642-L11644)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/338.js#L11642-L11644)

```diff
-             if (ww.txw)
-               for (const xw of ww.txw)
-                 if (xw.Uxw() === this)
+             if (mm.DUm)
+               for (const Um of mm.DUm)
+                 if (Um.pUm() === this)
```

#### 599. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L11650` → after: `L11650`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R11650) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L11650)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/338.js#L11650) · [Before (L11650)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/338.js#L11650)

```diff
-           const sw = this._scene.RY(),
+           const dm = this._scene.JR(),
```

#### 600. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L11666` → after: `L11666`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R11666) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L11666)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/338.js#L11666) · [Before (L11666)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/338.js#L11666)

```diff
-           this._useUBO ? this._needToBindSceneUbo = !0 : ww.setMatrix("view", this.Dxw().getViewMatrix())
+           this._useUBO ? this._needToBindSceneUbo = !0 : mm.setMatrix("view", this.xUm().getViewMatrix())
```

#### 601. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L11669` → after: `L11669`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R11669) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L11669)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/338.js#L11669) · [Before (L11669)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/338.js#L11669)

```diff
-           this._useUBO ? this._needToBindSceneUbo = !0 : (ww.setMatrix("viewProjection", this.Dxw().getTransformMatrix()), ww.setMatrix("projection", this.Dxw().getProjectionMatrix()), ww.setMatrix("inverseProjection", this.Dxw().getInverseProjectionMatrix()))
+           this._useUBO ? this._needToBindSceneUbo = !0 : (mm.setMatrix("viewProjection", this.xUm().getTransformMatrix()), mm.setMatrix("projection", this.xUm().getProjectionMatrix()), mm.setMatrix("inverseProjection", this.xUm().getInverseProjectionMatrix()))
```

#### 602. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L11676-L11677` → after: `L11676-L11677`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R11676) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L11676-L11677)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/338.js#L11676-L11677) · [Before (L11676-L11677)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/338.js#L11676-L11677)

```diff
-           if (this._scene._cachedMaterial = this, this._needToBindSceneUbo && dw && (this._needToBindSceneUbo = !1, (0, Yw.u)(dw, this.Dxw().getSceneUniformBuffer()), this._scene.finalizeSceneUbo()), this._scene._cachedVisibility = ww ? ww.visibility : 1, this._onBindObservable & … [truncated]
-             const ww = this._scene.RY();
+           if (this._scene._cachedMaterial = this, this._needToBindSceneUbo && Hm && (this._needToBindSceneUbo = !1, (0, Rm.x)(Hm, this.xUm().getSceneUniformBuffer()), this._scene.finalizeSceneUbo()), this._scene._cachedVisibility = mm ? mm.visibility : 1, this._onBindObservable & … [truncated]
+             const mm = this._scene.JR();
```

#### 603. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L11681` → after: `L11681`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R11681) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L11681)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/338.js#L11681) · [Before (L11681)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/338.js#L11681)

```diff
-             const ww = this._scene.RY();
+             const mm = this._scene.JR();
```

#### 604. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L11685` → after: `L11685`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R11685) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L11685)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/338.js#L11685) · [Before (L11685)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/338.js#L11685)

```diff
-             const ww = this._scene.RY();
+             const mm = this._scene.JR();
```

#### 605. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L11691` → after: `L11691`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R11691) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L11691)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/338.js#L11691) · [Before (L11691)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/338.js#L11691)

```diff
-             this._scene.RY().setDepthFunction(this._cachedDepthFunctionState)
+             this._scene.JR().setDepthFunction(this._cachedDepthFunctionState)
```

#### 606. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L11694` → after: `L11694`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R11694) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L11694)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/338.js#L11694) · [Before (L11694)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/338.js#L11694)

```diff
-             this._scene.RY().setDepthWrite(this._cachedDepthWriteState)
+             this._scene.JR().setDepthWrite(this._cachedDepthWriteState)
```

#### 607. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L11697` → after: `L11697`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R11697) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L11697)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/338.js#L11697) · [Before (L11697)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/338.js#L11697)

```diff
-             this._scene.RY().setColorWrite(this._cachedColorWriteState)
+             this._scene.JR().setColorWrite(this._cachedColorWriteState)
```

#### 608. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L11737` → after: `L11737`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R11737) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L11737)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/338.js#L11737) · [Before (L11737)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/338.js#L11737)

```diff
-             ow = this.Dxw(),
+             Am = this.xUm(),
```

#### 609. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L11741` → after: `L11741`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R11741) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L11741)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/338.js#L11741) · [Before (L11741)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/338.js#L11741)

```diff
-             if (!this._scene || !this._scene.RY()) return;
+             if (!this._scene || !this._scene.JR()) return;
```

#### 610. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L11746` → after: `L11746`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R11746) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L11746)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/338.js#L11746) · [Before (L11746)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/338.js#L11746)

```diff
-               if (ww.txw) {
+               if (mm.DUm) {
```

#### 611. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L11766` → after: `L11766`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R11766) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L11766)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/338.js#L11766) · [Before (L11766)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/338.js#L11766)

```diff
-           this.Dxw().blockMaterialDirtyMechanism || this._blockDirtyMechanism || (ww._DirtyCallbackArray.length = 0, dw & ww.ImageProcessingDirtyFlag && ww._DirtyCallbackArray.push(ww._ImageProcessingDirtyCallBack), dw & ww.TextureDirtyFlag && ww._DirtyCallbackArray.push(ww._Text … [truncated]
+           this.xUm().blockMaterialDirtyMechanism || this._blockDirtyMechanism || (mm._DirtyCallbackArray.length = 0, Hm & mm.ImageProcessingDirtyFlag && mm._DirtyCallbackArray.push(mm._ImageProcessingDirtyCallBack), Hm & mm.TextureDirtyFlag && mm._DirtyCallbackArray.push(mm._Text … [truncated]
```

#### 612. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L11769` → after: `L11769`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R11769) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L11769)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/338.js#L11769) · [Before (L11769)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/338.js#L11769)

```diff
-           const ww = this.Dxw().meshes;
+           const mm = this.xUm().meshes;
```

#### 613. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L11771-L11772` → after: `L11771-L11772`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R11771) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L11771-L11772)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/338.js#L11771-L11772) · [Before (L11771-L11772)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/338.js#L11771-L11772)

```diff
-             if (dw.txw)
-               for (const ww of dw.txw) ww.Uxw() === this && ww.resetDrawCache()
+             if (Hm.DUm)
+               for (const mm of Hm.DUm) mm.pUm() === this && mm.resetDrawCache()
```

#### 614. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L11775` → after: `L11775`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R11775) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L11775)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/338.js#L11775) · [Before (L11775)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/338.js#L11775)

```diff
-           const dw = this.Dxw();
+           const Hm = this.xUm();
```

#### 615. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L11779-L11781` → after: `L11779-L11781`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R11779) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L11779-L11781)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/338.js#L11779-L11781) · [Before (L11779-L11781)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/338.js#L11779-L11781)

```diff
-             if (sw.txw)
-               for (const xw of sw.txw) {
-                 if ((xw.Uxw() || (dw._hasDefaultMaterial ? dw.defaultMaterial : null)) === this)
+             if (dm.DUm)
+               for (const Um of dm.DUm) {
+                 if ((Um.pUm() || (Hm._hasDefaultMaterial ? Hm.defaultMaterial : null)) === this)
```

#### 616. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L11786-L11787` → after: `L11786-L11787`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R11786) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L11786-L11787)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/338.js#L11786-L11787) · [Before (L11786-L11787)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/338.js#L11786-L11787)

```diff
-           if (this.Dxw().blockMaterialDirtyMechanism || this._blockDirtyMechanism) return;
-           const ww = this.Dxw().enablePrePassRenderer();
+           if (this.xUm().blockMaterialDirtyMechanism || this._blockDirtyMechanism) return;
+           const mm = this.xUm().enablePrePassRenderer();
```

#### 617. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L11826` → after: `L11826`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R11826) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L11826)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/338.js#L11826) · [Before (L11826)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/338.js#L11826)

```diff
-             this.Yxw.add((() => {
+             this.AUm.add((() => {
```

#### 618. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L11835` → after: `L11835`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R11835) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L11835)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/338.js#L11835) · [Before (L11835)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/338.js#L11835)

```diff
-           const sw = this.Dxw();
+           const dm = this.xUm();
```

#### 619. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L11849` → after: `L11849`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R11849) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L11849)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/338.js#L11849) · [Before (L11849)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/338.js#L11849)

```diff
-           this._uniformBuffer.dispose(), this._drawWrapper.effect && (this._storeEffectOnSubMeshes || this._drawWrapper.effect.dispose(), this._drawWrapper.effect = null), this.metadata = null, this.Yxw.notifyObservers(this), this.Yxw.clear(), this._onBindObservable && this._onBi … [truncated]
+           this._uniformBuffer.dispose(), this._drawWrapper.effect && (this._storeEffectOnSubMeshes || this._drawWrapper.effect.dispose(), this._drawWrapper.effect = null), this.metadata = null, this.AUm.notifyObservers(this), this.AUm.clear(), this._onBindObservable && this._onBi … [truncated]
```

#### 620. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L11856-L11857` → after: `L11856-L11857`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R11856) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L11856-L11857)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/338.js#L11856-L11857) · [Before (L11856-L11857)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/338.js#L11856-L11857)

```diff
-             if (ww.txw && xw)
-               for (const sw of ww.txw) {
+             if (mm.DUm && Um)
+               for (const dm of mm.DUm) {
```

#### 621. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L11869` → after: `L11869`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R11869) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L11869)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/338.js#L11869) · [Before (L11869)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/338.js#L11869)

```diff
-           const ww = mw.e.Serialize(this);
+           const mm = am.b.Serialize(this);
```

#### 622. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L11881` → after: `L11881`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R11881) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L11881)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/338.js#L11881) · [Before (L11881)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/338.js#L11881)

```diff
-             if ("BABYLON.PBRMaterial" === dw.customType && dw.overloadedAlbedo && (dw.customType = "BABYLON.LegacyPBRMaterial", !BABYLON.LegacyPBRMaterial)) return Cw.d.Error("Your scene is trying to load a legacy version of the PBRMaterial, please, include it from the materials  … [truncated]
+             if ("BABYLON.PBRMaterial" === Hm.customType && Hm.overloadedAlbedo && (Hm.customType = "BABYLON.LegacyPBRMaterial", !BABYLON.LegacyPBRMaterial)) return Fm.c.Error("Your scene is trying to load a legacy version of the PBRMaterial, please, include it from the materials  … [truncated]
```

#### 623. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L11883` → after: `L11883`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R11883) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L11883)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/338.js#L11883) · [Before (L11883)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/338.js#L11883)

```diff
-           const Kw = ow.d.Instantiate(dw.customType).Parse(dw, xw, sw);
+           const xm = Am.g.Instantiate(Hm.customType).Parse(Hm, Um, dm);
```

#### 624. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L11892` → after: `L11892`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R11892) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L11892)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/338.js#L11892) · [Before (L11892)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/338.js#L11892)

```diff
-                 const ww = ow.d.Instantiate("BABYLON." + Kw);
+                 const mm = Am.g.Instantiate("BABYLON." + xm);
```

#### 625. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L11900` → after: `L11900`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R11900) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L11900)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/338.js#L11900) · [Before (L11900)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/338.js#L11900)

```diff
-         dw = [(0, Kw.z)()], xw = [(0, Kw.z)()], Mw = [(0, Kw.z)()], nw = [(0, Kw.z)()], Vw = [(0, Kw.z)()], Iw = [(0, Kw.z)()], Nw = [(0, Kw.z)()], Pw = [(0, Kw.z)("alpha")], yw = [(0, Kw.z)("backFaceCulling")], Ew = [(0, Kw.z)("textureRepetitionMode")], fw = [(0, Kw.z)("textureR … [truncated]
+         Hm = [(0, xm.G)()], Um = [(0, xm.G)()], Im = [(0, xm.G)()], Nm = [(0, xm.G)()], sm = [(0, xm.G)()], pm = [(0, xm.G)()], Mm = [(0, xm.G)()], Km = [(0, xm.G)("alpha")], Qm = [(0, xm.G)("backFaceCulling")], qm = [(0, xm.G)("textureRepetitionMode")], cm = [(0, xm.G)("textureR … [truncated]
```

#### 626. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L12271` → after: `L12271`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R12271) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L12271)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/338.js#L12271) · [Before (L12271)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/338.js#L12271)

```diff
-       })(), ww.TriangleFillMode = 0, ww.WireFrameFillMode = 1, ww.PointFillMode = 2, ww.PointListDrawMode = 3, ww.LineListDrawMode = 4, ww.LineLoopDrawMode = 5, ww.LineStripDrawMode = 6, ww.TriangleStripDrawMode = 7, ww.TriangleFanDrawMode = 8, ww.ClockWiseSideOrientation = 0, ww … [truncated]
+       })(), mm.TriangleFillMode = 0, mm.WireFrameFillMode = 1, mm.PointFillMode = 2, mm.PointListDrawMode = 3, mm.LineListDrawMode = 4, mm.LineLoopDrawMode = 5, mm.LineStripDrawMode = 6, mm.TriangleStripDrawMode = 7, mm.TriangleFanDrawMode = 8, mm.ClockWiseSideOrientation = 0, mm … [truncated]
```

#### 627. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L12281` → after: `L12281`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R12281) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L12281)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/338.js#L12281) · [Before (L12281)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/338.js#L12281)

```diff
-   44241: (ww, dw, xw) => {
+   44529: (mm, Hm, Um) => {
```

#### 628. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L12283` → after: `L12283`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R12283) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L12283)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/338.js#L12283) · [Before (L12283)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/338.js#L12283)

```diff
-       b: () => Kw
+       e: () => xm
```

#### 629. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L12285` → after: `L12285`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R12285) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L12285)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/338.js#L12285) · [Before (L12285)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/338.js#L12285)

```diff
-     var sw = xw(43849);
+     var dm = Um(44157);
```

#### 630. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L12291` → after: `L12291`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R12291) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L12291)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/338.js#L12291) · [Before (L12291)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/338.js#L12291)

```diff
-         this._DiffuseTextureEnabled !== ww && (this._DiffuseTextureEnabled = ww, sw.c.MarkAllMaterialsAsDirty(1))
+         this._DiffuseTextureEnabled !== mm && (this._DiffuseTextureEnabled = mm, dm.e.MarkAllMaterialsAsDirty(1))
```

#### 631. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L12297` → after: `L12297`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R12297) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L12297)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/338.js#L12297) · [Before (L12297)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/338.js#L12297)

```diff
-         this._BaseWeightTextureEnabled !== ww && (this._BaseWeightTextureEnabled = ww, sw.c.MarkAllMaterialsAsDirty(1))
+         this._BaseWeightTextureEnabled !== mm && (this._BaseWeightTextureEnabled = mm, dm.e.MarkAllMaterialsAsDirty(1))
```

#### 632. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L12303` → after: `L12303`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R12303) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L12303)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/338.js#L12303) · [Before (L12303)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/338.js#L12303)

```diff
-         this._BaseDiffuseRoughnessTextureEnabled !== ww && (this._BaseDiffuseRoughnessTextureEnabled = ww, sw.c.MarkAllMaterialsAsDirty(1))
+         this._BaseDiffuseRoughnessTextureEnabled !== mm && (this._BaseDiffuseRoughnessTextureEnabled = mm, dm.e.MarkAllMaterialsAsDirty(1))
```

#### 633. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L12309` → after: `L12309`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R12309) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L12309)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/338.js#L12309) · [Before (L12309)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/338.js#L12309)

```diff
-         this._DetailTextureEnabled !== ww && (this._DetailTextureEnabled = ww, sw.c.MarkAllMaterialsAsDirty(1))
+         this._DetailTextureEnabled !== mm && (this._DetailTextureEnabled = mm, dm.e.MarkAllMaterialsAsDirty(1))
```

#### 634. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L12315` → after: `L12315`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R12315) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L12315)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/338.js#L12315) · [Before (L12315)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/338.js#L12315)

```diff
-         this._DecalMapEnabled !== ww && (this._DecalMapEnabled = ww, sw.c.MarkAllMaterialsAsDirty(1))
+         this._DecalMapEnabled !== mm && (this._DecalMapEnabled = mm, dm.e.MarkAllMaterialsAsDirty(1))
```

#### 635. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L12321` → after: `L12321`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R12321) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L12321)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/338.js#L12321) · [Before (L12321)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/338.js#L12321)

```diff
-         this._AmbientTextureEnabled !== ww && (this._AmbientTextureEnabled = ww, sw.c.MarkAllMaterialsAsDirty(1))
+         this._AmbientTextureEnabled !== mm && (this._AmbientTextureEnabled = mm, dm.e.MarkAllMaterialsAsDirty(1))
```

#### 636. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L12327` → after: `L12327`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R12327) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L12327)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/338.js#L12327) · [Before (L12327)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/338.js#L12327)

```diff
-         this._OpacityTextureEnabled !== ww && (this._OpacityTextureEnabled = ww, sw.c.MarkAllMaterialsAsDirty(1))
+         this._OpacityTextureEnabled !== mm && (this._OpacityTextureEnabled = mm, dm.e.MarkAllMaterialsAsDirty(1))
```

#### 637. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L12333` → after: `L12333`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R12333) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L12333)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/338.js#L12333) · [Before (L12333)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/338.js#L12333)

```diff
-         this._ReflectionTextureEnabled !== ww && (this._ReflectionTextureEnabled = ww, sw.c.MarkAllMaterialsAsDirty(1))
+         this._ReflectionTextureEnabled !== mm && (this._ReflectionTextureEnabled = mm, dm.e.MarkAllMaterialsAsDirty(1))
```

#### 638. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L12339` → after: `L12339`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R12339) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L12339)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/338.js#L12339) · [Before (L12339)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/338.js#L12339)

```diff
-         this._EmissiveTextureEnabled !== ww && (this._EmissiveTextureEnabled = ww, sw.c.MarkAllMaterialsAsDirty(1))
+         this._EmissiveTextureEnabled !== mm && (this._EmissiveTextureEnabled = mm, dm.e.MarkAllMaterialsAsDirty(1))
```

#### 639. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L12345` → after: `L12345`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R12345) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L12345)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/338.js#L12345) · [Before (L12345)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/338.js#L12345)

```diff
-         this._SpecularTextureEnabled !== ww && (this._SpecularTextureEnabled = ww, sw.c.MarkAllMaterialsAsDirty(1))
+         this._SpecularTextureEnabled !== mm && (this._SpecularTextureEnabled = mm, dm.e.MarkAllMaterialsAsDirty(1))
```

#### 640. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L12351` → after: `L12351`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R12351) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L12351)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/338.js#L12351) · [Before (L12351)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/338.js#L12351)

```diff
-         this._BumpTextureEnabled !== ww && (this._BumpTextureEnabled = ww, sw.c.MarkAllMaterialsAsDirty(1))
+         this._BumpTextureEnabled !== mm && (this._BumpTextureEnabled = mm, dm.e.MarkAllMaterialsAsDirty(1))
```

#### 641. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L12357` → after: `L12357`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R12357) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L12357)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/338.js#L12357) · [Before (L12357)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/338.js#L12357)

```diff
-         this._LightmapTextureEnabled !== ww && (this._LightmapTextureEnabled = ww, sw.c.MarkAllMaterialsAsDirty(1))
+         this._LightmapTextureEnabled !== mm && (this._LightmapTextureEnabled = mm, dm.e.MarkAllMaterialsAsDirty(1))
```

#### 642. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L12363` → after: `L12363`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R12363) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L12363)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/338.js#L12363) · [Before (L12363)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/338.js#L12363)

```diff
-         this._RefractionTextureEnabled !== ww && (this._RefractionTextureEnabled = ww, sw.c.MarkAllMaterialsAsDirty(1))
+         this._RefractionTextureEnabled !== mm && (this._RefractionTextureEnabled = mm, dm.e.MarkAllMaterialsAsDirty(1))
```

#### 643. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L12369` → after: `L12369`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R12369) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L12369)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/338.js#L12369) · [Before (L12369)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/338.js#L12369)

```diff
-         this._ColorGradingTextureEnabled !== ww && (this._ColorGradingTextureEnabled = ww, sw.c.MarkAllMaterialsAsDirty(1))
+         this._ColorGradingTextureEnabled !== mm && (this._ColorGradingTextureEnabled = mm, dm.e.MarkAllMaterialsAsDirty(1))
```

#### 644. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L12375` → after: `L12375`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R12375) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L12375)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/338.js#L12375) · [Before (L12375)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/338.js#L12375)

```diff
-         this._FresnelEnabled !== ww && (this._FresnelEnabled = ww, sw.c.MarkAllMaterialsAsDirty(4))
+         this._FresnelEnabled !== mm && (this._FresnelEnabled = mm, dm.e.MarkAllMaterialsAsDirty(4))
```

#### 645. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L12381` → after: `L12381`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R12381) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L12381)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/338.js#L12381) · [Before (L12381)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/338.js#L12381)

```diff
-         this._ClearCoatTextureEnabled !== ww && (this._ClearCoatTextureEnabled = ww, sw.c.MarkAllMaterialsAsDirty(1))
+         this._ClearCoatTextureEnabled !== mm && (this._ClearCoatTextureEnabled = mm, dm.e.MarkAllMaterialsAsDirty(1))
```

#### 646. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L12387` → after: `L12387`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R12387) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L12387)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/338.js#L12387) · [Before (L12387)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/338.js#L12387)

```diff
-         this._ClearCoatBumpTextureEnabled !== ww && (this._ClearCoatBumpTextureEnabled = ww, sw.c.MarkAllMaterialsAsDirty(1))
+         this._ClearCoatBumpTextureEnabled !== mm && (this._ClearCoatBumpTextureEnabled = mm, dm.e.MarkAllMaterialsAsDirty(1))
```

#### 647. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L12393` → after: `L12393`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R12393) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L12393)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/338.js#L12393) · [Before (L12393)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/338.js#L12393)

```diff
-         this._ClearCoatTintTextureEnabled !== ww && (this._ClearCoatTintTextureEnabled = ww, sw.c.MarkAllMaterialsAsDirty(1))
+         this._ClearCoatTintTextureEnabled !== mm && (this._ClearCoatTintTextureEnabled = mm, dm.e.MarkAllMaterialsAsDirty(1))
```

#### 648. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L12399` → after: `L12399`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R12399) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L12399)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/338.js#L12399) · [Before (L12399)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/338.js#L12399)

```diff
-         this._SheenTextureEnabled !== ww && (this._SheenTextureEnabled = ww, sw.c.MarkAllMaterialsAsDirty(1))
+         this._SheenTextureEnabled !== mm && (this._SheenTextureEnabled = mm, dm.e.MarkAllMaterialsAsDirty(1))
```

#### 649. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L12405` → after: `L12405`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R12405) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L12405)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/338.js#L12405) · [Before (L12405)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/338.js#L12405)

```diff
-         this._AnisotropicTextureEnabled !== ww && (this._AnisotropicTextureEnabled = ww, sw.c.MarkAllMaterialsAsDirty(1))
+         this._AnisotropicTextureEnabled !== mm && (this._AnisotropicTextureEnabled = mm, dm.e.MarkAllMaterialsAsDirty(1))
```

#### 650. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L12411` → after: `L12411`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R12411) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L12411)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/338.js#L12411) · [Before (L12411)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/338.js#L12411)

```diff
-         this._ThicknessTextureEnabled !== ww && (this._ThicknessTextureEnabled = ww, sw.c.MarkAllMaterialsAsDirty(1))
+         this._ThicknessTextureEnabled !== mm && (this._ThicknessTextureEnabled = mm, dm.e.MarkAllMaterialsAsDirty(1))
```

#### 651. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L12417` → after: `L12417`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R12417) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L12417)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/338.js#L12417) · [Before (L12417)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/338.js#L12417)

```diff
-         this._RefractionIntensityTextureEnabled !== ww && (this._RefractionIntensityTextureEnabled = ww, sw.c.MarkAllMaterialsAsDirty(1))
+         this._RefractionIntensityTextureEnabled !== mm && (this._RefractionIntensityTextureEnabled = mm, dm.e.MarkAllMaterialsAsDirty(1))
```

#### 652. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L12423` → after: `L12423`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R12423) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L12423)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/338.js#L12423) · [Before (L12423)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/338.js#L12423)

```diff
-         this._TranslucencyIntensityTextureEnabled !== ww && (this._TranslucencyIntensityTextureEnabled = ww, sw.c.MarkAllMaterialsAsDirty(1))
+         this._TranslucencyIntensityTextureEnabled !== mm && (this._TranslucencyIntensityTextureEnabled = mm, dm.e.MarkAllMaterialsAsDirty(1))
```

#### 653. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L12429` → after: `L12429`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R12429) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L12429)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/338.js#L12429) · [Before (L12429)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/338.js#L12429)

```diff
-         this._TranslucencyColorTextureEnabled !== ww && (this._TranslucencyColorTextureEnabled = ww, sw.c.MarkAllMaterialsAsDirty(1))
+         this._TranslucencyColorTextureEnabled !== mm && (this._TranslucencyColorTextureEnabled = mm, dm.e.MarkAllMaterialsAsDirty(1))
```

#### 654. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L12435` → after: `L12435`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R12435) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L12435)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/338.js#L12435) · [Before (L12435)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/338.js#L12435)

```diff
-         this._IridescenceTextureEnabled !== ww && (this._IridescenceTextureEnabled = ww, sw.c.MarkAllMaterialsAsDirty(1))
+         this._IridescenceTextureEnabled !== mm && (this._IridescenceTextureEnabled = mm, dm.e.MarkAllMaterialsAsDirty(1))
```

#### 655. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L12440` → after: `L12440`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R12440) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L12440)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/338.js#L12440) · [Before (L12440)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/338.js#L12440)

```diff
-   44224: (ww, dw, xw) => {
+   44516: (mm, Hm, Um) => {
```

#### 656. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L12448` → after: `L12447-L12448`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R12447) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L12447-L12448)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/338.js#L12447-L12448) · [Before (L12448)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/338.js#L12448)

```diff
-       N: () => kw,
+       O: () => bm,
+       P: () => rm,
```

#### 657. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L12450-L12453` → after: `L12450-L12454`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R12450) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L12450-L12454)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/338.js#L12450-L12454) · [Before (L12450-L12453)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/338.js#L12450-L12453)

```diff
-       S: () => Aw,
-       W: () => aw,
-       Y: () => nw,
-       cb: () => Qw,
+       V: () => om,
+       Z: () => nm,
+       bb: () => Nm,
+       d: () => Cm,
+       db: () => Zm,
```

#### 658. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L12457-L12458` → after: `L12457`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R12457) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L12457)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/338.js#L12457) · [Before (L12457-L12458)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/338.js#L12457-L12458)

```diff
-       i: () => Hw,
-       j: () => Mw,
+       h: () => hm,
```

#### 659. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L12460` → after: `L12459-L12460`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R12459) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L12459-L12460)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/338.js#L12459-L12460) · [Before (L12460)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/338.js#L12460)

```diff
-       m: () => fw,
+       l: () => Im,
+       n: () => cm,
```

#### 660. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L12462-L12465` → after: `L12462-L12463`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R12462) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L12462-L12463)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/338.js#L12462-L12463) · [Before (L12462-L12465)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/338.js#L12462-L12465)

```diff
-       q: () => Ww,
-       qb: () => Gw,
-       s: () => Yw,
-       sb: () => Fw,
+       pb: () => fm,
+       r: () => Pm,
```

#### 661. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L12467-L12469` → after: `L12465-L12469`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R12465) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L12465-L12469)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/338.js#L12465-L12469) · [Before (L12467-L12469)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/338.js#L12467-L12469)

```diff
-       u: () => tw,
-       w: () => Vw,
-       y: () => Tw
+       v: () => Rm,
+       wb: () => Om,
+       x: () => lm,
+       yb: () => km,
+       z: () => sm
```

#### 662. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L12471-L12475` → after: `L12471-L12475`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R12471) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L12471-L12475)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/338.js#L12471-L12475) · [Before (L12471-L12475)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/338.js#L12471-L12475)

```diff
-     var sw = xw(43799),
-       Kw = xw(43780),
-       ow = xw(44147),
-       vw = xw(44233),
-       Ow = xw(44241);
+     var dm = Um(44114),
+       xm = Um(44094),
+       Am = Um(44449),
+       Dm = Um(44525),
+       Bm = Um(44529);
```

#### 663. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L12480` → after: `L12480`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R12480) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L12480)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/338.js#L12480) · [Before (L12480)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/338.js#L12480)

```diff
-         1 === ww.mode && sw.d.Error("Logarithmic depth is not compatible with orthographic cameras!", 20), dw.setFloat("logarithmicDepthConstant", 2 / (Math.log(ww.maxZ + 1) / Math.LN2))
+         1 === mm.mode && dm.c.Error("Logarithmic depth is not compatible with orthographic cameras!", 20), Hm.setFloat("logarithmicDepthConstant", 2 / (Math.log(mm.maxZ + 1) / Math.LN2))
```

#### 664. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L12499` → after: `L12499`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R12499) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L12499)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/338.js#L12499) · [Before (L12499)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/338.js#L12499)

```diff
-       xw && ww.fogEnabled && (!dw || dw.applyFog) && 0 !== ww.fogMode && (xw.setFloat4("vFogInfos", ww.fogMode, ww.fogStart, ww.fogEnd, ww.fogDensity), sw ? (ww.fogColor.toLinearSpaceToRef(Sw, ww.RY().useExactSrgbConversions), xw.setColor3("vFogColor", Sw)) : xw.setColor3("vFogCo … [truncated]
+       Um && mm.fogEnabled && (!Hm || Hm.applyFog) && 0 !== mm.fogMode && (Um.setFloat4("vFogInfos", mm.fogMode, mm.fogStart, mm.fogEnd, mm.fogDensity), dm ? (mm.fogColor.toLinearSpaceToRef(Lm, mm.JR().useExactSrgbConversions), Um.setColor3("vFogColor", Lm)) : Um.setColor3("vFogCo … [truncated]
```

#### 665. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L12510-L12511` → after: `L12510-L12511`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R12510) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L12510-L12511)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/338.js#L12510-L12511) · [Before (L12510-L12511)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/338.js#L12510-L12511)

```diff
-       if (vw > 0 && Kw.d.LastCreatedEngine) {
-         const Ow = Kw.d.LastCreatedEngine.getCaps().maxVertexAttribs,
+       if (Dm > 0 && xm.e.LastCreatedEngine) {
+         const Bm = xm.e.LastCreatedEngine.getCaps().maxVertexAttribs,
```

#### 666. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L12520` → after: `L12520`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R12520) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L12520)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/338.js#L12520) · [Before (L12520)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/338.js#L12520)

```diff
-         for (let xw = 0; xw < vw; xw++) Sw && ww.push("position" + xw), Cw && ww.push("normal" + xw), Hw && ww.push("tangent" + xw), bw && ww.push("uv_" + xw), mw && ww.push("uv2_" + xw), Dw && ww.push("color" + xw), ww.length > Ow && sw.d.Error("Cannot add more vertex attributes … [truncated]
+         for (let Um = 0; Um < Dm; Um++) Lm && mm.push("position" + Um), Fm && mm.push("normal" + Um), hm && mm.push("tangent" + Um), bm && mm.push("uv_" + Um), am && mm.push("uv2_" + Um), km && mm.push("color" + Um), mm.length > Bm && dm.c.Error("Cannot add more vertex attributes … [truncated]
```

#### 667. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L12547` → after: `L12547`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R12547) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L12547)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/338.js#L12547) · [Before (L12547)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/338.js#L12547)

```diff
-       if (ww.texturesEnabled && Kw && Ow.b.ReflectionTextureEnabled) {
+       if (mm.texturesEnabled && xm && Bm.e.ReflectionTextureEnabled) {
```

#### 668. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L12591` → after: `L12591`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R12591) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L12591)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/338.js#L12591) · [Before (L12591)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/338.js#L12591)

```diff
-           ow && (dw.setMatrices("mBones", ow), xw && ww.Dxw().prePassRenderer && ww.Dxw().prePassRenderer.getIndex(2) && (xw.previousBones[ww.uniqueId] || (xw.previousBones[ww.uniqueId] = ow.slice()), dw.setMatrices("mPreviousBones", xw.previousBones[ww.uniqueId]), sw = ow, xw.pr … [truncated]
+           Am && (Hm.setMatrices("mBones", Am), Um && mm.xUm().prePassRenderer && mm.xUm().prePassRenderer.getIndex(2) && (Um.previousBones[mm.uniqueId] || (Um.previousBones[mm.uniqueId] = Am.slice()), Hm.setMatrices("mPreviousBones", Um.previousBones[mm.uniqueId]), dm = Am, Um.pr … [truncated]
```

#### 669. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L12607` → after: `L12607`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R12607) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L12607)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/338.js#L12607) · [Before (L12607)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/338.js#L12607)

```diff
-         Pw(dw.lightSources[vw], vw, ww, xw, "boolean" === typeof sw ? sw : sw.SPECULARTERM, dw.receiveShadows)
+         Km(Hm.lightSources[Dm], Dm, mm, Um, "boolean" === typeof dm ? dm : dm.SPECULARTERM, Hm.receiveShadows)
```

#### 670. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L12658` → after: `L12658`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R12658) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L12658)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/338.js#L12658) · [Before (L12658)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/338.js#L12658)

```diff
-         const xw = ww.RY().getCaps().maxUniformBuffersPerShaderStage;
+         const Um = mm.JR().getCaps().maxUniformBuffersPerShaderStage;
```

#### 671. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L12674-L12675` → after: `L12674-L12675`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R12674) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L12674-L12675)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/338.js#L12674-L12675) · [Before (L12674-L12675)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/338.js#L12674-L12675)

```diff
-           ow || (ow = new Set, Ew.set(ww, ow)), ow.has(Kw) || (ow.add(Kw), sw.d.Warn(`maxSimultaneousLights is ${dw} but this engine supports at most ${xw} simultaneous lights. Each light declares its own uniform buffer in the vertex shader, so the ${Kw} lights affecting this mes … [truncated]
-         }(ww.RY(), Ow, ow, Math.min(dw.lightSources.length, Ow));
+           Am || (Am = new Set, qm.set(mm, Am)), Am.has(xm) || (Am.add(xm), dm.c.Warn(`maxSimultaneousLights is ${Hm} but this engine supports at most ${Um} simultaneous lights. Each light declares its own uniform buffer in the vertex shader, so the ${xm} lights affecting this mes … [truncated]
+         }(mm.JR(), Bm, Am, Math.min(Hm.lightSources.length, Bm));
```

#### 672. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L12683` → after: `L12683`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R12683) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L12683)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/338.js#L12683) · [Before (L12683)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/338.js#L12683)

```diff
-       const Hw = ww.RY().getCaps();
+       const hm = mm.JR().getCaps();
```

#### 673. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L12691` → after: `L12691`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R12691) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L12691)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/338.js#L12691) · [Before (L12691)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/338.js#L12691)

```diff
-       if (dw && Ow.b.ReflectionTextureEnabled) {
+       if (Hm && Bm.e.ReflectionTextureEnabled) {
```

#### 674. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L12693-L12694` → after: `L12693-L12694`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R12693) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L12693-L12694)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/338.js#L12693-L12694) · [Before (L12693-L12694)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/338.js#L12693-L12694)

```diff
-         xw._needNormals = !0, xw.REFLECTION = !0, xw.GAMMAREFLECTION = dw.gammaSpace, xw.RGBDREFLECTION = dw.isRGBD, xw.LODINREFLECTIONALPHA = dw.lodLevelInAlpha, xw.LINEARSPECULARREFLECTION = dw.linearSpecularLOD, xw.USEIRRADIANCEMAP = !1, xw.LODBASEDMICROSFURACE = ww.RY().getCa … [truncated]
-         const vw = ww.RY();
+         Um._needNormals = !0, Um.REFLECTION = !0, Um.GAMMAREFLECTION = Hm.gammaSpace, Um.RGBDREFLECTION = Hm.isRGBD, Um.LODINREFLECTIONALPHA = Hm.lodLevelInAlpha, Um.LINEARSPECULARREFLECTION = Hm.linearSpecularLOD, Um.USEIRRADIANCEMAP = !1, Um.LODBASEDMICROSFURACE = mm.JR().getCa … [truncated]
+         const Dm = mm.JR();
```

#### 675. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L12730` → after: `L12730`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R12730) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L12730)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/338.js#L12730) · [Before (L12730)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/338.js#L12730)

```diff
-         case ow.d.FALLOFF_GLTF:
+         case Am.c.FALLOFF_GLTF:
```

#### 676. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L12733` → after: `L12733`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R12733) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L12733)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/338.js#L12733) · [Before (L12733)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/338.js#L12733)

```diff
-         case ow.d.FALLOFF_PHYSICAL:
+         case Am.c.FALLOFF_PHYSICAL:
```

#### 677. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L12736` → after: `L12736`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R12736) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L12736)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/338.js#L12736) · [Before (L12736)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/338.js#L12736)

```diff
-         case ow.d.FALLOFF_STANDARD:
+         case Am.c.FALLOFF_STANDARD:
```

#### 678. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L12746` → after: `L12746`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R12746) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L12746)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/338.js#L12746) · [Before (L12746)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/338.js#L12746)

```diff
-       xw.lightmapMode != ow.d.LIGHTMAP_DEFAULT ? (Ow.lightmapMode = !0, Kw["LIGHTMAPEXCLUDED" + sw] = !0, Kw["LIGHTMAPNOSPECULAR" + sw] = xw.lightmapMode == ow.d.LIGHTMAP_SHADOWSONLY) : (Kw["LIGHTMAPEXCLUDED" + sw] = !1, Kw["LIGHTMAPNOSPECULAR" + sw] = !1)
+       Um.lightmapMode != Am.c.LIGHTMAP_DEFAULT ? (Bm.lightmapMode = !0, xm["LIGHTMAPEXCLUDED" + dm] = !0, xm["LIGHTMAPNOSPECULAR" + dm] = Um.lightmapMode == Am.c.LIGHTMAP_SHADOWSONLY) : (xm["LIGHTMAPEXCLUDED" + dm] = !1, xm["LIGHTMAPNOSPECULAR" + dm] = !1)
```

#### 679. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L12763` → after: `L12763`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R12763) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L12763)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/338.js#L12763) · [Before (L12763)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/338.js#L12763)

```diff
-       !1 !== ow && (Ww = (0, vw.i)(xw, ww, sw)), sw.DEPTHPREPASS !== !dw.getColorWrite() && (sw.DEPTHPREPASS = !sw.DEPTHPREPASS, Ww = !0), sw.INSTANCES !== Kw && (sw.INSTANCES = Kw, Ww = !0), sw.THIN_INSTANCES !== Ow && (sw.THIN_INSTANCES = Ow, Ww = !0), Ww && sw.markAsUnprocesse … [truncated]
+       !1 !== Am && (Pm = (0, Dm.e)(Um, mm, dm)), dm.DEPTHPREPASS !== !Hm.getColorWrite() && (dm.DEPTHPREPASS = !dm.DEPTHPREPASS, Pm = !0), dm.INSTANCES !== xm && (dm.INSTANCES = xm, Pm = !0), dm.THIN_INSTANCES !== Bm && (dm.THIN_INSTANCES = Bm, Pm = !0), Pm && dm.markAsUnprocesse … [truncated]
```

#### 680. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L12776` → after: `L12776`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R12776) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L12776)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/338.js#L12776) · [Before (L12776)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/338.js#L12776)

```diff
-       for (let sw = 1; sw <= 6; ++sw) dw["UV" + sw] = !!dw._needUVs && ww.isVerticesDataPresent(`uv${1===sw?"":sw}`);
+       for (let dm = 1; dm <= 6; ++dm) Hm["UV" + dm] = !!Hm._needUVs && mm.isVerticesDataPresent(`uv${1===dm?"":dm}`);
```

#### 681. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L12788` → after: `L12788`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R12788) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L12788)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/338.js#L12788) · [Before (L12788)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/338.js#L12788)

```diff
-             const Kw = ww.Dxw(),
+             const xm = mm.xUm(),
```

#### 682. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L12798` → after: `L12798`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R12798) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L12798)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/338.js#L12798) · [Before (L12798)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/338.js#L12798)

```diff
-               const xw = Kw.RY().getCaps().maxVertexUniformVectors;
+               const Um = xm.JR().getCaps().maxVertexUniformVectors;
```

#### 683. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L12801` → after: `L12801`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R12801) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L12801)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/338.js#L12801) · [Before (L12801)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/338.js#L12801)

```diff
-                   ow = vw ? uw : qw,
+                   Am = Dm ? Tm : um,
```

#### 684. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L12803` → after: `L12803`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R12803) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L12803)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/338.js#L12803) · [Before (L12803)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/338.js#L12803)

```diff
-                 (Kw > Ow || vw && 3 * Kw > xw) && (lw.add(ww.skeleton), sw.d.Warn(`Skeleton "${ww.skeleton.name}": ${ww.skeleton.bones.length} bones stored as vertex uniforms use ${Kw} of ~${Ow} usable uniform vectors${vw?" (multiview)":""} on a device reporting ${xw}. This can e … [truncated]
+                 (xm > Bm || Dm && 3 * xm > Um) && (Sm.add(mm.skeleton), dm.c.Warn(`Skeleton "${mm.skeleton.name}": ${mm.skeleton.bones.length} bones stored as vertex uniforms use ${xm} of ~${Bm} usable uniform vectors${Dm?" (multiview)":""} on a device reporting ${Um}. This can e … [truncated]
```

#### 685. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L12827` → after: `L12827`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R12827) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L12827)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/338.js#L12827) · [Before (L12827)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/338.js#L12827)

```diff
-       dw.ORDER_INDEPENDENT_TRANSPARENCY = ww.useOrderIndependentTransparency && xw, dw.ORDER_INDEPENDENT_TRANSPARENCY_16BITS = !ww.RY().getCaps().textureFloatLinearFiltering, sw === dw.ORDER_INDEPENDENT_TRANSPARENCY && Kw === dw.ORDER_INDEPENDENT_TRANSPARENCY_16BITS || dw.markAsU … [truncated]
+       Hm.ORDER_INDEPENDENT_TRANSPARENCY = mm.useOrderIndependentTransparency && Um, Hm.ORDER_INDEPENDENT_TRANSPARENCY_16BITS = !mm.JR().getCaps().textureFloatLinearFiltering, dm === Hm.ORDER_INDEPENDENT_TRANSPARENCY && xm === Hm.ORDER_INDEPENDENT_TRANSPARENCY_16BITS || Hm.markAsU … [truncated]
```

#### 686. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L12930` → after: `L12930`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R12930) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L12930)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/338.js#L12930) · [Before (L12930)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/338.js#L12930)

```diff
-   44264: (ww, dw, xw) => {
+   44557: (mm, Hm, Um) => {
```

#### 687. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L12932` → after: `L12932`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R12932) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L12932)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/338.js#L12932) · [Before (L12932)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/338.js#L12932)

```diff
-       d: () => ow
+       e: () => Am
```

#### 688. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L12934` → after: `L12934`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R12934) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L12934)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/338.js#L12934) · [Before (L12934)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/338.js#L12934)

```diff
-     var sw, Kw = xw(43924);
+     var dm, xm = Um(44226);
```

#### 689. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L12964` → after: `L12964`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R12964) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L12964)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/338.js#L12964) · [Before (L12964)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/338.js#L12964)

```diff
-           void 0 !== ww && (Kw += `#define ${vw.define}\n#define ${vw.defineIndex} ${ww}\n`)
+           void 0 !== mm && (xm += `#define ${Dm.define}\n#define ${Dm.defineIndex} ${mm}\n`)
```

#### 690. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L12966` → after: `L12966`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R12966) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L12966)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/338.js#L12966) · [Before (L12966)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/338.js#L12966)

```diff
-         sw.objectIdIsRedFormat && (Kw += "#define PREPASS_OBJECT_ID_R8\n"), sw._defines = Kw + `#define SCENE_MRT_COUNT ${dw.length}\n`
+         dm.objectIdIsRedFormat && (xm += "#define PREPASS_OBJECT_ID_R8\n"), dm._defines = xm + `#define SCENE_MRT_COUNT ${Hm.length}\n`
```

#### 691. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L13000-L13001` → after: `L13000-L13001`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R13000) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L13000-L13001)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/338.js#L13000-L13001) · [Before (L13000-L13001)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/338.js#L13000-L13001)

```diff
-           if (xw.txw)
-             for (const dw of xw.txw) dw._removeDrawWrapper(ww)
+           if (Um.DUm)
+             for (const Hm of Um.DUm) Hm._removeDrawWrapper(mm)
```

#### 692. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L13021-L13022` → after: `L13021-L13022`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R13021) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L13021-L13022)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/338.js#L13021-L13022) · [Before (L13021-L13022)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/338.js#L13021-L13022)

```diff
-         const Ow = xw.Dxw(),
-           Ww = Ow.RY();
+         const Bm = Um.xUm(),
+           Pm = Bm.JR();
```

#### 693. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L13029` → after: `L13029`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R13029) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L13029)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/338.js#L13029) · [Before (L13029)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/338.js#L13029)

```diff
-             if (!Number.isInteger(sw) || sw < 0 || sw > xw) throw new Error(`Invalid geometry object ID ${sw} for mesh "${ww.name}". Object IDs must be integers between 0 and 0x${xw.toString(16).toUpperCase()}.`);
+             if (!Number.isInteger(dm) || dm < 0 || dm > Um) throw new Error(`Invalid geometry object ID ${dm} for mesh "${mm.name}". Object IDs must be integers between 0 and 0x${Um.toString(16).toUpperCase()}.`);
```

#### 694. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L13032` → after: `L13032`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R13032) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L13032)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/338.js#L13032) · [Before (L13032)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/338.js#L13032)

```diff
-           else if (sw > ww) throw new Error(`Invalid geometry object ID ${sw} for mesh "${xw.name}". Object IDs must be integers between 0 and 0x${ww.toString(16).toUpperCase()}.`);
+           else if (dm > mm) throw new Error(`Invalid geometry object ID ${dm} for mesh "${Um.name}". Object IDs must be integers between 0 and 0x${mm.toString(16).toUpperCase()}.`);
```

#### 695. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L13038` → after: `L13038`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R13038) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L13038)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/338.js#L13038) · [Before (L13038)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/338.js#L13038)

```diff
-             if (!Number.isInteger(xw) || xw < 0 || xw > 255 || 0 !== xw && 0 === (63 & xw)) throw new Error(`Invalid geometry mesh-blending tag ${xw} for mesh "${ww.name}". Tags must be 0 or contain a group ID between 1 and 63.`);
+             if (!Number.isInteger(Um) || Um < 0 || Um > 255 || 0 !== Um && 0 === (63 & Um)) throw new Error(`Invalid geometry mesh-blending tag ${Um} for mesh "${mm.name}". Tags must be 0 or contain a group ID between 1 and 63.`);
```

#### 696. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L13046` → after: `L13046`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R13046) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L13046)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/338.js#L13046) · [Before (L13046)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/338.js#L13046)

```diff
-           if (ww[xw.uniqueId] || (ww[xw.uniqueId] = sw.clone(), vw.previousWorldMatrices[xw.uniqueId] = sw.clone()), Kw[xw.uniqueId] !== Ww.frameId && (vw.previousWorldMatrices[xw.uniqueId].tdw(ww[xw.uniqueId]), Kw[xw.uniqueId] = Ww.frameId), ww[xw.uniqueId].tdw(sw), -1 === vw.la … [truncated]
+           if (mm[Um.uniqueId] || (mm[Um.uniqueId] = dm.clone(), Dm.previousWorldMatrices[Um.uniqueId] = dm.clone()), xm[Um.uniqueId] !== Pm.frameId && (Dm.previousWorldMatrices[Um.uniqueId].LHm(mm[Um.uniqueId]), xm[Um.uniqueId] = Pm.frameId), mm[Um.uniqueId].LHm(dm), -1 === Dm.la … [truncated]
```

#### 697. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L13160` → after: `L13160`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R13160) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L13160)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/338.js#L13160) · [Before (L13160)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/338.js#L13160)

```diff
-   44249: (ww, dw, xw) => {
+   44538: (mm, Hm, Um) => {
```

#### 698. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L13162` → after: `L13162`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R13162) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L13162)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/338.js#L13162) · [Before (L13162)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/338.js#L13162)

```diff
-       c: () => ow
+       b: () => Am
```

#### 699. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L13164-L13165` → after: `L13164-L13165`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R13164) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L13164-L13165)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/338.js#L13164-L13165) · [Before (L13164-L13165)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/338.js#L13164-L13165)

```diff
-     var sw = xw(43924),
-       Kw = xw(44196);
+     var dm = Um(44226),
+       xm = Um(44490);
```

#### 700. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L13175` → after: `L13175`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R13175) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L13175)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/338.js#L13175) · [Before (L13175)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/338.js#L13175)

```diff
-         return !!ww && (!this._storeEffectOnSubMeshes || (!ww.txw || 0 === ww.txw.length || this.isReadyForSubMesh(ww, ww.txw[0], dw)))
+         return !!mm && (!this._storeEffectOnSubMeshes || (!mm.DUm || 0 === mm.DUm.length || this.isReadyForSubMesh(mm, mm.DUm[0], Hm)))
```

#### 701. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L13179` → after: `L13179`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R13179) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L13179)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/338.js#L13179) · [Before (L13179)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/338.js#L13179)

```diff
-         return !(this.checkReadyOnEveryCall || !ww.effect || !dw || dw._renderId !== this.Dxw().getRenderId())
+         return !(this.checkReadyOnEveryCall || !mm.effect || !Hm || Hm._renderId !== this.xUm().getRenderId())
```

#### 702. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L13188` → after: `L13188`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R13188) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L13188)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/338.js#L13188) · [Before (L13188)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/338.js#L13188)

```diff
-         dw && this.bindForSubMesh(ww, dw, dw.txw[0])
+         Hm && this.bindForSubMesh(mm, Hm, Hm.DUm[0])
```

#### 703. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L13193` → after: `L13193`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R13193) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L13193)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/338.js#L13193) · [Before (L13193)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/338.js#L13193)

```diff
-         super._afterBind(ww, dw, xw), this.Dxw()._cachedEffect = dw, xw ? xw._drawWrapper._forceRebindOnNextCall = !1 : this._drawWrapper._forceRebindOnNextCall = !1
+         super._afterBind(mm, Hm, Um), this.xUm()._cachedEffect = Hm, Um ? Um._drawWrapper._forceRebindOnNextCall = !1 : this._drawWrapper._forceRebindOnNextCall = !1
```

#### 704. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L13204` → after: `L13204`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R13204) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L13204)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/338.js#L13204) · [Before (L13204)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/338.js#L13204)

```diff
-   44187: (ww, dw, xw) => {
+   44484: (mm, Hm, Um) => {
```

#### 705. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L13208-L13213` → after: `L13208-L13213`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R13208) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L13208-L13213)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/338.js#L13208-L13213) · [Before (L13208-L13213)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/338.js#L13208-L13213)

```diff
-     var sw = xw(43968),
-       Kw = xw(43976),
-       ow = xw(44064),
-       vw = xw(44044),
-       Ow = xw(44008),
-       Ww = xw(44091);
+     var dm = Um(44259),
+       xm = Um(44264),
+       Am = Um(44351),
+       Dm = Um(44323),
+       Bm = Um(44287),
+       Pm = Um(44380);
```

#### 706. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L13225-L13226` → after: `L13225-L13226`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R13225) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L13225-L13226)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/338.js#L13225-L13226) · [Before (L13225-L13226)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/338.js#L13225-L13226)

```diff
-           const Kw = dw.RY();
-           this.currentViewProjection.updateFlag !== dw.getTransformMatrix().updateFlag ? (this._lastUpdateFrameId = Kw.frameId, this.previousViewProjection.tdw(this.currentViewProjection), this.currentViewProjection.tdw(dw.getTransformMatrix())) : this._lastUpdateFrameId !== Kw.f … [truncated]
+           const xm = Hm.JR();
+           this.currentViewProjection.updateFlag !== Hm.getTransformMatrix().updateFlag ? (this._lastUpdateFrameId = xm.frameId, this.previousViewProjection.LHm(this.currentViewProjection), this.currentViewProjection.LHm(Hm.getTransformMatrix())) : this._lastUpdateFrameId !== xm.f … [truncated]
```

#### 707. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L13324-L13330` → after: `L13324-L13330`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R13324) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L13324-L13330)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/338.js#L13324-L13330) · [Before (L13324-L13330)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/338.js#L13324-L13330)

```diff
-     var Hw = xw(44073),
-       bw = xw(44196),
-       mw = xw(44249),
-       Dw = xw(44241),
-       Yw = xw(44255),
-       tw = xw(43837),
-       Mw = xw(43801);
+     var hm = Um(44358),
+       bm = Um(44490),
+       am = Um(44538),
+       km = Um(44529),
+       Rm = Um(44547),
+       lm = Um(44139),
+       Im = Um(44116);
```

#### 708. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L13334` → after: `L13334`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R13334) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L13334)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/338.js#L13334) · [Before (L13334)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/338.js#L13334)

```diff
-         this._plugins = [], this._activePlugins = [], this._activePluginsForExtraEvents = [], this._material = ww, this._scene = ww.Dxw(), this._engine = this._scene.RY()
+         this._plugins = [], this._activePlugins = [], this._activePluginsForExtraEvents = [], this._material = mm, this._scene = mm.xUm(), this._engine = this._scene.JR()
```

#### 709. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L13339` → after: `L13339`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R13339) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L13339)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/338.js#L13339) · [Before (L13339)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/338.js#L13339)

```diff
-         if (this._material._uniformBufferLayoutBuilt && (this._material.resetDrawCache(), this._material._createUniformBuffer()), !ww.isCompatible(this._material.shaderLanguage)) throw `The plugin "${ww.name}" can't be added to the material "${this._material.name}" because the pl … [truncated]
+         if (this._material._uniformBufferLayoutBuilt && (this._material.resetDrawCache(), this._material._createUniformBuffer()), !mm.isCompatible(this._material.shaderLanguage)) throw `The plugin "${mm.name}" can't be added to the material "${this._material.name}" because the pl … [truncated]
```

#### 710. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L13439` → after: `L13439`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R13439) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L13439)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/338.js#L13439) · [Before (L13439)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/338.js#L13439)

```diff
-                             ww = `${dw.type}f`
+                             mm = `${Hm.type}f`
```

#### 711. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L13441-L13442` → after: `L13441-L13442`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R13441) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L13441-L13442)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/338.js#L13441-L13442) · [Before (L13441-L13442)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/338.js#L13441-L13442)

```diff
-                         this._uboDeclaration += sw > 0 ? `uniform ${dw.name}: array<${ww}, ${sw}>;\n` : `uniform ${dw.name}: ${ww};\n`
-                       } else this._uboDeclaration += `${dw.type} ${dw.name}${sw>0?`[${sw}]`:""};\n`
+                         this._uboDeclaration += dm > 0 ? `uniform ${Hm.name}: array<${mm}, ${dm}>;\n` : `uniform ${Hm.name}: ${mm};\n`
+                       } else this._uboDeclaration += `${Hm.type} ${Hm.name}${dm>0?`[${dm}]`:""};\n`
```

#### 712. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L13484` → after: `L13484`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R13484) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L13484)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/338.js#L13484) · [Before (L13484)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/338.js#L13484)

```diff
-               }), ow.isFragment = "fragment" === xw, (0, tw.g)(Ow, ow, (ww => Ow = ww))), Kw += Ow + "\n")
+               }), Am.isFragment = "fragment" === Um, (0, lm.h)(Bm, Am, (mm => Bm = mm))), xm += Bm + "\n")
```

#### 713. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L13521` → after: `L13521`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R13521) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L13521)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/338.js#L13521) · [Before (L13521)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/338.js#L13521)

```diff
-     var Nw = xw(43997);
+     var Mm = Um(44282);
```

#### 714. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L13543` → after: `L13543`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R13543) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L13543)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/338.js#L13543) · [Before (L13543)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/338.js#L13543)

```diff
-           this.name = (0, sw.j)(this, Ow, void 0), this.priority = ((0, sw.j)(this, Ww), (0, sw.j)(this, Sw, 500)), this.resolveIncludes = ((0, sw.j)(this, Cw), (0, sw.j)(this, Hw, !1)), this.registerForExtraEvents = ((0, sw.j)(this, bw), (0, sw.j)(this, mw, !1)), this.doNotSeria … [truncated]
+           this.name = (0, dm.i)(this, Bm, void 0), this.priority = ((0, dm.i)(this, Pm), (0, dm.i)(this, Lm, 500)), this.resolveIncludes = ((0, dm.i)(this, Fm), (0, dm.i)(this, hm, !1)), this.registerForExtraEvents = ((0, dm.i)(this, bm), (0, dm.i)(this, am, !1)), this.doNotSeria … [truncated]
```

#### 715. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L13591` → after: `L13591`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R13591) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L13591)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/338.js#L13591) · [Before (L13591)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/338.js#L13591)

```diff
-           Nw.e.Clone((() => ww), this)
+           Mm.b.Clone((() => mm), this)
```

#### 716. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L13594` → after: `L13594`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R13594) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L13594)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/338.js#L13594) · [Before (L13594)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/338.js#L13594)

```diff
-           return Nw.e.Serialize(this)
+           return Mm.b.Serialize(this)
```

#### 717. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L13597` → after: `L13597`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R13597) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L13597)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/338.js#L13597) · [Before (L13597)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/338.js#L13597)

```diff
-           Nw.e.Parse((() => this), ww, dw, xw)
+           Mm.b.Parse((() => this), mm, Hm, Um)
```

#### 718. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L13601` → after: `L13601`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R13601) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L13601)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/338.js#L13601) · [Before (L13601)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/338.js#L13601)

```diff
-         dw = [(0, Kw.z)()], xw = [(0, Kw.z)()], ow = [(0, Kw.z)()], vw = [(0, Kw.z)()], (0, sw.h)(null, null, dw, {
+         Hm = [(0, xm.G)()], Um = [(0, xm.G)()], Am = [(0, xm.G)()], Dm = [(0, xm.G)()], (0, dm.h)(null, null, Hm, {
```

#### 719. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L13661` → after: `L13661`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R13661) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L13661)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/338.js#L13661) · [Before (L13661)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/338.js#L13661)

```diff
-     var yw = xw(44224);
+     var Qm = Um(44516);
```

#### 720. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L13684` → after: `L13684`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R13684) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L13684)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/338.js#L13684) · [Before (L13684)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/338.js#L13684)

```diff
-           return (0, sw.d)(this, dw, "f")
+           return (0, dm.c)(this, Hm, "f")
```

#### 721. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L13687` → after: `L13687`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R13687) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L13687)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/338.js#L13687) · [Before (L13687)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/338.js#L13687)

```diff
-           (0, sw.f)(this, dw, ww, "f")
+           (0, dm.d)(this, Hm, mm, "f")
```

#### 722. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L13690` → after: `L13690`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R13690) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L13690)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/338.js#L13690) · [Before (L13690)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/338.js#L13690)

```diff
-           return (0, sw.d)(this, xw, "f")
+           return (0, dm.c)(this, Um, "f")
```

#### 723. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L13693` → after: `L13693`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R13693) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L13693)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/338.js#L13693) · [Before (L13693)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/338.js#L13693)

```diff
-           (0, sw.f)(this, xw, ww, "f")
+           (0, dm.d)(this, Um, mm, "f")
```

#### 724. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L13696` → after: `L13696`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R13696) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L13696)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/338.js#L13696) · [Before (L13696)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/338.js#L13696)

```diff
-           return (0, sw.d)(this, ow, "f")
+           return (0, dm.c)(this, Am, "f")
```

#### 725. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L13699` → after: `L13699`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R13699) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L13699)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/338.js#L13699) · [Before (L13699)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/338.js#L13699)

```diff
-           (0, sw.f)(this, ow, ww, "f")
+           (0, dm.d)(this, Am, mm, "f")
```

#### 726. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L13709` → after: `L13709`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R13709) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L13709)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/338.js#L13709) · [Before (L13709)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/338.js#L13709)

```diff
-           super(ww, "DetailMap", 140, new Ew, Kw), this._texture = null, dw.set(this, (0, sw.j)(this, Yw, void 0)), this.diffuseBlendLevel = ((0, sw.j)(this, tw), (0, sw.j)(this, Mw, 1)), this.roughnessBlendLevel = ((0, sw.j)(this, nw), (0, sw.j)(this, Vw, 1)), this.bumpLevel = ( … [truncated]
+           super(mm, "DetailMap", 140, new qm, xm), this._texture = null, Hm.set(this, (0, dm.i)(this, Rm, void 0)), this.diffuseBlendLevel = ((0, dm.i)(this, lm), (0, dm.i)(this, Im, 1)), this.roughnessBlendLevel = ((0, dm.i)(this, Nm), (0, dm.i)(this, sm, 1)), this.bumpLevel = ( … [truncated]
```

#### 727. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L13712` → after: `L13712`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R13712) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L13712)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/338.js#L13712) · [Before (L13712)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/338.js#L13712)

```diff
-           return !this._isEnabled || !(ww._areTexturesDirty && dw.texturesEnabled && xw.getCaps().standardDerivatives && this._texture && Dw.b.DetailTextureEnabled && !this._texture.isReady())
+           return !this._isEnabled || !(mm._areTexturesDirty && Hm.texturesEnabled && Um.getCaps().standardDerivatives && this._texture && km.e.DetailTextureEnabled && !this._texture.isReady())
```

#### 728. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L13717-L13718` → after: `L13717-L13718`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R13717) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L13717-L13718)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/338.js#L13717-L13718) · [Before (L13717-L13718)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/338.js#L13717-L13718)

```diff
-             const xw = dw.RY();
-             ww._areTexturesDirty && (xw.getCaps().standardDerivatives && this._texture && Dw.b.DetailTextureEnabled && this._isEnabled ? ((0, yw.Y)(this._texture, ww, "DETAIL"), ww.DETAIL_NORMALBLENDMETHOD = this._normalBlendMethod) : ww.DETAIL = !1)
+             const Um = Hm.JR();
+             mm._areTexturesDirty && (Um.getCaps().standardDerivatives && this._texture && km.e.DetailTextureEnabled && this._isEnabled ? ((0, Qm.bb)(this._texture, mm, "DETAIL"), mm.DETAIL_NORMALBLENDMETHOD = this._normalBlendMethod) : mm.DETAIL = !1)
```

#### 729. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L13724` → after: `L13724`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R13724) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L13724)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/338.js#L13724) · [Before (L13724)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/338.js#L13724)

```diff
-           ww.useUbo && xw && ww.isSync || this._texture && Dw.b.DetailTextureEnabled && (ww.updateFloat4("vDetailInfos", this._texture.coordinatesIndex, this.diffuseBlendLevel, this.bumpLevel, this.roughnessBlendLevel), (0, yw.w)(this._texture, ww, "detail")), dw.texturesEnabled  … [truncated]
+           mm.useUbo && Um && mm.isSync || this._texture && km.e.DetailTextureEnabled && (mm.updateFloat4("vDetailInfos", this._texture.coordinatesIndex, this.diffuseBlendLevel, this.bumpLevel, this.roughnessBlendLevel), (0, Qm.z)(this._texture, mm, "detail")), Hm.texturesEnabled  … [truncated]
```

#### 730. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L13759` → after: `L13759`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R13759) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L13759)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/338.js#L13759) · [Before (L13759)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/338.js#L13759)

```diff
-         vw = [(0, Kw.x)("detailTexture"), (0, Kw.d)("_markAllSubMeshesAsTexturesDirty")], Ow = [(0, Kw.z)()], Ww = [(0, Kw.z)()], Sw = [(0, Kw.z)()], Cw = [(0, Kw.z)(), (0, Kw.d)("_markAllSubMeshesAsTexturesDirty")], Hw = [(0, Kw.z)(), (0, Kw.d)("_markAllSubMeshesAsTexturesDirty" … [truncated]
+         Dm = [(0, xm.y)("detailTexture"), (0, xm.b)("_markAllSubMeshesAsTexturesDirty")], Bm = [(0, xm.G)()], Pm = [(0, xm.G)()], Lm = [(0, xm.G)()], Fm = [(0, xm.G)(), (0, xm.b)("_markAllSubMeshesAsTexturesDirty")], hm = [(0, xm.G)(), (0, xm.b)("_markAllSubMeshesAsTexturesDirty" … [truncated]
```

#### 731. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L13845-L13846` → after: `L13845-L13846`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R13845) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L13845-L13846)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/338.js#L13845-L13846) · [Before (L13845-L13846)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/338.js#L13845-L13846)

```diff
-     var Jw = xw(44233),
-       pw = xw(44257);
+     var Xm = Um(44525),
+       tm = Um(44553);
```

#### 732. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L13881-L13884` → after: `L13881-L13884`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R13881) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L13881-L13884)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/338.js#L13881-L13884) · [Before (L13881-L13884)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/338.js#L13881-L13884)

```diff
-     var Uw = xw(44264);
-     var iw = xw(43985);
-     var aw = xw(43959),
-       Aw = xw(43831);
+     var Zm = Um(44557);
+     var Cm = Um(44273);
+     var nm = Um(44252),
+       om = Um(44136);
```

#### 733. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L13922` → after: `L13922`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R13922) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L13922)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/338.js#L13922) · [Before (L13922)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/338.js#L13922)

```diff
-           const dw = (0, iw.b)(ww[Symbol.metadata]);
+           const Hm = (0, Cm.d)(mm[Symbol.metadata]);
```

#### 734. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L13935` → after: `L13935`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R13935) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L13935)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/338.js#L13935) · [Before (L13935)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/338.js#L13935)

```diff
-           ww !== this._imageProcessingConfiguration && (this._imageProcessingConfiguration && this._imageProcessingObserver && this._imageProcessingConfiguration.onUpdateParameters.remove(this._imageProcessingObserver), !ww && this.Dxw ? this._imageProcessingConfiguration = this. … [truncated]
+           mm !== this._imageProcessingConfiguration && (this._imageProcessingConfiguration && this._imageProcessingObserver && this._imageProcessingConfiguration.onUpdateParameters.remove(this._imageProcessingObserver), !mm && this.xUm ? this._imageProcessingConfiguration = this. … [truncated]
```

#### 735. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L13982` → after: `L13982`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R13982) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L13982)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/338.js#L13982) · [Before (L13982)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/338.js#L13982)

```diff
-     }(mw.c)) {}
+     }(am.b)) {}
```

#### 736. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L14039` → after: `L14039`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R14039) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L14039)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/338.js#L14039) · [Before (L14039)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/338.js#L14039)

```diff
-           as = [],
+           jd = [],
```

#### 737. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L14134` → after: `L14134`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R14134) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L14134)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/338.js#L14134) · [Before (L14134)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/338.js#L14134)

```diff
-             return (0, sw.d)(this, dw, "f")
+             return (0, dm.c)(this, Hm, "f")
```

#### 738. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L14137` → after: `L14137`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R14137) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L14137)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/338.js#L14137) · [Before (L14137)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/338.js#L14137)

```diff
-             (0, sw.f)(this, dw, ww, "f")
+             (0, dm.d)(this, Hm, mm, "f")
```

#### 739. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L14140` → after: `L14140`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R14140) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L14140)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/338.js#L14140) · [Before (L14140)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/338.js#L14140)

```diff
-             return (0, sw.d)(this, Cw, "f")
+             return (0, dm.c)(this, Fm, "f")
```

#### 740. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L14143` → after: `L14143`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R14143) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L14143)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/338.js#L14143) · [Before (L14143)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/338.js#L14143)

```diff
-             (0, sw.f)(this, Cw, ww, "f")
+             (0, dm.d)(this, Fm, mm, "f")
```

#### 741. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L14146` → after: `L14146`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R14146) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L14146)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/338.js#L14146) · [Before (L14146)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/338.js#L14146)

```diff
-             return (0, sw.d)(this, tw, "f")
+             return (0, dm.c)(this, lm, "f")
```

#### 742. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L14149` → after: `L14149`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R14149) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L14149)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/338.js#L14149) · [Before (L14149)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/338.js#L14149)

```diff
-             (0, sw.f)(this, tw, ww, "f")
+             (0, dm.d)(this, lm, mm, "f")
```

#### 743. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L14152` → after: `L14152`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R14152) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L14152)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/338.js#L14152) · [Before (L14152)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/338.js#L14152)

```diff
-             return (0, sw.d)(this, Mw, "f")
+             return (0, dm.c)(this, Im, "f")
```

#### 744. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L14155` → after: `L14155`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R14155) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L14155)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/338.js#L14155) · [Before (L14155)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/338.js#L14155)

```diff
-             (0, sw.f)(this, Mw, ww, "f")
+             (0, dm.d)(this, Im, mm, "f")
```

#### 745. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L14158` → after: `L14158`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R14158) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L14158)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/338.js#L14158) · [Before (L14158)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/338.js#L14158)

```diff
-             return (0, sw.d)(this, nw, "f")
+             return (0, dm.c)(this, Nm, "f")
```

#### 746. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L14161` → after: `L14161`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R14161) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L14161)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/338.js#L14161) · [Before (L14161)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/338.js#L14161)

```diff
-             (0, sw.f)(this, nw, ww, "f")
+             (0, dm.d)(this, Nm, mm, "f")
```

#### 747. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L14164` → after: `L14164`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R14164) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L14164)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/338.js#L14164) · [Before (L14164)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/338.js#L14164)

```diff
-             return (0, sw.d)(this, Vw, "f")
+             return (0, dm.c)(this, sm, "f")
```

#### 748. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L14167` → after: `L14167`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R14167) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L14167)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/338.js#L14167) · [Before (L14167)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/338.js#L14167)

```diff
-             (0, sw.f)(this, Vw, ww, "f")
+             (0, dm.d)(this, sm, mm, "f")
```

#### 749. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L14170` → after: `L14170`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R14170) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L14170)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/338.js#L14170) · [Before (L14170)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/338.js#L14170)

```diff
-             return (0, sw.d)(this, Iw, "f")
+             return (0, dm.c)(this, pm, "f")
```

#### 750. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L14173` → after: `L14173`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R14173) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L14173)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/338.js#L14173) · [Before (L14173)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/338.js#L14173)

```diff
-             (0, sw.f)(this, Iw, ww, "f")
+             (0, dm.d)(this, pm, mm, "f")
```

#### 751. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L14176` → after: `L14176`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R14176) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L14176)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/338.js#L14176) · [Before (L14176)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/338.js#L14176)

```diff
-             return (0, sw.d)(this, Pw, "f")
+             return (0, dm.c)(this, Km, "f")
```

#### 752. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L14179` → after: `L14179`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R14179) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L14179)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/338.js#L14179) · [Before (L14179)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/338.js#L14179)

```diff
-             (0, sw.f)(this, Pw, ww, "f")
+             (0, dm.d)(this, Km, mm, "f")
```

#### 753. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L14182` → after: `L14182`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R14182) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L14182)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/338.js#L14182) · [Before (L14182)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/338.js#L14182)

```diff
-             return (0, sw.d)(this, Ew, "f")
+             return (0, dm.c)(this, qm, "f")
```

#### 754. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L14185` → after: `L14185`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R14185) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L14185)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/338.js#L14185) · [Before (L14185)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/338.js#L14185)

```diff
-             (0, sw.f)(this, Ew, ww, "f")
+             (0, dm.d)(this, qm, mm, "f")
```

#### 755. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L14188` → after: `L14188`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R14188) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L14188)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/338.js#L14188) · [Before (L14188)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/338.js#L14188)

```diff
-             return (0, sw.d)(this, iw, "f")
+             return (0, dm.c)(this, Cm, "f")
```

#### 756. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L14191` → after: `L14191`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R14191) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L14191)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/338.js#L14191) · [Before (L14191)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/338.js#L14191)

```diff
-             (0, sw.f)(this, iw, ww, "f")
+             (0, dm.d)(this, Cm, mm, "f")
```

#### 757. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L14194` → after: `L14194`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R14194) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L14194)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/338.js#L14194) · [Before (L14194)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/338.js#L14194)

```diff
-             return (0, sw.d)(this, aw, "f")
+             return (0, dm.c)(this, nm, "f")
```

#### 758. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L14197` → after: `L14197`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R14197) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L14197)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/338.js#L14197) · [Before (L14197)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/338.js#L14197)

```diff
-             (0, sw.f)(this, aw, ww, "f")
+             (0, dm.d)(this, nm, mm, "f")
```

#### 759. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L14200` → after: `L14200`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R14200) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L14200)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/338.js#L14200) · [Before (L14200)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/338.js#L14200)

```diff
-             return (0, sw.d)(this, Aw, "f")
+             return (0, dm.c)(this, om, "f")
```

#### 760. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L14203` → after: `L14203`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R14203) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L14203)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/338.js#L14203) · [Before (L14203)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/338.js#L14203)

```diff
-             (0, sw.f)(this, Aw, ww, "f")
+             (0, dm.d)(this, om, mm, "f")
```

#### 761. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L14206` → after: `L14206`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R14206) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L14206)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/338.js#L14206) · [Before (L14206)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/338.js#L14206)

```diff
-             return (0, sw.d)(this, hw, "f")
+             return (0, dm.c)(this, Jm, "f")
```

#### 762. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L14209` → after: `L14209`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R14209) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L14209)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/338.js#L14209) · [Before (L14209)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/338.js#L14209)

```diff
-             (0, sw.f)(this, hw, ww, "f")
+             (0, dm.d)(this, Jm, mm, "f")
```

#### 763. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L14212` → after: `L14212`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R14212) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L14212)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/338.js#L14212) · [Before (L14212)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/338.js#L14212)

```diff
-             return (0, sw.d)(this, rw, "f")
+             return (0, dm.c)(this, em, "f")
```

#### 764. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L14215` → after: `L14215`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R14215) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L14215)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/338.js#L14215) · [Before (L14215)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/338.js#L14215)

```diff
-             (0, sw.f)(this, rw, ww, "f")
+             (0, dm.d)(this, em, mm, "f")
```

#### 765. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L14218` → after: `L14218`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R14218) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L14218)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/338.js#L14218) · [Before (L14218)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/338.js#L14218)

```diff
-             return (0, sw.d)(this, lw, "f")
+             return (0, dm.c)(this, Sm, "f")
```

#### 766. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L14221` → after: `L14221`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R14221) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L14221)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/338.js#L14221) · [Before (L14221)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/338.js#L14221)

```diff
-             (0, sw.f)(this, lw, ww, "f")
+             (0, dm.d)(this, Sm, mm, "f")
```

#### 767. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L14224` → after: `L14224`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R14224) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L14224)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/338.js#L14224) · [Before (L14224)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/338.js#L14224)

```diff
-             return (0, sw.d)(this, kw, "f")
+             return (0, dm.c)(this, rm, "f")
```

#### 768. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L14227` → after: `L14227`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R14227) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L14227)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/338.js#L14227) · [Before (L14227)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/338.js#L14227)

```diff
-             (0, sw.f)(this, kw, ww, "f")
+             (0, dm.d)(this, rm, mm, "f")
```

#### 769. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L14230` → after: `L14230`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R14230) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L14230)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/338.js#L14230) · [Before (L14230)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/338.js#L14230)

```diff
-             return (0, sw.d)(this, Qw, "f")
+             return (0, dm.c)(this, gm, "f")
```

#### 770. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L14233` → after: `L14233`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R14233) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L14233)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/338.js#L14233) · [Before (L14233)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/338.js#L14233)

```diff
-             (0, sw.f)(this, Qw, ww, "f")
+             (0, dm.d)(this, gm, mm, "f")
```

#### 771. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L14236` → after: `L14236`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R14236) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L14236)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/338.js#L14236) · [Before (L14236)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/338.js#L14236)

```diff
-             return (0, sw.d)(this, Rw, "f")
+             return (0, dm.c)(this, ym, "f")
```

#### 772. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L14239` → after: `L14239`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R14239) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L14239)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/338.js#L14239) · [Before (L14239)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/338.js#L14239)

```diff
-             (0, sw.f)(this, Rw, ww, "f")
+             (0, dm.d)(this, ym, mm, "f")
```

#### 773. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L14242` → after: `L14242`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R14242) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L14242)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/338.js#L14242) · [Before (L14242)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/338.js#L14242)

```diff
-             return (0, sw.d)(this, zw, "f")
+             return (0, dm.c)(this, Em, "f")
```

#### 774. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L14245` → after: `L14245`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R14245) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L14245)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/338.js#L14245) · [Before (L14245)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/338.js#L14245)

```diff
-             (0, sw.f)(this, zw, ww, "f")
+             (0, dm.d)(this, Em, mm, "f")
```

#### 775. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L14248` → after: `L14248`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R14248) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L14248)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/338.js#L14248) · [Before (L14248)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/338.js#L14248)

```diff
-             return (0, sw.d)(this, ew, "f")
+             return (0, dm.c)(this, Vm, "f")
```

#### 776. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L14251` → after: `L14251`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R14251) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L14251)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/338.js#L14251) · [Before (L14251)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/338.js#L14251)

```diff
-             (0, sw.f)(this, ew, ww, "f")
+             (0, dm.d)(this, Vm, mm, "f")
```

#### 777. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L14254` → after: `L14254`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R14254) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L14254)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/338.js#L14254) · [Before (L14254)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/338.js#L14254)

```diff
-             return (0, sw.d)(this, Gw, "f")
+             return (0, dm.c)(this, Wm, "f")
```

#### 778. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L14257` → after: `L14257`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R14257) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L14257)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/338.js#L14257) · [Before (L14257)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/338.js#L14257)

```diff
-             (0, sw.f)(this, Gw, ww, "f")
+             (0, dm.d)(this, Wm, mm, "f")
```

#### 779. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L14260` → after: `L14260`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R14260) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L14260)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/338.js#L14260) · [Before (L14260)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/338.js#L14260)

```diff
-             return (0, sw.d)(this, Fw, "f")
+             return (0, dm.c)(this, Om, "f")
```

#### 780. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L14263` → after: `L14263`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R14263) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L14263)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/338.js#L14263) · [Before (L14263)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/338.js#L14263)

```diff
-             (0, sw.f)(this, Fw, ww, "f")
+             (0, dm.d)(this, Om, mm, "f")
```

#### 781. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L14266` → after: `L14266`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R14266) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L14266)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/338.js#L14266) · [Before (L14266)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/338.js#L14266)

```diff
-             return (0, sw.d)(this, Zw, "f")
+             return (0, dm.c)(this, fm, "f")
```

#### 782. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L14269` → after: `L14269`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R14269) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L14269)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/338.js#L14269) · [Before (L14269)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/338.js#L14269)

```diff
-             (0, sw.f)(this, Zw, ww, "f")
+             (0, dm.d)(this, fm, mm, "f")
```

#### 783. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L14272` → after: `L14272`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R14272) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L14272)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/338.js#L14272) · [Before (L14272)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/338.js#L14272)

```diff
-             return (0, sw.d)(this, Xw, "f")
+             return (0, dm.c)(this, Gm, "f")
```

#### 784. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L14275` → after: `L14275`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R14275) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L14275)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/338.js#L14275) · [Before (L14275)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/338.js#L14275)

```diff
-             (0, sw.f)(this, Xw, ww, "f")
+             (0, dm.d)(this, Gm, mm, "f")
```

#### 785. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L14278` → after: `L14278`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R14278) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L14278)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/338.js#L14278) · [Before (L14278)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/338.js#L14278)

```diff
-             return (0, sw.d)(this, Bw, "f")
+             return (0, dm.c)(this, wm, "f")
```

#### 786. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L14281` → after: `L14281`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R14281) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L14281)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/338.js#L14281) · [Before (L14281)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/338.js#L14281)

```diff
-             (0, sw.f)(this, Bw, ww, "f")
+             (0, dm.d)(this, wm, mm, "f")
```

#### 787. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L14284` → after: `L14284`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R14284) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L14284)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/338.js#L14284) · [Before (L14284)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/338.js#L14284)

```diff
-             return (0, sw.d)(this, Lw, "f")
+             return (0, dm.c)(this, Ym, "f")
```

#### 788. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L14287` → after: `L14287`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R14287) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L14287)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/338.js#L14287) · [Before (L14287)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/338.js#L14287)

```diff
-             (0, sw.f)(this, Lw, ww, "f")
+             (0, dm.d)(this, Ym, mm, "f")
```

#### 789. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L14290` → after: `L14290`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R14290) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L14290)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/338.js#L14290) · [Before (L14290)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/338.js#L14290)

```diff
-             return (0, sw.d)(this, gw, "f")
+             return (0, dm.c)(this, im, "f")
```

#### 790. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L14293` → after: `L14293`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R14293) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L14293)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/338.js#L14293) · [Before (L14293)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/338.js#L14293)

```diff
-             (0, sw.f)(this, gw, ww, "f")
+             (0, dm.d)(this, im, mm, "f")
```

#### 791. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L14296` → after: `L14296`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R14296) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L14296)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/338.js#L14296) · [Before (L14296)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/338.js#L14296)

```diff
-             return (0, sw.d)(this, wd, "f")
+             return (0, dm.c)(this, mH, "f")
```

#### 792. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L14299` → after: `L14299`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R14299) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L14299)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/338.js#L14299) · [Before (L14299)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/338.js#L14299)

```diff
-             (0, sw.f)(this, wd, ww, "f")
+             (0, dm.d)(this, mH, mm, "f")
```

#### 793. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L14302` → after: `L14302`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R14302) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L14302)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/338.js#L14302) · [Before (L14302)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/338.js#L14302)

```diff
-             return (0, sw.d)(this, dd, "f")
+             return (0, dm.c)(this, HH, "f")
```

#### 794. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L14305` → after: `L14305`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R14305) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L14305)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/338.js#L14305) · [Before (L14305)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/338.js#L14305)

```diff
-             (0, sw.f)(this, dd, ww, "f")
+             (0, dm.d)(this, HH, mm, "f")
```

#### 795. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L14308` → after: `L14308`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R14308) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L14308)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/338.js#L14308) · [Before (L14308)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/338.js#L14308)

```diff
-             return (0, sw.d)(this, xd, "f")
+             return (0, dm.c)(this, UH, "f")
```

#### 796. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L14311` → after: `L14311`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R14311) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L14311)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/338.js#L14311) · [Before (L14311)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/338.js#L14311)

```diff
-             (0, sw.f)(this, xd, ww, "f")
+             (0, dm.d)(this, UH, mm, "f")
```

#### 797. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L14314` → after: `L14314`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R14314) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L14314)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/338.js#L14314) · [Before (L14314)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/338.js#L14314)

```diff
-             return (0, sw.d)(this, sd, "f")
+             return (0, dm.c)(this, dH, "f")
```

#### 798. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L14317` → after: `L14317`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R14317) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L14317)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/338.js#L14317) · [Before (L14317)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/338.js#L14317)

```diff
-             (0, sw.f)(this, sd, ww, "f")
+             (0, dm.d)(this, dH, mm, "f")
```

#### 799. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L14320` → after: `L14320`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R14320) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L14320)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/338.js#L14320) · [Before (L14320)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/338.js#L14320)

```diff
-             return (0, sw.d)(this, Kd, "f")
+             return (0, dm.c)(this, xH, "f")
```

#### 800. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L14323` → after: `L14323`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R14323) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L14323)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/338.js#L14323) · [Before (L14323)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/338.js#L14323)

```diff
-             (0, sw.f)(this, Kd, ww, "f")
+             (0, dm.d)(this, xH, mm, "f")
```

#### 801. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L14332` → after: `L14332`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R14332) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L14332)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/338.js#L14332) · [Before (L14332)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/338.js#L14332)

```diff
-             super(xw, Kw, void 0, arguments.length > 2 && void 0 !== arguments[2] && arguments[2] || ww.ForceGLSL), this._diffuseTexture = (0, sw.j)(this, Tx, null), dw.set(this, ((0, sw.j)(this, Ux), (0, sw.j)(this, ix, void 0))), this._ambientTexture = ((0, sw.j)(this, ax), (0, … [truncated]
+             super(Um, xm, void 0, arguments.length > 2 && void 0 !== arguments[2] && arguments[2] || mm.ForceGLSL), this._diffuseTexture = (0, dm.i)(this, XU, null), Hm.set(this, ((0, dm.i)(this, tU), (0, dm.i)(this, jU, void 0))), this._ambientTexture = ((0, dm.i)(this, ZU), (0, … [truncated]
```

#### 802. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L14361` → after: `L14361`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R14361) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L14361)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/338.js#L14361) · [Before (L14361)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/338.js#L14361)

```diff
-             const ow = this.Dxw(),
+             const Am = this.xUm(),
```

#### 803. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L14364-L14368` → after: `L14364-L14368`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R14364) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L14364-L14368)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/338.js#L14364-L14368) · [Before (L14364-L14368)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/338.js#L14364-L14368)

```diff
-             const Ow = ow.RY();
-             if (vw._needNormals = (0, yw.W)(ow, dw, vw, !0, this._maxSimultaneousLights, this._disableLighting), !(0, yw.e)(ow, dw, this._maxSimultaneousLights, this._disableLighting)) return !1;
-             (0, yw.cb)(ow, vw);
-             const Cw = this.needAlphaBlendingForMesh(dw) && this.Dxw().useOrderIndependentTransparency;
-             if ((0, yw.kb)(ow, vw, this.canRenderToMRT && !Cw), (0, yw.gb)(ow, vw, Cw), Uw.d.PrepareDefines(Ow.currentRenderPassId, dw, vw), vw._areTexturesDirty) {
+             const Bm = Am.JR();
+             if (Dm._needNormals = (0, Qm.Z)(Am, Hm, Dm, !0, this._maxSimultaneousLights, this._disableLighting), !(0, Qm.d)(Am, Hm, this._maxSimultaneousLights, this._disableLighting)) return !1;
+             (0, Qm.gb)(Am, Dm);
+             const Fm = this.needAlphaBlendingForMesh(Hm) && this.xUm().useOrderIndependentTransparency;
+             if ((0, Qm.nb)(Am, Dm, this.canRenderToMRT && !Fm), (0, Qm.kb)(Am, Dm, Fm), Zm.e.PrepareDefines(Bm.currentRenderPassId, Hm, Dm), Dm._areTexturesDirty) {
```

#### 804. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L14374` → after: `L14374`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R14374) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L14374)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/338.js#L14374) · [Before (L14374)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/338.js#L14374)

```diff
-                   (0, yw.Y)(this._diffuseTexture, vw, "DIFFUSE")
+                   (0, Qm.bb)(this._diffuseTexture, Dm, "DIFFUSE")
```

#### 805. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L14378` → after: `L14378`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R14378) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L14378)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/338.js#L14378) · [Before (L14378)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/338.js#L14378)

```diff
-                   (0, yw.Y)(this._ambientTexture, vw, "AMBIENT")
+                   (0, Qm.bb)(this._ambientTexture, Dm, "AMBIENT")
```

#### 806. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L14382` → after: `L14382`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R14382) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L14382)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/338.js#L14382) · [Before (L14382)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/338.js#L14382)

```diff
-                   (0, yw.Y)(this._opacityTexture, vw, "OPACITY"), vw.OPACITYRGB = this._opacityTexture.getAlphaFromRGB
+                   (0, Qm.bb)(this._opacityTexture, Dm, "OPACITY"), Dm.OPACITYRGB = this._opacityTexture.getAlphaFromRGB
```

#### 807. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L14384` → after: `L14384`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R14384) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L14384)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/338.js#L14384) · [Before (L14384)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/338.js#L14384)

```diff
-                 if (this._reflectionTexture && ww.ReflectionTextureEnabled ? (vw.ROUGHNESS = this._roughness > 0, vw.REFLECTIONOVERALPHA = this._useReflectionOverAlpha) : (vw.ROUGHNESS = !1, vw.REFLECTIONOVERALPHA = !1), !(0, yw.S)(ow, this._reflectionTexture, vw)) return !1;
+                 if (this._reflectionTexture && mm.ReflectionTextureEnabled ? (Dm.ROUGHNESS = this._roughness > 0, Dm.REFLECTIONOVERALPHA = this._useReflectionOverAlpha) : (Dm.ROUGHNESS = !1, Dm.REFLECTIONOVERALPHA = !1), !(0, Qm.V)(Am, this._reflectionTexture, Dm)) return !1;
```

#### 808. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L14387` → after: `L14387`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R14387) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L14387)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/338.js#L14387) · [Before (L14387)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/338.js#L14387)

```diff
-                   (0, yw.Y)(this._emissiveTexture, vw, "EMISSIVE")
+                   (0, Qm.bb)(this._emissiveTexture, Dm, "EMISSIVE")
```

#### 809. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L14391` → after: `L14391`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R14391) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L14391)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/338.js#L14391) · [Before (L14391)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/338.js#L14391)

```diff
-                   (0, yw.Y)(this._lightmapTexture, vw, "LIGHTMAP"), vw.USELIGHTMAPASSHADOWMAP = this._useLightmapAsShadowmap, vw.RGBDLIGHTMAP = this._lightmapTexture.isRGBD
+                   (0, Qm.bb)(this._lightmapTexture, Dm, "LIGHTMAP"), Dm.USELIGHTMAPASSHADOWMAP = this._useLightmapAsShadowmap, Dm.RGBDLIGHTMAP = this._lightmapTexture.isRGBD
```

#### 810. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L14395` → after: `L14395`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R14395) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L14395)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/338.js#L14395) · [Before (L14395)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/338.js#L14395)

```diff
-                   (0, yw.Y)(this._specularTexture, vw, "SPECULAR"), vw.GLOSSINESS = this._useGlossinessFromSpecularMapAlpha
+                   (0, Qm.bb)(this._specularTexture, Dm, "SPECULAR"), Dm.GLOSSINESS = this._useGlossinessFromSpecularMapAlpha
```

#### 811. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L14397` → after: `L14397`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R14397) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L14397)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/338.js#L14397) · [Before (L14397)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/338.js#L14397)

```diff
-                 if (ow.RY().getCaps().standardDerivatives && this._bumpTexture && ww.BumpTextureEnabled) {
+                 if (Am.JR().getCaps().standardDerivatives && this._bumpTexture && mm.BumpTextureEnabled) {
```

#### 812. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L14399` → after: `L14399`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R14399) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L14399)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/338.js#L14399) · [Before (L14399)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/338.js#L14399)

```diff
-                   (0, yw.Y)(this._bumpTexture, vw, "BUMP"), vw.PARALLAX = this._useParallax, vw.PARALLAX_RHS = ow.useRightHandedSystem, vw.PARALLAXOCCLUSION = this._useParallaxOcclusion, vw.OBJECTSPACE_NORMALMAP = this._useObjectSpaceNormalMap
+                   (0, Qm.bb)(this._bumpTexture, Dm, "BUMP"), Dm.PARALLAX = this._useParallax, Dm.PARALLAX_RHS = Am.useRightHandedSystem, Dm.PARALLAXOCCLUSION = this._useParallaxOcclusion, Dm.OBJECTSPACE_NORMALMAP = this._useObjectSpaceNormalMap
```

#### 813. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L14417` → after: `L14417`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R14417) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L14417)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/338.js#L14417) · [Before (L14417)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/338.js#L14417)

```diff
-             (0, yw.$)(dw, ow, this._useLogarithmicDepth, this.pointsCloud, this.fogEnabled, this.needAlphaTestingForMesh(dw), vw, this._applyDecalMapAfterDetailMap, this._useVertexPulling, xw.getRenderingMesh(), this._isVertexOutputInvariant), (0, yw.R)(ow, Ow, this, vw, sw, null … [truncated]
+             (0, Qm.db)(Hm, Am, this._useLogarithmicDepth, this.pointsCloud, this.fogEnabled, this.needAlphaTestingForMesh(Hm), Dm, this._applyDecalMapAfterDetailMap, this._useVertexPulling, Um.getRenderingMesh(), this._isVertexOutputInvariant), (0, Qm.R)(Am, Bm, this, Dm, dm, nul … [truncated]
```

#### 814. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L14422-L14427` → after: `L14422-L14427`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R14422) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L14422-L14427)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/338.js#L14422-L14427) · [Before (L14422-L14427)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/338.js#L14422-L14427)

```diff
-               const Kw = new Yw.b;
-               vw.REFLECTION && Kw.addFallback(0, "REFLECTION"), vw.SPECULAR && Kw.addFallback(0, "SPECULAR"), vw.BUMP && Kw.addFallback(0, "BUMP"), vw.PARALLAX && Kw.addFallback(1, "PARALLAX"), vw.PARALLAX_RHS && Kw.addFallback(1, "PARALLAX_RHS"), vw.PARALLAXOCCLUSION && Kw.addFa … [truncated]
-               const Cw = [Ww.i.PositionKind];
-               vw.NORMAL && Cw.push(Ww.i.NormalKind), vw.TANGENT && Cw.push(Ww.i.TangentKind);
-               for (let ww = 1; ww <= 6; ++ww) vw["UV" + ww] && Cw.push(`uv${1===ww?"":ww}`);
-               vw.VERTEXCOLOR && Cw.push(Ww.i.ColorKind), (0, yw.E)(Cw, dw, vw, Kw), (0, yw.I)(Cw, vw), (0, yw.J)(Cw, dw, vw), (0, yw.A)(Cw, dw, vw);
+               const xm = new Rm.e;
+               Dm.REFLECTION && xm.addFallback(0, "REFLECTION"), Dm.SPECULAR && xm.addFallback(0, "SPECULAR"), Dm.BUMP && xm.addFallback(0, "BUMP"), Dm.PARALLAX && xm.addFallback(1, "PARALLAX"), Dm.PARALLAX_RHS && xm.addFallback(1, "PARALLAX_RHS"), Dm.PARALLAXOCCLUSION && xm.addFa … [truncated]
+               const Fm = [Pm.e.PositionKind];
+               Dm.NORMAL && Fm.push(Pm.e.NormalKind), Dm.TANGENT && Fm.push(Pm.e.TangentKind);
+               for (let mm = 1; mm <= 6; ++mm) Dm["UV" + mm] && Fm.push(`uv${1===mm?"":mm}`);
+               Dm.VERTEXCOLOR && Fm.push(Pm.e.ColorKind), (0, Qm.H)(Fm, Hm, Dm, xm), (0, Qm.I)(Fm, Dm), (0, Qm.M)(Fm, Hm, Dm), (0, Qm.E)(Fm, Hm, Dm);
```

#### 815. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L14431` → after: `L14431`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R14431) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L14431)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/338.js#L14431) · [Before (L14431)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/338.js#L14431)

```diff
-               (0, yw.qb)(Dw, tw, !1);
+               (0, Qm.tb)(km, lm, !1);
```

#### 816. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L14437` → after: `L14437`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R14437) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L14437)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/338.js#L14437) · [Before (L14437)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/338.js#L14437)

```diff
-               if (this._eventInfo.fallbacks = Kw, this._eventInfo.fallbackRank = 0, this._eventInfo.defines = vw, this._eventInfo.uniforms = Dw, this._eventInfo.attributes = Cw, this._eventInfo.samplers = tw, this._eventInfo.uniformBuffersNames = Mw, this._eventInfo.customCode =  … [truncated]
+               if (this._eventInfo.fallbacks = xm, this._eventInfo.fallbackRank = 0, this._eventInfo.defines = Dm, this._eventInfo.uniforms = km, this._eventInfo.attributes = Fm, this._eventInfo.samplers = lm, this._eventInfo.uniformBuffersNames = Im, this._eventInfo.customCode =  … [truncated]
```

#### 817. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L14447-L14448` → after: `L14447-L14448`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R14447) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L14447-L14448)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/338.js#L14447-L14448) · [Before (L14447-L14448)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/338.js#L14447-L14448)

```diff
-                 dw && (this._vertexPullingMetadata = (0, pw.e)(dw), this._vertexPullingMetadata && this._vertexPullingMetadata.forEach(((ww, dw) => {
-                   Dw.push(`vp_${dw}_info`)
+                 Hm && (this._vertexPullingMetadata = (0, tm.f)(Hm), this._vertexPullingMetadata && this._vertexPullingMetadata.forEach(((mm, Hm) => {
+                   km.push(`vp_${Hm}_info`)
```

#### 818. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L14455` → after: `L14455`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R14455) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L14455)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/338.js#L14455) · [Before (L14455)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/338.js#L14455)

```diff
-                 Pw = ow.RY().createEffect(mw, {
+                 Km = Am.JR().createEffect(am, {
```

#### 819. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L14480` → after: `L14480`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R14480) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L14480)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/338.js#L14480) · [Before (L14480)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/338.js#L14480)

```diff
-             ww.addUniform("diffuseLeftColor", 4), ww.addUniform("diffuseRightColor", 4), ww.addUniform("opacityParts", 4), ww.addUniform("reflectionLeftColor", 4), ww.addUniform("reflectionRightColor", 4), ww.addUniform("refractionLeftColor", 4), ww.addUniform("refractionRightCol … [truncated]
+             mm.addUniform("diffuseLeftColor", 4), mm.addUniform("diffuseRightColor", 4), mm.addUniform("opacityParts", 4), mm.addUniform("reflectionLeftColor", 4), mm.addUniform("reflectionRightColor", 4), mm.addUniform("refractionLeftColor", 4), mm.addUniform("refractionRightCol … [truncated]
```

#### 820. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L14483` → after: `L14483`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R14483) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L14483)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/338.js#L14483) · [Before (L14483)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/338.js#L14483)

```diff
-             const Kw = this.Dxw(),
+             const xm = this.xUm(),
```

#### 821. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L14488` → after: `L14488`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R14488) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L14488)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/338.js#L14488) · [Before (L14488)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/338.js#L14488)

```diff
-             this._activeEffect = Ww, xw.getMeshUniformBuffer().bindToEffect(Ww, "Mesh"), xw.transferToEffect(dw), this._uniformBuffer.bindToEffect(Ww, "Material"), this.prePassConfiguration.bindForSubMesh(this._activeEffect, Kw, xw, dw, this.isFrozen), Uw.d.Bind(Kw.RY().currentRe … [truncated]
+             this._activeEffect = Pm, Um.getMeshUniformBuffer().bindToEffect(Pm, "Mesh"), Um.transferToEffect(Hm), this._uniformBuffer.bindToEffect(Pm, "Material"), this.prePassConfiguration.bindForSubMesh(this._activeEffect, xm, Um, Hm, this.isFrozen), Zm.e.Bind(xm.JR().currentRe … [truncated]
```

#### 822. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L14494-L14495` → after: `L14494-L14495`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R14494) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L14494-L14495)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/338.js#L14494-L14495) · [Before (L14494-L14495)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/338.js#L14494-L14495)

```diff
-               bw = Kw.RY()._features.needToAlwaysBindUniformBuffers;
-             (0, yw.g)(xw, Ww), this._vertexPullingMetadata && (0, pw.c)(Ww, this._vertexPullingMetadata);
+               bm = xm.JR()._features.needToAlwaysBindUniformBuffers;
+             (0, Qm.e)(Um, Pm), this._vertexPullingMetadata && (0, tm.c)(Pm, this._vertexPullingMetadata);
```

#### 823. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L14501` → after: `L14501`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R14501) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L14501)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/338.js#L14501) · [Before (L14501)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/338.js#L14501)

```diff
-                     const ww = Ow.l.Color3[0];
+                     const mm = Bm.h.Color3[0];
```

#### 824. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L14506` → after: `L14506`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R14506) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L14506)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/338.js#L14506) · [Before (L14506)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/338.js#L14506)

```diff
-                 if (ow.ALPHATEST && mw.updateFloat("alphaCutOff", this.alphaCutOff), Kw.texturesEnabled && (this._diffuseTexture && ww.DiffuseTextureEnabled && (mw.updateFloat2("vDiffuseInfos", this._diffuseTexture.coordinatesIndex, this._diffuseTexture.level), (0, yw.w)(this._di … [truncated]
+                 if (Am.ALPHATEST && am.updateFloat("alphaCutOff", this.alphaCutOff), xm.texturesEnabled && (this._diffuseTexture && mm.DiffuseTextureEnabled && (am.updateFloat2("vDiffuseInfos", this._diffuseTexture.coordinatesIndex, this._diffuseTexture.level), (0, Qm.z)(this._di … [truncated]
```

#### 825. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L14513` → after: `L14513`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R14513) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L14513)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/338.js#L14513) · [Before (L14513)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/338.js#L14513)

```diff
-                 this.pointsCloud && mw.updateFloat("pointSize", this.pointSize), mw.updateColor4("vSpecularColor", this.specularColor, this.specularPower), mw.updateColor3("vEmissiveColor", ww.EmissiveTextureEnabled ? this.emissiveColor : Ow.e.BlackReadOnly), mw.updateColor4("vDi … [truncated]
+                 this.pointsCloud && am.updateFloat("pointSize", this.pointSize), am.updateColor4("vSpecularColor", this.specularColor, this.specularPower), am.updateColor3("vEmissiveColor", mm.EmissiveTextureEnabled ? this.emissiveColor : Bm.c.BlackReadOnly), am.updateColor4("vDi … [truncated]
```

#### 826. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L14515` → after: `L14515`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R14515) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L14515)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/338.js#L14515) · [Before (L14515)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/338.js#L14515)

```diff
-               Kw.texturesEnabled && (this._diffuseTexture && ww.DiffuseTextureEnabled && Ww.setTexture("diffuseSampler", this._diffuseTexture), this._ambientTexture && ww.AmbientTextureEnabled && Ww.setTexture("ambientSampler", this._ambientTexture), this._opacityTexture && ww.Op … [truncated]
+               xm.texturesEnabled && (this._diffuseTexture && mm.DiffuseTextureEnabled && Pm.setTexture("diffuseSampler", this._diffuseTexture), this._ambientTexture && mm.AmbientTextureEnabled && Pm.setTexture("ambientSampler", this._ambientTexture), this._opacityTexture && mm.Op … [truncated]
```

#### 827. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L14517` → after: `L14517`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R14517) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L14517)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/338.js#L14517) · [Before (L14517)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/338.js#L14517)

```diff
-             !Hw && this.isFrozen && !bw || !Kw.lightsEnabled || this._disableLighting || (0, yw.m)(Kw, xw, Ww, ow, this._maxSimultaneousLights), !Hw && this.isFrozen || ((Kw.fogEnabled && xw.applyFog && Kw.fogMode !== vw.e.FOGMODE_NONE || this._reflectionTexture || this._refracti … [truncated]
+             !hm && this.isFrozen && !bm || !xm.lightsEnabled || this._disableLighting || (0, Qm.n)(xm, Um, Pm, Am, this._maxSimultaneousLights), !hm && this.isFrozen || ((xm.fogEnabled && Um.applyFog && xm.fogMode !== Dm.c.FOGMODE_NONE || this._reflectionTexture || this._refracti … [truncated]
```

#### 828. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L14521` → after: `L14521`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R14521) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L14521)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/338.js#L14521) · [Before (L14521)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/338.js#L14521)

```diff
-             return this.isFrozen && this._storeEffectOnSubMeshes && this._uniformBufferLayoutBuilt && !this._needToBindSceneUbo && this.isReadyForSubMesh === ww.prototype.isReadyForSubMesh && this.bindForSubMesh === ww.prototype.bindForSubMesh && this._mustRebind === mw.c.prototy … [truncated]
+             return this.isFrozen && this._storeEffectOnSubMeshes && this._uniformBufferLayoutBuilt && !this._needToBindSceneUbo && this.isReadyForSubMesh === mm.prototype.isReadyForSubMesh && this.bindForSubMesh === mm.prototype.bindForSubMesh && this._mustRebind === am.b.prototy … [truncated]
```

#### 829. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L14549` → after: `L14549`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R14549) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L14549)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/338.js#L14549) · [Before (L14549)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/338.js#L14549)

```diff
-             const Kw = Nw.e.Clone((() => new ww(dw, this.Dxw())), this, {
+             const xm = Mm.b.Clone((() => new mm(Hm, this.xUm())), this, {
```

#### 830. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L14555` → after: `L14555`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R14555) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L14555)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/338.js#L14555) · [Before (L14555)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/338.js#L14555)

```diff
-             const Kw = Nw.e.Parse((() => new ww(dw.name, xw)), dw, xw, sw);
+             const xm = Mm.b.Parse((() => new mm(Hm.name, Um)), Hm, Um, dm);
```

#### 831. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L14559` → after: `L14559`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R14559) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L14559)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/338.js#L14559) · [Before (L14559)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/338.js#L14559)

```diff
-             return Dw.b.DiffuseTextureEnabled
+             return km.e.DiffuseTextureEnabled
```

#### 832. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L14562` → after: `L14562`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R14562) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L14562)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/338.js#L14562) · [Before (L14562)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/338.js#L14562)

```diff
-             Dw.b.DiffuseTextureEnabled = ww
+             km.e.DiffuseTextureEnabled = mm
```

#### 833. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L14565` → after: `L14565`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R14565) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L14565)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/338.js#L14565) · [Before (L14565)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/338.js#L14565)

```diff
-             return Dw.b.DetailTextureEnabled
+             return km.e.DetailTextureEnabled
```

#### 834. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L14568` → after: `L14568`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R14568) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L14568)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/338.js#L14568) · [Before (L14568)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/338.js#L14568)

```diff
-             Dw.b.DetailTextureEnabled = ww
+             km.e.DetailTextureEnabled = mm
```

#### 835. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L14571` → after: `L14571`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R14571) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L14571)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/338.js#L14571) · [Before (L14571)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/338.js#L14571)

```diff
-             return Dw.b.AmbientTextureEnabled
+             return km.e.AmbientTextureEnabled
```

#### 836. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L14574` → after: `L14574`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R14574) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L14574)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/338.js#L14574) · [Before (L14574)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/338.js#L14574)

```diff
-             Dw.b.AmbientTextureEnabled = ww
+             km.e.AmbientTextureEnabled = mm
```

#### 837. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L14577` → after: `L14577`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R14577) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L14577)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/338.js#L14577) · [Before (L14577)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/338.js#L14577)

```diff
-             return Dw.b.OpacityTextureEnabled
+             return km.e.OpacityTextureEnabled
```

#### 838. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L14580` → after: `L14580`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R14580) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L14580)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/338.js#L14580) · [Before (L14580)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/338.js#L14580)

```diff
-             Dw.b.OpacityTextureEnabled = ww
+             km.e.OpacityTextureEnabled = mm
```

#### 839. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L14583` → after: `L14583`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R14583) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L14583)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/338.js#L14583) · [Before (L14583)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/338.js#L14583)

```diff
-             return Dw.b.ReflectionTextureEnabled
+             return km.e.ReflectionTextureEnabled
```

#### 840. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L14586` → after: `L14586`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R14586) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L14586)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/338.js#L14586) · [Before (L14586)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/338.js#L14586)

```diff
-             Dw.b.ReflectionTextureEnabled = ww
+             km.e.ReflectionTextureEnabled = mm
```

#### 841. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L14589` → after: `L14589`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R14589) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L14589)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/338.js#L14589) · [Before (L14589)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/338.js#L14589)

```diff
-             return Dw.b.EmissiveTextureEnabled
+             return km.e.EmissiveTextureEnabled
```

#### 842. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L14592` → after: `L14592`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R14592) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L14592)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/338.js#L14592) · [Before (L14592)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/338.js#L14592)

```diff
-             Dw.b.EmissiveTextureEnabled = ww
+             km.e.EmissiveTextureEnabled = mm
```

#### 843. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L14595` → after: `L14595`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R14595) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L14595)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/338.js#L14595) · [Before (L14595)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/338.js#L14595)

```diff
-             return Dw.b.SpecularTextureEnabled
+             return km.e.SpecularTextureEnabled
```

#### 844. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L14598` → after: `L14598`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R14598) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L14598)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/338.js#L14598) · [Before (L14598)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/338.js#L14598)

```diff
-             Dw.b.SpecularTextureEnabled = ww
+             km.e.SpecularTextureEnabled = mm
```

#### 845. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L14601` → after: `L14601`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R14601) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L14601)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/338.js#L14601) · [Before (L14601)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/338.js#L14601)

```diff
-             return Dw.b.BumpTextureEnabled
+             return km.e.BumpTextureEnabled
```

#### 846. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L14604` → after: `L14604`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R14604) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L14604)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/338.js#L14604) · [Before (L14604)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/338.js#L14604)

```diff
-             Dw.b.BumpTextureEnabled = ww
+             km.e.BumpTextureEnabled = mm
```

#### 847. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L14607` → after: `L14607`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R14607) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L14607)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/338.js#L14607) · [Before (L14607)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/338.js#L14607)

```diff
-             return Dw.b.LightmapTextureEnabled
+             return km.e.LightmapTextureEnabled
```

#### 848. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L14610` → after: `L14610`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R14610) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L14610)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/338.js#L14610) · [Before (L14610)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/338.js#L14610)

```diff
-             Dw.b.LightmapTextureEnabled = ww
+             km.e.LightmapTextureEnabled = mm
```

#### 849. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L14613` → after: `L14613`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R14613) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L14613)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/338.js#L14613) · [Before (L14613)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/338.js#L14613)

```diff
-             return Dw.b.RefractionTextureEnabled
+             return km.e.RefractionTextureEnabled
```

#### 850. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L14616` → after: `L14616`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R14616) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L14616)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/338.js#L14616) · [Before (L14616)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/338.js#L14616)

```diff
-             Dw.b.RefractionTextureEnabled = ww
+             km.e.RefractionTextureEnabled = mm
```

#### 851. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L14619` → after: `L14619`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R14619) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L14619)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/338.js#L14619) · [Before (L14619)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/338.js#L14619)

```diff
-             return Dw.b.ColorGradingTextureEnabled
+             return km.e.ColorGradingTextureEnabled
```

#### 852. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L14622` → after: `L14622`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R14622) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L14622)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/338.js#L14622) · [Before (L14622)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/338.js#L14622)

```diff
-             Dw.b.ColorGradingTextureEnabled = ww
+             km.e.ColorGradingTextureEnabled = mm
```

#### 853. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L14625` → after: `L14625`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R14625) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L14625)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/338.js#L14625) · [Before (L14625)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/338.js#L14625)

```diff
-             return Dw.b.FresnelEnabled
+             return km.e.FresnelEnabled
```

#### 854. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L14628` → after: `L14628`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R14628) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L14628)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/338.js#L14628) · [Before (L14628)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/338.js#L14628)

```diff
-             Dw.b.FresnelEnabled = ww
+             km.e.FresnelEnabled = mm
```

#### 855. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L14632` → after: `L14632`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R14632) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L14632)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/338.js#L14632) · [Before (L14632)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/338.js#L14632)

```diff
-           od = [(0, Kw.x)("diffuseTexture")], vd = [(0, Kw.d)("_markAllSubMeshesAsTexturesAndMiscDirty")], Od = [(0, Kw.x)("ambientTexture")], Wd = [(0, Kw.d)("_markAllSubMeshesAsTexturesDirty")], Sd = [(0, Kw.x)("opacityTexture")], Cd = [(0, Kw.d)("_markAllSubMeshesAsTexturesAnd … [truncated]
+           AH = [(0, xm.y)("diffuseTexture")], DH = [(0, xm.b)("_markAllSubMeshesAsTexturesAndMiscDirty")], BH = [(0, xm.y)("ambientTexture")], PH = [(0, xm.b)("_markAllSubMeshesAsTexturesDirty")], LH = [(0, xm.y)("opacityTexture")], FH = [(0, xm.b)("_markAllSubMeshesAsTexturesAnd … [truncated]
```

#### 856. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L14642` → after: `L14642`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R14642) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L14642)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/338.js#L14642) · [Before (L14642)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/338.js#L14642)

```diff
-           })], Ud = [(0, Kw.z)("useEmissiveAsIllumination")], Ad = [(0, Kw.d)("_markAllSubMeshesAsTexturesDirty")], jd = [(0, Kw.z)("linkEmissiveWithDiffuse")], hd = [(0, Kw.d)("_markAllSubMeshesAsTexturesDirty")], qd = [(0, Kw.z)("useSpecularOverAlpha")], ud = [(0, Kw.d)("_markA … [truncated]
+           })], ZH = [(0, xm.G)("useEmissiveAsIllumination")], CH = [(0, xm.b)("_markAllSubMeshesAsTexturesDirty")], nH = [(0, xm.G)("linkEmissiveWithDiffuse")], oH = [(0, xm.b)("_markAllSubMeshesAsTexturesDirty")], zH = [(0, xm.G)("useSpecularOverAlpha")], JH = [(0, xm.b)("_markA … [truncated]
```

#### 857. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L14785` → after: `L14785`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R14785) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L14785)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/338.js#L14785) · [Before (L14785)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/338.js#L14785)

```diff
-           }, Us, as), (0, sw.h)(ww, null, hd, {
+           }, td, jd), (0, dm.h)(mm, null, oH, {
```

#### 858. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L15597` → after: `L15597`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R15597) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L15597)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/338.js#L15597) · [Before (L15597)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/338.js#L15597)

```diff
-         })(), ww.ForceGLSL = !1, ww._ShaderLoader = new Tw((() => [xw.e(383).then((() => xw(55629))), xw.e(384).then((() => xw(55730)))]), (() => [xw.e(389).then((() => xw(55757))), xw.e(390).then((() => xw(55853)))])), ww
+         })(), mm.ForceGLSL = !1, mm._ShaderLoader = new jm((() => [Um.e(383).then((() => Um(55860))), Um.e(384).then((() => Um(55962)))]), (() => [Um.e(389).then((() => Um(55988))), Um.e(390).then((() => Um(56093)))])), mm
```

#### 859. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L15600` → after: `L15600`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R15600) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L15600)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/338.js#L15600) · [Before (L15600)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/338.js#L15600)

```diff
-     Object.getOwnPropertyDescriptor(rw.prototype, "decalMap") || Object.defineProperty(rw.prototype, "decalMap", (0, Aw.f)("StandardMaterial", "decalMap")), lw || (lw = !0, (0, Hw.g)(), (0, aw.g)("BABYLON.StandardMaterial", rw), vw.e.DefaultMaterialFactory = ww => new rw("default … [truncated]
+     Object.getOwnPropertyDescriptor(em.prototype, "decalMap") || Object.defineProperty(em.prototype, "decalMap", (0, om.f)("StandardMaterial", "decalMap")), Sm || (Sm = !0, (0, hm.f)(), (0, nm.g)("BABYLON.StandardMaterial", em), Dm.c.DefaultMaterialFactory = mm => new em("default … [truncated]
```

#### 860. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L15602` → after: `L15602`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R15602) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L15602)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/338.js#L15602) · [Before (L15602)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/338.js#L15602)

```diff
-   44080: (ww, dw, xw) => {
+   44362: (mm, Hm, Um) => {
```

#### 861. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L15604` → after: `L15604`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R15604) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L15604)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/338.js#L15604) · [Before (L15604)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/338.js#L15604)

```diff
-       c: () => ow
+       d: () => Am
```

#### 862. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L15606-L15607` → after: `L15606-L15607`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R15606) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L15606-L15607)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/338.js#L15606-L15607) · [Before (L15606-L15607)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/338.js#L15606-L15607)

```diff
-     var sw = xw(43799),
-       Kw = xw(44048);
+     var dm = Um(44114),
+       xm = Um(44330);
```

#### 863. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L15636` → after: `L15636`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R15636) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L15636)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/338.js#L15636) · [Before (L15636)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/338.js#L15636)

```diff
-         if (dw = ww <= 2 ? ww : 4, this._uniformLocationPointer % dw !== 0) {
+         if (Hm = mm <= 2 ? mm : 4, this._uniformLocationPointer % Hm !== 0) {
```

#### 864. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L15671` → after: `L15671`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R15671) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L15671)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/338.js#L15671) · [Before (L15671)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/338.js#L15671)

```diff
-         this.addUniform(ww, Array.prototype.slice.call(dw.bxw()))
+         this.addUniform(mm, Array.prototype.slice.call(Hm.dUm()))
```

#### 865. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L15794` → after: `L15794`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R15794) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L15794)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/338.js#L15794) · [Before (L15794)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/338.js#L15794)

```diff
-           if (this._buffer) return void sw.d.Error("Cannot add an uniform after UBO has been created. uniformName=" + ww);
+           if (this._buffer) return void dm.c.Error("Cannot add an uniform after UBO has been created. uniformName=" + mm);
```

#### 866. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L15809` → after: `L15809`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R15809) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L15809)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/338.js#L15809) · [Before (L15809)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/338.js#L15809)

```diff
-         if (void 0 === ow) return void sw.d.Error("Cannot add an uniform Array dynamically. Please, add it using addUniform and make sure that uniform buffers are supported by the current engine.");
+         if (void 0 === Am) return void dm.c.Error("Cannot add an uniform Array dynamically. Please, add it using addUniform and make sure that uniform buffers are supported by the current engine.");
```

#### 867. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L15820` → after: `L15820`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R15820) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L15820)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/338.js#L15820) · [Before (L15820)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/338.js#L15820)

```diff
-             if (this._bufferData[ow + 4 * Ow + sw] !== Kw.d.FloatRound(dw[Ww]) && (ww = !0, this._createBufferOnWrite && this._createNewBuffer(), this._bufferData[ow + 4 * Ow + sw] = dw[Ww]), sw++, sw === vw.strideSize) {
+             if (this._bufferData[Am + 4 * Bm + dm] !== xm.g.FloatRound(Hm[Pm]) && (mm = !0, this._createBufferOnWrite && this._createNewBuffer(), this._bufferData[Am + 4 * Bm + dm] = Hm[Pm]), dm++, dm === Dm.strideSize) {
```

#### 868. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L15915` → after: `L15915`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R15915) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L15915)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/338.js#L15915) · [Before (L15915)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/338.js#L15915)

```diff
-         this._cacheMatrix(ww, dw) && this.updateUniform(ww, dw.bxw(), 16)
+         this._cacheMatrix(mm, Hm) && this.updateUniform(mm, Hm.dUm(), 16)
```

#### 869. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L16059` → after: `L16059`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R16059) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L16059)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/338.js#L16059) · [Before (L16059)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/338.js#L16059)

```diff
-   44257: (ww, dw, xw) => {
+   44553: (mm, Hm, Um) => {
```

#### 870. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L16062` → after: `L16062`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R16062) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L16062)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/338.js#L16062) · [Before (L16062)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/338.js#L16062)

```diff
-       e: () => Kw
+       f: () => xm
```

#### 871. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L16098` → after: `L16098`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R16098) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L16098)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/338.js#L16098) · [Before (L16098)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/338.js#L16098)

```diff
-         const sw = `vp_${xw}_info`;
+         const dm = `vp_${Um}_info`;
```

#### 872. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L16103` → after: `L16103`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R16103) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L16103)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/338.js#L16103) · [Before (L16103)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/338.js#L16103)

```diff
-   43953: (ww, dw, xw) => {
+   44250: (mm, Hm, Um) => {
```

#### 873. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L16106-L16107` → after: `L16106`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R16106) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L16106)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/338.js#L16106) · [Before (L16106-L16107)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/338.js#L16106-L16107)

```diff
-       d: () => Sw,
-       g: () => Ww,
+       e: () => Lm,
```

#### 874. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L16109-L16110` → after: `L16108-L16110`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R16108) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L16108-L16110)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/338.js#L16108-L16110) · [Before (L16109-L16110)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/338.js#L16109-L16110)

```diff
-       k: () => ow,
-       o: () => vw
+       l: () => dm,
+       n: () => Am,
+       p: () => Dm
```

#### 875. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L16120-L16121` → after: `L16120-L16121`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R16120) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L16120-L16121)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/338.js#L16120-L16121) · [Before (L16120-L16121)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/338.js#L16120-L16121)

```diff
-       const Kw = ww.bxw(),
-         ow = dw.bxw(),
+       const xm = mm.dUm(),
+         Am = Hm.dUm(),
```

#### 876. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L16159` → after: `L16159`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R16159) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L16159)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/338.js#L16159) · [Before (L16159)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/338.js#L16159)

```diff
-       ow(ww, dw, xw.bxw(), sw), Kw(xw)
+       Am(mm, Hm, Um.dUm(), dm), xm(Um)
```

#### 877. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L16164` → after: `L16164`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R16164) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L16164)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/338.js#L16164) · [Before (L16164)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/338.js#L16164)

```diff
-       const sw = ww.bxw();
+       const dm = mm.dUm();
```

#### 878. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L16169` → after: `L16169`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R16169) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L16169)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/338.js#L16169) · [Before (L16169)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/338.js#L16169)

```diff
-       const xw = Sw(ww, dw.bxw());
+       const Um = Lm(mm, Hm.dUm());
```

#### 879. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L16174` → after: `L16174`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R16174) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L16174)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/338.js#L16174) · [Before (L16174)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/338.js#L16174)

```diff
-       const xw = ww.bxw(),
+       const Um = mm.dUm(),
```

#### 880. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L16232` → after: `L16232`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R16232) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L16232)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/338.js#L16232) · [Before (L16232)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/338.js#L16232)

```diff
-   44176: (ww, dw, xw) => {
+   44471: (mm, Hm, Um) => {
```

#### 881. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L16236` → after: `L16236`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R16236) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L16236)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/338.js#L16236) · [Before (L16236)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/338.js#L16236)

```diff
-     var sw, Kw, ow = xw(43924);
+     var dm, xm, Am = Um(44226);
```

#### 882. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L16241` → after: `L16241`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R16241) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L16241)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/338.js#L16241) · [Before (L16241)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/338.js#L16241)

```diff
-     vw.X = new ow.q(1, 0, 0), vw.Y = new ow.q(0, 1, 0), vw.Z = new ow.q(0, 0, 1),
+     Dm.X = new Am.m(1, 0, 0), Dm.Y = new Am.m(0, 1, 0), Dm.Z = new Am.m(0, 0, 1),
```

#### 883. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L16246` → after: `L16246`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R16246) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L16246)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/338.js#L16246) · [Before (L16246)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/338.js#L16246)

```diff
-   44267: (ww, dw, xw) => {
+   44561: (mm, Hm, Um) => {
```

#### 884. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L16248-L16249` → after: `L16248-L16249`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R16248) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L16248-L16249)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/338.js#L16248-L16249) · [Before (L16248-L16249)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/338.js#L16248-L16249)

```diff
-       c: () => sw.e,
-       d: () => sw.h
+       e: () => dm.c,
+       i: () => dm.d
```

#### 885. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L16251-L16252` → after: `L16251-L16252`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R16251) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L16251-L16252)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/338.js#L16251-L16252) · [Before (L16251-L16252)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/338.js#L16251-L16252)

```diff
-     var sw = xw(44008);
-     (0, sw.j)()
+     var dm = Um(44287);
+     (0, dm.g)()
```

#### 886. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L16254` → after: `L16254`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R16254) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L16254)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/338.js#L16254) · [Before (L16254)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/338.js#L16254)

```diff
-   44008: (ww, dw, xw) => {
+   44287: (mm, Hm, Um) => {
```

#### 887. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L16256-L16259` → after: `L16256-L16259`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R16256) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L16256-L16259)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/338.js#L16256-L16259) · [Before (L16256-L16259)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/338.js#L16256-L16259)

```diff
-       e: () => Hw,
-       h: () => bw,
-       j: () => Yw,
-       l: () => mw
+       c: () => hm,
+       d: () => bm,
+       g: () => Rm,
+       h: () => am
```

#### 888. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L16261-L16264` → after: `L16261-L16264`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R16261) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L16261-L16264)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/338.js#L16261-L16264) · [Before (L16261-L16264)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/338.js#L16261-L16264)

```diff
-     var sw = xw(43935),
-       Kw = xw(43933),
-       ow = xw(43944),
-       vw = xw(43959);
+     var dm = Um(44243),
+       xm = Um(44234),
+       Am = Um(44246),
+       Dm = Um(44252);
```

#### 889. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L16267` → after: `L16267`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R16267) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L16267)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/338.js#L16267) · [Before (L16267)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/338.js#L16267)

```diff
-       return Math.pow(ww, Kw.h)
+       return Math.pow(mm, xm.j)
```

#### 890. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L16271` → after: `L16271`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R16271) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L16271)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/338.js#L16271) · [Before (L16271)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/338.js#L16271)

```diff
-       return ww <= .04045 ? .0773993808 * ww : Math.pow(.947867299 * (ww + .055), 2.4)
+       return mm <= .04045 ? .0773993808 * mm : Math.pow(.947867299 * (mm + .055), 2.4)
```

#### 891. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L16275` → after: `L16275`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R16275) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L16275)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/338.js#L16275) · [Before (L16275)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/338.js#L16275)

```diff
-       return Math.pow(ww, Kw.f)
+       return Math.pow(mm, xm.h)
```

#### 892. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L16279` → after: `L16279`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R16279) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L16279)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/338.js#L16279) · [Before (L16279)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/338.js#L16279)

```diff
-       return ww <= .0031308 ? 12.92 * ww : 1.055 * Math.pow(ww, .41666) - .055
+       return mm <= .0031308 ? 12.92 * mm : 1.055 * Math.pow(mm, .41666) - .055
```

#### 893. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L16310` → after: `L16310`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R16310) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L16310)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/338.js#L16310) · [Before (L16310)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/338.js#L16310)

```diff
-       bxw() {
+       dUm() {
```

#### 894. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L16371-L16372` → after: `L16371-L16372`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R16371) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L16371-L16372)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/338.js#L16371-L16372) · [Before (L16371-L16372)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/338.js#L16371-L16372)

```diff
-         let dw = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Kw.b;
-         return (0, ow.s)(this.r, ww.r, dw) && (0, ow.s)(this.g, ww.g, dw) && (0, ow.s)(this.b, ww.b, dw)
+         let Hm = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : xm.e;
+         return (0, Am.v)(this.r, mm.r, Hm) && (0, Am.v)(this.g, mm.g, Hm) && (0, Am.v)(this.b, mm.b, Hm)
```

#### 895. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L16399` → after: `L16399`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R16399) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L16399)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/338.js#L16399) · [Before (L16399)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/338.js#L16399)

```diff
-         return xw.r = (0, ow.e)(this.r, ww, dw), xw.g = (0, ow.e)(this.g, ww, dw), xw.b = (0, ow.e)(this.b, ww, dw), xw
+         return Um.r = (0, Am.c)(this.r, mm, Hm), Um.g = (0, Am.c)(this.g, mm, Hm), Um.b = (0, Am.c)(this.b, mm, Hm), Um
```

#### 896. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L16431` → after: `L16431`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R16431) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L16431)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/338.js#L16431) · [Before (L16431)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/338.js#L16431)

```diff
-       tdw(ww) {
+       LHm(mm) {
```

#### 897. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L16447` → after: `L16447`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R16447) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L16447)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/338.js#L16447) · [Before (L16447)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/338.js#L16447)

```diff
-         return "#" + (0, ow.p)(ww) + (0, ow.p)(dw) + (0, ow.p)(xw)
+         return "#" + (0, Am.r)(mm) + (0, Am.r)(Hm) + (0, Am.r)(Um)
```

#### 898. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L16586` → after: `L16586`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R16586) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L16586)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/338.js#L16586) · [Before (L16586)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/338.js#L16586)

```diff
-       bxw() {
+       dUm() {
```

#### 899. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L16643` → after: `L16643`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R16643) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L16643)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/338.js#L16643) · [Before (L16643)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/338.js#L16643)

```diff
-         return xw.r = (0, ow.e)(this.r, ww, dw), xw.g = (0, ow.e)(this.g, ww, dw), xw.b = (0, ow.e)(this.b, ww, dw), xw.a = (0, ow.e)(this.a, ww, dw), xw
+         return Um.r = (0, Am.c)(this.r, mm, Hm), Um.g = (0, Am.c)(this.g, mm, Hm), Um.b = (0, Am.c)(this.b, mm, Hm), Um.a = (0, Am.c)(this.a, mm, Hm), Um
```

#### 900. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L16700-L16701` → after: `L16700-L16701`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R16700) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L16700-L16701)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/338.js#L16700-L16701) · [Before (L16700-L16701)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/338.js#L16700-L16701)

```diff
-         let dw = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Kw.b;
-         return (0, ow.s)(this.r, ww.r, dw) && (0, ow.s)(this.g, ww.g, dw) && (0, ow.s)(this.b, ww.b, dw) && (0, ow.s)(this.a, ww.a, dw)
+         let Hm = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : xm.e;
+         return (0, Am.v)(this.r, mm.r, Hm) && (0, Am.v)(this.g, mm.g, Hm) && (0, Am.v)(this.b, mm.b, Hm) && (0, Am.v)(this.a, mm.a, Hm)
```

#### 901. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L16717` → after: `L16717`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R16717) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L16717)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/338.js#L16717) · [Before (L16717)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/338.js#L16717)

```diff
-         return (new bw).tdw(this)
+         return (new bm).LHm(this)
```

#### 902. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L16719` → after: `L16719`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R16719) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L16719)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/338.js#L16719) · [Before (L16719)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/338.js#L16719)

```diff
-       tdw(ww) {
+       LHm(mm) {
```

#### 903. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L16736` → after: `L16736`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R16736) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L16736)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/338.js#L16736) · [Before (L16736)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/338.js#L16736)

```diff
-         if (ww) return "#" + (0, ow.p)(dw) + (0, ow.p)(xw) + (0, ow.p)(sw);
+         if (mm) return "#" + (0, Am.r)(Hm) + (0, Am.r)(Um) + (0, Am.r)(dm);
```

#### 904. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L16738` → after: `L16738`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R16738) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L16738)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/338.js#L16738) · [Before (L16738)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/338.js#L16738)

```diff
-         return "#" + (0, ow.p)(dw) + (0, ow.p)(xw) + (0, ow.p)(sw) + (0, ow.p)(Kw)
+         return "#" + (0, Am.r)(Hm) + (0, Am.r)(Um) + (0, Am.r)(dm) + (0, Am.r)(xm)
```

#### 905. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L16819` → after: `L16819`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R16819) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L16819)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/338.js#L16819) · [Before (L16819)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/338.js#L16819)

```diff
-     mw.Color3 = (0, sw.b)(3, Hw.Black), mw.Color4 = (0, sw.b)(3, (() => new bw(0, 0, 0, 0)));
+     am.Color3 = (0, dm.e)(3, hm.Black), am.Color4 = (0, dm.e)(3, (() => new bm(0, 0, 0, 0)));
```

#### 906. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L16840` → after: `L16840`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R16840) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L16840)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/338.js#L16840) · [Before (L16840)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/338.js#L16840)

```diff
-   43933: (ww, dw, xw) => {
+   44234: (mm, Hm, Um) => {
```

#### 907. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L16842-L16844` → after: `L16842-L16844`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R16842) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L16842-L16844)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/338.js#L16842-L16844) · [Before (L16842-L16844)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/338.js#L16842-L16844)

```diff
-       b: () => ow,
-       f: () => sw,
-       h: () => Kw
+       e: () => Am,
+       h: () => dm,
+       j: () => xm
```

#### 908. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L16851` → after: `L16851`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R16851) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L16851)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/338.js#L16851) · [Before (L16851)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/338.js#L16851)

```diff
-   44135: (ww, dw, xw) => {
+   44440: (mm, Hm, Um) => {
```

#### 909. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L16853` → after: `L16853`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R16853) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L16853)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/338.js#L16853) · [Before (L16853)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/338.js#L16853)

```diff
-       d: () => Kw
+       b: () => xm
```

#### 910. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L16855` → after: `L16855`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R16855) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L16855)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/338.js#L16855) · [Before (L16855)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/338.js#L16855)

```diff
-     var sw = xw(44144);
+     var dm = Um(44442);
```

#### 911. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L16896` → after: `L16896`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R16896) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L16896)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/338.js#L16896) · [Before (L16896)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/338.js#L16896)

```diff
-   44209: (ww, dw, xw) => {
+   44506: (mm, Hm, Um) => {
```

#### 912. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L16898-L16899` → after: `L16898-L16899`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R16898) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L16898-L16899)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/338.js#L16898-L16899) · [Before (L16898-L16899)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/338.js#L16898-L16899)

```diff
-       e: () => Ow,
-       g: () => Ww
+       b: () => Bm,
+       d: () => Pm
```

#### 913. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L16901-L16903` → after: `L16901-L16903`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R16901) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L16901-L16903)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/338.js#L16901-L16903) · [Before (L16901-L16903)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/338.js#L16901-L16903)

```diff
-     var sw = xw(43968),
-       Kw = xw(43924),
-       ow = xw(43976);
+     var dm = Um(44259),
+       xm = Um(44226),
+       Am = Um(44264);
```

#### 914. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L16927` → after: `L16927`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R16927) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L16927)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/338.js#L16927) · [Before (L16927)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/338.js#L16927)

```diff
-         dw = [ow.f.filter((function() {
+         Hm = [Am.e.filter((function() {
```

#### 915. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L16929` → after: `L16929`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R16929) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L16929)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/338.js#L16929) · [Before (L16929)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/338.js#L16929)

```diff
-         }))], xw = [ow.f.filter((function() {
+         }))], Um = [Am.e.filter((function() {
```

#### 916. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L16956` → after: `L16956`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R16956) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L16956)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/338.js#L16956) · [Before (L16956)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/338.js#L16956)

```diff
-         }), (0, sw.j)(ww, Kw)
+         }), (0, dm.i)(mm, xm)
```

#### 917. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L16962-L16963` → after: `L16962-L16963`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R16962) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L16962-L16963)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/338.js#L16962-L16963) · [Before (L16962-L16963)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/338.js#L16962-L16963)

```diff
-       const Ow = new Kw.q(Number.MAX_VALUE, Number.MAX_VALUE, Number.MAX_VALUE),
-         Ww = new Kw.q(-Number.MAX_VALUE, -Number.MAX_VALUE, -Number.MAX_VALUE);
+       const Bm = new xm.m(Number.MAX_VALUE, Number.MAX_VALUE, Number.MAX_VALUE),
+         Pm = new xm.m(-Number.MAX_VALUE, -Number.MAX_VALUE, -Number.MAX_VALUE);
```

#### 918. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L16973-L16974` → after: `L16973-L16974`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R16973) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L16973-L16974)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/338.js#L16973-L16974) · [Before (L16973-L16974)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/338.js#L16973-L16974)

```diff
-       const Ow = new Kw.q(Number.MAX_VALUE, Number.MAX_VALUE, Number.MAX_VALUE),
-         Ww = new Kw.q(-Number.MAX_VALUE, -Number.MAX_VALUE, -Number.MAX_VALUE);
+       const Bm = new xm.m(Number.MAX_VALUE, Number.MAX_VALUE, Number.MAX_VALUE),
+         Pm = new xm.m(-Number.MAX_VALUE, -Number.MAX_VALUE, -Number.MAX_VALUE);
```

#### 919. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L16981` → after: `L16981`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R16981) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L16981)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/338.js#L16981) · [Before (L16981)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/338.js#L16981)

```diff
-   44144: (ww, dw, xw) => {
+   44442: (mm, Hm, Um) => {
```

#### 920. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L16985` → after: `L16985`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R16985) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L16985)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/338.js#L16985) · [Before (L16985)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/338.js#L16985)

```diff
-     var sw = xw(43924);
+     var dm = Um(44226);
```

#### 921. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L16988` → after: `L16988`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R16988) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L16988)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/338.js#L16988) · [Before (L16988)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/338.js#L16988)

```diff
-         this.normal = new sw.q(ww, dw, xw), this.d = Kw
+         this.normal = new dm.m(mm, Hm, Um), this.d = xm
```

#### 922. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L16990` → after: `L16990`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R16990) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L16990)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/338.js#L16990) · [Before (L16990)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/338.js#L16990)

```diff
-       bxw() {
+       dUm() {
```

#### 923. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L17037` → after: `L17037`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R17037) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L17037)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/338.js#L17037) · [Before (L17037)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/338.js#L17037)

```diff
-         return mw = 0 !== bw ? 1 / bw : 0, this.normal.x = Sw * mw, this.normal.y = Cw * mw, this.normal.z = Hw * mw, this.d = -(this.normal.x * ww.x + this.normal.y * ww.y + this.normal.z * ww.z), this
+         return am = 0 !== bm ? 1 / bm : 0, this.normal.x = Lm * am, this.normal.y = Fm * am, this.normal.z = hm * am, this.d = -(this.normal.x * mm.x + this.normal.y * mm.y + this.normal.z * mm.z), this
```

#### 924. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L17040` → after: `L17040`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R17040) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L17040)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/338.js#L17040) · [Before (L17040)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/338.js#L17040)

```diff
-         return sw.q.Dot(this.normal, ww) <= dw
+         return dm.m.Dot(this.normal, mm) <= Hm
```

#### 925. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L17043` → after: `L17043`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R17043) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L17043)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/338.js#L17043) · [Before (L17043)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/338.js#L17043)

```diff
-         return sw.q.Dot(ww, this.normal) + this.d
+         return dm.m.Dot(mm, this.normal) + this.d
```

#### 926. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L17057` → after: `L17057`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R17057) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L17057)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/338.js#L17057) · [Before (L17057)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/338.js#L17057)

```diff
-         return xw.normal.tdw(dw), xw.normal.normalize(), xw.d = -ww.dot(xw.normal), xw
+         return Um.normal.LHm(Hm), Um.normal.normalize(), Um.d = -mm.dot(Um.normal), Um
```

#### 927. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L17061` → after: `L17061`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R17061) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L17061)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/338.js#L17061) · [Before (L17061)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/338.js#L17061)

```diff
-         return sw.q.Dot(xw, dw) + Kw
+         return dm.m.Dot(Um, Hm) + xm
```

#### 928. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L17066` → after: `L17066`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R17066) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L17066)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/338.js#L17066) · [Before (L17066)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/338.js#L17066)

```diff
-   43944: (ww, dw, xw) => {
+   44246: (mm, Hm, Um) => {
```

#### 929. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L17073` → after: `L17073`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R17073) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L17073)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/338.js#L17073) · [Before (L17073)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/338.js#L17073)

```diff
-       return ww === dw ? ww : Math.random() * (dw - ww) + ww
+       return mm === Hm ? mm : Math.random() * (Hm - mm) + mm
```

#### 930. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L17109` → after: `L17110`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R17110) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L17110)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/338.js#L17110) · [Before (L17109)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/338.js#L17109)

```diff
-       i: () => Sw,
+       g: () => Am,
```

#### 931. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L17111-L17114` → after: `L17112-L17114`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R17112) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L17112-L17114)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/338.js#L17112-L17114) · [Before (L17111-L17114)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/338.js#L17111-L17114)

```diff
-       m: () => Ow,
-       n: () => Kw,
-       p: () => Ww,
-       s: () => sw
+       o: () => xm,
+       r: () => Pm,
+       v: () => dm
```

#### 932. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L17117` → after: `L17117`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R17117) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L17117)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/338.js#L17117) · [Before (L17117)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/338.js#L17117)

```diff
-   44274: (ww, dw, xw) => {
+   44564: (mm, Hm, Um) => {
```

#### 933. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L17119` → after: `L17119`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R17119) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L17119)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/338.js#L17119) · [Before (L17119)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/338.js#L17119)

```diff
-       b: () => sw.q
+       b: () => dm.m
```

#### 934. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L17121-L17122` → after: `L17121-L17122`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R17121) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L17121-L17122)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/338.js#L17121-L17122) · [Before (L17121-L17122)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/338.js#L17121-L17122)

```diff
-     var sw = xw(43924);
-     (0, sw.h)()
+     var dm = Um(44226);
+     (0, dm.f)()
```

#### 935. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L17124` → after: `L17124`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R17124) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L17124)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/338.js#L17124) · [Before (L17124)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/338.js#L17124)

```diff
-   43924: (ww, dw, xw) => {
+   44226: (mm, Hm, Um) => {
```

#### 936. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L17128-L17129` → after: `L17129-L17130`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R17129) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L17129-L17130)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/338.js#L17129-L17130) · [Before (L17128-L17129)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/338.js#L17128-L17129)

```diff
-       h: () => Iw,
-       k: () => Mw,
+       g: () => Im,
+       j: () => hm,
```

#### 937. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L17131-L17132` → after: `L17132`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R17132) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L17132)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/338.js#L17132) · [Before (L17131-L17132)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/338.js#L17131-L17132)

```diff
-       q: () => bw,
-       r: () => mw
+       n: () => am
```

#### 938. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L17134-L17140` → after: `L17134-L17140`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R17134) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L17134-L17140)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/338.js#L17134-L17140) · [Before (L17134-L17140)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/338.js#L17134-L17140)

```diff
-     var sw = xw(43933),
-       Kw = xw(43935),
-       ow = xw(43856),
-       vw = xw(43780),
-       Ow = xw(43944),
-       Ww = xw(43953),
-       Sw = xw(43959);
+     var dm = Um(44234),
+       xm = Um(44243),
+       Am = Um(44162),
+       Dm = Um(44094),
+       Bm = Um(44246),
+       Pm = Um(44250),
+       Lm = Um(44252);
```

#### 939. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L17166` → after: `L17166`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R17166) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L17166)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/338.js#L17166) · [Before (L17166)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/338.js#L17166)

```diff
-       bxw() {
+       dUm() {
```

#### 940. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L17169` → after: `L17169`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R17169) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L17169)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/338.js#L17169) · [Before (L17169)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/338.js#L17169)

```diff
-       tdw(ww) {
+       LHm(mm) {
```

#### 941. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L17269-L17270` → after: `L17269-L17270`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R17269) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L17269-L17270)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/338.js#L17269-L17270) · [Before (L17269-L17270)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/338.js#L17269-L17270)

```diff
-         let dw = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : sw.b;
-         return ww && (0, Ow.s)(this.x, ww.x, dw) && (0, Ow.s)(this.y, ww.y, dw)
+         let Hm = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : dm.e;
+         return mm && (0, Bm.v)(this.x, mm.x, Hm) && (0, Bm.v)(this.y, mm.y, Hm)
```

#### 942. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L17330` → after: `L17330`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R17330) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L17330)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/338.js#L17330) · [Before (L17330)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/338.js#L17330)

```diff
-         return new Hw((0, Ow.n)(ww, dw), (0, Ow.n)(ww, dw))
+         return new hm((0, Bm.o)(mm, Hm), (0, Bm.o)(mm, Hm))
```

#### 943. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L17335` → after: `L17335`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R17335) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L17335)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/338.js#L17335) · [Before (L17335)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/338.js#L17335)

```diff
-         return (arguments.length > 2 ? arguments[2] : void 0).copyFromFloats((0, Ow.n)(ww, dw), (0, Ow.n)(ww, dw))
+         return (arguments.length > 2 ? arguments[2] : void 0).copyFromFloats((0, Bm.o)(mm, Hm), (0, Bm.o)(mm, Hm))
```

#### 944. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L17358` → after: `L17358`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R17358) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L17358)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/338.js#L17358) · [Before (L17358)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/338.js#L17358)

```diff
-         return sw.x = (0, Ow.e)(ww.x, dw.x, xw.x), sw.y = (0, Ow.e)(ww.y, dw.y, xw.y), sw
+         return dm.x = (0, Bm.c)(mm.x, Hm.x, Um.x), dm.y = (0, Bm.c)(mm.y, Hm.y, Um.y), dm
```

#### 945. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L17361-L17362` → after: `L17361-L17362`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R17361) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L17361-L17362)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/338.js#L17361-L17362) · [Before (L17361-L17362)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/338.js#L17361-L17362)

```diff
-         const sw = (0, Ow.e)(ww.x, dw.x, xw.x),
-           Kw = (0, Ow.e)(ww.y, dw.y, xw.y);
+         const dm = (0, Bm.c)(mm.x, Hm.x, Um.x),
+           xm = (0, Bm.c)(mm.y, Hm.y, Um.y);
```

#### 946. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L17477` → after: `L17477`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R17477) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L17477)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/338.js#L17477) · [Before (L17477)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/338.js#L17477)

```diff
-         return "ZJ"
+         return "hC"
```
